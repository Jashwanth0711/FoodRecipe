import FoodItem from "./FoodItem"

export default function FoodList({ foodData,SetFoodId}) {
  return (
    <div>
      {foodData.map((food) => (
        <FoodItem SetFoodId={SetFoodId} key={food.id} food={food} />
      ))}
    </div>
  )
}
