const Card = ({ name, country, description, bestSeason, image }) => {
    return (
      <div className="card">
        <img src={image} alt={name} className="card-image" />
  
        <h2>{name}</h2>
        <h4>{country}</h4>
        <p>{description}</p>
        <p><strong>Best time to visit:</strong> {bestSeason}</p>
  
        <button>Learn More</button>
      </div>
    );
  };
  
  export default Card;