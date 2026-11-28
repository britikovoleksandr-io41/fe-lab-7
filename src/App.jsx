import Header from './components/Header.jsx'
import Content from './components/Content.jsx'
import GoodsCard from './components/GoodsCard.jsx'
import goods from './data/goods.js'

function App() {
  return (
    <div className="app">
      <section>
        <h2 className="task">Завдання 1. ЛР4 засобами React</h2>
        <Header title="Лабораторна робота №7" fullName="Брітіков Олександр Денисович" />
        <Content
          birth="29.05.2007, Донецьк, Україна"
          education={'243 школа; Національний технічний університет України «Київський політехнічний інститут імені Ігоря Сікорського», група ІО-41.'}
          hobbies={['Футбол', 'Подорожування', 'Читання']}
          films={['Формула 1', 'Хижак', 'Вовк з Волл Стріт']}
          city="Львів"
          cityText={'Львів — місто на заході України, одне з найкрасивіших, де я бував. Історичний центр внесено до списку Всесвітньої спадщини ЮНЕСКО. Мене вразили бруковані вулиці, архітектура різних епох, затишні кав\'ярні та атмосфера старого міста.'}
          photoSrc={`${import.meta.env.BASE_URL}city.jpg`}
          cityLink="https://city-adm.lviv.ua/"
        />
      </section>

      <section>
        <h2 className="task">Завдання 2. Галерея товарів</h2>
        <div className="gallery">
          {goods.map((item) => (
            <GoodsCard key={item.id} image={item.image} name={item.name} price={item.price} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default App
