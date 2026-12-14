import {useEffect, useRef, useState} from 'react';
import {formatDateVN} from './utils/date.js';

export default function RoomsPage({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Lỗi tải dữ liệu');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setError('Không thể tải danh sách phòng họp');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const openPicker = () => {
    const input = dateInputRef.current;
    if (input && typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        input.focus();
      }
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Phòng họp</h1>

      <div className="date-toolbar">
        <label className="date-pill" onClick={openPicker}>
          <span className="date-pill-text">Ngày: {formatDateVN(selectedDate)}</span>
          <input
            ref={dateInputRef}
            type="date"
            className="date-pill-input"
            aria-label="Chọn ngày xem phòng họp"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) onDateChange(event.target.value);
            }}
          />
        </label>
      </div>

      {error && <p className="feedback-error">{error}</p>}
      {loading && !error && <p className="feedback-muted">Đang tải danh sách phòng họp...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => (
            <article key={room.id} className="card">
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>

              <div className="room-slots">
                {room.bookings && room.bookings.length > 0 ? (
                  room.bookings.map((booking) => (
                    <p key={booking.id} className="room-slot-text">
                      {booking.start_time}–{booking.end_time} đã đặt
                    </p>
                  ))
                ) : (
                  <p className="room-slot-text">Còn trống cả ngày</p>
                )}
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onBookRoom(String(room.id), selectedDate)}
                >
                  Đặt phòng này
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
