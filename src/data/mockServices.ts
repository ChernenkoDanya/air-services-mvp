import { Service } from '../types';

export const mockServices: Service[] = [
  {
    id: 1,
    name: 'Премиум питание',
    price: 15,
    description: 'Блюда от шеф-повара с выбором вин'
  },
  {
    id: 2,
    name: 'Дополнительный багаж',
    price: 25,
    description: '+10 кг к весу багажа'
  },
  {
    id: 3,
    name: 'Приоритетная посадка',
    price: 10,
    description: 'Выход на посадку в первой очереди'
  },
  {
    id: 4,
    name: 'Страховка путешественника',
    price: 30,
    description: 'Страхование на время полёта'
  },
  {
    id: 5,
    name: 'Доступ в бизнес-зал',
    price: 40,
    description: 'Комфортный отдых перед вылетом'
  },
  {
    id: 6,
    name: 'Место у иллюминатора',
    price: 5,
    description: 'Гарантированное место у окна'
  }
];
