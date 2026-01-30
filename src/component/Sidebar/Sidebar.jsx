import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  /* State for collapsible menus */
  const [expandedItems, setExpandedItems] = useState({});

  const toggleSubmenu = (path) => {
    setExpandedItems((prev) => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const menuItems = [
    { path: '/home', icon: 'home', label: 'Inicio' },
    {
      path: '/banners',
      icon: 'campaign',
      label: 'Banners',
      children: [
        { path: '/pages/formato_banner', label: 'Subir banner', icon: 'upload' },
        { path: '/banners/generar', label: 'Generar banner', icon: 'add_photo_alternate' }
      ]
    },
    { path: '/mailing', icon: 'email', label: 'Mailing' }
  ];

  return (
    <aside className="sidebar-area">
      <div className="sidebar-content">

        {/* Logo Header */}
        <div className="sidebar-header">
          <Link to="/home">
            <img
              src="/images/80_plm_color.svg"
              alt="Logo"
              className="logo-normal"
            />
          </Link>
        </div>

        {/* Menu Items */}
        <div className="sidebar-menu">
          {menuItems.map((item) => {
            if (item.children) {
              const isExpanded = !!expandedItems[item.path];
              const isActive = location.pathname.startsWith(item.path);
              return (
                <div key={item.path} className="menu-group">
                  <div
                    className={`menu-item menu-item-collapsible ${isActive ? 'active-parent' : ''}`}
                    onClick={() => toggleSubmenu(item.path)}
                  >
                    <div className="d-flex align-items-center gap-3 flex-grow-1">
                      <span className="material-icons">{item.icon}</span>
                      <span className="menu-label">{item.label}</span>
                    </div>
                    <span className="material-icons expand-icon">
                      {isExpanded ? 'expand_less' : 'expand_more'}
                    </span>
                  </div>

                  <div className={`submenu ${isExpanded ? 'expanded' : ''}`}>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`menu-item submenu-item ${location.pathname === child.path ? 'active' : ''}`}
                      >
                        <span className="material-icons" style={{ fontSize: '20px' }}>{child.icon}</span>
                        <span className="menu-label">{child.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                <span className="material-icons">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </Link>
            );
          })}
        </div>

      </div>
    </aside>
  );
};

export default Sidebar;