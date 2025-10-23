import { useEffect, useState } from "react"
import styles from "./Fooddetails.module.css"
import ItemList from "./ItemList2";  

export default function FoodDetail({foodId}) {
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`

  const API_KEY="16eac25c47634ba18405ca69726d64b9"
  const[food,setFood]=useState({})
  const[isLoading,setIsLoading]=useState(true)
  useEffect(()=>{
   async function FetchFood(){
      const res = await fetch(`${URL}?apiKey=${API_KEY}`)
      const data=await res.json()
      console.log(data)
      setFood(data)
      setIsLoading(false)
    }
    FetchFood()
  },[foodId])
  return (
  <div>
  <div className={styles.recipeCard}>
    <h1 className={styles.recipeName}>{food.title} </h1>
  <img className={styles.recipeImage} src={food.image} alt="" />
 <div className={styles.recipeDetails}>
  <span>
    <strong>⌚{food.readyInMinutes} Minutes</strong>
  </span>
  <span> 🧑‍🤝‍🧑<strong>Serves {food.servings}</strong></span>
  <span>
   <strong> {food.vegetarian?"🥕vegetarian":"🍗Non-vegetarian"}</strong>
  </span>
  <span><strong>{food.vegan?"🐄vegan":" "}</strong></span>
   </div>
   <div>
    💵<span><strong>{food.pricePerServing/100} Per Serving</strong></span>
   </div>
  </div>
  <div className={styles.recipeInstructions}>
    <h2><strong><u>Instructions:</u></strong></h2>
    <h2><strong><u>Ingredients:</u></strong></h2>
    <ItemList food={food} isLoading={isLoading} />
    <ol>
    {isLoading?(<p>Loading..</p>):food.analyzedInstructions[0].steps.map((step)=>(<li>{step.step}</li>))}
    </ol>
  </div>
  </div> 
  )
}
