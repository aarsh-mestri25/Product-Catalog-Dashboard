import "./App.css";

function App() {

  return (
    <div className="home">
      <div className="hero">
        <div className="left">
          <h1>Explore Amazing Products</h1>

          <p>
            Discover products from multiple categories including electronics,
            groceries, furniture, beauty, and much more. View ratings,
            discounts, prices, stock information, and an interactive dashboard.
          </p>

          <a href="/product.html">
            <button>Explore Products</button>
          </a>
        </div>

        <div className="right">
          <div className="card">
            <h2>Dashboard Preview</h2>

            <div className="item">
              <span>👔 Men's Clothing</span>
              <span>20+</span>
            </div>

            <div className="item">
              <span>👗 Women's Clothing</span>
              <span>20+</span>
            </div>

            <div className="item">
              <span>💻 Electronics</span>
              <span>15+</span>
            </div>

            <div className="item">
              <span>💎 Jewelery</span>
              <span>10+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
