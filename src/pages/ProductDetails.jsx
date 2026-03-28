import { useParams, useNavigate } from "react-router-dom";
import products from "../components/Product";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Footer from "../components/Footer";

const ProductDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  const [currentImage, setCurrentImage] = useState(0);

  if (!product) {
    return <h2 className="p-10 text-center">Product not found</h2>;
  }

  const images = product.images || [product.image];

  // 🔁 NEXT IMAGE
  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  // 🔁 PREV IMAGE
  const prevImage = () => {
    setCurrentImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // 🚀 BUY NOW
  const handleBuyNow = () => {
    const item = { ...product, quantity: 1 };

    navigate("/checkout", {
      state: {
        cartItems: [item],
        totalPrice: product.price
      }
    });
  };

  return (
    <>
      <div className="p-6 grid md:grid-cols-2 gap-10 max-w-7xl mx-auto">

        {/* 🔥 IMAGE SECTION */}
        <div className="flex gap-4">

          {/* THUMBNAILS */}
          <div className="flex flex-col gap-3">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setCurrentImage(index)}
                className={`h-16 w-16 object-contain border cursor-pointer rounded ${
                  currentImage === index
                    ? "border-orange-500"
                    : "border-gray-300"
                }`}
              />
            ))}
          </div>

          {/* MAIN IMAGE */}
          <div className="relative flex-1 bg-white p-4 rounded shadow">

            <img
              src={images[currentImage]}
              alt=""
              className="w-full h-[400px] object-contain transition duration-300 hover:scale-105"
            />

            {/* LEFT ARROW */}
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
            >
              <FaChevronLeft />
            </button>

            {/* RIGHT ARROW */}
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
            >
              <FaChevronRight />
            </button>

          </div>

        </div>

        {/* 📄 PRODUCT DETAILS */}
        <div>

          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-gray-600 mt-3">
            {product.description || "No description available"}
          </p>

          {/* PRICE */}
          <p className="text-3xl text-green-600 font-bold mt-4">
            ₹{product.price}
          </p>

          {/* STOCK */}
          <p className="mt-2">
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">In Stock</span>
            ) : (
              <span className="text-red-500 font-semibold">Out of Stock</span>
            )}
          </p>

          {/* DELIVERY */}
          <p className="mt-2 text-sm text-gray-600">
            FREE delivery by <b>{product.delivery || "Tomorrow"}</b>
          </p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6">

            <button
              onClick={() => addToCart({ ...product, quantity: 1 })}
              className="bg-yellow-400 hover:bg-yellow-500 px-6 py-3 rounded font-semibold"
            >
              Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded font-semibold"
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
};

export default ProductDetails;