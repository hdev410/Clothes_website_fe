import React from 'react';
import Sidebar from '../../components/Sidebar';
import hero3 from '../../assets/hero3.jpg';
import hero4 from '../../assets/hero4.jpg';

export default function PostDetailLoewe() {
  return (
    <div className="container my-4">
      <div className="row">
        {/* Nội dung chính */}
        <div className="col-lg-8">
          {/* Breadcrumb */}
          <div className="mb-3 text-secondary small">
            <span className="me-2"><i className="fa fa-home"></i> Trang chủ</span> /
            <span className="ms-2">Tin tức</span> /
            <span className="ms-2 fw-bold">Loewe Men Xuân-Hè 2025</span>
          </div>

          <button className="btn btn-sm btn-warning text-white mb-2">Tin tức</button>

          <h1 className="fw-bold mb-3">
            Loewe Men Xuân-Hè 2025: “Bảo tàng nghệ thuật” thu nhỏ trên sàn diễn
          </h1>

          <p className="text-secondary">Ngày đăng: 02/11/2024</p>

          {/* Ảnh mở bài – hero3 */}
          <img src={hero3} alt="Loewe Men SS25" className="img-fluid rounded mb-2" />
          <p className="fst-italic text-center text-secondary">
            Jonathan Anderson biến sàn diễn thành “bảo tàng” đầy cá tính và ý niệm
          </p>

          <div className="post-detail-content">
            <p>
              Jonathan Anderson một lần nữa khẳng định tài năng sáng tạo với bộ sưu tập Loewe Men Xuân-Hè 2025,
              biến sàn diễn thời trang thành một “bảo tàng nghệ thuật” đầy cá tính. Mỗi trang phục không chỉ là
              sự kết hợp giữa thời trang và nghệ thuật, mà còn là sự khám phá về tính phức tạp trong sự giản đơn.
            </p>

            <h5 className="mt-4">Kỷ niệm 10 năm – Hành trình không ngừng sáng tạo</h5>
            <p>
              Đã tròn 10 năm kể từ khi Jonathan Anderson nắm quyền giám đốc sáng tạo của Loewe, và bộ sưu tập
              Xuân-Hè 2025 một lần nữa chứng minh cho sự sáng tạo không ngừng nghỉ của anh. Trên nền tảng của
              những tác phẩm nghệ thuật đa phương tiện độc đáo, Anderson khéo léo kết hợp giữa ngôn ngữ thời trang
              và nghệ thuật để tạo nên một tổng thể hài hòa nhưng không kém phần bất ngờ.
            </p>
            <p>
              Ấn tượng ban đầu có thể là sự tối giản, nhưng càng quan sát kỹ, người xem càng nhận ra sự tinh tế
              trong cách “tiết chế”: không phô trương, mỗi chi tiết đều được xử lý công phu theo chuẩn mực hoàn hảo
              riêng của Anderson.
            </p>

            {/* Ảnh chèn giữa – hero4 */}
            <img src={hero4} alt="Loewe SS25 stage art" className="img-fluid rounded mb-2" />
            <p className="fst-italic text-center text-secondary">
              Không gian sàn diễn như một phòng trưng bày nghệ thuật thu nhỏ
            </p>

            <h5 className="mt-4">Từ sàn diễn thành bảo tàng thu nhỏ</h5>
            <p>
              Sân khấu trình diễn đồng thời là không gian trưng bày các tác phẩm mà Anderson ngưỡng mộ:
              từ “Phản diễn ngôn” của Susan Sontag, nội thất Easel by Carlo Scarpa đến tượng điêu khắc khổng lồ
              kể câu chuyện Pied Piper của Paul Thek. Tất cả hòa quyện với trang phục, tạo nên trải nghiệm thị giác
              gây tò mò và kích thích trí tưởng tượng.
            </p>

            <h5 className="mt-4">Gương mặt đại diện đình đám</h5>
            <p>
              Dàn khách mời nổi bật như Vương Nhất Bác, Evans Peter, Kim Jong Suk, Kit Connor, Enzo Vogrincic
              góp phần thu hút sự chú ý từ cả Đông lẫn Tây, đẩy sức lan tỏa của show lên mạnh mẽ.
            </p>

            <h5 className="mt-4">Phom dáng cổ điển, chất liệu cao cấp</h5>
            <p>
              BST mở màn với suit ôm dáng mang tinh thần may đo kiểu Pháp. Trọng tâm nằm ở chất liệu:
              mohair dệt kim nhẹ và thoải mái, phối cùng giày Oxford đen bóng bẩy. Bên cạnh đó là áo ba lỗ phom đứng
              xử lý bề mặt lấp lánh như xà cừ; áo trong logo Loewe xử lý nhùng; quần đùi và áo phông phủ sơn viền chỉ vàng
              tạo hiệu ứng như sứ—những thứ “đơn giản mà không hề giản đơn”.
            </p>

            {/* Ảnh chèn tiếp – hero4 */}
            <img src={hero4} alt="Loewe SS25 details" className="img-fluid rounded mb-2" />
            <p className="fst-italic text-center text-secondary">
              Chất liệu, xử lý bề mặt và tỉ lệ tạo nên ngôn ngữ thẩm mỹ đặc trưng Loewe
            </p>

            <h5 className="mt-4">Sự phá cách trong thiết kế</h5>
            <p>
              Điểm bùng nổ là áo sơ mi/polo crop nối với quần jeans bằng thắt lưng hai vòng xoắn ốc, họa tiết gingham
              và ca-rô bản lớn, quần dài túm lệch sườn. Áo ba lỗ nạm kim loại được tiết lộ đã “du lịch” 2500 hải lý
              và mất 500 giờ chế tác. Áo khoác dáng dài đuôi bẻ cong siêu thực như thách thức quy luật vật lý.
            </p>

            <h5 className="mt-4">Tính đa nghĩa trong nghệ thuật</h5>
            <p>
              Áo polo xử lý bề mặt gợi họa tiết Houndstooth nhưng đồng thời gợi liên tưởng đến lông gia cầm hay cánh
              đồng lúa trong gió—một ngôn ngữ tạo hình đa nghĩa khiến giới mộ điệu thích thú và bàn luận không ngớt.
            </p>

            <h5 className="mt-4">Kết luận</h5>
            <p>
              Loewe Men Xuân-Hè 2025 là buổi trình diễn vượt xa giới hạn của thời trang thông thường. Sự kết hợp tinh tế
              giữa thời trang và nghệ thuật đã biến sàn diễn thành bảo tàng thu nhỏ, nơi mỗi thiết kế đều mang một câu chuyện
              và ý nghĩa riêng—xứng đáng là một trong những BST đáng nhớ nhất mùa.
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
