const CategoryFilter = ({
  categories,
  categorieActive,
  onChoisirCategorie,
}) => {
  return (
    <div className="category-filter">
      <button
        type="button"
        className={categorieActive === "tous" ? "active" : ""}
        onClick={() => onChoisirCategorie("tous")}
      >
        Tous
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={categorieActive === cat ? "active" : ""}
          onClick={() => onChoisirCategorie(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;