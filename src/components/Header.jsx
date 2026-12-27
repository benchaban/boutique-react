const Header = ({ cartCount = 0 }) => {
  return (
    <header className="header">
      <div className="brand">Ma Boutique</div>
      <nav className="nav">
        <a href="#accueil">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#panier">Panier{cartCount > 0 ? ` (${cartCount})` : ""}</a>
      </nav>
    </header>
  );
};

export default Header;