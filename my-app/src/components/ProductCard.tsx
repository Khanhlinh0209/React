type ProductCardProps = {
  title: string;
  price: number;
  image: string;
  onAddToCart: () => void;
};

function ProductCard({ title, price, image, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow w-64 text-center">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />

      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-gray-600 mb-3">{price.toLocaleString()} đ</p>

      <button
        onClick={onAddToCart}
        className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
