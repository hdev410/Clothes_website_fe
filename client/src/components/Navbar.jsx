import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './styles/Navbar.css'; 

function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#121212' : '#f8f9fa';
    document.body.style.color = darkMode ? '#ffffff' : '#212529';
  }, [darkMode]);

  return (
    <>
      {/* LOGO HÀNG TRÊN */}
      <div className={`logo-bar py-3 ${darkMode ? 'bg-dark' : 'bg-light'}`}>
        <div className="container d-flex justify-content-center">
          <Link to="/" className="text-decoration-none">
           <img src="/logo.png" alt="Logo" className="navbar-logo-img" />

          </Link>
        </div>
      </div>

      {/* NAVBAR CHÍNH */}
      <nav
        className={`navbar navbar-expand-lg py-2 ${
          darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'
        } shadow-sm`}
        style={{ zIndex: 1030, position: 'sticky' }}
      >
        <div className="container position-relative">
          {/* Logo mobile */}
          <Link className="navbar-brand d-lg-none" to="/">
            <img src="/logo.png" alt="Logo" style={{ height: 32 }} />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-between" id="mainNavbar">
            {/* Menu trái */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-uppercase" to="/">Trang chủ</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-uppercase" to="/gioi-thieu">Giới thiệu</Link>
              </li>
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle text-uppercase"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Sản phẩm
                </span>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/category/nam">Thời trang nam</Link></li>
                  <li><Link className="dropdown-item" to="/category/nu">Thời trang nữ</Link></li>
                  <li><Link className="dropdown-item" to="/category/tre-em">Thời trang trẻ em</Link></li>
                </ul>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-uppercase" to="/bai-viet">Bài viết</Link>
              </li>
            </ul>

            {/* Menu phải */}
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item">
                <Link className="nav-link text-uppercase" to="/Contact">Liên hệ</Link>
              </li>
              <li className="nav-item">
                <button className="btn nav-link" onClick={() => setDarkMode(!darkMode)}>
                  <i className={`bi ${darkMode ? 'bi-sun' : 'bi-moon'} text-warning`}></i>
                </button>
              </li>
              <li className="nav-item d-none d-md-block">
                <div className="input-group ms-2">
                  <input type="text" className="form-control form-control-sm" placeholder="Tìm kiếm" />
                  <span className="input-group-text bg-secondary text-white">
                    <i className="bi bi-search"></i>
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
