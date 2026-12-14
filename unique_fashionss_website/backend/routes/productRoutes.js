
import express from "express"
import upload from "../middleware/multer.js"
import adminAuth from "../middleware/adminAuth.js"
import {addProduct, listProduct, removeProduct } from "../controller/productController.js"
const productRoutes = express.Router()

productRoutes.post(
    "/addproduct",
    upload.fields([
        { name: "coverImage", maxCount: 1 },
        { name: "images", maxCount: 6 }
    ]),
    addProduct
)
productRoutes.get("/list",listProduct)
productRoutes.post("/remove/:id",adminAuth,removeProduct)
export default productRoutes
