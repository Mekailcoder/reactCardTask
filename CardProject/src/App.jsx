import "./App.css";
import Card from "./components/Card";

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹1999",
      catagory: "Electronics",
      image:
        "https://avstore.in/cdn/shop/files/1.AVStore-Sonos-Ace-Front-Angled-View-Hero-Black.jpg?v=1725620870",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹2999",
      catagory: "Gadgets",
      image:
        "https://ddfndelma2gpn.cloudfront.net/color/1591/oraimo_watch_5_black_1.webp",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "₹2499",
      catagory: "Fashion",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
  ];
  return (
    <>
      <h1>Our Product</h1>
      <Card products={products} />
    </>
  );
}

export default App;
