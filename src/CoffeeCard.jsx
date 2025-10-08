function CoffeeCard({ id, nazwa, typ, opis, nowosc }) {
  return (
    <div className="coffee-card">
      <h3>{nazwa}</h3>
      <p>Typ: {typ}</p>
      <p>Opis: {opis}</p>
      {nowosc && <div className="badge">NOWOŚĆ!</div>}
    </div>
  );
}

export default CoffeeCard;
