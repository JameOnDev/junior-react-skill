import LikePoke from "./LikePoke";


function FavPoke({ fav }) {
  return (
    <div>
      <h2>Your favourite pokemon</h2>
      {fav.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        fav.map((data) => (
          <div key={data.id} className="fav-item">
            <h3>{data.name}</h3>
            <img
              src={data.sprites?.other?.home?.front_default || data.sprites?.front_default}
              alt={data.name}
              width="80"
            />
            <LikePoke/>
          </div>
        ))
      )}
    </div>
  );
}

export default FavPoke;
