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
  Clock3,
  ArchiveX,
} from "lucide-react";

/* ─── Status helpers ─────────────────────────────── */
const STATUS_MAP = {
  "Order Placed": {
    icon: Package,
    color: "#6C9EFF",
    bg: "rgba(108,158,255,0.12)",
    label: "Order Placed",
  },
  Packing: {
    icon: ArchiveX,
    color: "#F4C430",
    bg: "rgba(244,196,48,0.12)",
    label: "Packing",
  },
  Shipped: {
    icon: Truck,
    color: "#A78BFA",
    bg: "rgba(167,139,250,0.12)",
    label: "Shipped",
  },
  "Out for delivery": {
    icon: MapPin,
    color: "#FB923C",
    bg: "rgba(251,146,60,0.12)",
    label: "Out for Delivery",
  },
  Delivered: {
    icon: CheckCircle2,
    color: "#4ADE80",
    bg: "rgba(74,222,128,0.12)",
    label: "Delivered",
  },
};

const getStatus = (status) =>
  STATUS_MAP[status] || {
    icon: Clock3,
    color: "#9CA3AF",
    bg: "rgba(156,163,175,0.12)",
    label: status,
  };

/* ─── Component ──────────────────────────────────── */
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
    try {
      const audio = new Audio("/ding.mp3");
      audio.play();
    } catch (_) {}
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

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        paddingBottom: "100px",
        fontFamily: "'Outfit', sans-serif",
      }}
    >
      {/* ── Page Header ── */}
      <div style={{ padding: "40px 20px 0", maxWidth: "800px", margin: "0 auto" }}>
        <p style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 800, letterSpacing: "4px", textTransform: "uppercase", marginBottom: "8px" }}>
          WOODKING RETAILERS
        </p>
        <h1 style={{ color: "#111", fontSize: "clamp(24px, 5vw, 34px)", fontWeight: 800, margin: 0, letterSpacing: "-0.5px", lineHeight: 1.1 }}>
          My Orders
        </h1>
        <p style={{ color: "#999", fontSize: "13px", marginTop: "8px", fontWeight: 400, lineHeight: 1.5 }}>
          Track your premium timber & plywood orders in real time.
        </p>
      </div>

      {/* ── Search Bar ── */}
      <div style={{ maxWidth: "800px", margin: "28px auto 0", padding: "0 20px" }}>
        <div style={{ position: "relative" }}>
          <Search
            size={16}
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#D4AF37",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder="Search by order ID, item name, or date..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            style={{
              width: "100%",
              paddingLeft: "44px",
              paddingRight: "20px",
              paddingTop: "13px",
              paddingBottom: "13px",
              borderRadius: "50px",
              border: "1px solid rgba(0,0,0,0.1)",
              background: "#f7f7f5",
              color: "#111",
              fontSize: "13px",
              outline: "none",
              boxSizing: "border-box",
              fontFamily: "'Outfit', sans-serif",
            }}
          />
        </div>
      </div>

      {/* ── States ── */}
      {loading ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 20px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "50%",
            border: "3px solid rgba(212,175,55,0.15)",
            borderTopColor: "#D4AF37",
            animation: "spin 0.8s linear infinite",
            marginBottom: "16px",
          }} />
          <p style={{ color: "#aaa", fontSize: "10px", fontWeight: 700, letterSpacing: "3px", textTransform: "uppercase" }}>
            Syncing Orders...
          </p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div style={{ maxWidth: "420px", margin: "48px auto", padding: "40px 24px", textAlign: "center", background: "#f7f7f5", borderRadius: "24px", border: "1px solid rgba(0,0,0,0.07)" }}>
          <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <PackageOpen size={28} color="#D4AF37" />
          </div>
          <h3 style={{ color: "#111", fontWeight: 800, fontSize: "16px", marginBottom: "8px" }}>No Orders Found</h3>
          <p style={{ color: "#888", fontSize: "12px", lineHeight: 1.7, marginBottom: "24px" }}>
            Your order history is empty. Explore our catalog of premium plywood, structural timber, and modular fittings.
          </p>
          <button
            onClick={() => navigate("/collection")}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 24px", background: "linear-gradient(135deg, #D4AF37, #B8962E)", color: "#000", fontWeight: 800, fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", border: "none", borderRadius: "50px", cursor: "pointer" }}
          >
            Explore Collection <ArrowRight size={13} />
          </button>
        </div>
      ) : (
        <>
          {/* ── Order Cards ── */}
          <div style={{ maxWidth: "800px", margin: "28px auto 0", padding: "0 20px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {paginatedOrders.map((order, index) => {
              const itemsTotal = order.items.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
              );
              const deliveryCharge =
                typeof order.deliveryCharge === "number"
                  ? order.deliveryCharge
                  : itemsTotal < 200 ? 30 : 0;
              const discount = order.discount || 0;
              const totalPayable = itemsTotal + deliveryCharge - discount;
              const isHighlighted = highlightedIds.includes(order._id);
              const s = getStatus(order.status);
              const StatusIcon = s.icon;

              return (
                <div
                  key={index}
                  style={{
                    background: isHighlighted
                      ? "rgba(212,175,55,0.06)"
                      : "#fafaf9",
                    borderRadius: "20px",
                    border: isHighlighted
                      ? "1px solid rgba(212,175,55,0.5)"
                      : "1px solid rgba(0,0,0,0.07)",
                    borderLeft: `3px solid ${s.color}`,
                    padding: "20px",
                    transition: "all 0.3s ease",
                    boxShadow: isHighlighted ? `0 0 30px rgba(212,175,55,0.08)` : "none",
                  }}
                >
                  {/* Card Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", paddingBottom: "12px", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "40px", height: "40px", borderRadius: "10px",
                        background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        color: "#D4AF37", fontWeight: 900, fontSize: "12px", fontFamily: "monospace",
                        flexShrink: 0,
                      }}>
                        #{String(order.numericId).padStart(2, "0")}
                      </div>
                      <div>
                        <p style={{ color: "#111", fontWeight: 800, fontSize: "13px", letterSpacing: "0.5px", margin: 0 }}>
                          Order Invoice
                        </p>
                        <p style={{ color: "#bbb", fontSize: "11px", fontWeight: 500, margin: "3px 0 0", fontFamily: "monospace", letterSpacing: "0.5px" }}>
                          #{order._id.substring(order._id.length - 10).toUpperCase()}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "#999", fontSize: "11px", fontWeight: 500 }}>
                      <Calendar size={12} color="#D4AF37" />
                      <span>{formatDate(order.date)}</span>
                    </div>
                  </div>

                  {/* Items List */}
                  <div style={{ maxHeight: "150px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", paddingRight: "2px" }}>
                    {order.items.map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                          <img
                            src={item.image[0]}
                            alt={item.name}
                            style={{ width: "44px", height: "44px", objectFit: "cover", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.07)", flexShrink: 0 }}
                          />
                          <div style={{ minWidth: 0 }}>
                            <p style={{ color: "#222", fontWeight: 700, fontSize: "13px", margin: 0, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                            <p style={{ color: "#999", fontSize: "11px", fontWeight: 500, margin: "3px 0 0" }}>
                              Qty: <strong style={{ color: "#555" }}>{item.quantity}</strong> &nbsp;·&nbsp; Size: <strong style={{ color: "#555" }}>{item.size}</strong>
                            </p>
                          </div>
                        </div>
                        <p style={{ color: "#111", fontWeight: 800, fontSize: "13px", fontFamily: "monospace", whiteSpace: "nowrap", flexShrink: 0 }}>
                          {currency}{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Footer Grid */}
                  <div style={{ marginTop: "12px", paddingTop: "10px", borderTop: "1px dashed rgba(0,0,0,0.08)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", alignItems: "start" }}>
                    {/* Col 1: Payment */}
                    <div>
                      <p style={{ color: "#bbb", fontWeight: 700, fontSize: "8px", letterSpacing: "1.5px", textTransform: "uppercase", margin: "0 0 3px" }}>Payment</p>
                      <p style={{ color: "#222", fontWeight: 700, fontSize: "11px", margin: "0 0 3px" }}>{order.paymentMethod}</p>
                      <span style={{
                        display: "inline-block",
                        padding: "1px 6px",
                        borderRadius: "50px",
                        fontSize: "9px",
                        fontWeight: 700,
                        background: order.payment ? "rgba(34,197,94,0.1)" : "rgba(249,115,22,0.1)",
                        color: order.payment ? "#16a34a" : "#ea580c",
                        border: order.payment ? "1px solid rgba(34,197,94,0.2)" : "1px solid rgba(249,115,22,0.2)",
                      }}>
                        {order.payment ? "Paid" : "Pending"}
                      </span>
                    </div>

                    {/* Col 2: Dispatch — center */}
                    <div style={{ textAlign: "center" }}>
                      <p style={{ color: "#bbb", fontWeight: 700, fontSize: "8px", letterSpacing: "1.5px", textTransform: "uppercase", margin: "0 0 3px" }}>Dispatch To</p>
                      <p style={{ color: "#222", fontWeight: 700, fontSize: "11px", margin: "0 0 2px", display: "flex", alignItems: "center", justifyContent: "center", gap: "3px" }}>
                        <MapPin size={10} color="#D4AF37" />
                        {order.address.city}
                      </p>
                      <p style={{ color: "#999", fontSize: "10px", margin: 0, fontWeight: 500 }}>{order.address.state || "Himachal Pradesh"}</p>
                    </div>

                    {/* Col 3: Total + Status — right */}
                    <div style={{ textAlign: "right" }}>
                      <p style={{ color: "#bbb", fontWeight: 700, fontSize: "8px", letterSpacing: "1.5px", textTransform: "uppercase", margin: "0 0 3px" }}>Total</p>
                      <p style={{ color: "#111", fontWeight: 900, fontSize: "14px", margin: "0 0 2px", fontFamily: "monospace", letterSpacing: "-0.5px" }}>
                        {currency}{totalPayable.toLocaleString()}
                      </p>
                      <p style={{ color: "#bbb", fontSize: "9px", margin: "0 0 6px" }}>
                        {order.items.length} item{order.items.length > 1 ? "s" : ""} · del {currency}{deliveryCharge}
                      </p>
                      <span style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "3px 9px",
                        borderRadius: "50px",
                        background: s.bg,
                        border: `1px solid ${s.color}44`,
                        color: s.color,
                        fontSize: "9px",
                        fontWeight: 800,
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                      }}>
                        <StatusIcon size={9} />
                        {s.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Pagination ── */}
          {totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", marginTop: "32px", padding: "0 20px" }}>
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "#f7f7f5",
                  color: currentPage === 1 ? "#ccc" : "#111",
                  cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <ChevronLeft size={16} />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => totalPages <= 5 || p === 1 || p === totalPages || (p >= currentPage - 1 && p <= currentPage + 1))
                .map((page, idx, arr) => (
                  <React.Fragment key={page}>
                    {idx > 0 && page - arr[idx - 1] > 1 && (
                      <span style={{ color: "#ccc", fontSize: "12px" }}>…</span>
                    )}
                    <button
                      onClick={() => setCurrentPage(page)}
                      style={{
                        minWidth: "36px", height: "36px", borderRadius: "50%",
                        border: currentPage === page ? "1px solid #D4AF37" : "1px solid rgba(0,0,0,0.1)",
                        background: currentPage === page ? "#D4AF37" : "#f7f7f5",
                        color: currentPage === page ? "#fff" : "#111",
                        fontWeight: 700, fontSize: "13px", cursor: "pointer",
                      }}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                ))}

              <button
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "#f7f7f5",
                  color: currentPage === totalPages ? "#ccc" : "#111",
                  cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* ── Chat with Support ── */}
          <div style={{ maxWidth: "800px", margin: "36px auto 0", padding: "0 20px" }}>
            <div style={{
              borderRadius: "20px",
              background: "#f7f7f5",
              border: "1px solid rgba(37,211,102,0.18)",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "14px",
              textAlign: "center",
            }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MessageCircle size={24} color="#25D366" />
              </div>
              <div>
                <p style={{ color: "#111", fontWeight: 800, fontSize: "14px", margin: "0 0 4px" }}>Need Help with Your Order?</p>
                <p style={{ color: "#888", fontSize: "11px", fontWeight: 500, margin: 0 }}>
                  Our support team is available on WhatsApp. Typical response time under 30 minutes.
                </p>
              </div>
              <a
                href="https://wa.me/918988310115"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 28px",
                  background: "linear-gradient(135deg, #25D366, #128C7E)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "11px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  borderRadius: "50px",
                  textDecoration: "none",
                  boxShadow: "0 8px 24px rgba(37,211,102,0.22)",
                  transition: "all 0.2s ease",
                }}
              >
                <MessageCircle size={14} />
                Chat with Support
              </a>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: #bbb !important; }
        input:focus { border-color: rgba(212,175,55,0.5) !important; box-shadow: 0 0 0 3px rgba(212,175,55,0.1) !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(212,175,55,0.3); border-radius: 2px; }
      `}</style>
    </div>
  );
};

export default Orders;
