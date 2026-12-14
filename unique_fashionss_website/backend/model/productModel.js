
import mongoose from "mongoose"

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    coverImage: {
        type: String,
        required: true
    },

    images: {
        type: [String],
        default: []
    },

    description: {
        type: String,
        required: true
    },

    retailPrice: {
        type: Number,
        default: 0,
        min: 0
    },

    singleSetPrice: {
        type: Number,
        default: 0,
        min: 0
    },

    wholesalePrice: {
        type: Number,
        default: 0,
        min: 0
    },

    category: {
        type: String,
        required: true
    },

    subCategory: {
        type: String,
        default: ""
    },

    productType: {
        type: String,
        default: ""
    },

    fabric: {
        type: String,
        default: ""
    },

    sizes: {
        type: [String],
        default: []
    },

    bestseller: {
        type: Boolean,
        default: false
    },

    date: {
        type: Number,
        default: Date.now
    }

}, { timestamps: true })

const Product = mongoose.model("Product", productSchema)

export default Product
