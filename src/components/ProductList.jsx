import ProductCard from "./ProductCard";

const ProductList = ({ produits = [], onAddToCart }) => {
  if (!produits || produits.length === 0) {
    return <p className="empty-message">Aucun produit</p>;
  }

  return (
    <div className="product-grid">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          title={produit.title}
          price={produit.price}
          thumbnail={produit.thumbnail}
          discountPercentage={produit.discountPercentage}
          stock={produit.stock}
          onAddToCart={() => onAddToCart?.(produit)}
        />
      ))}
    </div>
  );
};

export default ProductList;