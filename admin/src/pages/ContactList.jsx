import React, { useState } from 'react';

const mockContacts = [
  {
    id: 1,
    name: 'Nguyễn Văn A',
    phone: '0912345678',
    message: 'Tôi muốn nhập áo sơ mi số lượng lớn',
    createdAt: '2025-07-12 10:30',
  },
  {
    id: 2,
    name: 'Trần Thị B',
    phone: '0987654321',
    message: 'Xin báo giá váy đầm mùa hè',
    createdAt: '2025-07-13 08:15',
  },
];

export default function ContactList() {
  const [contacts, setContacts] = useState(mockContacts);

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xoá liên hệ này?')) {
      setContacts(contacts.filter(c => c.id !== id));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Yêu cầu liên hệ</h1>

      <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">#</th>
              <th className="p-3">Họ tên</th>
              <th className="p-3">Số điện thoại</th>
              <th className="p-3">Nội dung</th>
              <th className="p-3">Thời gian</th>
              <th className="p-3">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c, idx) => (
              <tr key={c.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{idx + 1}</td>
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.phone}</td>
                <td className="p-3">{c.message}</td>
                <td className="p-3 text-sm text-gray-500">{c.createdAt}</td>
                <td className="p-3">
                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => handleDelete(c.id)}
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
            {contacts.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">Không có yêu cầu nào.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
