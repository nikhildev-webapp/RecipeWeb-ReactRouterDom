import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
const recipes = [
  {id:1,title:'Pizza',decription:'Bake dough,add toppings,enjoy'},
  {id:2,title:'Pasta',decription:'Cook pasta, add sauce, serve hot'},
  {id:3,title:'Burger',decription:'Grill patty,add veggie,serve fresh'},
]

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const recipe = recipes.find((r) => r.id === Number(id));

  if (!recipe) {
    return <p>Recipe not found</p>
  }
  return (
    <>
      <div style={{ padding: '20px' }}>
        <h2>{recipe.title}</h2>
        <h2>{recipe.decription}</h2>
      </div>
    </>
  )
}

export default RecipeDetails