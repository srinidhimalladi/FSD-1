import express from "express";
import Product from "../models/product.js";

const router = express.Router();

// Display all products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.render("product", { products });
    } catch (error) {
        res.status(500).send("Error fetching products");
    }
});

// Display add product form
router.get("/add", (req, res) => {
    res.render("productform");
});

// Add a new product
router.post("/add", async (req, res) => {
    try {
        const { name, price, quantity, description } = req.body;

        await Product.create({
            name,
            price,
            quantity,
            description
        });

        res.redirect("/");
    } catch (error) {
        res.status(400).send("Error adding product");
    }
});

// Display edit form
router.get("/edit/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Product not found");
        }

        res.render("editproduct", { product });
    } catch (error) {
        res.status(400).send("Invalid product ID");
    }
});

// Update product
router.post("/edit/:id", async (req, res) => {
    try {
        const { name, price, quantity, description } = req.body;

        await Product.findByIdAndUpdate(req.params.id, {
            name,
            price,
            quantity,
            description
        }, {
            runValidators: true
        });

        res.redirect("/");
    } catch (error) {
        res.status(400).send("Error updating product");
    }
});

// Delete product
router.post("/delete/:id", async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect("/");
    } catch (error) {
        res.status(400).send("Error deleting product");
    }
});

export default router;