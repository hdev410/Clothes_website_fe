// admin/src/pages/AddProduct.jsx
import React, { useState } from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

export default function AddProduct() {
  const [form, setForm] = useState({
    name: '',
    sku: '',
    price: '',
    stock: '',
    category: '',
    status: true,
    description: '',
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setForm({ ...form, [name]: checked });
    } else if (type === 'file') {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Product submitted:', form);
    // TODO: Gửi dữ liệu lên API
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Thêm sản phẩm</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        <div>
          <label className="font-semibold">Tên sản phẩm</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Mã SKU</label>
            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>
          <div>
            <label className="font-semibold">Giá (VNĐ)</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Số lượng</label>
            <input
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            />
          </div>
          <div>
            <label className="font-semibold">Danh mục</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1"
            >
              <option value="">-- Chọn danh mục --</option>
              <option value="ao-thun">Áo thun</option>
              <option value="quan">Quần</option>
              <option value="vay-dam">Váy đầm</option>
            </select>
          </div>
        </div>

        <div>
          <label className="font-semibold">Ảnh sản phẩm</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="block mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Mô tả chi tiết</label>
          <CKEditor
            editor={ClassicEditor}
            data={form.description}
            onChange={(event, editor) => {
              const data = editor.getData();
              setForm({ ...form, description: data });
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="status"
            checked={form.status}
            onChange={handleChange}
          />
          <label>Hiển thị sản phẩm</label>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Lưu sản phẩm
        </button>
      </form>
    </div>
  );
}
