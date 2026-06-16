import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Map,
  Library,
  Trophy,
  Briefcase,
  Menu,
  X
} from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'الرئيسية', icon: Home, path: '/' },
    { name: 'مسار التعلم', icon: Map, path: '/roadmap' },
    { name: 'مكتبة Workflows', icon: Library, path: '/workflows' },
    { name: 'تحديات عملية', icon: Trophy, path: '/challenges' },
    { name: 'موارد الفريلانس', icon: Briefcase, path: '/freelance' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-primary text-white rounded-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 right-0 h-screen w-64 bg-primary text-white transition-transform duration-300 z-40
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        lg:translate-x-0 lg:static lg:block
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-bold text-secondary flex items-center gap-2">
            <span className="text-white">n8n</span> Pro
          </h1>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive
                  ? 'bg-secondary text-white'
                  : 'hover:bg-primary-dark text-gray-300 hover:text-white'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
