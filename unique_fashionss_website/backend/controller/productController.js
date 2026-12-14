
import uploadOnCloudinary from "../config/cloudinary.js"
import Product from "../model/productModel.js"
import fs from "fs"

export const addProduct = async (req, res) => {
    try {

        const {
            name,
            description,
            retailPrice,
            singleSetPrice,
            wholesalePrice,
            category,
            subCategory,
            productType,
            fabric,
            sizes,
            bestseller
        } = req.body

        // Check required fields
        if (!name || !description || !category) {
            return res.status(400).json({
                message: "Please fill all required fields"
            })
        }

        // Check cover image
        if (!req.files?.coverImage?.[0]) {
            return res.status(400).json({
                message: "Cover image is required"
            })
        }

        // Upload cover image
        const coverImage = await uploadOnCloudinary(
            req.files.coverImage[0].path
        )

        if (!coverImage) {
            throw new Error("Cover image upload failed")
        }

        // Upload additional images
        const images = []

        for (const file of req.files.images || []) {
            const imageUrl = await uploadOnCloudinary(file.path)

            if (!imageUrl) {
                throw new Error("Additional image upload failed")
            }

            images.push(imageUrl)
        }

        // Parse sizes
        const parsedSizes = JSON.parse(sizes || "[]")

        // Save product
        const product = await Product.create({

            name,
            description,

            coverImage,
            images,

            retailPrice: Number(retailPrice) || 0,
            singleSetPrice: Number(singleSetPrice) || 0,
            wholesalePrice: Number(wholesalePrice) || 0,

            category,
            subCategory: subCategory || "",
            productType: productType || "",
            fabric: fabric || "",

            sizes: parsedSizes,
            bestseller: bestseller === "true",

            date: Date.now()

        })

        return res.status(201).json({
            message: "Product added successfully",
            product
        })

    } catch (error) {

        console.error("Add Product Error:", error)

        // Remove any remaining temporary uploaded files
        if (req.files) {
            Object.values(req.files).flat().forEach(file => {
                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path)
                }
            })
        }

        return res.status(500).json({
            message: "Product not added",
            error: error.message
        })
    }
}


export const listProduct = async (req,res) => {
    try {
        const product = await Product.find({})
        return res.status(200).json(product)
    } catch (error) {
        console.log("ListProduct error")
        return res.status(500).json({message:`AddProduct error ${error}`})
    }
}

export const removeProduct = async (req,res) => {
    try {
        let {id} = req.params;
        const product = await Product.findByIdAndDelete(id)
        return res.status(200).json(product)
    } catch (error) {
         console.log("RemoveProduct error")
        return res.status(500).json({message:`RemoveProduct error ${error}`})
    }
}