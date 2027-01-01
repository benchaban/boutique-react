import { useState } from "react";
import produits, { categories } from "./data/produits";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import BarreRecherche from "./components/BarreRecherche";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import FormulaireCommande from "./components/FormulaireCommande";
import FormulaireContact from "./components/FormulaireContact";

function App() {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorieActive, setCategorieActive] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [messageCommande, setMessageCommande] = useState("");

  const handleAjouterAuPanier = (produit) => {
    setMessageCommande("");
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

  const handleConfirmerCommande = (nomClient) => {
    setPanier([]);
    setMessageCommande(`Merci ${nomClient}, votre commande est enregistrée`);
  };

  const texte = recherche.trim().toLowerCase();
  const produitsFiltres = produits.filter((p) => {
    const correspondCategorie =
      categorieActive === "tous" || p.category === categorieActive;
    const correspondRecherche =
      texte === "" || p.title.toLowerCase().includes(texte);
    return correspondCategorie && correspondRecherche;
  });

  return (
    <div className="app">
      <Header nombreArticles={panier.length} />

      <main className="container">
        <section id="categories">
          <h2>Catégories</h2>
          <CategoryFilter
            categories={categories}
            categorieActive={categorieActive}
            onChoisirCategorie={setCategorieActive}
          />
        </section>

        <section id="produits">
          <h2>Nos produits</h2>
          <BarreRecherche valeur={recherche} onChanger={setRecherche} />
          <ProductList
            produits={produitsFiltres}
            favoris={favoris}
            onBasculerFavori={handleBasculerFavori}
            onAjouterAuPanier={handleAjouterAuPanier}
          />
        </section>

        <section id="panier">
          <h2>Mon panier</h2>
          <Panier
            articles={panier}
            onSupprimerArticle={handleSupprimerArticle}
          />

          {messageCommande && (
            <p className="form-success">{messageCommande}</p>
          )}

          {panier.length > 0 && (
            <FormulaireCommande
              onConfirmerCommande={handleConfirmerCommande}
            />
          )}
        </section>

        <section id="contact">
          <h2>Contactez-nous</h2>
          <FormulaireContact />
        </section>
      </main>
    </div>
  );
}

export default App;