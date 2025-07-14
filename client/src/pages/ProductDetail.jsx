// src/pages/ProductDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetail() {
  const { id } = useParams();

  const product = {
    title: 'Áo sơ mi trắng tay dài',
    price: '150,000',
    description: 'Áo sơ mi trắng tay dài form rộng, chất liệu cotton thoáng mát.',
    image: '/images/product1.jpg',
  };

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col-md-5">
          <img src={product.image} alt={product.title} className="img-fluid" />
        </div>
        <div className="col-md-7">
          <h2>{product.title}</h2>
          <p className="text-danger fw-bold fs-4">{product.price}đ</p>
          <p>{product.description}</p>
          <button className="btn btn-success mt-3">Đặt hàng ngay</button>
        </div>
      </div>
    </div>
  );
}
