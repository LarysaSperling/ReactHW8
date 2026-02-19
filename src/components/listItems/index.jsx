import { useEffect, useState } from "react";
import styles from "./styles.module.css";

export default function ListItems() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    const value = inputValue.trim();
    if (!value) return;

    setItems((prev) => [...prev, value]);
    setInputValue("");
  };

  
  useEffect(() => {
    console.log("Компонент ListItems обновлен");
  }, []);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Список</h2>

      <div className={styles.controls}>
        <label htmlFor="list-input">Введите элемент:</label>

<input
  id="list-input"
  name="listInput"
  className={styles.input}
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  placeholder="Введите элемент..."
/>

        <button className={styles.button} onClick={addItem}>
          Добавить
        </button>
      </div>

      <ul className={styles.list}>
        {items.map((item, index) => (
          <li className={styles.item} key={`${item}-${index}`}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
