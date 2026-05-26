import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Add = ({ token }) => {
    const [image1, setImage1] = useState(false);
    const [image2, setImage2] = useState(false);
    const [image3, setImage3] = useState(false);
    const [image4, setImage4] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [subCategory, setSubCategory] = useState("");
    const [bestseller, setBestseller] = useState(false);
    const [inStock, setInStock] = useState(true);
    const [sizes, setSizes] = useState([]);

    const categoryMap = {
        "Wood & Plywood": ["MR Plywood", "BWR Plywood", "Veneers", "Laminates"],
        "Premium Tiles": ["Marble Tiles", "Ceramic Tiles", "Porcelain Tiles", "Stone Tiles"],
        "Modular Kitchens": ["Cabinets", "Countertops", "Appliances", "Hardware"],
        "Doors & Windows": ["Teakwood Doors", "UPVC Doors", "Metal Doors", "Windows"],
        "Interior Solutions": ["Sliding Wardrobes", "Paneling", "Shelving", "Partition Systems"],
        "Steel & Iron": ["TMT Rebars", "Steel Girders", "Angle Iron", "Rods"],
        "Cement & Sand": ["OPC Cement", "PPC Cement", "River Sand", "Mason Sand"],
        "Bricks & Blocks": ["Clay Red Bricks", "AAC Blocks", "Concrete Blocks", "Fly Ash Bricks"],
        Architecture: ["Structural Plans", "3D Modeling", "Interior Design", "Consultation"],
    };


    const sizeMap = {
        "Wood & Plywood": {
            "MR Plywood": ["4mm", "6mm", "12mm", "18mm"],
            "BWR Plywood": ["4mm", "6mm", "12mm", "18mm"],
            Veneers: ["0.8mm", "1mm", "1.2mm"],
            Laminates: ["0.8mm", "1mm", "1.2mm"],
        },
        "Premium Tiles": {
            "Marble Tiles": ["60x60cm", "75x75cm", "120x60cm"],
            "Ceramic Tiles": ["30x30cm", "60x60cm", "45x45cm"],
            "Porcelain Tiles": ["60x60cm", "75x75cm", "120x60cm"],
            "Stone Tiles": ["45x45cm", "60x60cm", "Custom"],
        },
        "Modular Kitchens": {
            Cabinets: ["Standard", "Custom"],
            Countertops: ["Granite", "Marble", "Quartz"],
            Appliances: ["Cooktop", "Oven", "Chimney"],
            Hardware: ["Handles", "Hinges", "Fixtures"],
        },
        "Doors & Windows": {
            "Teakwood Doors": ["7x3ft", "8x3.5ft", "Custom Size"],
            "UPVC Doors": ["7x3ft", "8x3.5ft", "Custom Size"],
            "Metal Doors": ["7x3ft", "8x3.5ft", "Custom Size"],
            Windows: ["2x2ft", "3x3ft", "4x4ft"],
        },
        "Interior Solutions": {
            "Sliding Wardrobes": ["4ft", "6ft", "8ft"],
            Paneling: ["Sqft", "Sheets"],
            Shelving: ["2ft", "3ft", "4ft"],
            "Partition Systems": ["Sqft", "Panel"],
        },
        "Steel & Iron": {
            "TMT Rebars": ["8mm", "10mm", "12mm", "16mm"],
            "Steel Girders": ["Light", "Medium", "Heavy"],
            "Angle Iron": ["25mm", "40mm", "50mm"],
            Rods: ["6mm", "8mm", "10mm", "12mm"],
        },
        "Cement & Sand": {
            "OPC Cement": ["25kg Bag", "50kg Bag", "Bulk"],
            "PPC Cement": ["25kg Bag", "50kg Bag", "Bulk"],
            "River Sand": ["Bag", "Cubic Meter", "Ton"],
            "Mason Sand": ["Bag", "Cubic Meter", "Ton"],
        },
        "Bricks & Blocks": {
            "Clay Red Bricks": ["Standard", "Jumbo", "1000pcs"],
            "AAC Blocks": ["100mm", "150mm", "200mm"],
            "Concrete Blocks": ["100mm", "150mm", "200mm"],
            "Fly Ash Bricks": ["Standard", "Double Size", "1000pcs"],
        },
        Architecture: {
            "Structural Plans": ["Single", "Complete"],
            "3D Modeling": ["Basic", "Premium", "Complete"],
            "Interior Design": ["Bedroom", "Kitchen", "Complete Home"],
            Consultation: ["30min", "1hour", "Half Day"],
        },
    };

    const onSubmitHandler = async(e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("category", category);
            formData.append("subCategory", subCategory);
            formData.append("bestseller", bestseller);
            formData.append("inStock", inStock);
            const formattedSizes = sizes.map((size) => ({ size, price: Number(price) }));
            formData.append("sizes", JSON.stringify(formattedSizes));

            image1 && formData.append("image1", image1);
            image2 && formData.append("image2", image2);
            image3 && formData.append("image3", image3);
            image4 && formData.append("image4", image4);

            const response = await axios.post(
                backendUrl + "/api/product/add",
                formData, { headers: { token } }
            );

            if (response.data.success) {
                toast.success(response.data.message);
                setName("");
                setDescription("");
                setImage1(false);
                setImage2(false);
                setImage3(false);
                setImage4(false);
                setPrice("");
                setSizes([]);
                setCategory("");
                setSubCategory("");
                setBestseller(false);
                setInStock(true);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            console.error(error);
            toast.error(error.message);
        }
    };

    return (
        <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">
            {/* Upload Images */}
            <div>
                <p className="mb-2">Upload Images</p>
                <div className="flex gap-2">
                    {[setImage1, setImage2, setImage3, setImage4].map((setImage, index) => (
                        <label key={index} htmlFor={`image${index + 1}`}>
                            <img
                                className="w-20"
                                src={!eval(`image${index + 1}`) ? assets.upload_area : URL.createObjectURL(eval(`image${index + 1}`))}
                                alt=""
                            />
                            <input
                                onChange={(e) => setImage(e.target.files[0])}
                                type="file"
                                id={`image${index + 1}`}
                                hidden
                            />
                        </label>
                    ))}
                </div>
            </div>

            {/* Product Name */}
            <div className="w-full">
                <p className="mb-2">Product Name</p>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className="w-full max-w-[500px] px-3 py-2"
                    type="text"
                    placeholder="Type here"
                    required
                />
            </div>

            {/* Description */}
            <div className="w-full">
                <p className="mb-2">Product Description</p>
                <textarea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="w-full max-w-[500px] px-3 py-2"
                    placeholder="Write content here"
                    required
                />
            </div>

            {/* Category, Subcategory, Price */}
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:gap-8">
                {/* Category */}
                <div>
                    <p className="mb-2">Product Category</p>
                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setSubCategory("");
                            setSizes([]);
                        }}
                        className="w-full px-3 py-2"
                        required
                    >
                        <option value="">Select Category</option>
                        {Object.keys(categoryMap).map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Subcategory */}
                <div>
                    <p className="mb-2">Sub Category</p>
                    <select
                        value={subCategory}
                        onChange={(e) => {
                            setSubCategory(e.target.value);
                            setSizes([]);
                        }}
                        className="w-full px-3 py-2"
                        disabled={!category}
                        required
                    >
                        <option value="">Select Sub Category</option>
                        {category &&
                            categoryMap[category].map((sub) => (
                                <option key={sub} value={sub}>
                                    {sub}
                                </option>
                            ))}
                    </select>
                </div>

                {/* Price */}
                <div>
                    <p className="mb-2">Product Price</p>
                    <input
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        className="w-full px-3 py-2 sm:w-[120px]"
                        type="number"
                        placeholder="Enter Price"
                        required
                    />
                </div>
            </div>

            {/* Sizes */}
            {category && subCategory && sizeMap[category]?.[subCategory]?.length > 0 && (
                <div>
                    <p className="mb-2">Product Sizes</p>
                    <div className="flex gap-3 flex-wrap">
                        {sizeMap[category][subCategory].map((size) => (
                            <div
                                key={size}
                                onClick={() =>
                                    setSizes((prev) =>
                                        prev.includes(size)
                                            ? prev.filter((item) => item !== size)
                                            : [...prev, size]
                                    )
                                }
                            >
                                <p
                                    className={`${
                                        sizes.includes(size)
                                            ? "bg-pink-100"
                                            : "bg-slate-200"
                                    } px-3 py-1 cursor-pointer rounded`}
                                >
                                    {size}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Bestseller & In Stock */}
            <div className="flex gap-6 mt-2 flex-wrap">
                <div className="flex gap-2">
                    <input
                        onChange={() => setBestseller((prev) => !prev)}
                        checked={bestseller}
                        type="checkbox"
                        id="bestseller"
                    />
                    <label htmlFor="bestseller">Add to Bestseller</label>
                </div>

                <div className="flex gap-2">
                    <input
                        onChange={() => setInStock((prev) => !prev)}
                        checked={inStock}
                        type="checkbox"
                        id="inStock"
                    />
                    <label htmlFor="inStock">In Stock</label>
                </div>
            </div>

            {/* Submit */}
            <button type="submit" className="w-28 py-3 mt-4 bg-black text-white rounded">
                ADD
            </button>
        </form>
    );
};

export default Add;