import Order from "./Order";

export default function Footer() {
  const currentHour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;

  const isOpen = currentHour >= openHour && currentHour <= closeHour;
  if (!isOpen) {
    return (
      <p>
        We are happy to come back between {openHour}:00 and {closeHour}:00.
      </p>
    );
  }
  return (
    <footer className="footer">
      <Order isOpen={isOpen} closeHour={closeHour} openHour={openHour} />
    </footer>
  );
}
