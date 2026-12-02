import GoodsCard from "./GoodsCard.jsx";

function GoodsGallery({ title, items, currency }) {
  return (
    <section className="task-card" aria-labelledby="goods-gallery-heading">
      <header className="section-header">
        <h2 id="goods-gallery-heading" className="section-title">
          {title}
        </h2>
        <span className="items-counter">Товарів у галереї: {items.length}</span>
      </header>

      <div className="goods-grid">
        {items.map((item) => (
          <GoodsCard
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
            currency={currency}
            unit={item.unit}
          />
        ))}
      </div>
    </section>
  );
}

export default GoodsGallery;