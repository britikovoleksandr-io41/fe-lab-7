// Дані товарів для галереї (завдання 2). Фото лежать у public/images
const img = (n) => `${import.meta.env.BASE_URL}images/goods-${n}.jpg`

const goods = [
  { id: 1, name: 'Бездротові навушники', price: 1499, image: img(1) },
  { id: 2, name: 'Смартфон', price: 12999, image: img(2) },
  { id: 3, name: 'Ноутбук', price: 24999, image: img(3) },
  { id: 4, name: 'Механічна клавіатура', price: 2199, image: img(4) },
  { id: 5, name: 'Ігрова миша', price: 899, image: img(5) },
  { id: 6, name: 'Монітор 27"', price: 7499, image: img(6) },
]

export default goods
