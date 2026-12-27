import { formatPrix } from "../utils/format";

const ProductCard = ({
  title,
  price,
  thumbnail,
  discountPercentage = 0,
  stock = 0,
  onAddToCart,
}) => {
  const isPromo = discountPercentage > 10;
  const isLowStock = stock < 10;

  return (
    <article className="product-card">
      <div className="badges">
        {isPromo && <span className="badge badge-promo">Promo</span>}
        {isLowStock && <span className="badge badge-stock">Stock limité</span>}
      </div>

      <img src={thumbnail} alt={title} className="product-image" />
      <h3 className="product-title">{title}</h3>
      <p className="product-price">{formatPrix(price)}</p>

      <button
        type="button"
        className="btn-add"
        onClick={() => onAddToCart?.({ title, price, thumbnail })}
      >
        Ajouter au panier
      </button>
    </article>
  );
};

export default ProductCard;