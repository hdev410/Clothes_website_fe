// src/pages/HomePage.jsx
import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';

import hero1 from '../assets/hero1.jpg';
import hero2 from '../assets/hero2.jpg';
import hero3 from '../assets/hero3.jpg';
import hero4 from '../assets/hero4.jpg';

export default function HomePage() {
  const bestSellerProducts = [
    { id: 1, title: 'Túi xách thời trang khóa cài – P138 – GS190', image: hero1 },
    { id: 2, title: 'Áo khoác cặp viền sọc (đen) – LV1091 – GS280', image: hero2 },
    { id: 3, title: 'Túi xách thời trang nữ fashion bag – P180 – GS220', image: hero3 },
    { id: 4, title: 'Đồ bộ nữ khoét lưng cá tính – LV555 (Size M, L) – GS95', image: hero4 },
    { id: 5, title: 'Áo sơ mi nam cổ sọc thời trang (Xanh đen M, L, XL) – SN006', image: hero1 },
    { id: 6, title: 'Áo sơ mi phối túi (Đen : M, L, XL) – SN007 – GS130', image: hero2 },
    { id: 7, title: 'Set quần cát len áo họa tiết (Size M, L) – LV768 – GS160', image: hero3 },
    { id: 8, title: 'Set áo sát nách + quần giả váy (M, L, XL) – LV1227 – GS160', image: hero4 },
  ];

  return (
    <>
      <HeroBanner />
      <section className="mt-5">
        <div className="container">
          <h3 className="mb-4 fw-bold text-warning">🔥 Nhiều lượt mua</h3>
          <div className="row g-4">
            {bestSellerProducts.map((product) => (
              <div className="col-6 col-md-3" key={product.id}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
