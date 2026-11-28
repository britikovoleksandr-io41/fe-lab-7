// Картка товару (завдання 2). Фото, назва та ціна передаються через props.
function GoodsCard({ image, name, price }) {
  return (
    <article className="goods-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p className="price">{price.toLocaleString('uk-UA')} грн</p>
    </article>
  )
}

export default GoodsCard
