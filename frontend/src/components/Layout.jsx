import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();
  const isMyBookings = location.pathname === '/' || location.pathname === '/bookings';

  return (
    <div className="servicehub-layout">
      <header className="top-bar">
        <Link to="/" className="logo">
          <span className="logo-icon">🔧</span>
          <span>ServiceHub</span>
        </Link>
        <input
          type="search"
          className="top-search"
          placeholder="Search services..."
          aria-label="Search services"
        />
        <nav className="top-nav">
          <Link to="/explore">Explore</Link>
          <NavLink to="/bookings" end>My Bookings</NavLink>
          <Link to="/support">Support</Link>
        </nav>
        <div className="top-actions">
          <button type="button" className="icon-btn" aria-label="Notifications">🔔</button>
          <button type="button" className="icon-btn" aria-label="Settings">⚙️</button>
          <div className="avatar avatar-sm" aria-hidden>U</div>
        </div>
      </header>

      <div className="main-wrapper">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <NavLink to="/dashboard" className="sidebar-item">
              <span className="sidebar-icon">⊞</span>
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/explore" className="sidebar-item">
              <span className="sidebar-icon">◇</span>
              <span>Explore Services</span>
            </NavLink>
            <NavLink to="/bookings" className="sidebar-item">
              <span className="sidebar-icon">📅</span>
              <span>My Bookings</span>
            </NavLink>
            <NavLink to="/support-chat" className="sidebar-item">
              <span className="sidebar-icon">💬</span>
              <span>Support Chat</span>
            </NavLink>
          </nav>
          <div className="sidebar-section">
            <span className="sidebar-section-title">ACCOUNT</span>
            <NavLink to="/profile" className="sidebar-item">
              <span className="sidebar-icon">👤</span>
              <span>Profile</span>
            </NavLink>
            <NavLink to="/payments" className="sidebar-item">
              <span className="sidebar-icon">💳</span>
              <span>Payments</span>
            </NavLink>
          </div>
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
