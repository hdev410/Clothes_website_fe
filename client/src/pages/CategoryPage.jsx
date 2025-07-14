// src/pages/CategoryPage.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { slug } = useParams();

  const categoryProducts = [
    { title: 'Áo thun basic', price: '120,000', image: '/images/product1.jpg' },
    { title: 'Áo kiểu tay dài', price: '180,000', image: '/images/product2.jpg' },
    { title: 'Áo croptop', price: '140,000', image: '/images/product3.jpg' },
  ];

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-capitalize">Danh mục: {slug}</h2>
      <div className="row g-4">
        {categoryProducts.map((product, index) => (
          <div className="col-6 col-md-3" key={index}>
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </div>
  );
}
