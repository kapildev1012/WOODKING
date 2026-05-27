import axios from "axios";
import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";
import {
  Search,
  PackageOpen,
  ArrowRight,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ArchiveX,
  Download,
  Printer,
  Star,
  ShieldCheck,
  CreditCard,
  Sparkles
} from "lucide-react";

/* ─── Status map with gorgeous custom colors ──────────────────────── */
const STATUS_MAP = {
  "Order Placed": {
    color: "#D4AF37",
    bg: "rgba(212, 175, 55, 0.08)",
    label: "Placed",
    step: 1,
  },
  Packing: {
    color: "#FB923C",
    bg: "rgba(251, 146, 60, 0.08)",
    label: "Packing",
    step: 2,
  },
  Shipped: {
    color: "#8B5CF6",
    bg: "rgba(139, 92, 246, 0.08)",
    label: "Shipped",
    step: 3,
  },
  "Out for delivery": {
    color: "#3B82F6",
    bg: "rgba(59, 130, 246, 0.08)",
    label: "Out for Delivery",
    step: 3,
  },
  Delivered: {
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.08)",
    label: "Delivered",
    step: 4,
  },
};

const getStatusDetails = (status) =>
  STATUS_MAP[status] || {
    color: "#6B7280",
    bg: "rgba(107, 114, 128, 0.08)",
    label: status,
    step: 1,
  };

/* ─── Premium Star Rating Sub-Component ───────────────────────────── */
const OrderRating = ({ orderId, initialRating, initialComment, backendUrl, token }) => {
  const [rating, setRating] = useState(initialRating || 0);
  const [comment, setComment] = useState(initialComment || "");
  const [hover, setHover] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(!initialRating);

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error("Please choose a star rating first.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${backendUrl}/api/order/rate`, {
        orderId,
        rating,
        comment
      }, { headers: { token } });
      if (res.data.success) {
        toast.success("Thank you for your premium rating!");
        setIsEditing(false);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isEditing) {
    return (
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-amber-50/20 to-transparent p-4 rounded-2xl border border-amber-100/30 w-full">
        <div>
          <p className="text-[10px] font-bold text-[#D4AF37] tracking-[2px] uppercase mb-1.5">Your Experience Review</p>
          <div className="flex items-center gap-4">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`text-lg ${star <= rating ? "text-[#D4AF37]" : "text-gray-200"}`}>★</span>
              ))}
            </div>
            <span className="bg-amber-100/60 text-[#b69124] text-[10px] px-2.5 py-0.5 rounded-full font-bold">
              {rating} / 5
            </span>
          </div>
          {comment && <p className="text-gray-600 text-sm mt-2 italic font-sans">"{comment}"</p>}
        </div>
        <button
          onClick={() => setIsEditing(true)}
          className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider hover:text-black transition-colors"
        >
          Edit Review
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="text-[10px] font-bold text-gray-400 tracking-[1.5px] uppercase">Rate Your Experience</p>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(null)}
              className={`text-2xl transition-all duration-200 focus:outline-none ${(hover || rating) >= star ? "text-[#D4AF37] scale-110 drop-shadow-[0_2px_8px_rgba(212,175,55,0.2)]" : "text-gray-300 hover:text-gray-400"
                }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
        <textarea
          placeholder="Share your wood & timber quality feedback here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-3.5 text-xs sm:text-sm rounded-xl border border-gray-200 bg-gray-50/50 outline-none focus:border-[#D4AF37] focus:bg-white focus:ring-1 focus:ring-[#D4AF37] transition-all min-h-[60px] max-h-[120px] resize-none"
        />
        <div className="flex gap-2 justify-end flex-shrink-0">
          {initialRating > 0 && (
            <button
              onClick={() => {
                setRating(initialRating);
                setComment(initialComment);
                setIsEditing(false);
              }}
              className="px-4 py-2.5 rounded-full border border-gray-200 text-[10px] sm:text-xs font-bold text-gray-500 bg-white hover:bg-gray-50 transition-colors uppercase tracking-wider whitespace-nowrap"
            >
              Cancel
            </button>
          )}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2.5 rounded-full bg-black text-white hover:bg-[#D4AF37] hover:text-black font-extrabold text-[10px] sm:text-xs uppercase tracking-widest transition-all duration-300 disabled:opacity-50 whitespace-nowrap text-center flex-1 sm:flex-none"
          >
            {loading ? "..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── Main Orders Page Component ──────────────────────────────────── */
const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedIds, setHighlightedIds] = useState([]);
  const previousOrdersRef = useRef([]);
  const itemsPerPage = 3;
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      if (res.data.success) {
        const sorted = res.data.orders
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .map((order, index, arr) => ({
            ...order,
            numericId: arr.length - index,
          }));

        const prevIds = previousOrdersRef.current.map((o) => o._id);

        if (previousOrdersRef.current.length > 0) {
          const newOrderIds = sorted
            .filter((o) => !prevIds.includes(o._id))
            .map((o) => o._id);

          if (newOrderIds.length > 0) {
            setHighlightedIds(newOrderIds);
            setTimeout(() => setHighlightedIds([]), 3000);
          }
        }

        if (JSON.stringify(previousOrdersRef.current) !== JSON.stringify(sorted)) {
          setOrders(sorted);
          previousOrdersRef.current = sorted;
        }
      }
    } catch (err) {
      console.error("Error fetching orders:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
      const interval = setInterval(fetchOrders, 5000);
      return () => clearInterval(interval);
    }
  }, [token]);

  const formatDate = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase();
    return (
      String(order.numericId).includes(q) ||
      formatDate(order.date).toLowerCase().includes(q) ||
      order.items.some((item) => item.name.toLowerCase().includes(q))
    );
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  /* ─── Isolated Custom Billing Window Print ───────────────────────── */
  const handlePrint = (order) => {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const delivery = typeof order.deliveryCharge === "number" ? order.deliveryCharge : (subtotal < 200 ? 30 : 0);
    const tax = +((subtotal + delivery) * 0.05).toFixed(2);
    const discount = subtotal > 2000 ? 100 : subtotal > 1500 ? 50 : subtotal > 1000 ? 30 : 0;
    const grandTotal = subtotal + delivery + tax - discount;

    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head>
          <title>WoodKing Invoice #${order.numericId}</title>
          <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
          <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&family=Space+Mono&display=swap" rel="stylesheet">
          <style>
            body { font-family: 'Outfit', sans-serif; }
            .monospace { font-family: 'Space Mono', monospace; }
          </style>
        </head>
        <body class="p-10 bg-white text-gray-800" onload="window.print(); window.close();">
          <div class="max-w-2xl mx-auto border border-gray-200 p-8 rounded-2xl shadow-sm">
            <div class="flex justify-between items-start border-b pb-6 mb-6">
              <div>
                <h1 class="text-3xl font-extrabold tracking-wider text-black">WOODKING RETAILERS</h1>
                <p class="text-xs text-gray-400 mt-1 uppercase tracking-widest">Premium Timber & Plywood</p>
                <p class="text-xs text-gray-500 mt-3">4th Floor, New Excelsior Building</p>
                <p class="text-xs text-gray-500">Amrit Keshav Marg, Fort, Mumbai - 400001</p>
              </div>
              <div class="text-right">
                <span class="inline-block px-3 py-1 bg-amber-50 border border-amber-200 text-[#D4AF37] font-bold text-xs uppercase rounded-full">INVOICE</span>
                <p class="text-xs text-gray-400 mt-2">Order ID</p>
                <p class="monospace text-sm font-bold text-black">#${order._id.substring(order._id.length - 12).toUpperCase()}</p>
                <p class="text-xs text-gray-400 mt-1">Invoice No</p>
                <p class="monospace text-sm font-bold text-black">WK-${order.invoiceNumber || String(order.numericId).padStart(10, "0")}</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-6 mb-8 text-xs">
              <div>
                <p class="font-bold text-gray-400 uppercase tracking-wider mb-2">Delivery Details</p>
                <p class="font-bold text-black text-sm">${order.address.firstName} ${order.address.lastName}</p>
                <p class="text-gray-600 mt-1">${order.address.street}</p>
                <p class="text-gray-600">${order.address.city}, ${order.address.state} - ${order.address.zipcode}</p>
                <p class="text-gray-600 mt-1">Phone: ${order.address.phone}</p>
              </div>
              <div class="text-right">
                <p class="font-bold text-gray-400 uppercase tracking-wider mb-2">Order Summary</p>
                <p class="text-gray-600">Date: ${new Date(order.date).toLocaleDateString()}</p>
                <p class="text-gray-600">Time: ${new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                <p class="text-gray-600 mt-1">Payment Method: <span class="font-bold text-black">${order.paymentMethod}</span></p>
                <p class="text-gray-600">Payment Status: <span class="font-bold text-black">${order.payment ? "Paid" : "Pending"}</span></p>
              </div>
            </div>

            <table class="w-full text-xs text-left mb-8 border-b pb-6">
              <thead>
                <tr class="border-b text-gray-400 uppercase tracking-wider">
                  <th class="py-2">Item Description</th>
                  <th class="py-2 text-center">Size</th>
                  <th class="py-2 text-center">Qty</th>
                  <th class="py-2 text-right">Price</th>
                  <th class="py-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${order.items.map(item => `
                  <tr class="border-b border-gray-100 text-gray-700">
                    <td class="py-3 font-semibold text-black">${item.name}</td>
                    <td class="py-3 text-center monospace font-semibold">${item.size}</td>
                    <td class="py-3 text-center font-bold">${item.quantity}</td>
                    <td class="py-3 text-right monospace">${currency}${item.price.toFixed(2)}</td>
                    <td class="py-3 text-right monospace font-bold">${currency}${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div class="w-1/2 ml-auto text-xs space-y-2.5">
              <div class="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span class="monospace">${currency}${subtotal.toFixed(2)}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>Shipping & Delivery</span>
                <span class="monospace">${currency}${delivery.toFixed(2)}</span>
              </div>
              <div class="flex justify-between text-gray-600">
                <span>GST / Tax (5%)</span>
                <span class="monospace">${currency}${tax.toFixed(2)}</span>
              </div>
              ${discount > 0 ? `
                <div class="flex justify-between text-green-600 font-semibold">
                  <span>Offer Applied</span>
                  <span class="monospace">- ${currency}${discount.toFixed(2)}</span>
                </div>
              ` : ''}
              <div class="border-t border-dashed pt-3 flex justify-between font-extrabold text-sm text-black">
                <span>Net Total Paid</span>
                <span class="monospace text-amber-600">${currency}${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div class="mt-12 pt-6 border-t text-center text-[10px] text-gray-400 tracking-wider">
              <p>THANK YOU FOR SHOPPING AT WOODKING PRIVATE LIMITED</p>
              <p class="mt-1">For any queries, contact customer support at +91-89883-10115 or support@woodking.com</p>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20 font-sans">

      {/* ── Page Header ── */}
      <div className="bg-white border-b border-gray-100 py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="p-1.5 rounded bg-amber-50 border border-amber-200 text-[#D4AF37] flex items-center justify-center">
                <Sparkles size={12} />
              </span>
              <p className="text-[10px] font-black text-[#D4AF37] tracking-[4px] uppercase">
                WOODKING PREMIUM STORE
              </p>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              My Orders & Bills
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Download premium invoice reports, print bills, and track delivery status in real-time.
            </p>
          </div>

          {/* Chat with Support link in header */}
          <a
            href="https://wa.me/918988310115"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#128C7E] bg-emerald-50 hover:bg-emerald-100/80 px-4 py-2.5 rounded-full transition-all border border-emerald-100/50 self-start md:self-auto"
          >
            <MessageCircle size={14} />
            Support Helpdesk
          </a>
        </div>
      </div>

      {/* ── Search Bar ── */}
      <div className="max-w-5xl mx-auto px-6 mt-8">
        <div className="relative shadow-sm rounded-2xl">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF37]"
          />
          <input
            type="text"
            placeholder="Search by order id, item name, or billing dates..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 bg-white text-sm outline-none focus:border-[#D4AF37] focus:ring-4 focus:ring-amber-50/50 transition-all placeholder-gray-400"
          />
        </div>
      </div>

      {/* ── States ── */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-10 h-10 rounded-full border-4 border-amber-50 border-t-[#D4AF37] animate-spin mb-4" />
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest animate-pulse">
            Syncing Billing Center...
          </p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="max-w-md mx-auto mt-12 p-8 text-center bg-white rounded-3xl border border-gray-100 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200/50 flex items-center justify-center mx-auto mb-6 text-[#D4AF37]">
            <PackageOpen size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-2">No Order Invoices Found</h3>
          <p className="text-gray-500 text-xs leading-relaxed mb-6">
            Your billing drawer is empty. Purchase premium collection items to view invoice and shipping tracking bills.
          </p>
          <button
            onClick={() => navigate("/collection")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white hover:bg-[#D4AF37] hover:text-black font-extrabold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-lg shadow-black/10"
          >
            Shop Collection <ArrowRight size={13} />
          </button>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto px-6 mt-8 space-y-10">
          {/* ── Invoice Cards ── */}
          {paginatedOrders.map((order, idx) => {
            const itemsTotal = order.items.reduce(
              (sum, item) => sum + item.price * item.quantity, 0
            );
            const deliveryCharge =
              typeof order.deliveryCharge === "number"
                ? order.deliveryCharge
                : itemsTotal < 200 ? 30 : 0;
            const discount =
              itemsTotal > 2000 ? 100 : itemsTotal > 1500 ? 50 : itemsTotal > 1000 ? 30 : 0;
            const tax = (itemsTotal + deliveryCharge) * 0.05;
            const totalPayable = itemsTotal + deliveryCharge + tax - discount;

            const isHighlighted = highlightedIds.includes(order._id);
            const statusInfo = getStatusDetails(order.status);
            const currentStep = statusInfo.step;

            const waMessage = encodeURIComponent(
              `WOODKING ORDER DETAILS 🪵\n\n` +
              `Invoice ID: INV-${order.invoiceNumber || order._id.substring(order._id.length - 12).toUpperCase()}\n` +
              `Order No: WK-${order.invoiceNumber || String(order.numericId).padStart(10, "0")}\n` +
              `Order Date: ${new Date(order.date).toLocaleDateString("en-IN")} ${new Date(order.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}\n\n` +
              `CUSTOMER DETAILS:\n` +
              `• Name: ${order.address.firstName} ${order.address.lastName}\n` +
              `• Phone: ${order.address.phone}\n` +
              `• Delivery Address: ${order.address.street}, ${order.address.city}, ${order.address.state} - ${order.address.zipcode}\n\n` +
              `ORDERED ITEMS:\n${order.items.map(item => `• ${item.name} (${item.size}) x${item.quantity} - ${currency}${(item.price * item.quantity).toLocaleString()}`).join("\n")}\n\n` +
              `BILLING DETAILS:\n` +
              `• Subtotal: ${currency}${itemsTotal.toLocaleString()}\n` +
              `• Shipping: ${currency}${deliveryCharge.toLocaleString()}\n` +
              `• GST Tax (5%): ${currency}${tax.toLocaleString()}\n` +
              (discount > 0 ? `• Discount: - ${currency}${discount.toLocaleString()}\n` : "") +
              `• Total Paid: ${currency}${totalPayable.toLocaleString()}\n\n` +
              `PAYMENT DETAILS:\n` +
              `• Method: ${order.paymentMethod}\n` +
              `• Status: ${order.payment ? "Paid / Settled" : "COD Pending"}\n\n` +
              `TRACKING STATUS: ${order.status}`
            );

            return (
              <div
                key={order._id}
                className={`bg-white rounded-3xl border border-gray-100 shadow-[0_4px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_12px_45px_rgba(212,175,55,0.06)] hover:-translate-y-0.5 overflow-hidden ${isHighlighted ? "ring-2 ring-[#D4AF37]/50" : ""
                  }`}
              >

                {/* ── SECTION 1: INVOICE HEADER ── */}
                <div className="p-4 sm:p-6 md:p-8 bg-gradient-to-b from-gray-50/50 to-transparent border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className="px-3.5 py-1 text-[9px] font-black tracking-widest uppercase rounded-full shadow-sm flex items-center gap-1.5 border"
                          style={{
                            color: statusInfo.color,
                            backgroundColor: statusInfo.bg,
                            borderColor: `${statusInfo.color}30`
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current animate-ping" />
                          {statusInfo.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-3 text-xs text-gray-400 font-medium">
                        <Calendar size={13} className="text-[#D4AF37]" />
                        <span>Placed on {formatDate(order.date)}</span>
                      </div>
                    </div>

                    {/* Action buttons & Invoice ID: Right aligned */}
                    <div className="flex flex-col items-start lg:items-end gap-3 w-full lg:w-auto">
                      <div className="flex items-center gap-2 self-start lg:self-auto">
                        <span className="text-[10px] font-bold text-gray-400 tracking-[1.5px] uppercase">Invoice:</span>
                        <h2 className="font-mono text-xs sm:text-sm font-black text-gray-900 tracking-wide uppercase bg-gray-100/60 border border-gray-200/40 px-3 py-1 rounded-lg">
                          INV-{order.invoiceNumber || order._id.substring(order._id.length - 12).toUpperCase()}
                        </h2>
                      </div>
                      <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2 w-full sm:w-auto">
                        <button
                          onClick={() => handlePrint(order)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 bg-[#D4AF37] hover:bg-[#b8962e] text-black font-extrabold text-[10px] sm:text-xs uppercase tracking-wider rounded-full transition-all hover:shadow-[0_4px_15px_rgba(212,175,55,0.25)] w-full text-center"
                        >
                          <Download size={12} />
                          <span className="truncate">Invoice</span>
                        </button>
                        <button
                          onClick={() => handlePrint(order)}
                          className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 bg-black hover:bg-gray-800 text-white font-extrabold text-[10px] sm:text-xs uppercase tracking-wider rounded-full transition-all w-full text-center"
                        >
                          <Printer size={12} />
                          <span className="truncate">Print Bill</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Stepper Progress Tracker */}
                  <div className="mt-4 pt-3.5 border-t border-gray-100/60">
                    <div className="flex items-center justify-between relative max-w-xl mx-auto">

                      {/* Connection bar background */}
                      <div className="absolute left-0 right-0 top-[18px] h-[2px] bg-gray-100 -z-0" />

                      {/* Gold connecting line filled progress */}
                      <div
                        className="absolute left-0 top-[18px] h-[2px] bg-gradient-to-r from-[#D4AF37] to-amber-500 transition-all duration-1000 -z-0"
                        style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                      />

                      {/* Stepper Node 1 */}
                      <div className="flex flex-col items-center relative z-10">
                        <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-500 ${currentStep >= 1
                            ? "bg-black border-black text-[#D4AF37] ring-4 ring-amber-100/50 shadow-[0_4px_12px_rgba(212,175,55,0.2)] scale-105"
                            : "bg-white border-gray-200 text-gray-400"
                          }`}>
                          <Package size={14} className={currentStep === 1 ? "animate-pulse" : ""} />
                        </div>
                        <p className={`text-[8px] sm:text-[9.5px] font-black uppercase tracking-widest mt-2 bg-white px-2 py-0.5 rounded-md border border-gray-100/50 transition-colors duration-300 ${currentStep >= 1 ? "text-black font-extrabold" : "text-gray-400 font-semibold"
                          }`}>Placed</p>
                      </div>

                      {/* Stepper Node 2 */}
                      <div className="flex flex-col items-center relative z-10">
                        <div className={`w-9.5 h-9.5 rounded-full border flex items-center justify-center transition-all duration-500 ${currentStep >= 2
                            ? "bg-black border-black text-[#D4AF37] ring-4 ring-amber-100/50 shadow-[0_4px_12px_rgba(212,175,55,0.2)] scale-105"
                            : "bg-white border-gray-200 text-gray-400"
                          }`}>
                          <ArchiveX size={14} className={currentStep === 2 ? "animate-pulse" : ""} />
                        </div>
                        <p className={`text-[8px] sm:text-[9.5px] font-black uppercase tracking-widest mt-2 bg-white px-2 py-0.5 rounded-md border border-gray-100/50 transition-colors duration-300 ${currentStep >= 2 ? "text-black font-extrabold" : "text-gray-400 font-semibold"
                          }`}>Packing</p>
                      </div>

                      {/* Stepper Node 3 */}
                      <div className="flex flex-col items-center relative z-10">
                        <div className={`w-9.5 h-9.5 rounded-full border flex items-center justify-center transition-all duration-500 ${currentStep >= 3
                            ? "bg-black border-black text-[#D4AF37] ring-4 ring-amber-100/50 shadow-[0_4px_12px_rgba(212,175,55,0.2)] scale-105"
                            : "bg-white border-gray-200 text-gray-400"
                          }`}>
                          <Truck size={14} className={currentStep === 3 ? "animate-pulse" : ""} />
                        </div>
                        <p className={`text-[8px] sm:text-[9.5px] font-black uppercase tracking-widest mt-2 bg-white px-2 py-0.5 rounded-md border border-gray-100/50 transition-colors duration-300 ${currentStep >= 3 ? "text-black font-extrabold" : "text-gray-400 font-semibold"
                          }`}>Shipped</p>
                      </div>

                      {/* Stepper Node 4 */}
                      <div className="flex flex-col items-center relative z-10">
                        <div className={`w-9.5 h-9.5 rounded-full border flex items-center justify-center transition-all duration-500 ${currentStep >= 4
                            ? "bg-emerald-500 border-emerald-500 text-white ring-4 ring-emerald-100 shadow-[0_4px_12px_rgba(16,185,129,0.2)] scale-105"
                            : "bg-white border-gray-200 text-gray-400"
                          }`}>
                          <CheckCircle2 size={14} />
                        </div>
                        <p className={`text-[8px] sm:text-[9.5px] font-black uppercase tracking-widest mt-2 bg-white px-2 py-0.5 rounded-md border border-gray-100/50 transition-colors duration-300 ${currentStep >= 4 ? "text-emerald-600 font-extrabold" : "text-gray-400 font-semibold"
                          }`}>Delivered</p>
                      </div>

                    </div>
                  </div>
                </div>

                {/* ── SECTION 2: ORDERED PRODUCTS ── */}
                <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
                  <div className="border-b border-gray-100/80 pb-3 mb-1 px-1 sm:px-0">
                    <h3 className="text-[9.5px] sm:text-[10px] font-black text-gray-400 uppercase tracking-[2px]">Ordered Timber & Fitting Items</h3>
                  </div>

                  <div className="divide-y divide-gray-100/80">
                    {order.items.map((item, i) => (
                      <div key={i} className="py-4 sm:py-5 first:pt-0 last:pb-0 flex flex-row items-center justify-between gap-3 sm:gap-4">
                        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-gray-100 overflow-hidden flex-shrink-0 bg-gray-50 group cursor-zoom-in">
                            <img
                              src={item.image[0]}
                              alt={item.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-extrabold text-gray-900 truncate">{item.name}</h4>
                            <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
                              Size: <span className="font-mono text-gray-600 font-bold">{item.size}</span> &nbsp;·&nbsp;
                              Qty: <span className="text-gray-600 font-bold">{item.quantity}</span>
                            </p>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <p className="text-[10px] sm:text-xs text-gray-400 font-mono">{currency}{item.price.toLocaleString()}</p>
                          <p className="text-xs sm:text-sm font-extrabold text-black font-mono mt-0.5">
                            {currency}{(item.price * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ── PRICING SUMMARY BREAKDOWN ── */}
                  <div className="mt-8 p-5 bg-gray-50/50 rounded-2xl border border-gray-100/60 space-y-3">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Subtotal</span>
                      <span className="font-mono font-semibold text-gray-700">{currency}{itemsTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Shipping & Delivery Charge</span>
                      <span className="font-mono font-semibold text-gray-700">{currency}{deliveryCharge.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>GST Tax (5%)</span>
                      <span className="font-mono font-semibold text-gray-700">{currency}{tax.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-xs text-emerald-600 font-semibold">
                        <span>Offer Applied Discount</span>
                        <span className="font-mono">- {currency}{discount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t-2 border-dashed border-gray-200/80 pt-5 mt-4 flex justify-between items-center text-sm sm:text-base">
                      <span className="font-extrabold text-gray-900 uppercase tracking-wide">Grand Total Payable</span>
                      <span className="font-mono text-base sm:text-lg font-black text-[#D4AF37] tracking-tight">{currency}{totalPayable.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* ── SECTION 3: PAYMENT & DELIVERY DETAILS ── */}
                <div className="bg-gray-50/30 p-4 sm:p-6 md:p-8 border-t border-b border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-600">

                  {/* Column 1: Payment info */}
                  <div className="space-y-2">
                    <p className="text-[9.5px] font-bold text-gray-400 tracking-[1.5px] uppercase flex items-center gap-1.5">
                      <CreditCard size={12} className="text-[#D4AF37]" />
                      Payment Summary
                    </p>
                    <p className="text-gray-800 font-bold text-sm mt-2">{order.paymentMethod}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span>Status:</span>
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full border ${order.payment
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-orange-50 border-orange-200 text-orange-700"
                        }`}>
                        {order.payment ? "Paid / Settled" : "COD Pending"}
                      </span>
                    </div>
                    <p className="text-gray-500 mt-2">
                      Total Paid Amount: <strong className="font-mono text-black">{currency}{totalPayable.toFixed(2)}</strong>
                    </p>
                  </div>

                  {/* Column 2: Delivery Address */}
                  <div className="space-y-2">
                    <p className="text-[9.5px] font-bold text-gray-400 tracking-[1.5px] uppercase flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#D4AF37]" />
                      Delivery Destination
                    </p>
                    <p className="text-gray-800 font-bold text-sm mt-2">
                      {order.address.firstName} {order.address.lastName}
                    </p>
                    <p className="text-gray-500 leading-relaxed">
                      {order.address.street}, {order.address.city}, {order.address.state} - {order.address.zipcode}
                    </p>
                    <p className="text-gray-400 font-mono mt-1">Phone: {order.address.phone}</p>
                  </div>

                  {/* Column 3: Dispatch & Tracking */}
                  <div className="space-y-2">
                    <p className="text-[9.5px] font-bold text-gray-400 tracking-[1.5px] uppercase flex items-center gap-1.5">
                      <ShieldCheck size={12} className="text-[#D4AF37]" />
                      Dispatch & Support
                    </p>
                    <p className="text-gray-800 mt-2">
                      ETD: <strong className="text-black">{new Date(new Date(order.date).getTime() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN")}</strong>
                    </p>
                    <p className="text-gray-500">
                      Tracking Status: <strong className="text-gray-700">{order.status}</strong>
                    </p>
                    <div className="pt-2">
                      <a
                        href={`https://wa.me/918988310115?text=${waMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-white hover:bg-gray-100 text-gray-700 font-bold border border-gray-200 rounded-lg transition-colors"
                      >
                        <MessageCircle size={10} className="text-emerald-500" />
                        Live Order Chat
                      </a>
                    </div>
                  </div>

                </div>

                {/* ── SECTION 4: RATE ORDER ── */}
                <div className="p-4 sm:p-6 md:p-8 bg-gray-50/10">
                  <OrderRating
                    orderId={order._id}
                    initialRating={order.rating}
                    initialComment={order.comment}
                    backendUrl={backendUrl}
                    token={token}
                  />
                </div>

              </div>
            );
          })}

          {/* ── Pagination Buttons ── */}
          {totalPages >= 1 && (
            <div className="flex justify-center items-center gap-3 pt-6">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:text-gray-700 disabled:hover:border-gray-200 transition-all flex items-center justify-center shadow-sm"
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => totalPages <= 5 || p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1))
                .map((page, idx, arr) => (
                  <React.Fragment key={page}>
                    {idx > 0 && page - arr[idx - 1] > 1 && (
                      <span className="text-gray-300 text-sm">…</span>
                    )}
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-full border font-bold text-xs transition-all ${currentPage === page
                          ? "bg-black border-black text-[#D4AF37] shadow-lg shadow-black/10 scale-105"
                          : "bg-white border-gray-200 text-gray-700 hover:border-[#D4AF37]"
                        }`}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}

              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-700 hover:border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:text-gray-700 disabled:hover:border-gray-200 transition-all flex items-center justify-center shadow-sm"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default Orders;
