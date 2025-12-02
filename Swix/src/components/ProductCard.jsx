function ProductCard({ p }) {
  return (
    <article className="product-card" role="article">
      <div className="thumb"><img src={p.img} alt={p.name} /></div>
      <div className="meta">
        <div className="title">{p.name}</div>
        <div className="qty">{p.qty}</div>
        <div className="price">₹{p.price}</div>
      </div>
      <button className="add-btn">+ Add</button>
    </article>
  );
}

export default ProductCard;