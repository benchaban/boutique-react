const Section = ({ titre, children }) => {
  return (
    <section className="section" id="produits">
      <h2>{titre}</h2>
      {children}
    </section>
  );
};

export default Section;