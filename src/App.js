import { useState } from "react";

function App() {
  // Simple product list (local data)
  const products = [
    { id: 1, name: "iPhone 13", price: 700, category: "phone" },
    { id: 2, name: "Samsung Galaxy S21", price: 650, category: "phone" },
    { id: 3, name: "Google Pixel 6a", price: 450, category: "phone" },
    { id: 4, name: "Dell Laptop", price: 800, category: "laptop" },
    { id: 5, name: "HP Pavilion Laptop", price: 750, category: "laptop" }
  ];

  // User preference input
  const [preference, setPreference] = useState("");

  // Recommended products result
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  // Function to simulate AI recommendation
  const getRecommendations = () => {
    // Very simple logic to mimic AI behavior
    // (This can later be replaced by real AI API)

    let filteredProducts = products;

    // If user mentions "phone"
    if (preference.toLowerCase().includes("phone")) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === "phone"
      );
    }

    // If user mentions price under 500
    if (preference.includes("500")) {
      filteredProducts = filteredProducts.filter(
        (product) => product.price <= 500
      );
    }

    setRecommendedProducts(filteredProducts);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Product Recommendation App</h1>

      {/* Product List */}
      <h3>Available Products</h3>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price}
          </li>
        ))}
      </ul>

      {/* User Input */}
      <h3>Enter your preference</h3>
      <input
        type="text"
        placeholder="e.g. phone under $500"
        value={preference}
        onChange={(e) => setPreference(e.target.value)}
        style={{ padding: "5px", width: "250px" }}
      />

      <br /><br />

      <button onClick={getRecommendations}>
        Get Recommendations
      </button>

      {/* Recommendation Result */}
      <h3>Recommended Products</h3>

      {recommendedProducts.length === 0 ? (
        <p>No recommendations yet.</p>
      ) : (
        <ul>
          {recommendedProducts.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
