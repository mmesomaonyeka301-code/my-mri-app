function Shop() {
  return (
    <div className="shop">

      <h1>Shop Our Collection</h1>

      <div className="products">

        {/* MEN CLOTHES */}
        <div className="product-card">
          <img src="https://i.pinimg.com/736x/96/fa/0d/96fa0d200b37e2769a0dc31bb93bc92c.jpg" alt="Men Outfit" />
          <h3>Men Luxury Outfit</h3>
          <p>₦45,000</p>
          <button>Add to Cart</button>
        </div>

        {/* MEN SHOES */}
        <div className="product-card">
          <img src="https://i.pinimg.com/736x/b7/e3/da/b7e3da0bf8710768c2e4d428397cff77.jpg" alt="Men Shoes" />
          <h3>Men Classic Shoes</h3>
          <p>₦38,000</p>
          <button>Add to Cart</button>
        </div>

        {/* WOMEN CLOTHES */}
        <div className="product-card">
          <img src="https://i.pinimg.com/736x/7f/45/6d/7f456dcdac144b4630ef1d282ae6fecd.jpg" alt="Women Dress" />
          <h3>Elegant Women Dress</h3>
          <p>₦52,000</p>
          <button>Add to Cart</button>
        </div>

        {/* WOMEN SHOES */}
        <div className="product-card">
          <img src="https://i.pinimg.com/736x/36/8e/e4/368ee4e34025c0cf754d0f0840a24578.jpg" alt="Women Heels" />
          <h3>Luxury Women Heels</h3>
          <p>₦40,000</p>
          <button>Add to Cart</button>
        </div>

      </div>

    </div>
  );
}

export default Shop;