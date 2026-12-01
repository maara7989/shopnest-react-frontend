export default function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="category-filter" aria-label="Filter products by category">
      <button className={activeCategory === "all" ? "filter-chip active" : "filter-chip"} onClick={() => onChange("all")}>Everything</button>
      {categories.map((category) => (
        <button key={category} className={activeCategory === category ? "filter-chip active" : "filter-chip"} onClick={() => onChange(category)}>
          {category.replace(/(^\w|\s\w)/g, (letter) => letter.toUpperCase())}
        </button>
      ))}
    </div>
  );
}
