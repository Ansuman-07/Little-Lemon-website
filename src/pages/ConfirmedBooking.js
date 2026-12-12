import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Confirmation page displayed after a successful table reservation submission.
 */
function ConfirmedBooking({ bookingData }) {
  const location = useLocation();
  const details = location.state?.booking || bookingData;

  return (
    <section className="confirmed-section" aria-labelledby="confirmed-heading">
      <div className="container confirmed-container">
        <div className="confirmed-card" role="status" aria-live="polite">
          <div className="confirmed-icon" aria-hidden="true">
            &#10003;
          </div>
          <h1 id="confirmed-heading" className="confirmed-title">
            Booking Confirmed!
          </h1>
          <p className="confirmed-subtitle">
            Thank you for reserving a table at Little Lemon Chicago. We look forward to serving you.
          </p>

          {details ? (
            <dl className="confirmed-summary">
              <div className="summary-row">
                <dt>Guest Name</dt>
                <dd>{details.name}</dd>
              </div>
              <div className="summary-row">
                <dt>Email</dt>
                <dd>{details.email}</dd>
              </div>
              <div className="summary-row">
                <dt>Date</dt>
                <dd>{details.date}</dd>
              </div>
              <div className="summary-row">
                <dt>Time</dt>
                <dd>{details.time}</dd>
              </div>
              <div className="summary-row">
                <dt>Guests</dt>
                <dd>{details.guests}</dd>
              </div>
              <div className="summary-row">
                <dt>Occasion</dt>
                <dd>{details.occasion}</dd>
              </div>
            </dl>
          ) : (
            <p className="confirmed-fallback">
              Your reservation has been recorded.
            </p>
          )}

          <div className="confirmed-actions">
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/booking" className="btn btn-secondary">
              Make Another Reservation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
