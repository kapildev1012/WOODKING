import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: { type: Array, required: true },
    amount: { type: Number, required: true },
    address: { type: Object, required: true },
    status: { type: String, required: true, default:'Order Placed' },
    paymentMethod: { type: String, required: true },
    payment: { type: Boolean, required: true , default: false },
    date: {type: Number, required:true},
    rating: { type: Number, default: 0 },
    comment: { type: String, default: "" },
    invoiceNumber: { type: String, required: false },
    // Pricing breakdown — stored at order time for invoice accuracy
    deliveryCharge: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    promoCode: { type: String, default: "" }
})

const orderModel = mongoose.models.order || mongoose.model('order',orderSchema)
export default orderModel;