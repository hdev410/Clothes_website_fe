import React from 'react';
import Sidebar from '../../components/Sidebar';
import hero2 from '../../assets/hero2.jpg';
import hero4 from '../../assets/hero4.jpg';

export default function PostDetailThuDong() {
  return (
    <div className="container my-4">
      <div className="row">
        {/* Nội dung chính */}
        <div className="col-lg-8">
          {/* Breadcrumb */}
          <div className="mb-3 text-secondary small">
            <span className="me-2"><i className="fa fa-home"></i> Trang chủ</span> /
            <span className="ms-2">Tin tức</span> /
            <span className="ms-2 fw-bold">Dẫn đầu mùa Thu-Đông với các mẫu áo nam kinh điển</span>
          </div>

          <button className="btn btn-sm btn-warning text-white mb-2">Tin tức</button>

          <h1 className="fw-bold mb-3">
            Dẫn đầu mùa Thu-Đông với các mẫu áo nam kinh điển
          </h1>

          <p className="text-secondary">Ngày đăng: 06/11/2024</p>

          {/* Ảnh mở bài */}
          <img src={hero2} alt="Áo nam Thu-Đông" className="img-fluid rounded mb-2" />
          <p className="fst-italic text-center text-secondary">
            Bộ sưu tập áo nam kinh điển – Dẫn đầu xu hướng Thu-Đông
          </p>

          <div className="post-detail-content">
            <h5 className="mt-4">Thời trang Thu-Đông: Xu hướng sành điệu, ấm áp không thể bỏ qua</h5>
            <p>
              Khi không khí se lạnh ùa về, phái mạnh cần sẵn sàng với những bộ trang phục vừa giữ ấm vừa thời trang.
              Thời Trang Giá Sỉ mang đến bộ sưu tập áo nam kinh điển giúp bạn dẫn đầu xu hướng Thu-Đông.
              Từ áo sơ mi nhung tăm đến áo khoác quân đội, những gợi ý sau đây sẽ làm tủ quần áo của bạn thêm phong phú và đa dạng.
            </p>

            <h5 className="mt-4">Áo sơ mi nhung tăm – Sự ấm áp hoàn hảo</h5>
            <p>
              Nhung tăm từ lâu đã trở thành một biểu tượng của mùa lạnh nhờ đặc tính ấm áp và cấu trúc độc đáo.
              Những đường gân của chất liệu này không chỉ tạo chiều sâu mà còn thu hút ánh nhìn.
              Bạn có thể phối áo sơ mi nhung tăm với quần chinos hoặc jeans, hay đơn giản là khoác ngoài vào những ngày tiết trời mát mẻ.
              Đỏ thẫm, vàng, xanh ô liu hoặc trắng ngà là những màu sắc lý tưởng, tạo nên sự đa dạng cho phong cách Thu-Đông.
            </p>
            <p>
              <strong>Mẹo:</strong> Áo sơ mi nhung tăm màu trầm như đỏ thẫm giúp bạn dễ dàng nổi bật giữa không khí lạnh giá,
              đồng thời tăng phần ấm áp cho tổng thể trang phục.
            </p>

            {/* Ảnh minh họa giữa */}
            <img src={hero4} alt="Áo sơ mi nhung tăm" className="img-fluid rounded mb-2" />
            <p className="fst-italic text-center text-secondary">
              Áo sơ mi nhung tăm màu đỏ thẫm – điểm nhấn ấm áp cho mùa lạnh
            </p>

            <h5 className="mt-4">Áo sơ mi flannel – Đa dụng và giữ ấm</h5>
            <p>
              Một chiếc áo flannel dày dặn không chỉ giúp bạn giữ ấm mà còn rất đa dụng.
              Đây là một trong những item dễ dàng phối lớp (layer) với áo thun và áo khoác gió.
              Đối với những ai yêu thích phong cách gorpcore, flannel với màu xanh lá cây hoặc xanh dương sẽ tạo nên vẻ ngoài cổ điển và nam tính.
            </p>
            <p>
              <strong>Gợi ý phong cách:</strong> Mặc áo flannel như áo khoác ngoài hoặc phối cùng áo thun để có diện mạo thoải mái, tự nhiên mà không mất đi sự mạnh mẽ.
            </p>

            <h5 className="mt-4">Áo sơ mi Oxford – Linh hoạt cho mọi phong cách</h5>
            <p>
              Dù là mùa nào, áo sơ mi Oxford vẫn là item không thể thiếu trong tủ đồ phái mạnh.
              Chất liệu cotton dày vừa giữ ấm vừa tạo sự thanh lịch.
              Phối cùng blazer tạo nên phong cách smart-casual, hay khoác ngoài với áo da cho những ngày cuối tuần thêm phong cách.
            </p>
            <p>
              <strong>Thử ngay:</strong> Áo sơ mi Oxford phối cùng áo blazer màu tối giúp bạn hoàn thiện diện mạo smart-casual lịch lãm và phong độ.
            </p>

            {/* Ảnh minh họa tiếp */}
            <img src={hero4} alt="Áo sơ mi Oxford" className="img-fluid rounded mb-2" />
            <p className="fst-italic text-center text-secondary">
              Áo sơ mi Oxford phối blazer – lựa chọn hoàn hảo cho phong cách smart-casual
            </p>

            <h5 className="mt-4">Áo sơ mi denim – Bền bỉ và nam tính</h5>
            <p>
              Sơ mi denim là một lựa chọn đa năng, đặc biệt cho những ai yêu thích phong cách bụi bặm, mạnh mẽ.
              Bạn có thể mặc một mình, hoặc layer cùng áo khoác hoặc áo len để tăng độ ấm.
            </p>
            <p>
              <strong>Phong cách:</strong> Hãy thử phối sơ mi denim cùng quần chinos và giày da lộn để tạo nên sự hòa hợp giữa sự phóng khoáng và phong độ.
            </p>

            <h5 className="mt-4">Áo khoác kiểu quân đội – Nam tính và phong cách mạnh mẽ</h5>
            <p>
              Áo khoác kiểu quân đội với màu xanh ô liu mang lại vẻ ngoài đầy nam tính, mạnh mẽ.
              Đây là chiếc áo khoác hoàn hảo để bạn phối cùng quần jeans hoặc quần cargo.
            </p>
            <p>
              <strong>Lời khuyên:</strong> Kết hợp áo khoác quân đội với quần cargo để tạo nên phong cách rugged (thô ráp) – mạnh mẽ và đầy cuốn hút.
            </p>

            <h5 className="mt-4">Áo khoác overshirt vải wool – Tinh tế và giữ ấm</h5>
            <p>
              Overshirt là sự lựa chọn hoàn hảo cho mùa lạnh khi vừa ấm áp lại vẫn giữ được sự thoáng khí nhờ chất liệu wool.
              Các màu như xám than, xanh navy hoặc xanh ô liu mang đến diện mạo smart-casual nhưng vẫn thoải mái.
            </p>
            <p>
              <strong>Lưu ý:</strong> Diện overshirt cùng sơ mi Oxford và quần chinos giúp bạn tạo sự hài hòa giữa phong cách công sở và thời trang ngoài trời.
            </p>

            <h5 className="mt-4">Áo khoác chore – Biểu tượng phong cách workwear</h5>
            <p>
              Áo khoác chore với thiết kế workwear là item chắc chắn, dày dặn, thể hiện sự nam tính.
              Những chất liệu như cotton twill, canvas, denim giúp chiếc áo khoác này thích hợp để bạn phối cùng áo thun và các item phong cách workwear khác.
            </p>
            <p>
              <strong>Thử ngay:</strong> Diện áo khoác chore cùng quần jeans raw denim để tạo nên diện mạo nam tính đậm chất phong cách công nhân.
            </p>

            <p className="mt-4">
              Dẫn đầu xu hướng thời trang Thu-Đông với những mẫu áo nam kinh điển không chỉ giúp bạn giữ ấm mà còn khẳng định phong cách riêng.
              Từ các thiết kế sơ mi nhung tăm, flannel, Oxford đến các loại áo khoác quân đội hay chore, mỗi lựa chọn đều mang lại dấu ấn cá nhân độc đáo.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
