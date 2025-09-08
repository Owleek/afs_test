import React from 'react'
import './About.scss'

const About: React.FC = () => {
  return (
    <div className="about">
      <h1 className="about__title">О проекте</h1>
      <div className="about__content">
        <p className="about__description">
          Этот проект создан как шаблон для быстрого старта разработки с современным стеком технологий.
        </p>
        
        <div className="about__tech-stack">
          <h2>Используемые технологии:</h2>
          <ul>
            <li><strong>Vite</strong> - быстрый сборщик и dev-сервер</li>
            <li><strong>React 18</strong> - библиотека для создания UI</li>
            <li><strong>TypeScript</strong> - типизированный JavaScript</li>
            <li><strong>MobX</strong> - управление состоянием</li>
            <li><strong>SCSS</strong> - препроцессор CSS</li>
            <li><strong>Jest</strong> - фреймворк для тестирования</li>
            <li><strong>React Router</strong> - маршрутизация</li>
          </ul>
        </div>

        <div className="about__features">
          <h2>Возможности:</h2>
          <ul>
            <li>Горячая перезагрузка</li>
            <li>TypeScript с строгой типизацией</li>
            <li>SCSS с переменными и миксинами</li>
            <li>Настроенное тестирование с Jest</li>
            <li>Маршрутизация с React Router</li>
            <li>Реактивное управление состоянием с MobX</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default About
