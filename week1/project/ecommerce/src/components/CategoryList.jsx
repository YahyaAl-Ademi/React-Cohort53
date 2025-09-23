


export default function CategoryList({ categories, selectedCategory, setSelectedCategory }) {
    return (
      <div className="category-list">
        {/* <button
          className={`category-button ${selectedCategory === "all" ? "active" : ""}`}
          onClick={() => setSelectedCategory("all")}
        >
          All
        </button> */}
 
        {categories.map((category) => (
          <button
            key={category}
            className={`category-button ${selectedCategory === category ? "active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category.replace("FAKE: ", "")}
          </button>
        ))}
      </div>
    );
  }
  