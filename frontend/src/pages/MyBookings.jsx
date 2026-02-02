import { useState } from 'react';
import BookingList from '../components/BookingList';
import BookingChat from '../components/BookingChat';
import { mockBookings } from '../data/mockBookings';

function MyBookings() {
  const [selectedBookingId, setSelectedBookingId] = useState(mockBookings[0].id);
  const selectedBooking = mockBookings.find((b) => b.id === selectedBookingId);

  return (
    <div className="my-bookings-page">
      <BookingList
        selectedBookingId={selectedBookingId}
        onSelectBooking={(b) => setSelectedBookingId(b.id)}
      />
      <BookingChat booking={selectedBooking} />
    </div>
  );
}

export default MyBookings;
