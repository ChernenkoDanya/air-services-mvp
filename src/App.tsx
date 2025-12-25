import React, { useState } from 'react';

interface Service {
  id: number;
  name: string;
  price: number;
  description: string;
}

const mockServices: Service[] = [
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

function App() {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const addService = (service: Service) => {
    setSelectedServices([...selectedServices, service]);
  };

  const removeService = (id: number) => {
    setSelectedServices(selectedServices.filter(service => service.id !== id));
  };

  const total = selectedServices.reduce((sum, service) => sum + service.price, 0);

  return (
    <div className="app">
      <header className="header">
        <h1>Дополнительные услуги для пассажиров</h1>
      </header>

      <div className="container">
        <div className="services-section">
          <h2>Доступные услуги</h2>
          <div className="services-list">
            {mockServices.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-info">
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>
                <div className="service-actions">
                  <span className="price">${service.price}</span>
                  <button 
                    className="add-btn"
                    onClick={() => addService(service)}
                  >
                    Добавить
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="selected-section">
          <h2>Выбранные услуги</h2>
          {selectedServices.length === 0 ? (
            <p className="empty-message">Услуги не выбраны</p>
          ) : (
            <>
              <div className="selected-list">
                {selectedServices.map(service => (
                  <div key={service.id} className="selected-item">
                    <span>{service.name}</span>
                    <div className="selected-item-actions">
                      <span>${service.price}</span>
                      <button 
                        className="remove-btn"
                        onClick={() => removeService(service.id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="total-section">
                <div className="total-row">
                  <span>Итого:</span>
                  <span className="total-price">${total}</span>
                </div>
                <button className="order-btn">
                  Оформить заказ
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
