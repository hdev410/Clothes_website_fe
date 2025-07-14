import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaBoxOpen, FaPlusCircle, FaEnvelope } from 'react-icons/fa';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Bảng điều khiển', icon: <FaTachometerAlt /> },
    { path: '/products', label: 'Danh sách sản phẩm', icon: <FaBoxOpen /> },
    { path: '/products/add', label: 'Thêm sản phẩm', icon: <FaPlusCircle /> },
    { path: '/contacts', label: 'Liên hệ', icon: <FaEnvelope /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white p-4 shadow-md">
      <div className="text-2xl font-bold mb-8 tracking-wide">🛍 Admin Panel</div>

      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive(item.path)
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
