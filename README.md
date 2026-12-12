# Little Lemon — Table Booking Capstone

A responsive, accessible React web application for booking tables at **Little Lemon Chicago**, built for the **Meta Front-End Developer Capstone**.

## Features

- **Responsive UX/UI:** Mobile-first CSS Grid & Flexbox layout adapting from `360px` to `1440px` using Little Lemon brand colors (`#495E57`, `#F4CE14`, `#EE9972`, `#EDEFEE`, `#333333`) and typography (`Markazi Text` + `Karla`).
- **Accessible Semantic HTML:** `<header>`, `<nav aria-label="Primary Navigation">`, `<main>`, `<section>`, `<footer>`, explicit `<label htmlFor>` bindings, `aria-label` attributes, and `role="alert"` / `aria-live="polite"` status updates.
- **Dynamic Time Slots:** Uses `useReducer` (`initializeTimes` & `updateTimes`) backed by a deterministic `fetchAPI(date)` utility to update available evening time slots whenever the user changes the reservation date.
- **Form & Edge-Case Validation:** Real-time and submit-time validation for Full Name, Email, Date (prevents past dates), Time (handles empty slot states), Number of Guests (`1–10`), and Occasion, with a confirmation summary view (`/confirmed`) upon submission.
- **Unit Tests:** Automated test suite with Jest and React Testing Library covering reducer logic, form rendering, HTML5 validation attributes, edge-case validation, and submission flow.

## Tech Stack

- **React 18+** (Create React App)
- **React Router DOM v6**
- **Vanilla CSS** (CSS Custom Properties, Grid, Flexbox)
- **Jest & React Testing Library**

## Local Setup & Running

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd little-lemon-booking
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run unit tests:**
   ```bash
   npm test
   ```
   Or in CI mode:
   ```bash
   CI=true npm test
   ```

5. **Create a production build:**
   ```bash
   npm run build
   ```

## Project Structure

```text
little-lemon-booking/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookingForm.js
│   │   ├── BookingForm.test.js
│   │   ├── Footer.js
│   │   ├── Header.js
│   │   ├── Hero.js
│   │   └── Specials.js
│   ├── pages/
│   │   ├── BookingPage.js
│   │   ├── ConfirmedBooking.js
│   │   └── HomePage.js
│   ├── utils/
│   │   ├── bookingAPI.js
│   │   └── bookingReducer.test.js
│   ├── App.css
│   ├── App.js
│   ├── App.test.js
│   └── index.js
├── package.json
└── README.md
```
