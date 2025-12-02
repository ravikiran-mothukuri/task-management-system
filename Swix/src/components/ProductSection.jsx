function ProductSection({ title, products }) {
  return (
    <section className="product-section">
      <div className="section-header">
        <h3>{title}</h3>
        <a className="see-all">See all →</a>
      </div>

      <div className="product-list" role="list">
        {products.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}

export default ProductSection;