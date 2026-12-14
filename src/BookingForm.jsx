import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const defaultForm = {
  roomId: '1',
  owner: 'Nam',
  title: '',
  date: '2026-12-16',
  startTime: '09:00',
  endTime: '10:00',
};

export default function BookingForm({initialRoomId, initialDate}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({
    ...defaultForm,
    ...(initialRoomId ? {roomId: String(initialRoomId)} : {}),
    ...(initialDate ? {date: initialDate} : {}),
  }));
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/rooms')
      .then((response) => response.json())
      .then(setRooms)
      .catch(() => {
        setIsError(true);
        setMessage('Không thể tải danh sách phòng họp');
      });
  }, []);

  useEffect(() => {
    if (!initialRoomId && !initialDate) return;
    setForm((prev) => ({
      ...prev,
      ...(initialRoomId ? {roomId: String(initialRoomId)} : {}),
      ...(initialDate ? {date: initialDate} : {}),
    }));
    setMessage('');
    setIsError(false);
  }, [initialRoomId, initialDate]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage('');
    setIsError(false);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (response.ok) {
        setIsError(false);
        setMessage('Đã đặt phòng');
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setIsError(true);
        setMessage(result.error || 'Không thể đặt phòng');
      }
    } catch {
      setIsError(true);
      setMessage('Không thể kết nối đến máy chủ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <h1 className="page-title">Đặt phòng</h1>
      <form className="booking-card" onSubmit={submit}>
        <div className="form-field">
          <label htmlFor="booking-room">Phòng</label>
          <select id="booking-room" {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="booking-title">Nội dung</label>
          <input
            id="booking-title"
            placeholder="Nhập nội dung cuộc họp"
            {...field('title')}
          />
        </div>

        <div className="form-field">
          <label htmlFor="booking-date">
            Ngày <span className="date-preview">({formatDateVN(form.date)})</span>
          </label>
          <input id="booking-date" type="date" {...field('date')} />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="booking-start">Từ</label>
            <input id="booking-start" type="time" {...field('startTime')} />
          </div>
          <div className="form-field">
            <label htmlFor="booking-end">Đến</label>
            <input id="booking-end" type="time" {...field('endTime')} />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? 'Đang đặt...' : 'Đặt phòng'}
          </button>
        </div>

        {message && (
          <p className={`form-message ${isError ? 'form-message-error' : 'form-message-success'}`} role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
