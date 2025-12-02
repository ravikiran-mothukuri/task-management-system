function HeroBanner({ title, subtitle, ctaText, imageUrl }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <button>{ctaText}</button>
      </div>
      <div className="hero-image">
        <img src={imageUrl} alt="" />
      </div>
    </section>
  );
}

export default HeroBanner;