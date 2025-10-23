import styles from "./item.module.css";

export default function Item({ item }) {
  return (
    <div className={styles.itemContainer}>
      <div className={styles.imageContainer}>
        <img
          src={`https://spoonacular.com/cdn/ingredients_100x100/${item.image}`}
          alt={item.name}
        />
      </div>
      <div className={styles.nameContainer}>
        <h3 className={styles.name}>{item.name}</h3>
        <h3 className={styles.amount}>
          {item.amount} {item.unit}
        </h3>
      </div>
    </div>
  );
}
