// ✅ Updated orderController.js with promoCode, discount, and deliveryCharge support

import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";
import Razorpay from "razorpay";

const CURRENCY_CODE = "INR";
const DELIVERY_CHARGE = 10;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Never trust prices/quantities sent by the browser: rebuild every cart line from the database.
const repriceItems = async (items) => {
    const bad = (m) => Object.assign(new Error(m), { status: 400 });
    if (!Array.isArray(items) || items.length === 0 || items.length > 100) throw bad("Invalid cart");
    const out = [];
    for (const item of items) {
        const product = item && item._id ? await productModel.findById(item._id) : null;
        const price = Number(product?.price);
        const quantity = Math.floor(Number(item?.quantity));
        if (!product || !Number.isFinite(price) || price < 0 || !Number.isFinite(quantity) || quantity < 1 || quantity > 100) {
            throw bad("Invalid cart item");
        }
        out.push({ ...item, price, quantity });
    }
    return out;
};

let razorpayInstance = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpayInstance = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
}

const generateInvoiceNumber = () => {
    // Generate a professional, clean 10-digit numeric invoice number
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
};

// ✅ COD Order
// Server-side pricing calculation to ensure integrity
const calculatePricing = (items) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryCharge = subtotal > 0 && subtotal < 200 ? 30 : 0;
    const tax = +((subtotal + deliveryCharge) * 0.05).toFixed(2);
    const discount = subtotal > 2000 ? 100 : subtotal > 1500 ? 50 : subtotal > 1000 ? 30 : 0;
    const amount = subtotal === 0 ? 0 : +(subtotal + deliveryCharge + tax - discount).toFixed(2);
    return { subtotal, deliveryCharge, tax, discount, amount };
};

const placeOrder = async(req, res) => {
    try {
        const {
            userId,
            items: clientItems,
            address,
            promoCode = "",
        } = req.body;
        const items = await repriceItems(clientItems);

        const pricing = calculatePricing(items);

        const newOrder = new orderModel({
            userId,
            items,
            address,
            amount: pricing.amount,
            discount: pricing.discount,
            deliveryCharge: pricing.deliveryCharge,
            tax: pricing.tax,
            promoCode,
            invoiceNumber: generateInvoiceNumber(),
            paymentMethod: "COD",
            payment: false,
            date: Date.now(),
        });

        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        res.json({ success: true, message: "Order placed via COD" });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// ✅ Stripe Order
const placeOrderStripe = async(req, res) => {
    try {
        const {
            userId,
            items: clientItems,
            address,
            promoCode = "",
        } = req.body;
        const items = await repriceItems(clientItems);
        const { origin } = req.headers;

        const pricing = calculatePricing(items);

        const newOrder = new orderModel({
            userId,
            items,
            address,
            amount: pricing.amount,
            discount: pricing.discount,
            deliveryCharge: pricing.deliveryCharge,
            tax: pricing.tax,
            promoCode,
            invoiceNumber: generateInvoiceNumber(),
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now(),
        });

        await newOrder.save();

        const line_items = items.map((item) => ({
            price_data: {
                currency: CURRENCY_CODE,
                product_data: { name: `${item.name} (${item.size})` },
                unit_amount: item.price * 100,
            },
            quantity: item.quantity,
        }));

        if (pricing.deliveryCharge > 0) {
            line_items.push({
                price_data: {
                    currency: CURRENCY_CODE,
                    product_data: { name: "Delivery Charges" },
                    unit_amount: pricing.deliveryCharge * 100,
                },
                quantity: 1,
            });
        }

        if (pricing.tax > 0) {
            line_items.push({
                price_data: {
                    currency: CURRENCY_CODE,
                    product_data: { name: "GST (5% Tax)" },
                    unit_amount: Math.round(pricing.tax * 100),
                },
                quantity: 1,
            });
        }

        const sessionParams = {
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}&session_id={CHECKOUT_SESSION_ID}`,
            metadata: { orderId: newOrder._id.toString() },
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: "payment",
        };

        if (pricing.discount > 0) {
            const coupon = await stripe.coupons.create({
                amount_off: Math.round(pricing.discount * 100),
                currency: CURRENCY_CODE,
                duration: "once",
            });
            sessionParams.discounts = [{ coupon: coupon.id }];
        }

        const session = await stripe.checkout.sessions.create(sessionParams);

        res.json({ success: true, session_url: session.url });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// ✅ Stripe Verification
const verifyStripe = async(req, res) => {
    const { orderId, success, userId, session_id } = req.body;
    try {
        const order = await orderModel.findById(orderId);
        // Only the order's owner can verify it (previously any user could mark/delete any order)
        if (!order || String(order.userId) !== String(userId)) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        if (success === "true") {
            if (order.payment) return res.json({ success: true }); // idempotent
            if (!session_id) return res.status(400).json({ success: false, message: "Missing payment session" });

            // Ask Stripe (not the browser) whether this exact order was paid
            const session = await stripe.checkout.sessions.retrieve(session_id);
            if (session.payment_status !== "paid" || session.metadata?.orderId !== String(order._id)) {
                return res.status(400).json({ success: false, message: "Payment not verified" });
            }

            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            await userModel.findByIdAndUpdate(userId, { cartData: {} });
            return res.json({ success: true });
        }

        // Cancelled checkout: remove only the caller's own UNPAID order
        if (!order.payment) await orderModel.findByIdAndDelete(orderId);
        return res.json({ success: false });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Payment verification failed" });
    }
};

// ✅ Razorpay Order
const placeOrderRazorpay = async(req, res) => {
    if (!razorpayInstance) {
        return res.status(503).json({
            success: false,
            message: "Razorpay not configured",
        });
    }

    try {
        const {
            userId,
            items: clientItems,
            address,
            promoCode = "",
        } = req.body;
        const items = await repriceItems(clientItems);

        const pricing = calculatePricing(items);

        const newOrder = new orderModel({
            userId,
            items,
            address,
            amount: pricing.amount,
            discount: pricing.discount,
            deliveryCharge: pricing.deliveryCharge,
            tax: pricing.tax,
            promoCode,
            invoiceNumber: generateInvoiceNumber(),
            paymentMethod: "Razorpay",
            payment: false,
            date: Date.now(),
        });

        await newOrder.save();

        const options = {
            amount: pricing.amount * 100,
            currency: CURRENCY_CODE,
            receipt: newOrder._id.toString(),
        };

        razorpayInstance.orders.create(options, (error, order) => {
            if (error) {
                console.error(error);
                return res
                    .status(500)
                    .json({ success: false, message: error.message });
            }

            res.json({ success: true, order });
        });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// ✅ Razorpay Verification
const verifyRazorpay = async(req, res) => {
    try {
        const { userId, razorpay_order_id } = req.body;

        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);

        if (orderInfo.status === "paid") {
            await orderModel.findByIdAndUpdate(orderInfo.receipt, { payment: true });
            await userModel.findByIdAndUpdate(userId, { cartData: {} });
            res.json({ success: true, message: "Payment Successful" });
        } else {
            res.json({ success: false, message: "Payment Failed" });
        }
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// 🔐 Admin: All Orders
const allOrders = async(req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({ success: true, orders });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// 👤 User: My Orders
const userOrders = async(req, res) => {
    try {
        const { userId } = req.body;
        const orders = await orderModel.find({ userId });
        res.json({ success: true, orders });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// 🛠️ Admin: Update Status
const updateStatus = async(req, res) => {
    try {
        const { orderId, status } = req.body;
        await orderModel.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: "Status Updated" });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

// 👤 User: Submit Order Rating
const rateOrder = async(req, res) => {
    try {
        const { orderId, rating, comment } = req.body;
        const { userId } = req.body;

        const order = await orderModel.findOne({ _id: orderId, userId });
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        order.rating = Number(rating);
        order.comment = comment || "";
        await order.save();

        res.json({ success: true, message: "Rating submitted successfully" });
    } catch (error) {
        console.error(error);
        res.status(error.status || 500).json({ success: false, message: error.status ? error.message : "Something went wrong" });
    }
};

export {
    placeOrder,
    placeOrderStripe,
    verifyStripe,
    placeOrderRazorpay,
    verifyRazorpay,
    allOrders,
    userOrders,
    updateStatus,
    rateOrder,
};