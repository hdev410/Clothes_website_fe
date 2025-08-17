// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './styles/Footer.css';

// Ảnh trong assets
import hero1 from '../assets/hero1.jpg';
import hero2 from '../assets/hero2.jpg';
import hero3 from '../assets/hero3.jpg';
import hero4 from '../assets/hero4.jpg';

export default function Footer() {
  // Dùng ảnh hero1-4 + đường dẫn bài viết tương ứng
  const newsThumbs = [
    { src: hero4, to: '/bai-viet/victoria-secret-2024', alt: 'Victoria’s Secret 2024' },
    { src: hero2, to: '/bai-viet/ao-nam-thu-dong', alt: 'Áo nam Thu-Đông' },
    { src: hero3, to: '/bai-viet/loewe-xuan-he-2025', alt: 'Loewe Xuân-Hè 2025' },
    { src: hero1, to: '/', alt: 'Trang chủ' },
    // lặp lại để đủ lưới (6 ảnh)
    { src: hero2, to: '/bai-viet/ao-nam-thu-dong', alt: 'Áo nam Thu-Đông' },
    { src: hero3, to: '/bai-viet/loewe-xuan-he-2025', alt: 'Loewe Xuân-Hè 2025' },
  ];

  return (
    <footer className="footer bg-dark text-white pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row">

          {/* Giới thiệu */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Giới thiệu</h5>
            <p className="small mb-1">
              Thời trang giá sỉ – Nguồn hàng đa dạng, cập nhật xu hướng liên tục với giá cạnh tranh cho các shop và nhà buôn.
              Chúng tôi cam kết sản phẩm chất lượng và dịch vụ tận tâm.
            </p>
          </div>

          {/* Tin mới (ảnh lấy từ hero1-4) */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Tin mới</h5>
            <div className="footer-gallery d-flex flex-wrap gap-2">
              {newsThumbs.map((item, i) => (
                <Link
                  key={i}
                  to={item.to}
                  className="d-inline-block position-relative"
                  title={item.alt}
                  style={{ width: 72, height: 72, overflow: 'hidden', borderRadius: 6 }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="footer-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform .25s ease, opacity .25s ease',
                    }}
                    onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Thông tin */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Thông tin</h5>
            <p className="small mb-1"><strong>Địa chỉ:</strong> 925/37/12 Âu Cơ, P. Tân Sơn Nhì, Q. Tân Phú</p>
            <p className="small mb-1"><strong>Email:</strong> info@thoitranggiasi.vn</p>
            <p className="small mb-1"><strong>Hotline:</strong> (08)38127022 - 0963.754.761 - 0909.20.89.49</p>
            <p className="small"><strong>Giờ làm việc:</strong> T2 - T7 (08:30 - 18:00)</p>
          </div>

          {/* Chính sách */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Chính sách</h5>
            <ul className="list-unstyled small">
              <li><Link to="/chinh-sach-bao-mat" className="footer-link">Chính sách bảo mật</Link></li>
              <li><Link to="/chinh-sach-doi-tra" className="footer-link">Chính sách đổi trả</Link></li>
              <li><Link to="/chinh-sach-mua-hang" className="footer-link">Chính sách mua hàng</Link></li>
              <li><Link to="/chinh-sach-van-chuyen" className="footer-link">Chính sách vận chuyển</Link></li>
            </ul>
          </div>

        </div>

        <hr className="border-secondary" />
        <div className="text-center small">
          &copy; {new Date().getFullYear()} Trangwholesale.vn. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
