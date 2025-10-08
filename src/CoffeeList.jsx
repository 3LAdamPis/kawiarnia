import CoffeeCard from './CoffeeCard';

function CoffeeList({ coffees }) {
  return (
    <div className="coffee-list">
      {coffees.map(coffee => (
        <CoffeeCard key={coffee.id} {...coffee} />
      ))}
    </div>
  );
}

export default CoffeeList;
