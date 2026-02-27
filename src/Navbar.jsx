import {Link, NavLink} from 'react-router-dom';


function Navbar(){
  return(
    <nav className="navbar">
      <NavLink to="/" className="logo">MRI Collections</NavLink>
      
      <ul className="links">
        <li>
        <NavLink to="/" className="nav-link">Home</NavLink>
        </li>

        <li>
       <Link to="/about" className="nav-link">About</Link>
          </li>

        <li>
          <Link to="/collections" className="nav-link">Collections </Link>
          </li>

        <li>
          <NavLink to="/shop" className="nav-link">Shop</NavLink>
          </li>

      </ul>

    </nav>
  )
}

export default Navbar;