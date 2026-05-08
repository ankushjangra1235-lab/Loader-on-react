import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import "../"
const Navbar = () => {
  return (
    <div>
      <button>
        <NavLink className={({isActive})=>
        isActive ? "active":""
        }
        to={"/Home"}>Home</NavLink>
      </button>
      <button>
        <NavLink className={({isActive})=>
        isActive ? "active":""
        }
        to={"/About"}>About</NavLink>
      </button>
      <button>
        <NavLink className={({isActive})=>
        isActive ? "active":""
        }
        to={"/NotFound"}>NotFound</NavLink>
      </button>
      <button>
        <Link to={"/About"}>About</Link>
        </button>
      <button><Link to={"/"}>Not Found</Link></button>
    </div>
  )
}

export default Navbar
