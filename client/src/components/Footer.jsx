// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer bg-dark text-white pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row">

          {/* Giới thiệu */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Giới thiệu</h5>
            <p className="small mb-1">
              Thời trang giá sỉ – Thế giới thời trang cao cấp, nơi cập nhật những xu hướng mới nhất từ các sàn diễn danh tiếng. Chúng tôi mang đến cho bạn cái nhìn sâu sắc về phong cách sống của giới thượng lưu và những thương hiệu thời trang hàng đầu thế giới.
            </p>
          </div>

          {/* Tin mới */}
          <div className="col-md-3 mb-4">
            <h5 className="footer-title">Tin mới</h5>
            <div className="footer-gallery d-flex flex-wrap gap-2">
              {['/img1.jpg','/img2.jpg','/img3.jpg','/img4.jpg','/img5.jpg','/img6.jpg'].map((src, i) => (
                <img key={i} src={src} alt="news" className="footer-img" />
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
