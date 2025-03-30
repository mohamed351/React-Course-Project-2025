import { useState } from "react";
import Item from "./Item";

// const intialItems = [
//   { id: 1, description: "Passport", quantity: 2, packed: false },
//   { id: 1, description: "Socks", quantity: 12, packed: true },
// ];
export default function PackingList({
  listOfItems,
  onDeleteItem,
  onToggleItem,
}) {
  const [sortBy, setSortBy] = useState("input");
  let sortbyItems;
  if (sortBy == "input") sortbyItems = listOfItems;
  if (sortBy === "description") {
    sortbyItems = listOfItems
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
    console.log(sortbyItems);
  }
  if (sortBy === "packed") {
    sortbyItems = listOfItems
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <div className="list">
      <ul>
        {sortbyItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItem={onDeleteItem}
            onToggleItem={onToggleItem}
          />
        ))}
      </ul>

      <div className="action">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by Description</option>
          <option value="packed">Sort by Packed</option>
        </select>

        <button>Clear List</button>
      </div>
    </div>
  );
}
