// src/components/ArticleCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export default function ArticleCard({ title, date, image, link }) {
  return (
    <div className="card bg-dark text-white h-100">
      <img src={image} className="card-img" alt={title} />
      <div className="card-img-overlay d-flex flex-column justify-content-end p-3" style={{ background: 'rgba(0,0,0,0.4)' }}>
        <p className="small">{date}</p>
        <Link to={link} className="stretched-link text-white text-decoration-none">
          <h5 className="card-title">{title}</h5>
        </Link>
      </div>
    </div>
  );
}
