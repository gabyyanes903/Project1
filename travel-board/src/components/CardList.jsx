import Card from './Card.jsx';
import { destinations } from '../data/destinations.js';

const CardList = () => {
  return (
    <div className="card-grid">
      {destinations.map((destination) => (
        <Card
          key={destination.id}
          name={destination.name}
          country={destination.country}
          description={destination.description}
          bestSeason={destination.bestSeason}
          image={destination.image}
        />
      ))}
    </div>
  );
};

export default CardList;