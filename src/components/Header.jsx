const Header = ({ nombreArticles = 0 }) => {
  return (
    <header className="header">
      <div className="header-brand">Ma Boutique</div>
      <nav className="header-nav">
        <a href="#accueil">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#panier">Panier ({nombreArticles})</a>
      </nav>
    </header>
  );
};

export default Header;