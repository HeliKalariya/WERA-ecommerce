import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js';

const addProduct = async (req, res) => {
    try {
       

        const { name, description, price, category, subCategory, sizes, bestseller, colors } = req.body;

        if (!name || !description || !price || !category || !subCategory || !sizes || !colors) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        const colorList = JSON.parse(colors);
        const sizeList = JSON.parse(sizes);
        let imageUrls = {};
        for (const color of colorList) {
        
            // Filter files dynamically by fieldname
            const colorFiles = req.files.filter(file => file.fieldname === color);
        
            if (colorFiles.length > 0) {
        
                let uploadedImages = await Promise.all(
                    colorFiles.map(async (file) => {
        
                        return new Promise((resolve, reject) => {
                            cloudinary.uploader.upload_stream(
                                { folder: "ecommerce_products" },
                                (error, result) => {
                                    if (error) {
                                        console.error(`❌ Cloudinary Upload Error for ${file.originalname}:`, error);
                                        reject(error);
                                    } else {
                                        console.log(`✅ Cloudinary Uploaded: ${result.secure_url}`);
                                        resolve(result.secure_url);
                                    }
                                }
                            ).end(file.buffer);
                        });
                    })
                );
        
                imageUrls[color] = uploadedImages.filter(Boolean);
            } else {
                console.warn(`⚠️ No files found for color: ${color}`);
            }
        }
        
        
        if (Object.keys(imageUrls).length === 0) {
            return res.status(400).json({ success: false, message: "No images uploaded" });
        }

        const productData = {
            name,
            description,
            price: Number(price),
            category,
            subCategory,
            sizes: sizeList,
            bestseller: bestseller === "true",
            images: imageUrls,
            date: Date.now(),
        };


        try {
            const product = new productModel(productData);
            await product.save();
            res.json({ success: true, message: "Product added successfully!", product });
        } catch (saveError) {
            res.status(500).json({ success: false, message: "MongoDB Save Error: " + saveError.message });
        }

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};



// Function to list all products
const listProducts = async (req, res) => {
    try {
        const { category, subcategory } = req.query; // Get filters from query params

        let filter = {}; // Start with an empty filter object

        if (category) {
            filter.category = category; // Filter by category if provided
        }

        if (subcategory) {
            filter.subCategory = subcategory; // Filter by subcategory if provided
        }


        const products = await productModel.find(filter); // Apply the filters

        if (products.length === 0) {
            return res.json({ success: false, message: "No products found" });
        }

        res.json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};



// Function to remove a product
const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Product removed" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Function to get a single product by ID
const singleProduct = async (req, res) => {
    try {
        const { productId } = req.body;
        const product = await productModel.findById(productId);
        res.json({ success: true, product });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export { addProduct, listProducts, removeProduct, singleProduct };