import { formatPrix } from "../utils/format";

const ProductCard = ({
  produit,
  estFavori,
  onBasculerFavori,
  onAjouterAuPanier,
}) => {
  const estPromo = produit.discountPercentage > 10;
  const stockLimite = produit.stock < 10;

  return (
    <article className="product-card">
      <div className="badges">
        {estPromo && <span className="badge badge-promo">Promo</span>}
        {stockLimite && (
          <span className="badge badge-stock">Stock limité</span>
        )}
      </div>

      <img
        src={produit.thumbnail}
        alt={produit.title}
        className="product-image"
      />

      <h3 className="product-title">{produit.title}</h3>
      <p className="product-price">{formatPrix(produit.price)}</p>

      <div className="product-actions">
        <button
          type="button"
          className="btn-heart"
          aria-label="Ajouter aux favoris"
          onClick={() => onBasculerFavori(produit.id)}
        >
          {estFavori ? "♥" : "♡"}
        </button>

        <button
          type="button"
          className="btn-add"
          onClick={() => onAjouterAuPanier(produit)}
        >
          Ajouter au panier
        </button>
      </div>
    </article>
  );
};

export default ProductCard;