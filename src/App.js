import React, { useReducer, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BookingPage, { initializeTimes, updateTimes } from './pages/BookingPage';
import ConfirmedBooking from './pages/ConfirmedBooking';
import { submitAPI } from './utils/bookingAPI';
import './App.css';

/**
 * Main application shell managing routing, availableTimes reducer, and booking submission.
 */
function App() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const navigate = useNavigate();

  const submitForm = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      setConfirmedBooking(formData);
      navigate('/confirmed', { state: { booking: formData } });
    }
  };

  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/booking"
            element={
              <BookingPage
                availableTimes={availableTimes}
                dispatch={dispatch}
                submitForm={submitForm}
              />
            }
          />
          <Route
            path="/confirmed"
            element={<ConfirmedBooking bookingData={confirmedBooking} />}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
