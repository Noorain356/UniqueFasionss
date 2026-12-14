
import { useState, useContext } from "react"
import axios from "axios"
import { authDataContext } from "../context/AuthContext"
import AdminLayout from "../component/AdminLayout"
const sizesList = [
    { size: "XXS", fullName: "32 inch" },
    { size: "XS", fullName: "34 inch" },
    { size: "S", fullName: "36 inch" },
    { size: "M", fullName: "38 inch" },
    { size: "L", fullName: "40 inch" },
    { size: "XL", fullName: "42 inch" },
    { size: "XXL", fullName: "44 inch" },
    { size: "XXXL", fullName: "46 inch" },
    { size: "4XL", fullName: "48 inch" },
    { size: "5XL", fullName: "50 inch" },
    { size: "6XL", fullName: "52 inch" }
]

const inputStyle =
    "w-full min-h-[54px] bg-[#0B291E] border border-[#315443] rounded-xl px-5 py-3 text-[16px] md:text-[17px] text-[#FCFBF4] outline-none focus:border-[#C9A227] transition-all placeholder:text-[#81958A]"

const labelStyle =
    "block text-[17px] md:text-[18px] font-semibold text-[#FCFBF4] mb-3"


// MAIN COMPONENT

function Add() {

    const [images, setImages] = useState(Array(6).fill(null))

    const setImageAt = (index, file) => {
        setImages((previous) =>
            previous.map((image, i) => i === index ? file : image)
        )
    }

const handleImageFile = (index, file) => {
    if (!file) return

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        alert("Please upload a JPG, PNG or WEBP image.")
        return
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image size should not exceed 5 MB.")
        return
    }

    setImageAt(index, file)
}


    const [category, setCategory] = useState("")
    const [subCategory, setSubCategory] = useState("")
    const [productType, setProductType] = useState("")
    const [fabric, setFabric] = useState("")

    const [productName, setProductName] = useState("")
    const [description, setDescription] = useState("")
    const [retailPrice, setRetailPrice] = useState("")
    const [singleSetPrice, setSingleSetPrice] = useState("")
    const [wholesalePrice, setWholesalePrice] = useState("")

    const [selectedSizes, setSelectedSizes] = useState([])
    const [isBestseller, setIsBestseller] = useState(false)

    const [isSubmitting, setIsSubmitting] = useState(false)

    const { serverUrl } = useContext(authDataContext)

    // CATEGORY DATA

    const categories = {
        Women: {
            subCategories: ["Unstitched", "Readymade"],

            productTypes: {
                Unstitched: [
                    "Printed Suits",
                    "Embroidery Suits"
                ],

                Readymade: [
                    "Printed Suits",
                    "Embroidery Suits",
                    "Party Wear",
                    "Bridal Wear",
                    "Cord Sets",
                    "Long Kaftan"
                ]
            }
        },

        Men: {
            subCategories: []
        },

        Kids: {
            subCategories: ["Boys", "Girls"]
        }
    }


    const fabrics = [
        "Mixed Cotton",
        "Pure Cotton"
    ]


    const subCategoryOptions =
        categories[category]?.subCategories || []

    const productTypeOptions =
        categories[category]?.productTypes?.[subCategory] || []

    const showFabric = [
        "Printed Suits",
        "Embroidery Suits"
    ].includes(productType)


    // SIZE SELECTION

    const toggleSize = (size) => {
        setSelectedSizes((previous) =>
            previous.includes(size)
                ? previous.filter((item) => item !== size)
                : [...previous, size]
        )
    }


    // RESET FORM

    const resetForm = () => {


        setImages(Array(6).fill(null))

        setCategory("")
        setSubCategory("")
        setProductType("")
        setFabric("")

        setProductName("")
        setDescription("")

        setRetailPrice("")
        setSingleSetPrice("")
        setWholesalePrice("")

        setSelectedSizes([])
        setIsBestseller(false)
    }


    // PRODUCT SUBMISSION


    const handleSubmit = async (e) => {
        e.preventDefault()

        // Check that at least one size is selected
        if (selectedSizes.length === 0) {
            alert("Please select at least one size.")
            return
        }

        // Check cover image
        if (!images[0]) {
            alert("Please upload Image 1 as the cover image.")
            return
        }

        try {
            setIsSubmitting(true)

            // Create FormData
            const formData = new FormData()

            // Product information
            formData.append("name", productName)
            formData.append("description", description)
            formData.append("category", category)
            formData.append("subCategory", subCategory)
            formData.append("productType", productType)
            formData.append("fabric", fabric)

            // Three prices
            formData.append("retailPrice", retailPrice || "0")
            formData.append("singleSetPrice", singleSetPrice || "0")
            formData.append("wholesalePrice", wholesalePrice || "0")

            // Sizes and bestseller
            formData.append("sizes", JSON.stringify(selectedSizes))
            formData.append("bestseller", String(isBestseller))

            // Image 1 is the cover image
            formData.append("coverImage", images[0])

            // Images 2 to 6 are additional images
            images.slice(1).forEach((image) => {
                if (image) {
                    formData.append("images", image)
                }
            })

            // Send product to backend
            let result = await axios.post(
                serverUrl + "/api/product/addproduct",
                formData,
                { withCredentials: true }
            )

            console.log("Product added successfully:", result.data.product)

            // Reset form after successful submission
            resetForm()

        } catch (error) {
            console.error("Add Product Error:", error)

            alert(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            )

        } finally {
            setIsSubmitting(false)
        }
    }



    return (

    <AdminLayout>

        {/* MAIN CONTENT */}

        <div className="w-full pb-20">

                {/* PAGE HEADER */}

                <div className="mb-10">

                    <p className="text-xs md:text-sm uppercase
                    tracking-[3px] text-[#C9A227] mb-3">
                        Products / Add Product
                    </p>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-[cinzel] text-[#C9A227]">
                        Add Product
                    </h1>

                    <p className="text-base text-[#AAB9AE] mt-3">
                        Add a new product to your collection.
                    </p>

                </div>



                {/* MAIN FORM - VERTICAL LAYOUT */}

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-8 w-full items-stretch"
                >


                    {/* 1. PRODUCT IMAGES - TOP SECTION */}



                    <div className="bg-[#102820] border border-[#294638] rounded-xl p-4 sm:p-6">

                        {/* Section Heading */}
                        <h2 className="text-[22px] font-semibold text-[#FCFBF4]">
                            Upload Images
                        </h2>

                        <p className="text-sm text-gray-300 mb-6">
                            Show every detail, from every angle.
                        </p>

                        {/* Centered Cover Image Upload */}

                        {/* Upload Instructions - Not Clickable */}

                        <div className="text-center py-6 mb-5">

                            <p className="text-base font-semibold text-[#FCFBF4]">
                                Drag your cover image here
                            </p>

                            <p className="text-sm text-gray-300 mt-2">
                                or <span className="text-[#C9A227] font-semibold">
                                    browse files
                                </span>
                            </p>

                            <p className="text-xs text-gray-400 mt-3">
                                JPG or PNG · Up to 5 MB
                            </p>

                        </div>


                        {/* Six Square Image Upload Boxes */}

                       
<div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">

    {images.map((image, index) => (

        <label
            key={index}
            htmlFor={`productImage${index + 1}`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
                e.preventDefault()
                const file = e.dataTransfer.files?.[0]
                handleImageFile(index, file)
            }}
            className="relative aspect-square w-full flex flex-col
            items-center justify-center border border-dashed
            border-[#355344] rounded-lg cursor-pointer
            bg-[#0B2119] hover:border-[#C9A227]
            active:border-[#C9A227] transition overflow-hidden"
        >

            {image ? (

                <img
                    src={URL.createObjectURL(image)}
                    alt={`Image ${index + 1}`}
                    className="w-full h-full object-contain"
                />

            ) : (

                <>
                    <span className="text-2xl text-[#C9A227]">
                        +
                    </span>

                    <span className="text-xs sm:text-sm text-gray-300 mt-1">
                        Image {index + 1}
                    </span>

                    {index === 0 && (
                        <span className="text-[9px] text-[#C9A227] mt-1">
                        </span>
                    )}
                </>

            )}

            <input
                type="file"
                id={`productImage${index + 1}`}
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={(e) => {
                    handleImageFile(index, e.target.files?.[0])
                    e.target.value = ""
                }}
            />

        </label>

    ))}

</div>


                        <p className="text-sm text-gray-400 mt-5">
                            Image 1 will be your product cover.
                        </p>


                    </div>





                    {/* 2. PRODUCT INFORMATION */}

                    <section className="w-full bg-[#103023]
                    border border-[#294A37] rounded-2xl
                    p-4 sm:p-6 md:p-9 shadow-xl">


                        <div className="border-b border-[#31513D] pb-6 mb-8">

                            <h2 className="text-2xl md:text-3xl font-semibold">
                                Product Information
                            </h2>

                            <p className="text-sm md:text-base text-[#AAB9AE] mt-2">
                                Enter your product details below.
                            </p>

                        </div>



                        {/* PRODUCT NAME */}

                        <div className="mb-8">

                            <label className={labelStyle}>
                                Product Name <span className="text-[#C9A227]"></span>
                            </label>

                            <input
                                required
                                type="text"
                                value={productName}
                                onChange={(e) => setProductName(e.target.value)}
                                placeholder="e.g. Embroidered silk kurta"
                                className={inputStyle}
                            />

                        </div>



                        {/* DESCRIPTION */}

                        <div className="mb-8">

                            <label className={labelStyle}>
                                Product Description <span className="text-[#C9A227]">*</span>
                            </label>

                            <textarea
                                required
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Describe the fabric, fit, details and care instructions..."
                                className={`${inputStyle} min-h-[180px] resize-y`}
                            />

                            <p className="text-sm text-[#8FA397] mt-3">
                                A little detail helps customers choose with confidence.
                            </p>

                        </div>



                        {/* CATEGORY */}

                        <div className="mb-8">

                            <label className={labelStyle}>
                                Product Category <span className="text-[#C9A227]">*</span>
                            </label>

                            <select
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value)
                                    setSubCategory("")
                                    setProductType("")
                                    setFabric("")
                                }}
                                className={inputStyle}
                            >

                                <option value="">Select Category</option>
                                <option value="Women">Women</option>
                                <option value="Men">Men</option>
                                <option value="Kids">Kids</option>

                            </select>

                        </div>



                        {/* SUBCATEGORY AND PRODUCT TYPE */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">


                            {/* SUBCATEGORY */}

                            {category && (

                                <div>

                                    <label className={labelStyle}>
                                        Sub-Category
                                    </label>

                                    <select
                                        required={subCategoryOptions.length > 0}
                                        value={subCategory}
                                        onChange={(e) => {
                                            setSubCategory(e.target.value)
                                            setProductType("")
                                            setFabric("")
                                        }}
                                        className={inputStyle}
                                    >

                                        <option value="">Select Sub-Category</option>

                                        {subCategoryOptions.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}

                                        {category === "Men" && (
                                            <option disabled>ADD LATER</option>
                                        )}

                                    </select>

                                </div>

                            )}



                            {/* PRODUCT TYPE */}

                            {category === "Women" && subCategory && (

                                <div>

                                    <label className={labelStyle}>
                                        Product Type
                                    </label>

                                    <select
                                        required
                                        value={productType}
                                        onChange={(e) => {
                                            setProductType(e.target.value)
                                            setFabric("")
                                        }}
                                        className={inputStyle}
                                    >

                                        <option value="">Select Product Type</option>

                                        {productTypeOptions.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}

                                        <option disabled>ADD LATER</option>

                                    </select>

                                </div>

                            )}



                            {/* KIDS PRODUCT TYPE */}

                            {category === "Kids" && subCategory && (

                                <div>

                                    <label className={labelStyle}>
                                        Product Type
                                    </label>

                                    <select
                                        disabled
                                        className={`${inputStyle} opacity-50`}
                                    >

                                        <option>ADD LATER</option>

                                    </select>

                                </div>

                            )}



                            {/* FABRIC */}

                            {showFabric && (

                                <div>

                                    <label className={labelStyle}>
                                        Fabric
                                    </label>

                                    <select
                                        required
                                        value={fabric}
                                        onChange={(e) => setFabric(e.target.value)}
                                        className={inputStyle}
                                    >

                                        <option value="">Select Fabric</option>

                                        {fabrics.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}

                                    </select>

                                </div>

                            )}



                            {/* MORE OPTIONS */}

                            {category === "Women" &&
                                subCategory === "Readymade" &&
                                productType &&
                                !showFabric && (

                                    <div>

                                        <label className={labelStyle}>
                                            More Options
                                        </label>

                                        <select
                                            disabled
                                            className={`${inputStyle} opacity-50`}
                                        >

                                            <option>ADD LATER</option>

                                        </select>

                                    </div>

                                )}

                        </div>



                        {/* 3. PRODUCT PRICE */}


                        {/* Product Pricing Section */}
                        <div className="bg-[#102820] border border-[#294638] rounded-xl p-4 sm:p-6 mt-8">

                            <h2 className="text-xl font-semibold text-[#FCFBF4]">
                                Product Pricing
                            </h2>

                            <p className="text-sm text-gray-300 mt-1 mb-6">
                                Set prices according to order quantity.
                            </p>

                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">

                                {/* Retail */}
                                <div className="w-full min-h-[190px] bg-[#0B2119] border border-[#355344] hover:border-[#C9A227] active:border-[#C9A227] rounded-xl p-5">

                                    <h3 className="text-lg font-semibold text-[#C9A227]">
                                        Retail
                                    </h3>

                                    <p className="text-sm text-gray-300 mt-1 mb-5">
                                        1–5 Pieces
                                    </p>

                                    <label className="block text-sm text-gray-300 mb-5">
                                        Price per piece (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={retailPrice}
                                        onChange={(e) => setRetailPrice(e.target.value)}
                                        placeholder="Enter retail price"
                                        className="w-full h-11 bg-[#173328] border border-[#355344] rounded-lg px-4 text-white outline-none focus:border-[#C9A227]"
                                    />
                                </div>

                                {/* Single Set */}
                                <div className="w-full min-h-[190px] bg-[#0B2119] border border-[#355344] hover:border-[#C9A227] active:border-[#C9A227] rounded-xl p-5">

                                    <h3 className="text-lg font-semibold text-[#C9A227]">
                                        Single Set
                                    </h3>

                                    <p className="text-sm text-gray-300 mt-1">
                                        6 Pieces / 1 Bag
                                    </p>

                                    <p className="text-xs text-gray-400 mb-4">
                                        Any size
                                    </p>

                                    <label className="block text-sm text-gray-300 mb-2">
                                        Price per bag (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={singleSetPrice}
                                        onChange={(e) => setSingleSetPrice(e.target.value)}
                                        placeholder="Enter single set price"
                                        className="w-full h-11 bg-[#173328] border border-[#355344] rounded-lg px-4 text-white outline-none focus:border-[#C9A227]"
                                    />
                                </div>

                                {/* Wholesale Bulk */}
                                <div className="w-full min-h-[190px] bg-[#0B2119] border border-[#355344] hover:border-[#C9A227] active:border-[#C9A227] rounded-xl p-5">

                                    <h3 className="text-lg font-semibold text-[#C9A227]">
                                        Wholesale Bulk
                                    </h3>

                                    <p className="text-sm text-gray-300 mt-1">
                                        Minimum 18 Pieces / 3 Bags
                                    </p>

                                    <p className="text-xs text-gray-400 mb-4">
                                        All Sizes: XL, 2XL, 3XL
                                    </p>

                                    <label className="block text-sm text-gray-300 mb-2">
                                        Price for 3 bags (₹)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        value={wholesalePrice}
                                        onChange={(e) => setWholesalePrice(e.target.value)}
                                        placeholder="Enter wholesale price"
                                        className="w-full h-11 bg-[#173328] border border-[#355344] rounded-lg px-4 text-white outline-none focus:border-[#C9A227]"
                                    />
                                </div>

                            </div>
                        </div>




                        {/* 4. AVAILABLE SIZES */}
                        <div className="mt-10 mb-8">

                            <label className={labelStyle}>Available Sizes</label>


                            <p className="text-sm text-[#AAB9AE] mb-5">
                                Select all available product sizes.
                            </p>


                            <div className="flex flex-nowrap gap-3 overflow-x-auto pb-3">

                                {sizesList.map((item) => (
                                    <label
                                        key={item.size}
                                        className={`w-[90px] h-[90px] min-w-[90px] shrink-0 flex flex-col items-center justify-center cursor-pointer rounded-xl border text-center transition-all  ${selectedSizes.includes(item.size) ? "bg-[#C9A227] border-[#C9A227] text-[#102820]" :"bg-[#0B291E] border-[#45634E] text-[#FCFBF4] hover:border-[#C9A227] active:border-[#C9A227]"
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={selectedSizes.includes(item.size)}
                                            onChange={() => toggleSize(item.size)}
                                        />

                                        <span className="text-base font-bold">
                                            {item.size}
                                        </span>

                                        <span className="text-[10px] mt-1 px-1">
                                            {item.fullName}
                                        </span>
                                    </label>
                                ))}

                            </div>
                        </div>

                        {/* 5. BESTSELLER PRODUCT */}

                        <div className="flex items-center justify-between gap-3 sm:gap-5 bg-[#0B291E] border border-[#315443] rounded-xl p-4 sm:p-5 md:p-6">

                            <div>

                                <h3 className="text-lg font-semibold">
                                    Bestseller Product
                                </h3>

                                <p className="text-sm text-[#91A497] mt-2">
                                    Highlight this product as a bestseller.
                                </p>

                            </div>


                            <button
                                type="button"
                                role="switch"
                                aria-checked={isBestseller}
                                onClick={() => setIsBestseller(!isBestseller)}
                                className={`w-14 h-7 rounded-full p-1
                                flex-shrink-0 transition-all
                                ${isBestseller
                                        ? "bg-[#C9A227]"
                                        : "bg-[#45634E]"
                                    }`}
                            >

                                <span
                                    className={`block w-5 h-5 rounded-full
                                    bg-white transition-transform
                                    ${isBestseller
                                            ? "translate-x-7"
                                            : "translate-x-0"
                                        }`}
                                />

                            </button>

                        </div>


                    </section>



                    {/* 6. BOTTOM BUTTONS */}

                    <div className="w-full flex flex-col sm:flex-row
                    items-stretch sm:items-center justify-between gap-5
                    pt-7 border-t border-[#294A37]">

                        <p className="text-sm md:text-base text-[#AAB9AE]">
                            <span className="text-[#C9A227]">*</span>
                            {" "}Required fields
                        </p>


                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">

                            <button
                                type="button"
                                onClick={resetForm}
                                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl border border-[#45634E] text-base font-semibold hover:bg-[#173D2C] active:bg-[#173D2C] transition-all"
                            >
                                Cancel
                            </button>


                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full sm:w-auto px-6 sm:px-9 py-3 sm:py-4 rounded-xl bg-[#C9A227] text-[#102820] text-base font-bold hover:bg-[#E1BB45] active:bg-[#E1BB45] shadow-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Adding Product..." : "＋ Add Product"}
                            </button>

                        </div>

                    </div>


                </form>

                  </div>

    </AdminLayout>

    )
}


export default Add
