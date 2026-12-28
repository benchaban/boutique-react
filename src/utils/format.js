export const formatPrix = (prix) => {
  const valeur = Number(prix);
  if (Number.isNaN(valeur)) return "0.00 €";
  return `${valeur.toFixed(2)} €`;
};