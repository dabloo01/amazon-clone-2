import { FaSearch, FaShoppingCart, FaMapMarkerAlt } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ search, setSearch, category, setCategory, price, setPrice }) {

  const { cartItems } = useCart();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // 🔍 HANDLE SEARCH CLICK / ENTER
  const handleSearch = () => {
    navigate("/"); // go to products page
  };

  return (
    <div>

      {/* 🔝 TOP BAR */}
      <div className="bg-[#131921] text-white flex items-center justify-between px-4 py-2">

        {/* LEFT */}
        <div className="flex items-center gap-4">

          <h1
            onClick={() => navigate("/")}
            className="text-2xl font-bold cursor-pointer"
          >
            amazon<span className="text-orange-400">.in</span>
          </h1>

          <div className="flex items-center gap-1 text-sm">
            <FaMapMarkerAlt />
            <div>
              <p className="text-xs text-gray-300">Delivering to India</p>
              <p className="font-semibold">Update location</p>
            </div>
          </div>

        </div>

        {/* 🔍 SEARCH BAR */}
        <div className="flex w-[55%] h-[40px] rounded-md overflow-hidden bg-white focus-within:ring-2 focus-within:ring-orange-400">

          {/* CATEGORY */}
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              navigate("/"); // apply filter immediately
            }}
            className="bg-gray-100 text-black px-3 text-sm outline-none border-r border-gray-300"
          >
            <option value="all">All</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="general">General</option>
          </select>

          {/* INPUT */}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            placeholder="Search Amazon.in"
            className="flex-1 px-3 text-black outline-none text-sm"
          />

          {/* BUTTON */}
          <button
            onClick={handleSearch}
            className="bg-orange-400 hover:bg-orange-500 px-4 flex items-center justify-center"
          >
            <FaSearch className="text-black text-lg" />
          </button>

        </div>

        {/* RIGHT */}
        <div className="flex gap-6 text-sm">

          <div>
            <p className="text-xs">Hello, sign in</p>
            <p className="font-semibold">Account & Lists</p>
          </div>

          <div>
            <p className="text-xs">Returns</p>
            <p className="font-semibold">& Orders</p>
          </div>

          {/* CART */}
          <Link to="/cart">
            <div className="flex items-center gap-1 font-semibold cursor-pointer">
              <FaShoppingCart />
              Cart ({totalItems})
            </div>
          </Link>

        </div>

      </div>

      {/* 🔻 BOTTOM BAR */}
      <div className="bg-[#232F3E] text-white flex gap-6 px-4 py-2 items-center">

        <div className="flex items-center gap-2 cursor-pointer">
          <GiHamburgerMenu />
          All
        </div>

        {/* CATEGORY FILTERS */}
        <p onClick={() => { setCategory("mobiles"); navigate("/"); }} className="cursor-pointer">Mobiles</p>
        <p onClick={() => { setCategory("electronics"); navigate("/"); }} className="cursor-pointer">Electronics</p>
        <p onClick={() => { setCategory("fashion"); navigate("/"); }} className="cursor-pointer">Fashion</p>
        <p onClick={() => { setCategory("books"); navigate("/"); }} className="cursor-pointer">Books</p>

        {/* PRICE FILTER */}
        <select
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
            navigate("/");
          }}
          className="text-black px-2 py-1 rounded"
        >
          <option value="all">All Price</option>
          <option value="500">Under ₹500</option>
          <option value="1000">Under ₹1000</option>
          <option value="2000">Under ₹2000</option>
        </select>

      </div>

    </div>
  );
}

export default Navbar;