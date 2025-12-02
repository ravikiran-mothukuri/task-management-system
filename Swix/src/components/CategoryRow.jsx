function CategoryRow({ categories }) {
  return (
    <div className="category-row" role="list">
      {categories.map(cat => (
        <button key={cat.id} className="category-item" aria-label={cat.name}>
          <img src={cat.iconUrl} alt="" />
          <span>{cat.name}</span>
        </button>
      ))}
    </div>
  );
}

export default CategoryRow;