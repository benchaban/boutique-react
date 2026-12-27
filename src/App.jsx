import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import produits from "./data/produits";
import "./App.css";

const App = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (produit) => {
    setCart((prev) => [...prev, produit]);
  };

  return (
    <div className="app">
      <Header cartCount={cart.length} />

      <main className="main">
        <Section titre="Nos produits">
          <ProductList produits={produits} onAddToCart={handleAddToCart} />
        </Section>
      </main>

      <Footer />
    </div>
  );
};

export default App;