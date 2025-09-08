import React from 'react'
import { observer } from 'mobx-react-lite'
import { useCounterStore } from '../stores/CounterStore'
import './Home.scss'

const Home: React.FC = observer(() => {
  const counterStore = useCounterStore()

  return (
    <div className="home">
      <h1 className="home__title">Добро пожаловать!</h1>
      <p className="home__description">
        Это пустой проект с настроенным стеком: Vite + React + TypeScript + MobX + SCSS + Jest + React Router
      </p>
      
      <div className="home__counter">
        <h2>Счетчик: {counterStore.count}</h2>
        <div className="home__counter-controls">
          <button onClick={counterStore.increment}>+1</button>
          <button onClick={counterStore.decrement}>-1</button>
          <button onClick={counterStore.reset}>Сброс</button>
        </div>
      </div>
    </div>
  )
})

export default Home
