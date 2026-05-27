import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import RelatedProducts from "../components/RelatedProducts";
import { ShopContext } from "../context/ShopContext";



// Dynamic Category Assets Registry for WoodKing departments
const CATEGORY_ASSETS = {
  "Lumber & Timber": {
    overviews: [
      "This premium grade lumber is meticulously harvested from sustainably managed commercial forests, kiln-dried to perfection to achieve optimal structural load capacity and beautiful clear grains.",
      "An exceptional choice for custom cabinet makers, high-end carpentry, and heavy-duty structural frames. Features rich density, high rot resistance, and stable moisture grading.",
      "Engineered to withstand heavy structural demands, our select-grade mill-direct timber exhibits dense growth rings and exceptional dimensional stability.",
      "Ideal for structural joinery, architectural paneling, and visual wooden highlights. Carefully selected at the mill to assure minimal knots and clear structural strength."
    ],
    qualityQuotes: [
      "WoodKing Premium Select Grade is strictly inspected for structural resilience, featuring beautiful natural grains and seasoned density perfect for premium structural or interior design builds.",
      "Mill-direct select timber: Hand-chosen for minimal knots and clear sapwood lines. Crafted for heirloom durability in architectural projects.",
      "Tested for structural density and seasoned with precision. A grade designed for builders who refuse to compromise on strength or aesthetic character.",
      "Mill-verified grain alignment: Ensures maximum resistance to shear forces and optimal weight-bearing characteristics in residential frameworks."
    ],
    specs: [
      {
        "Moisture Content": "11% - 13% (Kiln-Dried)",
        "Density Grade": "Medium-High Hardwood",
        "Heartwood Ratio": "> 85%",
        "Grain Pattern": "Straight / Clear Flat Sawn"
      },
      {
        "Moisture Content": "9% - 12% (Kiln-Dried)",
        "Density Grade": "High-Density Hardwood",
        "Surface Finish": "Planed S4S (Smooth 4 Sides)",
        "Durability Class": "Class I (High Resistance)"
      },
      {
        "Seasoning Method": "Dehumidification Dry",
        "Structural Rating": "F17 Structural Grade",
        "Elasticity Modulus": "14,500 MPa",
        "Fungal Resistance": "Excellent (Treatable)"
      },
      {
        "Growth Rings": "Uniform / Slow Grown",
        "Knot Allowance": "Sound / Minimal knots (< 5%)",
        "Milling Finish": "Rough Sawn / Dressed Available",
        "Flame Spread Index": "Class II Fire Rated"
      }
    ],
    logistics: [
      {
        titleA: "Controlled Kiln Dehumidification",
        textA: "Every batch is seasoned through a state-of-the-art slow dehumidification cycle running 72–120 hours at 58°C. Moisture is dropped safely from green levels to a stable 11–13%, eliminating internal stress fractures, surface splits, and long-term warping under structural load.",
        titleB: "Custom Band-Saw Precision Sizing",
        textB: "Our sawmill is equipped with advanced hydraulic band-saws calibrated to ±1mm accuracy. Upon request via your order ID, our mill team performs custom cross-cuts, rip-cuts, or length-specific dimensioning before dispatch — saving your site crew hours of preparation time."
      },
      {
        titleA: "FSC-Certified Sustainable Harvest Chain",
        textA: "All timber is sourced exclusively from FSC and PEFC dual-certified forests across Himachal Pradesh and Uttarakhand. A full chain-of-custody traceability document is available upon request, verifying responsible harvest, fair trade labour compliance, and no illegal deforestation.",
        titleB: "Flatbed Heavy Freight with Crane Off-Load",
        textB: "Heavy beams, long structural logs, and wide slab orders are shipped via our dedicated regional flatbed logistics network using crane-equipped commercial vehicles. Delivery windows are coordinated with your site manager at least 24 hours in advance to align with crane rental schedules."
      },
      {
        titleA: "Industrial Thickness Planing — Pre-Finished",
        textA: "All standard shipments are pre-planed on four sides (S4S) using industrial belt planers before packing. This eliminates the need for on-site dressing and ensures consistent thickness across all pieces. Rough sawn options are available upon request for projects requiring site-specific finishing.",
        titleB: "Heavy-Duty Weatherproof Transit Wrap",
        textB: "Each timber parcel is tightly bound in 200-micron UV-resistant polyethylene weatherproof sheets, then strapped to hardwood pallet bases using ratchet bindings. This dual-layer protection system prevents moisture ingress, road dust contamination, and surface abrasion throughout the entire transport journey."
      }
    ]
  },
  "Structural Materials": {
    overviews: [
      "Engineered for extreme civil durability, this structural building material provides outstanding structural strength, meeting and exceeding all residential and industrial building standards.",
      "Designed to resist environmental wear and deliver robust structural reinforcement. Optimal raw material composition ensures perfect binding and tensile load performance.",
      "Heavy-duty structural building elements processed in advanced industrial kilns. Offers supreme moisture shielding, high density, and superior compressive load tolerance."
    ],
    qualityQuotes: [
      "Tested under high compressive limits, this building material offers reliable reinforcement for load-bearing structures and foundation elements.",
      "Fitted with extreme weathering barriers to ensure consistent resistance against corrosion and load fatigue over several decades of usage.",
      "Manufactured with clean eco-safe aggregates and raw components, maintaining balanced elasticity and supreme density standards."
    ],
    specs: [
      {
        "Material Grade": "Grade A-500 Premium",
        "Fire Resistance": "Class A1 Rating",
        "Eco Certification": "ISO 14001 Compliant",
        "Moisture Absorption": "< 4.5%"
      },
      {
        "Durability Rating": "Heavy Commercial",
        "Safety Standard": "IS 1237 Compliant",
        "Compression Strength": "45 N/mm²",
        "Thermal Conductivity": "Low"
      }
    ],
    logistics: [
      {
        titleA: "Bulk Cargo Reinforced Pallet Wrapping",
        textA: "All structural slabs, blocks, and heavy building supplies are loaded onto reinforced hardwood Euro-pallets, then fully encased in industrial-grade heavy shrink wrap with a minimum 300-micron thickness. Steel corner guards and anti-slip pallet pads are added to prevent load shifting during transit.",
        titleB: "Hydraulic Tailgate Flatbed Fleet Delivery",
        textB: "Our dedicated commercial fleet features hydraulic tail-lift flatbed vehicles for all heavy structural deliveries. The tailgate mechanism allows safe ground-level off-loading without the need for site cranes on standard orders, drastically reducing off-load time and equipment costs."
      },
      {
        titleA: "Climate-Controlled Dry Storage Pre-Dispatch",
        textA: "All structural materials are held in climate-monitored covered warehouses with active dehumidification systems prior to shipment. Humidity levels are maintained between 40–55% RH to prevent any moisture absorption, surface efflorescence, or chemical degradation before the materials reach your site.",
        titleB: "Direct Site Delivery with Contractor Coordination",
        textB: "Our logistics operations team maintains active contact with your designated site contractor or engineer throughout the delivery process. Exact delivery windows are confirmed 24 hours in advance, accounting for site access routes, crane availability, and off-loading team scheduling to minimise delays."
      }
    ]
  },
  "Interior Finishes": {
    overviews: [
      "Elevate your spaces with architectural-grade finishes designed for high-end luxury interiors. Combines superior surface resistance with premium material durability.",
      "Crafted to deliver a flawless, high-end modern aesthetic while ensuring long-term wear resistance. Perfectly suited for commercial or premium residential spacing.",
      "A stunning collection of finishes utilizing high-grade non-toxic raw components. Features easy maintenance, scratch resistance, and an elegant luxury feel."
    ],
    qualityQuotes: [
      "Designed with highly refined decorative aesthetics, seamlessly blending visual warmth with industrial-grade surface durability.",
      "Environmentally tested for indoor air quality compliance, featuring zero toxic paint chemicals and long-term grain retention.",
      "Engineered for heavy-traffic interior spaces, offering superior scratch resistance and a rich texture that requires minimal upkeep."
    ],
    specs: [
      {
        "Surface Grade": "Architectural Select",
        "Scrub Resistance": "Class 1 (High Durability)",
        "VOC Emission Level": "Zero VOC / Indoor Certified",
        "Stain Resistance": "Highly Resistant (A+ rated)"
      },
      {
        "Impact Strength": "High Structural Rating",
        "Surface Hardness": "8H Scratch Resistant",
        "Eco Seal": "FSC & GREENGUARD Gold",
        "Flame Rating": "Class A Fire Retardant"
      }
    ],
    logistics: [
      {
        titleA: "Multi-Layer Protective Finish Wrapping",
        textA: "All finish slabs, veneers, and decorative panels are individually encased in two layers of micro-cellular foam padding (25mm), then overwrapped in anti-static polyethylene film. Edge protectors made from moulded high-density polyethylene are applied to all four corners, preventing micro-chipping or surface scuffing during sortation, loading, and transit.",
        titleB: "Climate-Sealed Cargo Van Transport",
        textB: "Sensitive veneer-faced panels and glued architectural finishes are shipped exclusively in sealed climate-controlled cargo vans that actively maintain interior humidity between 45–55% RH and temperature below 28°C. This prevents veneer delamination, glue line failure, and surface crazing caused by sudden moisture fluctuations during road transport."
      },
      {
        titleA: "Custom Pre-Cut Templates — Precision Mill Sizing",
        textA: "We offer a bespoke precision pre-cutting service where wall panels, trim boards, and finish cladding pieces are CNC-machined to your provided specifications before dispatch. Our mill team processes your layout drawings and cuts to ±0.5mm accuracy, dramatically reducing site fabrication time and wastage from field cutting errors.",
        titleB: "White-Glove Indoor Room Delivery",
        textB: "Our specialist architectural materials drivers are trained in interior handling protocols. Deliveries of delicate finish cargos include blanket-wrapped transit dollies, elevator-compliant packaging dimensions, and direct placement into designated interior rooms — ensuring zero surface damage from building entry to final installation position."
      }
    ]
  },
  "Doors & Windows": {
    overviews: [
      "Engineered solid-core architectural structures providing superior security, thermal efficiency, and acoustic isolation for demanding modern spaces.",
      "Featuring high-density timber cores and weather-sealed frames, this assembly guarantees lifetime structural alignment and quiet acoustics.",
      "Premium mill-crafted door and window fittings designed to withstand heavy cyclic usage while presenting an elegant visual highlight."
    ],
    qualityQuotes: [
      "Solid lumber cores seasoned and wrapped in premium structural veneers, offering extreme resistance to bowing or alignment warp.",
      "Acoustically insulated and thermally balanced, providing quiet separation and exceptional climate shield efficiency.",
      "Mill-tested for cyclic durability up to 200,000 operations, ensuring clean and quiet glide movements forever."
    ],
    specs: [
      {
        "Insulation Rating": "STC 35 (Acoustic Grade)",
        "Frame Hardness": "Solid Seasoned Hardwood",
        "Weather Sealing": "Triple-EPDM Gaskets",
        "Core Core density": "680 kg/m³ (Heavy Duty)"
      },
      {
        "Wind Load Rating": "Class 4 Structural Peak",
        "Core Composition": "Solid Core Timber Blockboard",
        "Hardware Boring": "Pre-Bored for Standard Locks",
        "Thermal resistance": "U-Value 1.4 W/m²K"
      }
    ],
    logistics: [
      {
        titleA: "Reinforced Structural Corner Guards — Full-Frame Protection",
        textA: "All door and window assemblies are shipped with heavy-duty injection-moulded corner guards on all eight structural corners, supplemented by full-frame protective foam wrapping. Glass panels receive individual tempered glass stickers and separate packing compartments within the crate to completely eliminate contact stress between units during road vibration.",
        titleB: "Vertical Rack Stabilization Transport System",
        textB: "Doors and pre-hung frames are transported exclusively in purpose-built vertical stabilization rack trucks that keep each unit upright at an engineered 5-degree lean angle. This prevents sash warp, glass seal failure, and frame joint stress that commonly occur when these products are laid horizontally on standard flatbeds."
      },
      {
        titleA: "Factory Pre-Hanging & Hinge Mortising Service",
        textA: "Available as an optional upgrade, our mill team can pre-hang your door in its supplied frame with factory-mortised hinge pockets, strike plate recesses, and hardware bore-outs completed to architect specifications. This service reduces on-site installation from a full day's work to under two hours, while guaranteeing factory-precision alignment that field hanging cannot consistently achieve.",
        titleB: "Oversized Structural Frame Crane Offloading Support",
        textB: "For orders involving oversized glazed structural frames, grand entrance doors, or architectural sliding systems exceeding 80kg per unit, our logistics team pre-arranges dedicated crane offloading support at your site. A logistics coordinator liaises directly with your structural engineer or site foreman to confirm safe lifting points and placement coordinates before the vehicle arrives."
      }
    ]
  },
  "Plumbing & Electrical": {
    overviews: [
      "Professional-grade civil engineering components engineered with high chemical resistance and outstanding mechanical tolerances.",
      "Featuring high-purity conductor elements and pressure-tested PVC resins, these products guarantee absolute safety under high load.",
      "Designed for extreme durability in heavy commercial environments. Resists heat, chemical corrosion, and heavy physical impacts."
    ],
    qualityQuotes: [
      "Manufactured using pure raw materials to eliminate structural micro-fractures or insulation leaks under peak loads.",
      "Certified to international safety standards, delivering outstanding fire-retardant performance and physical resilience.",
      "Mill-tested for consistent flow capacity or conductor conductivity under ambient and heavy heat conditions."
    ],
    specs: [
      {
        "Voltage Tolerance": "1100V Conductor Rated",
        "Pressure Rating": "PN16 Structural Grade",
        "Compliance Standard": "IS 694 & IS 4985 Certified",
        "Flame Retardance": "FR-LSH (Low Smoke/Halogen)"
      },
      {
        "Tensile Limit": "High Impact Resins",
        "Chemical Guard": "100% Acid & Alkali Proof",
        "Safety Seal": "CE & BIS Certified",
        "Heat Threshold": "Up to 90°C Safe Working"
      }
    ],
    logistics: [
      {
        titleA: "High-Capacity Hexagonal Reel Coiling System",
        textA: "All electrical cables and flexible conduits are wound onto heavy-duty hexagonal polypropylene reels using automated spooling equipment that maintains consistent tension and prevents core deformation. Each reel is sealed in weatherproof UV-resistant polyethylene shrink film and labelled with conductor gauge, insulation class, and batch certification number for immediate verification on site.",
        titleB: "Stackable Steel Logistics Cage Transit",
        textB: "All rigid pipes, fittings, junction boxes, and panel components are loaded into custom-welded steel logistics cages with internal foam divider grids. The cage design is fully stackable (up to 3 layers), enabling efficient pallet truck movement at the distribution hub. Every cage is sealed with a numbered tamper-evident tag, and the manifest is photographed before departure for dispatch verification."
      },
      {
        titleA: "Vacuum-Sealed Double-Wall Moisture Barrier Packaging",
        textA: "All electronic components, sensitive switchgear, and precision fittings are individually vacuum-sealed in anti-static laminate pouches, then placed inside double-wall corrugated boxes with 50mm silica gel desiccant packs. This packaging system maintains an internal relative humidity below 30% even during extended outdoor yard storage or monsoon-season transport conditions.",
        titleB: "Regional Mill Express Dispatch — Priority Routing",
        textB: "Our strategic warehouse network across North India enables same-region bulk orders to be fulfilled and dispatched within one business day of payment confirmation. Priority dispatch routing avoids major freight bottlenecks and ensures your materials reach your distribution hub or project site in the shortest possible transit window, with real-time GPS tracking available on request."
      }
    ]
  },
  "Hardware & Tools": {
    overviews: [
      "Industrial-strength hardware elements forged from high-purity alloys, engineered for lifetime wear resilience and accurate tolerances.",
      "Crafted with robust anti-rust surface treatments and drop-forged steel cores, these tools deliver maximum leverage and exact accuracy.",
      "Premium architectural fittings presenting exceptional mechanical response, micro-polished finishes, and elite security ratings."
    ],
    qualityQuotes: [
      "Finished with advanced physical vapor deposition (PVD) gold coatings to resist corrosion and micro-abrasion.",
      "Drop-forged for high structural strength, maintaining exact leverage tolerances under heavy torque loads.",
      "Cycles-tested to ensure continuous structural support in demanding high-frequency architectural layouts."
    ],
    specs: [
      {
        "Base Metal": "SUS304 Premium Stainless Steel",
        "Cycle Threshold": "500,000 Cycles Tested",
        "Tensile Resistance": "High Torque Tolerance",
        "Corrosion Shield": "Grade 4 Satin Finish"
      },
      {
        "Surface Coating": "Anti-Tarnish PVD Finish",
        "Security Rating": "Grade 1 Commercial Peak",
        "Tolerances Grade": "Precision Machined ±0.05mm",
        "Flame Tolerance": "3-Hour Fire Rated"
      }
    ],
    logistics: [
      {
        titleA: "Anti-Scratch Individual Foam & Felt Nest Packaging",
        textA: "Every metal fixture, hinge set, locking mechanism, and precision fitting is individually nested in die-cut anti-friction closed-cell foam, then wrapped in a soft non-woven felt cover before being placed in its retail box. This two-stage wrapping system ensures that PVD-coated and mirror-polished surfaces arrive completely free of contact marks, micro-abrasions, or packaging imprints — regardless of transit duration.",
        titleB: "Secure GPS-Logged Steel Container Dispatch",
        textB: "High-value architectural hardware, smart lock systems, and precision mechanical components are consolidated into tamper-evident steel security container crates with internal foam block moulds. Each container is GPS-logged from departure, and a digital dispatch manifest including product serial numbers and batch codes is shared with the client's procurement team at the point of vehicle departure."
      },
      {
        titleA: "Factory Pre-Assembled & Template-Supplied Units",
        textA: "All hardware sets are supplied fully pre-assembled where applicable, with factory-torqued fasteners, pre-lubricated mechanisms, and tested operation confirmed at the quality check stage. Each unit ships with a laser-printed installation template card, pre-drilled jig guide, and a full set of mounting screws matched to the base material specification — ensuring right-first-time installation by site carpenters without additional tooling.",
        titleB: "Priority Express Direct-to-Site Freight",
        textB: "All sealed hardware orders are flagged on our priority express dispatch network and handled by vetted last-mile partners trained in architectural goods delivery. Packages arrive sealed, double-checked against the order manifest, and with a digital proof-of-delivery photograph shared directly from the driver's terminal — providing full accountability from depot to installation point."
      }
    ]
  },
  "Default": {
    overviews: [
      "WoodKing Premium architectural product crafted using high-grade sustainably sourced raw elements, delivering excellent strength-to-weight performance and elegant luxury aesthetics.",
      "An exceptional modern solution tailored for elite construction and interior design layouts. Carefully seasoned to ensure dimensional stability and durable reliability.",
      "Hand-inspected at our central mills to verify dimensional correctness, structural integrity, and clean surface finishes for premium residential finishes."
    ],
    qualityQuotes: [
      "Tested and verified to exceed general building grade guidelines, promising premium longevity and superb material efficiency.",
      "WoodKing Premium Direct ensures maximum aesthetic appeal, robust structural response, and ease of custom milling on site.",
      "Crafted under state-of-the-art environmental guidelines, combining natural premium character with highly reliable civil engineering strength."
    ],
    specs: [
      {
        "Material Quality": "Premium Direct Sourced",
        "Inspection Standard": "WoodKing Mill Certified",
        "Sustenance Rating": "Eco-Friendly Material",
        "Surface Grade": "Select Smooth"
      },
      {
        "Durability Class": "Class II High Durability",
        "Milling Finish": "Dressed & Trimmed S4S",
        "Moisture Control": "Kiln Seasoned (< 15%)",
        "Quality Seal": "Mill Direct Authenticated"
      }
    ],
    logistics: [
      {
        titleA: "Heavy-Duty Shock-Protection Transit Wrapping",
        textA: "All WoodKing products are wrapped in a dual-layer protective system: a 30mm closed-cell polyethylene foam inner layer absorbs road vibration and impact shock, while a 200-micron LDPE moisture barrier outer wrap prevents rain ingress and humidity absorption throughout transit. Products are then strapped to hardwood base pallets using ratchet tie-downs rated at 2,000 kg breaking load.",
        titleB: "Regional Direct Freight with Live Tracking",
        textB: "Dispatched directly from our Hamirpur mill via a dedicated North India regional freight network, your order travels on vetted carrier vehicles with real-time GPS tracking. A dispatch notification with vehicle details and estimated arrival window is sent to your registered contact number at the point of loading departure."
      },
      {
        titleA: "Kiln-Seasoned & Installation-Ready Dispatch",
        textA: "Every unit is kiln-seasoned under controlled dehumidification conditions and held at the mill for a minimum 7-day equilibration period before dispatch. This ensures the material has fully stabilized to regional ambient moisture levels and will not exhibit post-installation movement, surface checking, or dimensional shift during its service life.",
        titleB: "Custom Mill Sizing & Volume Specification Service",
        textB: "WoodKing offers a comprehensive custom specification service for bulk and project orders. Simply provide your cut list, dimensional drawings, or architectural specifications to our direct mill hotline or via your order support portal. Our mill team will review, confirm feasibility, and provide a production timeline — ensuring your materials arrive dimensioned exactly to your design requirements without any on-site rework."
      }
    ]
  }
};

// Deterministic category asset resolver based on unique product IDs
const getCategoryAsset = (category, productId, assetType) => {
  let key = "Default";
  if (category && CATEGORY_ASSETS[category]) {
    key = category;
  } else if (category) {
    const matchedKey = Object.keys(CATEGORY_ASSETS).find(k => 
      k.toLowerCase().includes(category.toLowerCase()) || 
      category.toLowerCase().includes(k.toLowerCase())
    );
    if (matchedKey) key = matchedKey;
  }

  const assets = CATEGORY_ASSETS[key][assetType];
  if (!assets || assets.length === 0) {
    return CATEGORY_ASSETS["Default"][assetType][0];
  }

  // Consistent string hashing based on unique MongoDB product ID
  let hash = 0;
  const idStr = productId || "";
  for (let i = 0; i < idStr.length; i++) {
    hash = idStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx = Math.abs(hash) % assets.length;
  return assets[idx];
};

const Product = () => {
  const { productId } = useParams();
  const {
    products,
    currency,
    addToCart,
    updateQuantity,
    wishlist,
    addToWishlist,
    removeFromWishlist,
    cartItems,
  } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [copyTooltip, setCopyTooltip] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");



  useEffect(() => {
    const found = products.find((item) => item._id === productId);
    if (found) {
      setProductData(found);
      setSelectedImage(found.image[0]);
      if (found.sizes.length === 1) {
        setSelectedSize(found.sizes[0]);
      }
    }
  }, [productId, products]);

  // ✅ Load quantity from cart if size changes
  useEffect(() => {
    if (!productData || !selectedSize) return;

    const cartQty =
      productData._id in cartItems && cartItems[productData._id][selectedSize]
        ? cartItems[productData._id][selectedSize]
        : 0;

    setQuantity(cartQty || 1);
  }, [selectedSize, cartItems, productData]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [productId]);

  if (!productData) return null;

  const isWishlisted = wishlist.includes(productId);
  const originalPrice = Math.round(productData.price / 0.8);

  // Resolve deterministic randomized category-specific assets
  const overviewText = getCategoryAsset(productData.category, productData._id, "overviews");
  const qualityQuote = getCategoryAsset(productData.category, productData._id, "qualityQuotes");
  const dynamicSpecs = getCategoryAsset(productData.category, productData._id, "specs");
  const dynamicLogistics = getCategoryAsset(productData.category, productData._id, "logistics");

  const toggleWishlist = () => {
    isWishlisted ? removeFromWishlist(productId) : addToWishlist(productId);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopyTooltip(true);
    setTimeout(() => setCopyTooltip(false), 2000);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size", { autoClose: 1500 });
      return;
    }

    addToCart(productData._id, selectedSize, quantity);
  };

  return (
    <div className="pt-12 pb-4 sm:pt-16 sm:pb-6 md:pt-20 md:pb-8 lg:pt-24 lg:pb-10 px-4 sm:px-6 md:px-8 lg:px-10 bg-white text-gray-800 max-w-screen-xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Image Gallery */}
        <div className="flex flex-col flex-[1.2] gap-4">
          <div className="flex-1 flex justify-center items-center">
            <img
              src={selectedImage}
              alt="Selected"
              className="w-full max-w-[300px] sm:max-w-md md:max-w-xl lg:max-w-2xl rounded-2xl shadow-2xl object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="flex flex-row justify-center gap-3 overflow-x-auto max-h-[120px] py-2">
            {productData.image.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                onClick={() => setSelectedImage(img)}
                className="w-16 h-20 sm:w-20 sm:h-24 object-cover border rounded cursor-pointer hover:shadow-md flex-shrink-0 transition-transform duration-300 hover:scale-105"
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex-1 space-y-6 text-sm sm:text-base">
          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-gray-900 leading-snug tracking-tight">
              {productData.name}{" "}
              {productData.bestseller && (
                <span className="bg-amber-100 text-amber-800 px-3 py-0.5 rounded-full text-xs font-semibold inline-block align-middle ml-2">
                  ⭐ Bestseller
                </span>
              )}
            </h1>
            <div className="flex items-center gap-2">
              <span className="relative inline-flex">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-65 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <p className="text-sm text-green-600 font-medium">
                Live Stock – Mill Direct Premium Timber
              </p>
            </div>
          </div>

          {/* Price Section */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 font-number">
              {currency}
              {productData.price}
              <span className="ml-3 text-gray-400 line-through text-base font-normal font-number">
                {currency}
                {originalPrice}
              </span>
            </div>
            <span className="bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full font-number">
              20% OFF
            </span>
          </div>

          {/* Size Selector */}
          {productData.sizes.length > 0 && (
            <div className="space-y-2">
              <p className="font-medium text-gray-800 text-sm">Select Size / Dimension</p>
              <div className="flex flex-wrap gap-2">
                {productData.sizes.map((size, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-2 border rounded-full text-xs uppercase tracking-wider transition-all duration-200 font-number ${
                      selectedSize === size
                        ? "border-[#D4AF37] bg-amber-50 text-[#c59b27] font-bold"
                        : "border-gray-200 text-gray-700 bg-gray-50 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 text-sm">
            <span className="font-medium text-gray-800">Quantity:</span>
            <div className="flex items-center border border-gray-200 rounded-full overflow-hidden bg-gray-50">
              <button
                onClick={() => {
                  const newQty = Math.max(1, quantity - 1);
                  setQuantity(newQty);
                  if (selectedSize) {
                    updateQuantity(productData._id, selectedSize, newQty);
                  }
                }}
                className="px-3.5 py-1.5 text-lg font-semibold hover:bg-gray-100 transition text-gray-600"
              >
                –
              </button>
              <div className="px-4 font-bold text-gray-800 font-number">{quantity}</div>
              <button
                onClick={() => {
                  const newQty = quantity + 1;
                  setQuantity(newQty);
                  if (selectedSize) {
                    updateQuantity(productData._id, selectedSize, newQty);
                  }
                }}
                className="px-3.5 py-1.5 text-lg font-semibold hover:bg-gray-100 transition text-gray-600"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <button
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:shadow-[0_4px_15px_rgba(212,175,55,0.3)] text-black font-bold px-8 py-3.5 rounded-full transition-all duration-300 w-full sm:w-auto text-xs uppercase tracking-widest border-0 cursor-pointer"
            >
              Add to Cart
            </button>

            <button
              onClick={toggleWishlist}
              className={`px-8 py-3.5 rounded-full font-bold transition-all duration-300 w-full sm:w-auto text-xs uppercase tracking-widest cursor-pointer ${
                isWishlisted
                  ? "bg-red-50 border border-red-200 text-red-600"
                  : "bg-white border border-gray-200 hover:border-gray-400 text-gray-900"
              }`}
            >
              {isWishlisted ? "★ Wishlisted" : "☆ Wishlist"}
            </button>

            <button
              onClick={copyLink}
              className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-semibold px-6 py-3.5 rounded-full transition-all duration-300 w-full sm:w-auto text-xs uppercase tracking-widest cursor-pointer"
            >
              {copyTooltip ? "Copied!" : "🔗 Copy Link"}
            </button>
          </div>

          {/* Tabs Section */}
          <div className="pt-6 border-t border-gray-100">
            {/* Tab Headers */}
            <div className="flex border-b border-gray-100 gap-6 text-sm font-semibold mb-4">
              <button
                onClick={() => setActiveTab("overview")}
                className={`pb-2 border-b-2 transition-all duration-200 uppercase tracking-wider text-xs font-bold ${
                  activeTab === "overview"
                    ? "border-[#D4AF37] text-gray-900"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("specs")}
                className={`pb-2 border-b-2 transition-all duration-200 uppercase tracking-wider text-xs font-bold ${
                  activeTab === "specs"
                    ? "border-[#D4AF37] text-gray-900"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab("logistics")}
                className={`pb-2 border-b-2 transition-all duration-200 uppercase tracking-wider text-xs font-bold ${
                  activeTab === "logistics"
                    ? "border-[#D4AF37] text-gray-900"
                    : "border-transparent text-gray-400 hover:text-gray-600"
                }`}
              >
                Milling & Logistics
              </button>
            </div>

            {/* Tab Body */}
            <div className="min-h-[160px] text-gray-600 leading-relaxed text-sm">
              {activeTab === "overview" && (
                <div className="space-y-3 animate-fadeIn">
                  <p>{productData.description}</p>
                  <p className="text-xs text-gray-500 bg-gray-50 p-2.5 rounded-lg border border-gray-100 leading-normal">
                    {overviewText}
                  </p>
                  <div className="bg-amber-50/50 border-l-2 border-[#D4AF37] p-3 rounded-r-lg text-xs text-amber-900/80 italic mt-2">
                    "{qualityQuote}"
                  </div>
                </div>
              )}

              {activeTab === "specs" && (
                <div className="grid grid-cols-2 gap-y-3.5 gap-x-6 animate-fadeIn py-2.5 bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                  <div>
                    <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">Timber Species</span>
                    <span className="text-gray-800 font-semibold text-xs">{productData.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">Seller / Mill</span>
                    <span className="text-gray-800 font-semibold text-xs">{productData.seller || "WOODKING RETAILERS"}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">Mill Source Location</span>
                    <span className="text-gray-800 font-semibold text-xs">Hamirpur, Himachal Pradesh</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">Wood Category</span>
                    <span className="text-gray-800 font-semibold text-xs">{productData.category}</span>
                  </div>
                  {productData.subCategory && (
                    <div>
                      <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">Wood Subcategory</span>
                      <span className="text-gray-800 font-semibold text-xs">{productData.subCategory}</span>
                    </div>
                  )}
                  {Object.entries(dynamicSpecs).map(([key, val]) => (
                    <div key={key}>
                      <span className="text-gray-400 text-[10px] block uppercase font-bold tracking-wider">{key}</span>
                      <span className="text-gray-800 font-semibold text-xs">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "logistics" && (
                <div className="space-y-4 animate-fadeIn">
                  {/* Section A */}
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                    <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[2px] mb-1">Milling Process</p>
                    <p className="text-xs font-bold text-gray-800 mb-1.5">{dynamicLogistics.titleA}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{dynamicLogistics.textA}</p>
                  </div>
                  {/* Section B */}
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                    <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[2px] mb-1">Logistics & Delivery</p>
                    <p className="text-xs font-bold text-gray-800 mb-1.5">{dynamicLogistics.titleB}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{dynamicLogistics.textB}</p>
                  </div>
                  {/* Process Steps */}
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {[
                      { step: "01", label: "Mill Inspection" },
                      { step: "02", label: "Kiln / Process" },
                      { step: "03", label: "Pack & Label" },
                      { step: "04", label: "Site Delivery" },
                    ].map((s, i) => (
                      <div key={i} className="text-center">
                        <div className="w-7 h-7 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-black flex items-center justify-center mx-auto mb-1">{s.step}</div>
                        <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wide leading-tight">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* High-End Mill Direct Trust Badges */}
            <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition duration-300">
                <span className="text-[#D4AF37] p-2 bg-amber-50 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">100% Certified Timber</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Sustainably sourced, high-grade architectural logs</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition duration-300">
                <span className="text-[#D4AF37] p-2 bg-amber-50 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Premium Kiln Dry</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Moisture level controlled for maximum structural life</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition duration-300">
                <span className="text-[#D4AF37] p-2 bg-amber-50 rounded-lg flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
                  </svg>
                </span>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Secure Heavy Freight</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">Reliable logistics for heavy slab transport</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16 px-2 md:px-0">
        <RelatedProducts
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>
    </div>
  );
};

export default Product;
