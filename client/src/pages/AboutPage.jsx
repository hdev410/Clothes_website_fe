import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

export default function AboutPage() {
  const [isDark, setIsDark] = useState(() => {
    // đo màu chữ hiện tại của body ở lần render đầu
    if (typeof window !== 'undefined') {
      const c = getComputedStyle(document.body).color;
      return c === 'rgb(255, 255, 255)';
    }
    return false;
  });

  useEffect(() => {
    // theo dõi khi Navbar toggle dark mode (đổi body.style)
    const observer = new MutationObserver(() => {
      const c = getComputedStyle(document.body).color;
      setIsDark(c === 'rgb(255, 255, 255)');
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    return () => observer.disconnect();
  }, []);

  // style card bọc CONTENT (không bọc sidebar)
  const cardStyle = useMemo(() => {
    return {
      backgroundColor: isDark ? '#17181a' : '#ffffff',
      border: `1px solid ${isDark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.08)'}`,
      borderRadius: 12,
      boxShadow: isDark
        ? '0 4px 16px rgba(0,0,0,.4)'
        : '0 4px 16px rgba(0,0,0,.08)',
      padding: 24,
    };
  }, [isDark]);

  const subtleText = { opacity: 0.85 };

  return (
    <div className="container my-4">
      <div className="row g-4">
        {/* CONTENT (được bọc khung) */}
        <div className="col-lg-8">
          <div style={cardStyle}>
            {/* Breadcrumb */}
            <div className="mb-3 small" style={subtleText}>
              <Link to="/" className="text-decoration-none" style={{ color: 'inherit' }}>
                <i className="fa fa-home me-2" />Trang chủ
              </Link>
              <span className="mx-2">/</span>
              <span className="fw-bold">Giới thiệu</span>
            </div>

            {/* Badge + Title */}
            <button className="btn btn-sm btn-warning text-white mb-2">Giới thiệu</button>
            <h1 className="fw-bold mb-3">TrangWholesale – Nguồn hàng thời trang sỉ đáng tin cậy</h1>

            {/* Nội dung */}
            <p style={subtleText}>
              Chúng tôi cung cấp nguồn hàng đa dạng, giá sỉ cạnh tranh và dịch vụ hỗ trợ tận tâm,
              giúp chủ shop và nhà buôn dễ dàng xây dựng thương hiệu & tăng trưởng bền vững.
            </p>

            <h5 className="mt-4">Sứ mệnh</h5>
            <p>
              Tại <strong>TrangWholesale</strong>, thời trang là cách thể hiện phong cách sống.
              Chúng tôi mang đến danh mục sản phẩm phong phú – từ cơ bản tới theo trend – với
              <em> giá sỉ tốt</em> và chất lượng ổn định để bạn tự tin nhập hàng và bán chạy.
            </p>

            <h5 className="mt-4">Danh mục &amp; chất lượng</h5>
            <p>
              Hàng nam, nữ, trẻ em cùng phụ kiện… đều được tuyển chọn kỹ và kiểm tra theo lô.
              Mẫu mới được cập nhật theo mùa và xu hướng để cửa hàng của bạn luôn “fresh”.
            </p>
            <ul className="mb-0">
              <li>Danh mục đa dạng, xoay vòng mẫu nhanh.</li>
              <li>Kiểm soát chất lượng trước khi xuất kho.</li>
              <li>Tư vấn set sản phẩm theo tệp khách của bạn.</li>
            </ul>

            <hr className="my-4" style={{ borderColor: isDark ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.08)' }} />

            <h5 className="mt-2">Giá sỉ cạnh tranh</h5>
            <p>
              Nhờ tối ưu chuỗi cung ứng, chúng tôi mang tới mức giá hấp dẫn và chính sách chiết khấu theo số lượng,
              giúp bạn mở rộng biên lợi nhuận và phát triển bền vững.
            </p>

            <h5 className="mt-4">Hỗ trợ &amp; đồng hành</h5>
            <p>
              Đội ngũ tư vấn luôn sẵn sàng gợi ý combo nhập hàng, dự toán chi phí, báo các mẫu bán chạy
              và hỗ trợ sau bán. Mỗi cửa hàng có nhu cầu riêng – chúng tôi lắng nghe và đồng hành tới khi bạn hài lòng.
            </p>

            <h5 className="mt-4">Giá trị cốt lõi</h5>
            <ul className="mb-0">
              <li><strong>Uy tín:</strong> giữ lời hứa về chất lượng &amp; tiến độ.</li>
              <li><strong>Chất lượng:</strong> kiểm soát ổn định từng mã hàng.</li>
              <li><strong>Giá tốt:</strong> cạnh tranh, có lợi cho chủ shop &amp; nhà buôn.</li>
            </ul>

            <h5 className="mt-4">Tầm nhìn &amp; phát triển</h5>
            <p>
              Trở thành đối tác thời trang sỉ đáng tin cậy tại Việt Nam và mở rộng hợp tác quốc tế,
              xây dựng hệ sinh thái bán sỉ minh bạch – hiệu quả cho cộng đồng bán lẻ.
            </p>

            <h5 className="mt-4">Liên hệ</h5>
            <p className="mb-2">
              Rất sẵn lòng đồng hành cùng bạn trên hành trình kinh doanh thời trang. Kết nối với chúng tôi:
            </p>
            <ul className="list-unstyled mb-0">
              <li><strong>Địa chỉ:</strong> Số 14 Nguyễn Trường Tộ, P. Tân Thành, Q. Tân Phú, TP.HCM</li>
              <li><strong>Hotline:</strong> 0909.20.89.49 – 0963.754.761</li>
              <li><strong>Email:</strong> info@thoitranggiasi.vn</li>
            </ul>
          </div>
        </div>

        {/* SIDEBAR (không nằm trong khung) */}
        <div className="col-lg-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
