import styles from "./FoodItem.module.css";

export default function FoodItem({ food ,SetFoodId}) {
  return (
    <div className={styles.card}>
      <img src={food.image} alt={food.title} />
      <h1>{food.title}</h1>
      <button onClick={()=>{console.log(food.id)
            SetFoodId(food.id)
      }}>View Recipe</button>
    </div>
  );
}
