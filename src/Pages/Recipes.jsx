import React from "react";
import { Link } from "react-router-dom";

const Recipes = () => {
  const recipes = [
    { id: 1, title: "pizza", description: "cheesy veggie pizza" },
    { id: 2, title: "pasta", description: "Cream white sauce pasta" },
    { id: 3, title: "Burger", description: "Spicy chicken Burger" },
  ];
  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>recipeList</h2>
        {recipes.map((r) => (
          <div key={r.id}>
            <h3>{r.title}</h3>
                <p>{r.description}</p>
                <Link to={`/recipes/${r.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default Recipes;
