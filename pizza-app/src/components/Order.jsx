export default function Order({ isOpen, closeHour, openHour }) {
  return (
    isOpen && (
      <div className="order">
        <p>
          Currenly is open util {closeHour} :00 Come visit use or order and the
          open hour is {openHour}:00
        </p>
        <button className="btn"> Order</button>
      </div>
    )
  );
}
