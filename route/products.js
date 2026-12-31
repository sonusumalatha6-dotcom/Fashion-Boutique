
const express = require("express");

const router = express.Router();

// Temporary product storage
let products = [
    {
        id: 1,
        name: "Laptop",
        description: "High performance laptop",
        price: 55000,
        category: "Electronics",
        stock: 10
    },
    {
        id: 2,
        name: "Smartphone",
        description: "Latest smartphone",
        price: 25000,
        category: "Electronics",
        stock: 15
    },
    {
        id: 3,
        name: "Headphones",
        description: "Wireless headphones",
        price: 2000,
        category: "Accessories",
        stock: 20
    }
];


// =====================================
// GET ALL PRODUCTS
// =====================================

router.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        count: products.length,
        products: products
    });

});


// =====================================
// GET PRODUCT BY ID
// =====================================

router.get("/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {

        return res.status(404).json({
            success: false,
            message: "Product not found"
        });

    }

    res.status(200).json({
        success: true,
        product: product
    });

});


// =====================================
// ADD NEW PRODUCT
// =====================================

router.post("/", (req, res) => {

    const {
        name,
        description,
        price,
        category,
        stock
    } = req.body;

    // Validate required fields
    if (
        !name ||
        price === undefined ||
        !category ||
        stock === undefined
    ) {

        return res.status(400).json({
            success: false,
            message: "Please provide name, price, category and stock"
        });

    }

    // Validate numeric fields
    if (
        !Number.isFinite(Number(price)) ||
        Number(price) < 0 ||
        !Number.isInteger(Number(stock)) ||
        Number(stock) < 0
    ) {

        return res.status(400).json({
            success: false,
            message: "Invalid price or stock value"
        });

    }

    const newProduct = {

        id: products.length
            ? Math.max(...products.map(p => p.id)) + 1
            : 1,

        name: String(name).trim(),

        description: description || "",

        price: Number(price),

        category: String(category).trim(),

        stock: Number(stock)

    };

    products.push(newProduct);

    res.status(201).json({

        success: true,

        message: "Product added successfully",

        product: newProduct

    });

});


// =====================================
// UPDATE PRODUCT
// =====================================

router.put("/:id", (req, res) => {

    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {

        return res.status(404).json({
            success: false,
            message: "Product not found"
        });

    }

    const {
        name,
        description,
        price,
        category,
        stock
    } = req.body;

    if (name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid product name"
            });
        }
        product.name = name.trim();
    }

    if (description !== undefined) {
        product.description = description;
    }

    if (price !== undefined) {
        if (!Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid price"
            });
        }
        product.price = Number(price);
    }

    if (category !== undefined) {
        if (typeof category !== "string" || !category.trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid category"
            });
        }
        product.category = category.trim();
    }

    if (stock !== undefined) {
        if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid stock"
            });
        }
        product.stock = Number(stock);
    }

    res.status(200).json({

        success: true,

        message: "Product updated successfully",

        product: product

    });

});


// =====================================
// DELETE PRODUCT
// =====================================

router.delete("/:id", (req, res) => {

    const productIndex = products.findIndex(
        p => p.id === Number(req.params.id)
    );

    if (productIndex === -1) {

        return res.status(404).json({
            success: false,
            message: "Product not found"
        });

    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({

        success: true,

        message: "Product deleted successfully",

        product: deletedProduct

    });

});


// =====================================
// SEARCH PRODUCTS
// =====================================

router.get("/search/:name", (req, res) => {

    const searchName = req.params.name.toLowerCase();

    const results = products.filter(product =>
        product.name.toLowerCase().includes(searchName)
    );

    res.status(200).json({

        success: true,

        count: results.length,

        products: results

    });

});


module.exports = router;
