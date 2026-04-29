// src/components/Sidebar.jsx
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiHome, FiUsers, FiDroplet, FiDatabase,
  FiHeart, FiClipboard, FiLogOut, FiActivity
} from 'react-icons/fi';
const navItems = [
  { to: '/dashboard',  icon: FiHome,      label: 'Dashboard',      color: '#f87171' },
  { to: '/donors',     icon: FiUsers,     label: 'Donors',         color: '#60a5fa' },
  { to: '/donations',  icon: FiDroplet,   label: 'Donations',      color: '#34d399' },
  { to: '/stock',      icon: FiDatabase,  label: 'Blood Stock',    color: '#a78bfa' },
  { to: '/hospitals',  icon: FiHeart,     label: 'Hospitals',      color: '#f472b6' },
  { to: '/requests',   icon: FiClipboard, label: 'Blood Requests', color: '#fbbf24' },
];

const sidebarVariants = {
  hidden: { x: -280, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 220, damping: 28, staggerChildren: 0.07 }
  }
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1 }
};

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('bloodbank_auth');
    navigate('/login');
  };

  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      className="sidebar-shell"
    >
      {/* Ambient glow orbs */}
      <div className="sidebar-orb sidebar-orb-1" />
      <div className="sidebar-orb sidebar-orb-2" />

      {/* Logo */}
      <div className="sidebar-logo-wrap">
        <motion.div
          className="sidebar-logo-icon heartbeat"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <FiDroplet />
        </motion.div>
        <div className="sidebar-logo-text">
          <span className="sidebar-logo-title">BloodBank</span>
          <span className="sidebar-logo-sub">Management System</span>
        </div>
      </div>

      {/* Divider */}
      <div className="sidebar-divider" />

      {/* Nav label */}
      <p className="sidebar-nav-label">MAIN MENU</p>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div key={item.to} variants={itemVariants}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `sidebar-nav-item${isActive ? ' sidebar-nav-item--active' : ''}`
                }
                style={({ isActive }) => isActive ? { '--item-color': item.color } : {}}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        className="sidebar-nav-bg"
                        layoutId="activeNavBg"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span
                      className="sidebar-nav-icon-wrap"
                      style={{ '--item-color': item.color }}
                    >
                      <Icon />
                    </span>
                    <span className="sidebar-nav-item-label">{item.label}</span>
                    {isActive && <span className="sidebar-nav-dot" style={{ background: item.color }} />}
                  </>
                )}
              </NavLink>
            </motion.div>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />

      <div className="sidebar-divider" />

      {/* User info */}
      <div className="sidebar-user">
        <div className="sidebar-user-avatar">
          <FiActivity />
        </div>
        <div className="sidebar-user-info">
          <p className="sidebar-user-name">Administrator</p>
          <p className="sidebar-user-role">Super Admin</p>
        </div>
      </div>

      {/* Logout */}
      <motion.button
        onClick={handleLogout}
        className="sidebar-logout"
        whileHover={{ x: 4 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="sidebar-logout-icon"><FiLogOut /></span>
        <span>Sign Out</span>
      </motion.button>
    </motion.aside>
  );
}
