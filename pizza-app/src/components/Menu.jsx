import { pizzaData } from "../menu";
import Pizza from "./Pizza";
export default function Menu() {
  const numberOfPizza = pizzaData.length;
  return (
    <>
      <main className="menu">
        <h2>Our Menu</h2>
        <ul className="pizzas">
          {numberOfPizza > 0 ? (
            pizzaData.map((data) => <Pizza key={data.name} {...data} />)
          ) : (
            <p>There is no pizza right now</p>
          )}
        </ul>
      </main>
    </>
  );
}
