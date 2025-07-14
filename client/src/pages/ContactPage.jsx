// src/pages/ContactPage.jsx
import React from 'react';

export default function ContactPage() {
  return (
    <div className="container my-5">
      <h2 className="mb-4">Liên hệ với chúng tôi</h2>
      <form>
        <div className="mb-3">
          <label className="form-label">Họ và tên</label>
          <input type="text" className="form-control" placeholder="Nguyễn Văn A" />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" placeholder="example@gmail.com" />
        </div>
        <div className="mb-3">
          <label className="form-label">Nội dung</label>
          <textarea className="form-control" rows="5" placeholder="Viết lời nhắn..."></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Gửi liên hệ</button>
      </form>
    </div>
  );
}
