import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productModel.js";

// ✅ Helper: Upload Single Image
const uploadImage = async(file) => {
    if (!file || !file.path) return null;
    const result = await cloudinary.uploader.upload(file.path, {
        resource_type: "image",
    });
    return result.secure_url;
};

// ✅ Helper: Map Product for Frontend Compatibility
const mapProduct = (product) => {
    if (!product) return null;
    const productObj = product.toObject();

    // Map image array
    productObj.image = [
        product.image1,
        product.image2,
        product.image3,
        product.image4,
    ].filter(Boolean);

    // Map sizes array to array of strings for frontend compatibility
    if (Array.isArray(product.sizes)) {
        productObj.sizes = product.sizes.map((s) =>
            s && typeof s === "object" && s.size ? s.size : s
        );
    }

    return productObj;
};

const addProduct = async(req, res) => {
    try {
        const {
            name,
            description,
            price,
            category,
            subCategory,
            sizes,
            bestseller,
            inStock,
        } = req.body;

        // ✅ Parse sizes
        let parsedSizes;
        try {
            parsedSizes = typeof sizes === "string" ? JSON.parse(sizes) : sizes;

            if (!Array.isArray(parsedSizes) || parsedSizes.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: "Sizes must be a non-empty array.",
                });
            }

            for (let entry of parsedSizes) {
                if (!entry || typeof entry.size !== "string" || entry.size.trim() === "") {
                    return res.status(400).json({
                        success: false,
                        message: "Each size entry must have a valid 'size' string.",
                    });
                }

                const sizePrice = entry.price;
                const isValidPrice =
                    (typeof sizePrice === "number" && !isNaN(sizePrice)) ||
                    (typeof sizePrice === "string" && sizePrice.trim() !== "");

                if (!isValidPrice) {
                    return res.status(400).json({
                        success: false,
                        message: `Size '${entry.size}' must have a valid 'price' (number or string).`,
                    });
                }

                // Convert string price to number (if valid)
                entry.price = Number(entry.price);
            }
        } catch (err) {
            return res.status(400).json({
                success: false,
                message: "Invalid sizes format. Expecting JSON or array.",
            });
        }

        const image1 = req.files && req.files.image1 ? req.files.image1[0] : null;
        const image2 = req.files && req.files.image2 ? req.files.image2[0] : null;
        const image3 = req.files && req.files.image3 ? req.files.image3[0] : null;
        const image4 = req.files && req.files.image4 ? req.files.image4[0] : null;

        if (!image1) {
            return res.status(400).json({
                success: false,
                message: "Image1 is required.",
            });
        }

        // ✅ Upload images to Cloudinary
        const uploadImageToCloud = async(img) => {
            if (!img || !img.path) return null;
            const uploaded = await cloudinary.uploader.upload(img.path, {
                resource_type: "image",
                folder: "woodking_products",
            });
            return uploaded.secure_url;
        };

        const image1Url = await uploadImageToCloud(image1);
        const image2Url = await uploadImageToCloud(image2);
        const image3Url = await uploadImageToCloud(image3);
        const image4Url = await uploadImageToCloud(image4);

        // ✅ Determine base price
        let basePrice = null;
        if (price && !isNaN(Number(price))) {
            basePrice = Number(price);
        } else {
            // fallback: use first numeric size price
            const numericPrices = parsedSizes.map((s) => Number(s.price)).filter((p) => !isNaN(p));
            basePrice = numericPrices.length > 0 ? Math.min(...numericPrices) : 0;
        }

        // ✅ Create and save product
        const newProduct = new productModel({
            name,
            description,
            price: basePrice,
            category,
            subCategory,
            bestseller: bestseller === "true" || bestseller === true,
            inStock: inStock === "true" || inStock === true,
            sizes: parsedSizes,
            image1: image1Url,
            image2: image2Url || undefined,
            image3: image3Url || undefined,
            image4: image4Url || undefined,
            date: new Date(),
        });

        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product added successfully.",
            product: mapProduct(newProduct),
        });
    } catch (error) {
        console.error("❌ Add Product Error:", error);
        res.status(500).json({
            success: false,
            message: "Server error while adding product.",
        });
    }
};


// ✅ List Products
const listProducts = async(req, res) => {
    try {
        const products = await productModel.find({});
        const mappedProducts = products.map(mapProduct);
        res.status(200).json({ success: true, products: mappedProducts });
    } catch (error) {
        console.error("List Products Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Remove Product
const removeProduct = async(req, res) => {
    try {
        const { id } = req.body;
        if (!id) {
            return res.status(400).json({ success: false, message: "Product ID is required." });
        }

        await productModel.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Product removed successfully." });
    } catch (error) {
        console.error("Remove Product Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Single Product by ID
const singleProduct = async(req, res) => {
    try {
        const { productId } = req.body;
        if (!productId) {
            return res.status(400).json({ success: false, message: "Product ID is required." });
        }

        const product = await productModel.findById(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        res.status(200).json({ success: true, product: mapProduct(product) });
    } catch (error) {
        console.error("Single Product Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ✅ Update Stock
const updateStock = async(req, res) => {
    try {
        const { id, inStock } = req.body;
        if (!id) {
            return res.status(400).json({ success: false, message: "Product ID is required." });
        }
        await productModel.findByIdAndUpdate(id, { inStock });
        res.status(200).json({ success: true, message: "Stock status updated successfully." });
    } catch (error) {
        console.error("Update Stock Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export { addProduct, listProducts, removeProduct, singleProduct, updateStock };