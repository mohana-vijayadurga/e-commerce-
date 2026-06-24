import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";

function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const products = [
    {
      name: "Dell Inspiron 15",
      price: "₹45,990",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
    },
    {
      name: "Lenovo IdeaPad Slim 3",
      price: "₹43,990",
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
    },
    {
      name: "Asus VivoBook 15",
      price: "₹49,990",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
    },
    {
      name: "Acer Aspire 5",
      price: "₹46,990",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600",
    },
    {
      name: "Apple MacBook Air M1",
      price: "₹89,990",
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600",
    },
    {
      name: "Dell XPS 13",
      price: "₹1,29,990",
      image: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600",
    },
    {
      name: "HP Envy x360",
      price: "₹79,990",
      image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=600",
    },
    {
      name: "Lenovo ThinkPad E14",
      price: "₹69,990",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
    },
    {
      name: "Asus ROG Zephyrus G14",
      price: "₹1,19,990",
      image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=600",
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  return (
    <>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Welcome to E-Commerce Store</h1>
        <h3>Top Laptop Collection</h3>

        <h2>🛒 Cart Items: {cart.length}</h2>

        <button
          onClick={() => navigate("/cart")}
          style={{
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          Go To Cart
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
      >
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            image={product.image}
            onAddToCart={() => addToCart(product)}
          />
        ))}
      </div>
    </>
  );
}

export default Home;