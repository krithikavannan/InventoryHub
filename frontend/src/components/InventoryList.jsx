import React, { useEffect, useState } from "react";
import { getInventory } from "../services/api";

function InventoryList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const result = await getInventory();
      console.log(result); // add this line
      setItems(result.data);
    } catch (error) {
      console.error("Error fetching inventory:", error);
    }
  };

  return (
    <div>
      <h2>Inventory Items</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - Quantity: {item.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InventoryList;