function MiniBanners({ banners }) {
  return (
    <div className="mini-banners">
      {banners.map(b => (
        <div key={b.id} className="mini-banner">
          <div className="text">
            <h4>{b.title}</h4>
            <p>{b.subtitle}</p>
            <button>{b.cta}</button>
          </div>
          <img src={b.imageUrl} alt="" />
        </div>
      ))}
    </div>
  );
}

export default MiniBanners;