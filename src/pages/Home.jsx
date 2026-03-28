import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import products from "../components/Product";
import ProductCard from "../components/ProductCard";

const Home = () => {

return (

<>



<div className="bg-gray-200 p-6 min-h-screen">

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

{products.map(product => (

<ProductCard
key={product.id}
product={product}
/>

))}

</div>

</div>

<Footer/>

</>

);

};

export default Home;