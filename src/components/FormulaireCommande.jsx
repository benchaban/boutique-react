import { useState } from "react";

const etatInitial = {
  nom: "",
  adresse: "",
  telephone: "",
  paiement: "Paiement à la livraison",
};

const FormulaireCommande = ({ onConfirmerCommande }) => {
  const [formulaire, setFormulaire] = useState(etatInitial);
  const [erreur, setErreur] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulaire((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formulaire.nom.trim() ||
      !formulaire.adresse.trim() ||
      !formulaire.telephone.trim()
    ) {
      setErreur("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    setErreur("");
    onConfirmerCommande(formulaire.nom.trim());
    setFormulaire(etatInitial);
  };

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        name="nom"
        placeholder="Nom"
        value={formulaire.nom}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="adresse"
        placeholder="Adresse"
        value={formulaire.adresse}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="telephone"
        placeholder="Téléphone"
        value={formulaire.telephone}
        onChange={handleChange}
        required
      />
      <select
        name="paiement"
        value={formulaire.paiement}
        onChange={handleChange}
      >
        <option value="Paiement à la livraison">Paiement à la livraison</option>
        <option value="Carte bancaire">Carte bancaire</option>
      </select>

      <button type="submit">Confirmer la commande</button>
      {erreur && <p className="form-error">{erreur}</p>}
    </form>
  );
};

export default FormulaireCommande;