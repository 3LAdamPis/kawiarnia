import CoffeeList from './CoffeeList.jsx'

function App({ id, nazwa, typ, opis, nowosc }) {
  const orderOne = {
    id: 1,
    nazwa: "test",
    typ: "Espresso",
    opis: "test",
    nowosc: true
  };

  return (
    <>
      <h2>Lista kaw na sprzedaż</h2>
      <div className="coffee-list">
        <CoffeeList>
        </CoffeeList>
      </div>
    </>
  );
}

export default App
