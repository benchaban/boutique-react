import { formatPrix } from "../utils/format";

const ProductCard = ({
  titre,
  title,
  prix,
  price,
  image,
  thumbnail,
  remise,
  discountPercentage,
  stock,
  onAddToCart,
}) => {
  const nomProduit = titre ?? title ?? "Produit";
  const prixProduit = prix ?? price ?? 0;
  const imageProduit = image ?? thumbnail ?? "";
  const remiseProduit = remise ?? discountPercentage ?? 0;
  const stockProduit = stock ?? 0;

  const isPromo = Number(remiseProduit) > 10;
  const isLowStock = Number(stockProduit) < 10;

  return (
    <article className="product-card">
      <div className="badges">
        {isPromo && <span className="badge badge-promo">Promo</span>}
        {isLowStock && <span className="badge badge-stock">Stock limité</span>}
      </div>

      {imageProduit && (
        <img src={imageProduit} alt={nomProduit} className="product-image" />
      )}
      <h3 className="product-title">{nomProduit}</h3>
      <p className="product-price">{formatPrix(prixProduit)}</p>

      <button type="button" className="btn-add" onClick={onAddToCart}>
        Ajouter au panier
      </button>
    </article>
  );
};

export default ProductCard;