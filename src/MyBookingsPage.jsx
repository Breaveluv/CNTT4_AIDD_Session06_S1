import {useEffect, useState} from 'react';
import {formatDateVN} from './utils/date.js';

const CURRENT_USER = 'Nam';

const STATUS_FILTERS = [
  {value: 'all', label: 'Tất cả'},
  {value: 'booked', label: 'Đã đặt'},
  {value: 'cancelled', label: 'Đã hủy'},
];

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingCancel, setPendingCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`);
      if (!response.ok) throw new Error('Lỗi tải dữ liệu');
      const data = await response.json();
      setBookings(data);
    } catch {
      setError('Không thể tải danh sách lịch đã đặt');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (!pendingCancel) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !cancelling) {
        setPendingCancel(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingCancel, cancelling]);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    setCancelling(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || 'Không thể hủy lịch đặt phòng');
      } else {
        setBookings((prev) =>
          prev.map((item) => (item.id === pendingCancel.id ? {...item, status: 'cancelled'} : item)),
        );
        setNotice(`Đã hủy lịch "${pendingCancel.title}"`);
      }
    } catch {
      setError('Không thể kết nối đến máy chủ');
    } finally {
      setCancelling(false);
      setPendingCancel(null);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (statusFilter === 'booked') return booking.status !== 'cancelled';
    if (statusFilter === 'cancelled') return booking.status === 'cancelled';
    return true;
  });

  return (
    <section className="page-section">
      <h1 className="page-title">Lịch của tôi</h1>

      <div className="filter-toolbar" role="group" aria-label="Lọc lịch họp theo trạng thái">
        {STATUS_FILTERS.map((option) => {
          const isActive = statusFilter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              className={`filter-pill ${isActive ? 'filter-pill-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setStatusFilter(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {notice && (
        <p className="feedback-success" role="status">
          {notice}
        </p>
      )}
      {error && <p className="feedback-error">{error}</p>}
      {loading && !error && <p className="feedback-muted">Đang tải lịch của bạn...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="feedback-muted">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && !error && bookings.length > 0 && filteredBookings.length === 0 && (
        <p className="feedback-muted">
          {statusFilter === 'booked'
            ? 'Không có lịch nào ở trạng thái Đã đặt.'
            : 'Không có lịch nào ở trạng thái Đã hủy.'}
        </p>
      )}

      {!loading && !error && filteredBookings.length > 0 && (
        <div className="card-grid">
          {filteredBookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-meta">
                  {formatDateVN(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>

                <div className="status-row">
                  <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-booked'}`}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>

                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => {
                        setNotice('');
                        setPendingCancel(booking);
                      }}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div
          className="modal-backdrop"
          onClick={() => {
            if (!cancelling) setPendingCancel(null);
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch <strong>{pendingCancel.title}</strong> tại{' '}
              <strong>{pendingCancel.room_name}</strong> vào ngày {formatDateVN(pendingCancel.date)} (
              {pendingCancel.start_time}–{pendingCancel.end_time}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setPendingCancel(null)}
              >
                Không, giữ lại
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={cancelling}
                onClick={confirmCancel}
              >
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
