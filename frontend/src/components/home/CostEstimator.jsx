import { motion, AnimatePresence } from "framer-motion";
import { Calculator, ChevronDown } from "lucide-react";
import React, { useState } from "react";

const constructionTypes = [
  { label: "Economy — ₹1,200/sqft", rate: 1200 },
  { label: "Standard — ₹1,600/sqft", rate: 1600 },
  { label: "Premium — ₹2,200/sqft", rate: 2200 },
  { label: "Luxury — ₹3,000/sqft", rate: 3000 },
];

const interiorOptions = [
  { label: "Basic — ₹400/sqft", rate: 400 },
  { label: "Standard — ₹700/sqft", rate: 700 },
  { label: "Premium — ₹1,100/sqft", rate: 1100 },
  { label: "Ultra Luxury — ₹1,800/sqft", rate: 1800 },
];

const floorOptions = [
  { label: "Ground Floor Only", value: 1 },
  { label: "G + 1", value: 2 },
  { label: "G + 3", value: 3 },
  { label: "G + 4", value: 4 },
];

function formatCurrency(amount) {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Crores`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakhs`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CostEstimator() {
  const [plotArea, setPlotArea] = useState("");
  const [floors, setFloors] = useState(1);
  const [constructionRate, setConstructionRate] = useState(1600);
  const [interiorRate, setInteriorRate] = useState(700);
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const area = parseFloat(plotArea);
    if (!area || area <= 0) return;

    const builtUp = area * 0.7 * floors;
    const constructionCost = builtUp * constructionRate;
    const interiorCost = builtUp * interiorRate;
    const totalCost = constructionCost + interiorCost;

    setResult({
      builtUp: Math.round(builtUp),
      totalCost: Math.round(totalCost),
      constructionCost: Math.round(constructionCost),
      interiorCost: Math.round(interiorCost),
      materials: {
        cement: Math.round(builtUp * 0.4),
        steel: Math.round(builtUp * 4),
        sand: Math.round(builtUp * 1.2),
        bricks: Math.round(builtUp * 8),
        tiles: Math.round(builtUp * 1.1),
      },
    });
  };

  return (
    <section className="bg-black border border-white/5 rounded-3xl text-white py-5 relative overflow-hidden my-1">
      {/* Background overlay / glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)]" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column — Info + Materials Table */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="uppercase tracking-[0.3em] text-xs font-bold text-[#D4AF37] mb-4 block">
              Smart Calculator
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">
              Material Cost Estimator
            </h2>
            <p className="text-white/60 font-sans leading-relaxed mb-4 max-w-lg text-sm md:text-base">
              Get an instant estimate for your construction project. Our
              calculator uses industry-standard rates for Himachal Pradesh to
              give you a realistic budget breakdown.
            </p>
            <p className="text-white/40 font-sans leading-relaxed mb-10 max-w-lg text-xs">
              Note: These are approximate estimates based on terrain variables. Actual costs may vary based
              on location, elevation, and design selections. Contact our advisory for detailed quotes.
            </p>

            {/* Materials Breakdown Table */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="font-serif text-2xl text-[#D4AF37] mb-6">
                    Estimated Material Quantities
                  </h3>
                  <div className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] backdrop-blur-md">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-white/[0.05]">
                          <th className="text-left p-4 text-white/80 uppercase tracking-wider text-xs">
                            Material
                          </th>
                          <th className="text-right p-4 text-white/80 uppercase tracking-wider text-xs">
                            Quantity
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            name: "Cement",
                            qty: result.materials.cement,
                            unit: "bags",
                          },
                          {
                            name: "Steel",
                            qty: result.materials.steel,
                            unit: "kg",
                          },
                          {
                            name: "Sand",
                            qty: result.materials.sand,
                            unit: "cu.ft",
                          },
                          {
                            name: "Bricks",
                            qty: result.materials.bricks,
                            unit: "units",
                          },
                          {
                            name: "Tiles",
                            qty: result.materials.tiles,
                            unit: "sqft",
                          },
                        ].map((item, idx) => (
                          <motion.tr
                            key={item.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="border-t border-white/5 hover:bg-white/[0.03] transition-colors"
                          >
                            <td className="p-4 text-white/95">{item.name}</td>
                            <td className="p-4 text-right text-[#D4AF37] font-mono">
                              {item.qty.toLocaleString("en-IN")} {item.unit}
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">
                        Built-up Area
                      </p>
                      <p className="text-lg font-serif text-[#D4AF37]">
                        {result.builtUp.toLocaleString("en-IN")} sqft
                      </p>
                    </div>
                    <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4">
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">
                        Construction
                      </p>
                      <p className="text-lg font-serif text-[#D4AF37]">
                        {formatCurrency(result.constructionCost)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right Column — Calculator Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="border border-white/10 rounded-2xl p-8 bg-white/[0.05] backdrop-blur-xl shadow-[0_8px_32px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-white">Calculate Your Budget</h3>
                  <p className="text-xs text-white/45">
                    Instant structural estimate in seconds
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Plot Area */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2">
                    Plot Area (sq.ft.)
                  </label>
                  <input
                    type="number"
                    value={plotArea}
                    onChange={(e) => setPlotArea(e.target.value)}
                    placeholder="e.g. 1200"
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/20 focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm"
                  />
                </div>

                {/* Number of Floors */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2">
                    Number of Floors
                  </label>
                  <div className="relative">
                    <select
                      value={floors}
                      onChange={(e) => setFloors(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm appearance-none cursor-pointer"
                    >
                      {floorOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                    />
                  </div>
                </div>

                {/* Construction Type */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2">
                    Construction Type
                  </label>
                  <div className="relative">
                    <select
                      value={constructionRate}
                      onChange={(e) =>
                        setConstructionRate(Number(e.target.value))
                      }
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm appearance-none cursor-pointer"
                    >
                      {constructionTypes.map((opt) => (
                        <option key={opt.rate} value={opt.rate}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                    />
                  </div>
                </div>

                {/* Interior Package */}
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-white/60 mb-2">
                    Interior Package
                  </label>
                  <div className="relative">
                    <select
                      value={interiorRate}
                      onChange={(e) => setInteriorRate(Number(e.target.value))}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-[#D4AF37]/60 transition-colors text-sm appearance-none cursor-pointer"
                    >
                      {interiorOptions.map((opt) => (
                        <option key={opt.rate} value={opt.rate}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
                    />
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={handleCalculate}
                  className="w-full bg-[#D4AF37] text-black py-4 rounded-xl uppercase text-sm font-bold tracking-wider hover:bg-[#E5C158] transition-colors hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] active:scale-[0.98] rounded-full"
                >
                  Calculate Estimate
                </button>
              </div>

              {/* Result Display */}
              <AnimatePresence>
                {result && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-8 pt-8 border-t border-white/10">
                      <p className="text-[10px] uppercase tracking-wider text-white/40 mb-2">
                        Estimated Total Cost
                      </p>
                      <p className="text-3xl md:text-4xl font-serif text-[#D4AF37] mb-2">
                        {formatCurrency(result.totalCost)}
                      </p>
                      <p className="text-xs text-white/45 leading-relaxed">
                        Construction: {formatCurrency(result.constructionCost)} +
                        Interior: {formatCurrency(result.interiorCost)}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
