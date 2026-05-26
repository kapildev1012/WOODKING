import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Loader2, Sparkles } from "lucide-react";
import React, { useState, useRef, useEffect, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const WOODKING_KB = [
  {
    keys: ["wood", "plywood", "board", "veneer", "timber", "cedar", "deodar"],
    title: "Premium Wood & Materials Sourcing",
    answer: "At WoodKing, our timber and wood products are hand-selected to withstand Himachal's unique alpine humidity and thermal shifts:\n\n• BWR & MR Plywood: Moisture-resistant and Boiling Water Resistant veneers, ideal for humid kitchens and mountain villas.\n• Deodar Cedar (Devdar): The absolute crown jewel of Himachali construction. Naturally rot-resistant, aromatic, and structurally sound for structural wood frames.\n• Veneers & Laminates: Premium high-gloss acrylic overlays and natural teakwood veneers for elite luxury cabinets.\n\nAll timber is ISI/BIS certified and harvested from certified sustainable forests."
  },
  {
    keys: ["tile", "marble", "granite", "stone", "floor"],
    title: "Luxury Tiles & Natural Stone",
    answer: "WoodKing brings the finest luxury tiling systems straight to your build site:\n\n• Imported Italian Marble: Pristine Carrara, Statuario, and Botticino slabs precision-cut for flooring and feature walls.\n• Large-Format Vitrified Tiles: High-durability slabs (up to 800x1600mm) that provide a seamless marble-like look.\n• Anti-Skid Mountain Tiles: Specialized slip-resistant tiles for bathrooms and heavy snow outdoor patios.\n• Kitchen Mosaics: Custom metallic, quartz, and luxury glass splashbacks."
  },
  {
    keys: ["kitchen", "modular", "cabinet", "drawer"],
    title: "Bespoke Modular Kitchens",
    answer: "We design and engineer bespoke luxury modular kitchens:\n\n• Core Carcasses: Built strictly with marine-grade 18mm BWR plywood (completely water and termite-proof).\n• Hardware: German soft-close hinges, tandem boxes, and custom lift-up systems (Blum & Hettich integration).\n• Finishes: Anti-scratch acrylics, natural wood veneers, or seamless luxury lacquered glass.\n• Countertops: Premium quartz or high-density black granite designed for high-heat active Indian cooking."
  },
  {
    keys: ["steel", "iron", "tmt", "rebar", "structure", "foundation", "seismic", "earthquake"],
    title: "Seismic Resiliency & Structural Engineering",
    answer: "Building in Zone IV & Zone V of Himachal Pradesh demands elite structural engineering:\n\n• High-Ductility Steel: We supply premium TMT Fe 500D and Fe 550D rebars, specifically certified for maximum seismic shock absorption.\n• Structural Girders: Pre-fabricated structural steel frames for premium modern glass-and-timber cabins.\n• Mountain Foundations: Multi-step reinforced pile and raft foundations optimized for sloped terrains and soil-stability."
  },
  {
    keys: ["cost", "price", "rate", "budget", "estimate", "calculator"],
    title: "Dynamic Structural Cost Engine",
    answer: "WoodKing operates with a highly predictable mathematical cost engine:\n\n• Built-up Area Formula: Plot Area × 0.7 (F.A.R. coverage factor) × Number of Floors.\n• Rate Tiers: Standard builder rate (₹1,400 to ₹1,800/sqft) to fully customized Ultra-Luxury Timber Villa builds (₹2,200 to ₹3,500/sqft).\n\nType in your plot size (e.g. '1200 sqft plot') and I will run an instant, customized math calculation for you!"
  },
  {
    keys: ["founder", "author", "management", "kapil", "ceo", "team"],
    title: "WoodKing Founders & Leadership",
    answer: "WoodKing was founded by Satish Kumar, a pioneer in modern mountain architectural systems in Himachal Pradesh. The brand was created with a singular mission: to eliminate the logistical challenges of hill-station home building by delivering a fully integrated supply and construction ecosystem."
  },
  {
    keys: ["contact", "phone", "number", "email", "address", "mandi", "location", "office"],
    title: "Contact & Head Office",
    answer: "You are welcome to visit our state-of-the-art materials experience showroom:\n\n• Headquarters Address: WoodKing Experience Center, NH-21, Mandi, Himachal Pradesh - 175001.\n• Phone Support: +91 89883 10115\n• Email Queries: satishfeb08@gmail.com\n• Timings: Monday to Saturday, 9:00 AM to 7:00 PM."
  },
  {
    keys: ["consult", "book", "meeting", "schedule", "surveyor", "survey"],
    title: "Site Consultation & Slope Siting",
    answer: "Before any construction, sloped mountain terrains require scientific slope-stability planning:\n\n• Slope Profiling: Multi-point electronic level tracking to define contour lines.\n• Soil Testing: Technical bore testing to define stable rock load-bearing depth.\n• Bespoke 3D Layouts: Initial architectural drafts showing how your villa fits naturally within the forest canopy.\n\nWould you like to book a complimentary site survey? Send us your location on WhatsApp to book!"
  }
];

export default function Chatbot() {
  const { backendUrl } = useContext(ShopContext);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome-message",
      role: "assistant",
      content: "Hello! नमस्ते! ਸਤ ਸ੍ਰੀ ਅਕਾਲ! 👋\n\nI am your **WoodKing Assistant**. Which language would you prefer to chat in?\n*(e.g., English, Hindi, Punjabi, etc.)*",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const generateReply = (userInput) => {
    const text = userInput.toLowerCase();
    
    // Check if it's a numeric calculation request
    const matches = text.match(/\b\d{3,5}\b/);
    if (matches && (text.includes("sqft") || text.includes("plot") || text.includes("area") || text.includes("size") || text.includes("cost") || text.includes("estimate") || text.includes("rate") || text.includes("calculate"))) {
      const area = parseInt(matches[0]);
      
      let floors = 2;
      const floorMatch = text.match(/\b([1-4])\b\s*(floor|storey|stories|level)/i);
      if (floorMatch) {
        floors = parseInt(floorMatch[1]);
      }
      
      const builtUp = Math.round(area * 0.7 * floors);
      const estMin = Math.round(builtUp * 1600);
      const estMax = Math.round(builtUp * 2400);
      
      return `### 📊 Cost Estimate for ${area} sqft plot (${floors} floors):\n\n- **Estimated Built-up Area**: ~${builtUp} sqft\n- **Standard Spec (₹1,600/sqft)**: ~₹${(estMin/100000).toFixed(2)} Lakhs\n- **Premium Spec (₹2,400/sqft)**: ~₹${(estMax/100000).toFixed(2)} Lakhs\n\n*Contact us on WhatsApp for a detailed structural quote.*`;
    }

    // Standard intent matching
    for (const kb of WOODKING_KB) {
      if (kb.keys.some(k => text.includes(k))) {
        return `### ${kb.title}\n\n${kb.answer}`;
      }
    }

    // Default conversational reply
    return `Hello! नमस्ते!\nI can help you in your preferred language.\n\n**Services:**\n1. Cost Estimations\n2. Materials Sourcing\n3. Engineering & Consultation\n\nWhich language would you like to use?`;
  };

  const handleSend = async (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
    };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const apiMessages = updatedMessages.map((m) => ({
        role: m.role,
        content: m.content
      }));

      const response = await axios.post(`${backendUrl}/api/chatbot/chat`, {
        messages: apiMessages
      });

      if (response.data && response.data.success) {
        const assistantMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: response.data.message,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const replyContent = generateReply(textToSend);
        const assistantMessage = {
          id: Math.random().toString(),
          role: "assistant",
          content: replyContent,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (error) {
      console.error("Chatbot Error:", error);
      const replyContent = generateReply(textToSend);
      const assistantMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: replyContent,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-8 sm:right-8 z-[9999] flex flex-col items-end gap-5">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-[calc(100vw-32px)] sm:w-[380px] bg-white rounded-[24px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col h-[calc(100vh-140px)] max-h-[540px] overflow-hidden border border-gray-100"
          >
            {/* 🌟 Premium Header */}
            <div className="bg-white p-5 flex justify-between items-center border-b border-gray-50 relative">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B3902C] flex items-center justify-center shadow-md relative">
                  <Sparkles size={18} className="text-white" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full shadow-sm" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-gray-900 text-[15px] leading-tight">
                    WoodKing AI
                  </h3>
                  <p className="text-[11px] text-gray-500 font-medium tracking-wide">
                    Powered by OpenAI
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors cursor-pointer border border-transparent"
              >
                <X size={16} />
              </button>
            </div>

            {/* 💬 Messages Container */}
            <div className="flex-grow p-5 overflow-y-auto bg-[#F9FAFB] flex flex-col gap-4 scrollbar-thin scrollbar-thumb-gray-200">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[85%] text-[13px] p-4 rounded-2xl leading-relaxed shadow-sm overflow-x-auto ${
                      m.role === "user"
                        ? "bg-black text-white rounded-tr-sm"
                        : "bg-white border border-gray-100 text-gray-800 rounded-tl-sm prose prose-sm prose-p:my-1 prose-ul:my-1 prose-li:my-0 prose-headings:mb-2 prose-headings:text-gray-900 prose-strong:text-black prose-a:text-[#D4AF37]"
                    }`}
                  >
                    {m.role === "user" ? (
                      <span className="whitespace-pre-wrap font-medium">{m.content}</span>
                    ) : (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {m.content}
                      </ReactMarkdown>
                    )}
                  </div>
                  {/* Subtle timestamp or label could go here */}
                </div>
              ))}
              
              {isLoading && (
                <div className="self-start flex items-center gap-2 text-gray-400 text-[11px] font-medium bg-white px-4 py-2.5 rounded-full border border-gray-100 shadow-sm">
                  <Loader2 size={12} className="animate-spin text-[#D4AF37]" /> AI is thinking...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* ✍️ Input Form Area */}
            <div className="p-4 bg-white border-t border-gray-50">
              <form onSubmit={handleSubmit} className="flex items-center bg-[#F3F4F6] border border-gray-200 rounded-full p-1.5 focus-within:ring-2 focus-within:ring-[#D4AF37]/30 focus-within:border-[#D4AF37] transition-all">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything..."
                  disabled={isLoading}
                  className="flex-grow bg-transparent px-4 py-2.5 text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-10 h-10 rounded-full bg-[#D4AF37] hover:bg-black flex items-center justify-center text-white transition-all shrink-0 disabled:opacity-30 disabled:hover:bg-[#D4AF37] cursor-pointer border-none shadow-md"
                >
                  <Send size={15} className="ml-1" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🚀 Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white shadow-[0_10px_25px_rgba(0,0,0,0.3)] cursor-pointer border-2 border-white/10 relative group"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[#D4AF37] opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all" />
        {isOpen ? <X size={26} /> : <MessageSquare size={26} />}
      </motion.button>
    </div>
  );
}
