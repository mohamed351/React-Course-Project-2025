import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import Logo from "./components/Logo";
import PackingList from "./components/PackingList";
import Starts from "./components/Starts";
function App() {
  const [listOfItems, setListOfItems] = useState([]);
  const handleListOfItems = (item) => {
    setListOfItems((items) => [...items, item]);
  };
  const handleDeleteItem = (id) => {
    setListOfItems((items) => items.filter((a) => a.id != id));
  };
  const handleTogglePacked = (id) => {
    setListOfItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  return (
    <div className="app">
      <Logo />
      <Form onItemAdded={handleListOfItems} />
      <PackingList
        listOfItems={listOfItems}
        onDeleteItem={handleDeleteItem}
        onToggleItem={handleTogglePacked}
      />
      <Starts />
    </div>
  );
}

export default App;
