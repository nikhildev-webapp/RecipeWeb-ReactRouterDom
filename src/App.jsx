
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './componets/Navbar'
import NotFound from './Pages/NotFound'
import About from './Pages/About'
import Search from './Pages/Search'
import RecipeDetails from './Pages/RecipeDetails'
import Recipes from './Pages/Recipes'
import Home from './Pages/Home'

function App() {
 

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/recipes' element={<Recipes/>}/>
        <Route path='/recipes/:id' element={<RecipeDetails/>}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </>
  )
}

export default App
