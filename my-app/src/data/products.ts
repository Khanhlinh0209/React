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
