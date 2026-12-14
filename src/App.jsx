import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const NAV_ITEMS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [roomsDate, setRoomsDate] = useState('2026-12-14');
  const [bookingPrefill, setBookingPrefill] = useState({roomId: null, date: null, seq: 0});

  const handleBookRoom = (roomId, date) => {
    setBookingPrefill((prev) => ({roomId, date, seq: prev.seq + 1}));
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activeTab === item.id ? 'nav-link-active' : ''}`}
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'booking' && (
          <BookingForm
            key={bookingPrefill.seq}
            initialRoomId={bookingPrefill.roomId}
            initialDate={bookingPrefill.date}
          />
        )}
        {activeTab === 'rooms' && (
          <RoomsPage
            selectedDate={roomsDate}
            onDateChange={setRoomsDate}
            onBookRoom={handleBookRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
