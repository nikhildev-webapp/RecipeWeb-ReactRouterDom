import React from 'react'
import { useSearchParams } from 'react-router-dom';

const allRecipe = ['Pasta', 'pizza', 'burger', 'salad'];

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const result = allRecipe.filter((r) => {
    r.toLocaleLowerCase().includes(query.toLocaleLowerCase())
  })
  return (
    <>
      <div style={{padding:'20px'}}>
        <h2>Search Recipes</h2>
        <input value={query} onChange={(e) => setSearchParams({ q: e.target.value })} placeholder='Search for recipe' />
        
        <ul>
          {result.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default Search