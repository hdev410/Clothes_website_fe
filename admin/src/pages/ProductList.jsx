import React, { useState } from 'react';

const mockProducts = [
  { id: 1, name: 'Áo thun nữ form rộng', sku: 'AT-FR1', price: '85.000đ', category: 'Áo thun', status: true },
  { id: 2, name: 'Quần jeans nam cao cấp', sku: 'QJ-NCC2', price: '190.000đ', category: 'Quần', status: true },
  { id: 3, name: 'Đầm công sở tay phồng', sku: 'D-CS3', price: '220.000đ', category: 'Váy đầm', status: false },
];

export default function ProductList() {
  const [products, setProducts] = useState(mockProducts);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('Tất cả');

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xoá sản phẩm này?')) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct({ ...editingProduct, [name]: value });
  };

  const handleEditSave = () => {
    setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? editingProduct : p)));
    setEditingProduct(null);
  };

  // Lọc và tìm kiếm
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      filterCategory === 'Tất cả' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Tất cả', ...new Set(products.map(p => p.category))];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Danh sách sản phẩm</h1>

      {/* Bộ lọc */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="🔍 Tìm theo tên hoặc SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border rounded w-full md:w-1/3"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-4 py-2 border rounded w-full md:w-1/4"
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-gray-100">
              <th className="p-3">#</th>
              <th className="p-3">Tên sản phẩm</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Giá</th>
              <th className="p-3">Danh mục</th>
              <th className="p-3">Trạng thái</th>
              <th className="p-3">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p, index) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">{p.sku}</td>
                <td className="p-3">{p.price}</td>
                <td className="p-3">{p.category}</td>
                <td className="p-3">
                  <span className={`text-sm font-medium px-2 py-1 rounded ${p.status ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.status ? 'Hiển thị' : 'Ẩn'}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <button className="text-blue-600 hover:underline" onClick={() => setEditingProduct(p)}>Sửa</button>
                  <button className="text-red-600 hover:underline" onClick={() => handleDelete(p.id)}>Xoá</button>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">Không tìm thấy sản phẩm nào.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal chỉnh sửa */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">🛠 Sửa sản phẩm</h3>
            <div className="space-y-3">
              <input name="name" value={editingProduct.name} onChange={handleEditChange} placeholder="Tên sản phẩm" className="w-full border rounded px-3 py-2" />
              <input name="sku" value={editingProduct.sku} onChange={handleEditChange} placeholder="SKU" className="w-full border rounded px-3 py-2" />
              <input name="price" value={editingProduct.price} onChange={handleEditChange} placeholder="Giá" className="w-full border rounded px-3 py-2" />
              <input name="category" value={editingProduct.category} onChange={handleEditChange} placeholder="Danh mục" className="w-full border rounded px-3 py-2" />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setEditingProduct(null)} className="px-4 py-2 rounded border hover:bg-gray-100">Huỷ</button>
              <button onClick={handleEditSave} className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700">Lưu thay đổi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
