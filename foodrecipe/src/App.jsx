import { useState } from "react"
import Itemsearch from "./components/Itemsearch"
import FoodList from "./components/FoodList"
import Nav from "./components/Nav"
import "./App.css"
import Container from "./components/container"
import InnerContainer from "./components/InnerContainer"
import FoodDetail from "./components/Fooddetails"

function App() {
  const [foodData, SetFoodData] = useState([])
  const [foodId,SetFoodId]=useState("658615")

  return (
    <div>
      <Nav />
      <Itemsearch SetFoodData={SetFoodData} />
      <Container>
       <InnerContainer>
        <FoodList SetFoodId={SetFoodId} foodData={foodData} />
       </InnerContainer>
       <InnerContainer>
        <FoodDetail foodId={foodId}/>
      </InnerContainer>
      </Container>
      
    </div>
  )
}

export default App
