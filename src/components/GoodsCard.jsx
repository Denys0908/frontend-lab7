function GoodsCard({ image, name, price, currency = "грн", unit = "" }) {
  return (
    <article className="goods-card">
      <div className="goods-image-wrapper">
        <img src={image} alt={name} className="goods-image" loading="lazy" />
      </div>
      <div className="goods-info">
        <h3 className="goods-name">{name}</h3>
        <p className="goods-price">
          Ціна: <strong>{price} {currency}</strong>
          {unit ? <span className="goods-unit"> ({unit})</span> : null}
        </p>
      </div>
    </article>
  );
}

export default GoodsCard;