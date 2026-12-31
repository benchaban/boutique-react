import ProductCard from "./ProductCard";

const ProductList = ({
  produits = [],
  favoris = [],
  onBasculerFavori,
  onAjouterAuPanier,
}) => {
  if (!produits || produits.length === 0) {
    return <p className="empty-message">Aucun produit</p>;
  }

  return (
    <div className="product-list">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          produit={produit}
          estFavori={favoris.includes(produit.id)}
          onBasculerFavori={onBasculerFavori}
          onAjouterAuPanier={onAjouterAuPanier}
        />
      ))}
    </div>
  );
};

export default ProductList;