export default function Pizza({
  name,
  photoName,
  ingredients,
  price,
  soldOut,
}) {
  // if (soldOut) {
  //   return null;
  // }
  return (
    <div className={`pizza ${soldOut ? "sold-out" : null}`}>
      <img src={photoName} alt={name} />
      <div>
        <h3>{name}</h3>
        <p>{ingredients}</p>
        <span>
          {" "}
          {soldOut ? <span> Sold out </span> : <span> {price} </span>}
        </span>
      </div>
    </div>
  );
}
