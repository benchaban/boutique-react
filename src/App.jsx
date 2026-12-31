import { useState } from "react";
import produits, { categories } from "./data/produits";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";

function App() {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorieActive, setCategorieActive] = useState("tous");

  const handleAjouterAuPanier = (produit) => {
    setPanier((prev) => [...prev, produit]);
  };

  const handleSupprimerArticle = (id) => {
    setPanier((prev) => {
      const index = prev.findIndex((item) => item.id === id);
      if (index === -1) return prev;
      const copie = [...prev];
      copie.splice(index, 1);
      return copie;
    });
  };

  const handleBasculerFavori = (id) => {
    setFavoris((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const produitsFiltres =
    categorieActive === "tous"
      ? produits
      : produits.filter((p) => p.category === categorieActive);

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />

      <main className="container">
        <section id="produits">
          <h2>Produits</h2>
          <CategoryFilter
            categories={categories}
            categorieActive={categorieActive}
            onChoisirCategorie={setCategorieActive}
          />
          <ProductList
            produits={produitsFiltres}
            favoris={favoris}
            onBasculerFavori={handleBasculerFavori}
            onAjouterAuPanier={handleAjouterAuPanier}
          />
        </section>

        <section id="panier">
          <h2>Panier</h2>
          <Panier
            articles={panier}
            onSupprimerArticle={handleSupprimerArticle}
          />
        </section>
      </main>
    </div>
  );
}

export default App;