import { useEffect, useState } from "react"
import styles from "./Search.module.css"
const URL="https://api.spoonacular.com/recipes/complexSearch"
const API_KEY="16eac25c47634ba18405ca69726d64b9"
export default function Itemsearch({SetFoodData}){
    const[query,Setquery]=useState("pizza")
    useEffect(()=>{
       async function FoodFetch(){
           const res= await fetch(`${URL}?query=${query}&apiKey=${API_KEY}`)
           const data=await res.json()
           console.log(data.results)
           SetFoodData(data.results)
        }
       FoodFetch()
    },[query])
    return (
        <div className={styles.searchContainer}>
        <input className={styles.input} value={query} type="text" onChange={(e)=>Setquery(e.target.value)}/>
        </div>
    )
}