// src/components/HeroBanner.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './styles/HeroBanner.css';
import hero4 from '../assets/hero4.jpg'; // đường dẫn đúng
import hero2 from '../assets/hero2.jpg'; // đường dẫn đúng
import hero3 from '../assets/hero3.jpg'; // đường dẫn đúng
import hero1 from '../assets/hero1.jpg';

const posts = [
  {
    id: 1,
    title: 'Victoria’s Secret Fashion Show 2024: Tái xuất đầy tranh cãi nhưng vẫn khiến thế giới mong chờ',
    date: 'November 21, 2024',
    image: hero4,
    link: '/bai-viet/victoria-secret-2024',
  },
  {
    id: 2,
    title: 'Dẫn đầu mùa Thu-Đông với các mẫu áo nam kinh điển',
    date: 'November 6, 2024',
    image: hero2,
    link: '/bai-viet/ao-nam-thu-dong',
  },
  {
    id: 3,
    title: 'Loewe Men Xuân-Hè 2025: “Bảo tàng nghệ thuật” thu nhỏ trên sàn diễn',
    date: 'November 2, 2024',
    image: hero3,
    link: '/bai-viet/loewe-xuan-he-2025',
  }
];

export default function HeroBanner() {
  return (
    <div className="hero-banner position-relative text-white">
      <div className="hero-background" 
      style={{ backgroundImage: `url(${hero1})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center', zIndex: 0, opacity: 0.6 }}
      />
      <div className="container-fluid position-relative z-2 py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Thời trang giá sỉ – Nguồn hàng thời trang đa dạng, giá cả cạnh tranh</h2>
          <p className="lead">Cập nhật liên tục những xu hướng mới nhất, đáp ứng mọi nhu cầu của các shop thời trang.</p>
        </div>

        <div className="row g-4">
          {posts.map(post => (
            <div key={post.id} className="col-12 col-md-4">
              <Link to={post.link} className="hero-card text-white text-decoration-none d-block h-100">
                <div className="hero-img-wrapper">
                  <img src={post.image} alt={post.title} className="hero-img" />
                  <div className="hero-overlay">
                    <p className="hero-date">{post.date}</p>
                    <h5 className="hero-title">{post.title}</h5>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
