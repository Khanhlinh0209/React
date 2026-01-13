import { useState } from "react";
import Card from "./components/Card";
import ProductCard from "./components/ProductCard";
import ProductSearch from "./components/ProductSearch";
import { ProductManager } from "./components/ProductManager";
// import ProductCard from "./components/ProductCard";
// import { products } from "./data/products";

function App() {
  const [cartCount, setCartCount] = useState<number>(0);

  return (
    // <div className="min-h-screen bg-gray-100 p-6">
    //   {/* Cart */}
    //   <div className="mb-6 text-right font-semibold">
    //     🛒 Cart: <span className="text-blue-500">{cartCount}</span> items
    //   </div>

    //   {/* Product list */}
    //   <div className="flex gap-6 justify-center flex-wrap">
    //     {products.map((product, index) => (
    //       <ProductCard
    //         key={index}
    //         title={product.title}
    //         price={product.price}
    //         image={product.image}
    //         onAddToCart={() => setCartCount(cartCount + 1)}
    //       />
    //     ))}
    //   </div>
    // </div>

    <ProductManager />
  );
}

export default App;
