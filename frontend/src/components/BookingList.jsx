import { useState, useMemo } from 'react';
import { mockBookings } from '../data/mockBookings';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'done', label: 'Done' },
];

function BookingList({ selectedBookingId, onSelectBooking }) {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');

  const filteredBookings = useMemo(() => {
    let list = mockBookings;
    if (activeTab !== 'all') {
      list = list.filter((b) => b.status === activeTab);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (b) =>
          b.service.toLowerCase().includes(q) ||
          b.provider.name.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeTab, search]);

  return (
    <div className="bookings-panel">
      <h1 className="bookings-title">Your Bookings</h1>
      <div className="bookings-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <input
        type="search"
        className="bookings-search"
        placeholder="Search by provider or service..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search bookings"
      />
      <ul className="booking-list" role="list">
        {filteredBookings.map((booking) => (
          <li key={booking.id}>
            <button
              type="button"
              className={`booking-card ${selectedBookingId === booking.id ? 'selected' : ''}`}
              onClick={() => onSelectBooking(booking)}
            >
              <span className={`booking-status status-${booking.status}`}>
                {booking.status.toUpperCase()}
              </span>
              <span className="booking-datetime">{booking.dateTime}</span>
              <span className="booking-service">{booking.service}</span>
              <span className="booking-provider">
                with {booking.provider.name}
                {booking.provider.role && ` (${booking.provider.role})`}
              </span>
              <span className="booking-price">${booking.price.toFixed(2)}</span>
              <span
                className="booking-avatar"
                style={{ backgroundColor: booking.provider.avatarColor }}
              >
                {booking.provider.initials}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="need-help">
        <span className="need-help-icon">☁️</span>
        <p className="need-help-text">
          Need help? Our team is available 24/7 for emergency repairs.
        </p>
        <button type="button" className="btn-primary btn-contact-support">
          Contact Support
        </button>
      </div>
    </div>
  );
}

export default BookingList;
