import { makeAutoObservable } from 'mobx'

export interface ICounterStore {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

class CounterStore implements ICounterStore {
  count = 0

  constructor() {
    makeAutoObservable(this)
  }

  increment = () => {
    this.count++
  }

  decrement = () => {
    this.count--
  }

  reset = () => {
    this.count = 0
  }
}

// Создаем единственный экземпляр store
const counterStore = new CounterStore()

// Хук для использования store в компонентах
export const useCounterStore = (): ICounterStore => counterStore
