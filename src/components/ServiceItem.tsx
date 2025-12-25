import React from 'react';
import { Service } from '../types';

interface ServiceItemProps {
  service: Service;
  onAdd: (service: Service) => void;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ service, onAdd }) => {
  return (
    <div className="service-card">
      <div className="service-info">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
      </div>
      <div className="service-actions">
        <span className="price">${service.price}</span>
        <button 
          className="add-btn"
          onClick={() => onAdd(service)}
        >
          Добавить
        </button>
      </div>
    </div>
  );
};

export default ServiceItem;
