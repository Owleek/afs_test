# AFS Test App

Пустой проект с настроенным стеком: **Vite + React + TypeScript + MobX + SCSS + Jest + React Router**

## 🚀 Технологии

- **Vite** - быстрый сборщик и dev-сервер
- **React 18** - библиотека для создания пользовательских интерфейсов
- **TypeScript** - типизированный JavaScript
- **MobX** - простое и масштабируемое управление состоянием
- **SCSS** - препроцессор CSS с переменными и миксинами
- **Jest** - фреймворк для тестирования
- **React Router** - маршрутизация для React приложений

## 📁 Структура проекта

```
src/
├── components/          # React компоненты
│   └── Layout.tsx      # Компонент макета с навигацией
├── pages/              # Страницы приложения
│   ├── Home.tsx        # Главная страница
│   └── About.tsx       # Страница "О нас"
├── stores/             # MobX stores
│   └── CounterStore.ts # Store для счетчика
├── styles/             # SCSS стили
│   ├── variables.scss  # SCSS переменные
│   └── index.scss      # Глобальные стили
├── App.tsx             # Главный компонент с роутингом
├── main.tsx            # Точка входа
└── setupTests.ts       # Настройка тестов
```

## 🛠 Установка и запуск

### Установка зависимостей
```bash
npm install
```

### Запуск в режиме разработки
```bash
npm run dev
```
Приложение будет доступно по адресу: http://localhost:3000

### Сборка для продакшена
```bash
npm run build
```

### Предварительный просмотр сборки
```bash
npm run preview
```

## 🧪 Тестирование

### Запуск всех тестов
```bash
npm test
```

### Запуск тестов в режиме наблюдения
```bash
npm run test:watch
```

### Запуск тестов с покрытием кода
```bash
npm run test:coverage
```

## 📝 Линтинг

```bash
npm run lint
```

## 🎨 Особенности

- **Горячая перезагрузка** - изменения применяются мгновенно
- **TypeScript** - полная типизация для надежности кода
- **MobX** - реактивное управление состоянием
- **SCSS** - мощные возможности стилизации
- **Jest** - комплексное тестирование
- **React Router** - клиентская маршрутизация
- **Path mapping** - удобные алиасы для импортов (`@/*`)

## 🔧 Настройка

### TypeScript
Конфигурация находится в `tsconfig.json` с настроенными путями для удобного импорта.

### Vite
Настройки сборщика в `vite.config.ts` с поддержкой SCSS.

### Jest
Конфигурация тестов в `jest.config.js` с поддержкой TypeScript и React Testing Library.

## 📚 Примеры использования

### MobX Store
```typescript
import { makeAutoObservable } from 'mobx'

class MyStore {
  data = []

  constructor() {
    makeAutoObservable(this)
  }

  addItem = (item) => {
    this.data.push(item)
  }
}
```

### React компонент с MobX
```typescript
import { observer } from 'mobx-react-lite'

const MyComponent = observer(() => {
  const store = useMyStore()
  
  return <div>{store.data.length}</div>
})
```

### React Router
```typescript
import { Routes, Route } from 'react-router-dom'

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>
```

### SCSS переменные
```scss
@import './styles/variables.scss';

.my-component {
  color: $primary-color;
  padding: $spacing-md;
}
```

## 🚀 Готово к разработке!

Проект полностью настроен и готов к разработке. Все необходимые зависимости установлены, конфигурации настроены, и есть примеры компонентов с роутингом.