import React from "react";

export type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    title: "Tai nghe Bluetooth",
    price: 350000,
    image: "https://picsum.photos/300/200?1",
  },
  {
    id: 2,
    title: "Bàn phím cơ",
    price: 1200000,
    image: "https://picsum.photos/300/200?2",
  },
  {
    id: 3,
    title: "Chuột gaming",
    price: 500000,
    image: "https://picsum.photos/300/200?3",
  },
];

export const ProductManager = () => {
  const [productList, setProductList] =
    React.useState<Product[]>(initialProducts);
  const [newProductName, setNewProductName] = React.useState("");

  // ➕ Add product
  const handleAddProduct = () => {
    if (!newProductName.trim()) return;

    const newProduct: Product = {
      id: Date.now(), // id đơn giản
      title: newProductName,
      price: 0,
      image: "https://picsum.photos/300/200?random",
    };

    setProductList([...productList, newProduct]);
    setNewProductName("");
  };

  // ❌ Delete product
  const handleDelete = (id: number) => {
    const updatedProducts = productList.filter((product) => product.id !== id);

    setProductList(updatedProducts);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Product Manager</h1>

      {/* Input add product */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={newProductName}
          onChange={(e) => setNewProductName(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={handleAddProduct}
          className="px-4 bg-blue-500 text-white rounded"
        >
          Thêm
        </button>
      </div>

      {/* Product list */}
      <div className="flex gap-4 flex-wrap">
        {productList.map((p) => (
          <div key={p.id} className="border p-3 rounded w-48">
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-28 object-cover mb-2"
            />
            <div className="font-semibold">{p.title}</div>
            <div>{p.price.toLocaleString()} đ</div>

            <button
              onClick={() => handleDelete(p.id)}
              className="mt-2 w-full bg-red-500 text-white py-1 rounded"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
