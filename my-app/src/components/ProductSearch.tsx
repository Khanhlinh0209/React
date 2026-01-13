import React, { useState } from "react";

export type Product = {
  title: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    title: "Tai nghe Bluetooth",
    price: 350000,
    image: "https://picsum.photos/300/200?1",
  },
  {
    title: "Bàn phím cơ",
    price: 1200000,
    image: "https://picsum.photos/300/200?2",
  },
  {
    title: "Chuột gaming",
    price: 500000,
    image: "https://picsum.photos/300/200?3",
  },
];

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Lọc sản phẩm theo search
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Search input */}
      <input
        type="text"
        className="border border-gray-300 rounded-md p-2 mb-6 w-full"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Product cards */}
      <div className="flex gap-6 justify-center flex-wrap">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow w-64 text-center"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-cover rounded-lg mb-3"
            />

            <h2 className="text-lg font-semibold">{product.title}</h2>
            <p className="text-gray-600">{product.price.toLocaleString()} đ</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSearch;
