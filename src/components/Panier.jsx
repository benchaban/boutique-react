import { formatPrix } from "../utils/format";

const Panier = ({ articles = [], onSupprimerArticle }) => {
  if (!articles || articles.length === 0) {
    return <p className="empty-message">Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, item) => somme + item.price, 0);

  return (
    <div className="panier">
      <ul className="panier-list">
        {articles.map((article) => (
          <li key={article.id} className="panier-item">
            <span className="panier-title">{article.title}</span>
            <span className="panier-price">{formatPrix(article.price)}</span>
            <button
              type="button"
              className="btn-remove"
              onClick={() => onSupprimerArticle(article.id)}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>

      <p className="panier-total">Total : {formatPrix(total)}</p>
    </div>
  );
};

export default Panier;