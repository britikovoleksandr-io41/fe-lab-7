import { Component } from 'react'
import Image from './Image.jsx'

// Дві пари кольорів для кожного клікабельного елемента (як у ЛР4)
const SCHEMES_FIRST = [
  { backgroundColor: '#1a73e8', color: '#ffffff' },
  { backgroundColor: '#f9ab00', color: '#000000' },
]
const SCHEMES_SECOND = [
  { backgroundColor: '#0b8043', color: '#ffffff' },
  { backgroundColor: '#fce8e6', color: '#a50e0e' },
]

const STEP = 60
const MIN_WIDTH = 60
const MAX_WIDTH = 1200

// Компонент Content — класовий (class). Стан (state) зберігає кліки по елементах
// і параметри зображення; Image отримує їх через props.
class Content extends Component {
  constructor(props) {
    super(props)
    this.state = {
      clicksFirst: 0,   // кліки по 7-му елементу («Улюблені фільми»)
      clicksSecond: 0,  // кліки по наступному елементу (список фільмів)
      photoVisible: true,
      photoWidth: 480,
    }
  }

  // колір елемента за кількістю кліків: до першого кліку стилів немає
  schemeFor(clicks, schemes) {
    return clicks === 0 ? undefined : schemes[(clicks - 1) % schemes.length]
  }

  handleFirst = () => this.setState((s) => ({ clicksFirst: s.clicksFirst + 1 }))
  handleSecond = () => this.setState((s) => ({ clicksSecond: s.clicksSecond + 1 }))

  addPhoto = () => this.setState({ photoVisible: true })
  growPhoto = () =>
    this.setState((s) => ({ photoWidth: Math.min(s.photoWidth + STEP, MAX_WIDTH) }))
  shrinkPhoto = () =>
    this.setState((s) => ({ photoWidth: Math.max(s.photoWidth - STEP, MIN_WIDTH) }))
  removePhoto = () => this.setState({ photoVisible: false })

  render() {
    const { birth, education, hobbies, films, city, cityText, photoSrc, cityLink } = this.props
    const { clicksFirst, clicksSecond, photoVisible, photoWidth } = this.state

    return (
      <main className="content">
        <p>Дата і місце народження: {birth}.</p>
        <p>Освіта: {education}</p>

        <h3>Мої хобі</h3>
        <ul>
          {hobbies.map((h) => <li key={h}>{h}</li>)}
        </ul>

        <h3
          className="clickable"
          style={this.schemeFor(clicksFirst, SCHEMES_FIRST)}
          onClick={this.handleFirst}
        >
          Улюблені фільми
        </h3>
        <ol
          className="clickable"
          style={this.schemeFor(clicksSecond, SCHEMES_SECOND)}
          onClick={this.handleSecond}
        >
          {films.map((f) => <li key={f}>{f}</li>)}
        </ol>

        <h3>Улюблене місто: {city}</h3>
        <p>{cityText}</p>

        <div className="photo-box">
          {photoVisible && (
            <Image src={photoSrc} alt={`Місто ${city}`} width={photoWidth} href={cityLink} />
          )}
        </div>

        <div className="buttons">
          <button type="button" onClick={this.addPhoto}>Додати</button>
          <button type="button" onClick={this.growPhoto}>Збільшити</button>
          <button type="button" onClick={this.shrinkPhoto}>Зменшити</button>
          <button type="button" onClick={this.removePhoto}>Видалити</button>
        </div>
      </main>
    )
  }
}

export default Content
