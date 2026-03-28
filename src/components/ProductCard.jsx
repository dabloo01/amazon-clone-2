import { FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  // ✅ open product page in new tab
  const openProduct = () => {
    window.open(`/product/${product.id}`, "_blank");
  };

  return (
    <div
      onClick={openProduct}   // ✅ click whole card
      className="bg-white p-4 border rounded hover:shadow-lg transition cursor-pointer"
    >

      {/* image */}
      <img
        src={product.image}
        alt={product.title}
        className="h-52 w-full object-contain"
      />

      {/* sponsored */}
      <p className="text-xs text-gray-500 mt-2">
        Sponsored
      </p>

      {/* title */}
      <h2 className="text-sm font-medium mt-1 line-clamp-2 hover:text-blue-600">
        {product.title}
      </h2>

      {/* rating */}
      <div className="flex items-center gap-1 mt-1">
        <div className="flex text-orange-400 text-sm">
          <FaStar/><FaStar/><FaStar/><FaStar/><FaStar/>
        </div>

        <span className="text-xs text-blue-600">
          ({product.reviews})
        </span>
      </div>

      {/* bought */}
      <p className="text-xs text-gray-500">
        {product.bought}
      </p>

      {/* price */}
      <div className="mt-2">
        <p className="text-xl font-semibold">
          ₹{product.price}
        </p>

        <p className="text-xs text-gray-500">
          M.R.P: <span className="line-through">₹{product.mrp}</span>
          <span className="text-green-600 ml-2">
            ({product.discount}% off)
          </span>
        </p>

        <p className="text-green-600 text-xs">
          Save {product.coupon}% with coupon
        </p>
      </div>

      {/* delivery */}
      <p className="text-xs mt-1">
        FREE delivery <b>{product.delivery}</b>
      </p>

      {/* ✅ FIXED BUTTON */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // ✅ PREVENT CARD CLICK
          addToCart({ ...product, quantity: 1 });
        }}
        className="bg-yellow-400 hover:bg-yellow-500 w-full mt-3 py-1 rounded-full text-sm font-semibold"
      >
        Add to cart
      </button>

    </div>
  );
}

export default ProductCard;