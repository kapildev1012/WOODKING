import axios from "axios";
import React, { useContext, useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import AdvancedTimer from "../components/AdvancedTimer";
import { toast } from "react-toastify";
import { Search, PackageOpen, ArrowRight, MapPin, Calendar, Clock } from "lucide-react";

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

  const playNotificationSound = () => {
    const audio = new Audio("/ding.mp3");
    audio.play();
  };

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
        const newOrderIds = sorted
          .filter((o) => !prevIds.includes(o._id))
          .map((o) => o._id);

        if (newOrderIds.length > 0) {
          setHighlightedIds(newOrderIds);
          playNotificationSound();
          toast.success("🆕 New order update received!");
          setTimeout(() => setHighlightedIds([]), 3000);
        }

        if (
          JSON.stringify(previousOrdersRef.current) !== JSON.stringify(sorted)
        ) {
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
      const interval = setInterval(fetchOrders, 2000);
      return () => clearInterval(interval);
    }
  }, [token]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Order Placed":
        return "bg-blue-50 border border-blue-200 text-blue-800";
      case "Packing":
        return "bg-amber-50 border border-amber-200 text-amber-800";
      case "Shipped":
        return "bg-purple-50 border border-purple-200 text-purple-800";
      case "Out for delivery":
        return "bg-orange-50 border border-orange-200 text-orange-800";
      case "Delivered":
        return "bg-green-50 border border-green-200 text-green-800";
      default:
        return "bg-gray-50 border border-gray-200 text-gray-800";
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      "Order Placed": "📦",
      Packing: "🧳",
      Shipped: "🚚",
      "Out for delivery": "📍",
      Delivered: "✅",
    };
    return map[status] || "❔";
  };

  const formatDateTime = (date) =>
    new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const filteredOrders = orders.filter((order) => {
    const query = searchQuery.toLowerCase();
    return (
      String(order.numericId).includes(query) ||
      formatDateTime(order.date).toLowerCase().includes(query) ||
      order.items.some((item) => item.name.toLowerCase().includes(query))
    );
  });

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-3 sm:p-5 md:p-8 bg-white min-h-screen pb-24">
      <div className="mt-6 sm:mt-10 md:mt-12 mb-6 md:mb-10 max-w-lg mx-auto relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
          <Search size={18} className="group-focus-within:text-[#D4AF37] transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search order ID, items, or date..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full pl-11 pr-5 py-3.5 rounded-full border border-black/5 bg-gray-50/50 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-[#D4AF37]/50 focus:ring-2 focus:ring-[#D4AF37]/20 shadow-[0_4px_25px_rgba(0,0,0,0.02)] transition-all font-sans"
        />
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-10 h-10 rounded-full border-4 border-gray-100 border-t-[#D4AF37] animate-spin mb-4" />
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest animate-pulse">Syncing Order Database...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-16 bg-[#FAFAF9] rounded-3xl border border-black/5 p-8 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-6">
            <PackageOpen className="w-8 h-8 text-[#D4AF37]" />
          </div>
          <h3 className="font-serif text-lg text-gray-900 mb-2 font-bold">No Orders Found</h3>
          <p className="text-xs text-gray-500 leading-relaxed mb-6 font-medium">
            Your current search or order history is empty. Explore our catalog of sustainable premium plywood, modular kitchen fittings, or structural timber framing to get started on your dream cottage.
          </p>
          <button
            onClick={() => navigate("/collection")}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#D4AF37] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-black transition border-none cursor-pointer shadow-md"
          >
            Explore Collection <ArrowRight size={14} />
          </button>
        </div>
      ) : (
        <>
          <div className="space-y-6 max-w-4xl mx-auto">
            {paginatedOrders.map((order, index) => {
              const itemsTotal = order.items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
              );
              const deliveryCharge =
                typeof order.deliveryCharge === "number"
                  ? order.deliveryCharge
                  : itemsTotal < 200
                  ? 30
                  : 0;
              const discount = order.discount || 0;
              const totalPayable = itemsTotal + deliveryCharge - discount;

              const isHighlighted = highlightedIds.includes(order._id);

              return (
                <div
                  key={index}
                  className={`bg-[#FAFAF9] p-4 sm:p-6 rounded-xl sm:rounded-2xl border-l-4 border-l-[#D4AF37] border-y border-r border-black/5 hover:border-black/10 transition-all duration-300 relative shadow-[0_8px_30px_rgba(0,0,0,0.02)] ${
                    isHighlighted ? "ring-2 ring-[#D4AF37] animate-pulse" : ""
                  }`}
                >
                  <div className="flex justify-between items-start sm:items-center gap-3 mb-4 border-b border-black/5 pb-3.5">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/35 text-[#D4AF37] font-mono font-black text-[10px] sm:text-xs flex items-center justify-center shrink-0">
                        #{String(order.numericId).padStart(2, "0")}
                      </div>
                      <div className="text-left">
                        <p className="text-gray-900 font-extrabold text-[11px] sm:text-xs tracking-wider uppercase">Order Invoice</p>
                        <p className="text-[9px] sm:text-[10px] text-gray-400 font-semibold mt-0.5">{order._id.substring(order._id.length - 8).toUpperCase()}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end mt-1 sm:mt-0">
                      <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <Calendar size={9} className="text-[#D4AF37] sm:w-[10px] sm:h-[10px]" />
                        <span className="whitespace-nowrap">{formatDateTime(order.date)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="max-h-40 overflow-y-auto space-y-3 pr-1">
                    {order.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                      >
                        <div className="flex gap-2.5 sm:gap-3 items-center">
                          <img
                            src={item.image[0]}
                            alt={item.name}
                            className="w-9 h-9 sm:w-10 sm:h-10 object-cover rounded-lg border border-gray-100 shrink-0"
                          />
                          <div className="text-left">
                            <p className="font-extrabold text-[11px] sm:text-xs text-gray-900 leading-tight">
                              {item.name}
                            </p>
                            <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5 font-semibold">
                              Qty: {item.quantity} | Size: {item.size}
                            </p>
                          </div>
                        </div>
                        <div className="font-bold text-[11px] sm:text-xs text-gray-900 font-mono">
                          {currency}{item.price * item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6 mt-4 pt-4 border-t border-dashed border-black/10 text-xs sm:text-sm text-gray-600 text-left">
                    <div className="space-y-1.5 bg-white p-3 sm:p-0 sm:bg-transparent rounded-xl sm:rounded-none border sm:border-0 border-black/5 shadow-sm sm:shadow-none">
                      <p className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Specifications</p>
                      <p className="font-bold text-gray-800 text-xs">Total Products: {order.items.length}</p>
                      <p className="text-xs text-gray-600 font-semibold">
                        Payment: <span className={`font-black ${order.payment ? 'text-green-600' : 'text-amber-500'}`}>{order.payment ? "Paid" : "Pending"}</span> ({order.paymentMethod})
                      </p>
                    </div>
                    <div className="space-y-1.5 bg-white p-3 sm:p-0 sm:bg-transparent rounded-xl sm:rounded-none border sm:border-0 border-black/5 shadow-sm sm:shadow-none">
                      <p className="text-gray-400 font-bold uppercase tracking-wider text-[9px]">Dispatch Location</p>
                      <div className="flex items-start gap-1 text-gray-800 font-bold text-xs">
                        <MapPin size={12} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>{order.address.city}, {order.address.state || 'Himachal'}</span>
                      </div>
                      <p className="text-xs text-gray-500 font-semibold flex items-center gap-1">
                        <Clock size={11} className="text-[#D4AF37]" />
                        <span>ETD: {formatDateTime(new Date(new Date(order.date).getTime() + 30 * 60000))}</span>
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-2.5 bg-[#FAF9F6] sm:bg-transparent p-3 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-[#D4AF37]/20 shadow-sm sm:shadow-none">
                      <p className="text-gray-400 font-bold uppercase tracking-wider text-[9px] sm:text-right w-full">Pricing Summary</p>
                      <div className="w-full flex justify-between items-end sm:block sm:text-right space-y-0.5">
                        <div className="sm:hidden space-y-0.5">
                          <p className="text-[10px] text-gray-500">Subtotal: <span className="font-mono text-gray-800">{currency}{itemsTotal}</span></p>
                          <p className="text-[10px] text-gray-500">Delivery: <span className="font-mono text-gray-800">{currency}{deliveryCharge}</span></p>
                        </div>
                        <div className="hidden sm:block space-y-0.5">
                          <p className="text-xs text-gray-500">Subtotal: <span className="font-mono text-gray-800">{currency}{itemsTotal}</span></p>
                          <p className="text-xs text-gray-500">Delivery: <span className="font-mono text-gray-800">{currency}{deliveryCharge}</span></p>
                        </div>
                        <p className="text-sm font-black text-gray-900 font-serif">Total: <span className="font-mono text-[#D4AF37] font-bold">{currency}{totalPayable}</span></p>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-1 sm:justify-end w-full">
                        <span className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-extrabold rounded-full flex items-center gap-1 ${getStatusColor(order.status)}`}>
                          {getStatusBadge(order.status)} {order.status}
                        </span>
                        <AdvancedTimer orderDate={order.date} status={order.status} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <div className="w-full mt-8 overflow-x-auto">
              <div className="flex flex-wrap sm:flex-nowrap justify-center items-center gap-2 min-w-[300px] sm:gap-3 px-2 py-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className={`min-w-[40px] px-3 py-2 rounded-full text-sm font-semibold border transition ${
                    currentPage === 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed border-black/5"
                      : "bg-white text-gray-900 hover:bg-gray-100 border-black/5"
                  }`}
                >
                  ◀
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((page) => {
                    if (totalPages <= 5) return true;
                    if (
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1)
                    )
                      return true;
                    return false;
                  })
                  .map((page, index, array) => {
                    const isHidden = index > 0 && page - array[index - 1] > 1;
                    return (
                      <React.Fragment key={page}>
                        {isHidden && (
                          <span className="px-2 text-gray-400 font-bold">
                            ...
                          </span>
                        )}
                        <button
                          onClick={() => setCurrentPage(page)}
                          className={`min-w-[40px] px-3 py-2 rounded-full text-sm font-semibold border transition ${
                            currentPage === page
                              ? "bg-black text-white border-black"
                              : "bg-white text-gray-600 hover:bg-[#D4AF37]/10 border-black/5"
                          }`}
                        >
                          {page}
                        </button>
                      </React.Fragment>
                    );
                  })}
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className={`min-w-[40px] px-3 py-2 rounded-full text-sm font-semibold border transition ${
                    currentPage === totalPages
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed border-black/5"
                      : "bg-white text-gray-900 hover:bg-gray-100 border-black/5"
                  }`}
                >
                  ▶
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-center mt-8">
            <a
              href="https://wa.me/918988310115"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-widest font-black rounded-full hover:bg-[#128C7E] transition shadow-md border-none cursor-pointer"
            >
              💬 Chat with Customer Support
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default Orders;
