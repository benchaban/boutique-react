import { useState } from "react";

const FormulaireContact = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nom.trim() || !email.trim() || !message.trim()) {
      setErreur("Veuillez remplir tous les champs obligatoires.");
      setEnvoye(false);
      return;
    }

    if (!email.includes("@")) {
      setErreur("Veuillez saisir une adresse e-mail valide (avec @).");
      setEnvoye(false);
      return;
    }

    setErreur("");
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        placeholder="Message"
        rows="4"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />
      <button type="submit">Envoyer</button>

      {erreur && <p className="form-error">{erreur}</p>}
      {envoye && (
        <p className="form-success">Merci, votre message est envoyé</p>
      )}
    </form>
  );
};

export default FormulaireContact;