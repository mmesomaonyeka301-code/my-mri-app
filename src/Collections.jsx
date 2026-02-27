import { Link } from "react-router-dom";
function Collections() {
  return (
    <div className="collections">

      <h1 className="our">Our Collections</h1>

      <div className="card-container">

        {/* MEN CARD */}
        <div className="card">
          <h2>Men</h2>
          <p>Bold. Sharp. Confident styles for the modern man.</p>
          <Link to="/shop">
            <button className="btn">Explore Men</button>
          </Link>
        </div>

        {/* WOMEN CARD */}
        <div className="card">
          <h2>Women</h2>
          <p>Elegant. Classy. Powerful fashion for every queen.</p>
          <Link to="/shop">
            <button className="btn">Explore Women</button>
          </Link>
        </div>

      </div>

    </div>
  );
}

export default Collections;