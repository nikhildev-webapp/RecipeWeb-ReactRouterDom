import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    const linkStyle =({isActive})=> {
        margin:10;
        textDecoration: 'none';
        color: isActive ? "orange" : 'black';
        fontWeight: isActive ? 'bold' : 'normal';
    }

  return (
      <>
          <nav style={{padding:'10px', background:'#f2f2f2',display:'flex',justifyContent:'center',gap:'100px'}}>
            <NavLink to="/"style={linkStyle}>Home</NavLink>
            <NavLink to="/recipes" style={linkStyle}>Recipes</NavLink>
            <NavLink to="/search"  style={linkStyle}>Search</NavLink>
            <NavLink to="/about"   style={linkStyle}>About</NavLink>
          </nav>
      </>
  )
}

export default Navbar