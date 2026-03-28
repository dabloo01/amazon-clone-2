import { FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {

  const { cartItems, removeFromCart, addToCart } = useCart();
  const navigate = useNavigate();

  // 💰 subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // 🚀 HANDLE CHECKOUT
  const handleCheckout = () => {
    navigate("/checkout", {
      state: {
        cartItems,
        totalPrice: subtotal
      }
    });
  };

  return (
    <div className="bg-gray-200 min-h-screen p-6">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">

        {/* 🛒 LEFT - CART ITEMS */}
        <div className="md:col-span-2 bg-white p-6">

          {/* title */}
          <div className="flex justify-between border-b pb-3">
            <h1 className="text-2xl">Shopping Cart</h1>
            <p className="text-sm text-gray-600 mt-2">Price</p>
          </div>

          {/* empty */}
          {cartItems.length === 0 && (
            <p className="text-center mt-6 text-gray-500">
              Your cart is empty
            </p>
          )}

          {/* products */}
          {cartItems.map((product) => (
            <div
              key={product.id}
              className="flex justify-between mt-6 border-b pb-6"
            >
              <div className="flex gap-6">
                <img src={product.image} className="h-40" />

                <div className="max-w-xl">
                  <h2 className="text-lg">{product.title}</h2>

                  <p className="text-green-600 text-sm mt-1">In stock</p>
                  <p className="text-sm">Fulfilled</p>

                  <p className="text-sm">
                    FREE delivery <b>{product.delivery}</b>
                  </p>

                  {/* quantity */}
                  <div className="flex items-center gap-4 mt-3">

                    <div className="flex items-center border rounded-full px-3 py-1 bg-yellow-100">

                      <FaTrash
                        className="text-sm cursor-pointer"
                        onClick={() => removeFromCart(product.id)}
                      />

                      <span className="mx-3">
                        {product.quantity}
                      </span>

                      <span
                        className="text-xl cursor-pointer"
                        onClick={() => addToCart(product)}
                      >
                        +
                      </span>
                    </div>

                    <div className="flex gap-3 text-sm text-blue-600">
                      <p
                        className="cursor-pointer"
                        onClick={() => removeFromCart(product.id)}
                      >
                        Delete
                      </p>
                      <p className="cursor-pointer">Save for later</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* price */}
              <div>
                <p className="text-lg font-semibold">
                  ₹{product.price}
                </p>
              </div>
            </div>
          ))}

          {/* subtotal */}
          {cartItems.length > 0 && (
            <div className="flex justify-end mt-6">
              <p className="text-lg">
                Subtotal ({totalItems} items):
                <span className="font-semibold"> ₹{subtotal}</span>
              </p>
            </div>
          )}

        </div>

        {/* 💳 RIGHT - CHECKOUT BOX */}
        {cartItems.length > 0 && (
          <div className="bg-white p-6 h-fit shadow rounded-lg">

            <p className="text-lg">
              Subtotal ({totalItems} items):
              <span className="font-semibold"> ₹{subtotal}</span>
            </p>

            <button
              onClick={handleCheckout}
              className="w-full mt-4 bg-yellow-400 hover:bg-yellow-500 text-black py-2 rounded-lg font-semibold"
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </div>

    </div>
  );
}

export default Cart;