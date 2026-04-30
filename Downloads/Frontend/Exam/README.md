# Patient Appointment System - React + Tailwind Implementation

A mobile-first healthcare product that guides patients through a complete appointment journey, from symptom recognition to post-visit follow-up.

## 🎯 Features

The system implements a complete 8-step user journey:

1. **Symptom Input** - Guided symptom selection with optional description
2. **Doctor Discovery** - Smart doctor recommendations with ratings and availability
3. **Appointment Booking** - Easy time slot selection across available dates
4. **Confirmation** - Clear appointment details with reminders setup
5. **Hospital Arrival** - Check-in process and hospital navigation guidance
6. **Live Waiting Experience** - Real-time queue position and wait time estimation
7. **Post-Visit Summary** - Medical notes, medications, and care instructions
8. **Follow-Up Reminders** - Medication and appointment reminder configuration

## 📋 Project Structure

```
src/
├── screens/
│   ├── SymptomInput.jsx
│   ├── DoctorDiscovery.jsx
│   ├── AppointmentBooking.jsx
│   ├── Confirmation.jsx
│   ├── HospitalArrival.jsx
│   ├── WaitingExperience.jsx
│   ├── PostVisitSummary.jsx
│   └── FollowUpReminder.jsx
├── components/
│   ├── Button.jsx
│   └── Card.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

The app will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design Principles

### Accessibility
- **Low cognitive load** - Simple, guided interface for stressed/sick users
- **Large touch targets** - Buttons and inputs are appropriately sized
- **Clear visual hierarchy** - Important information stands out
- **Calming colors** - Blue/purple gradients reduce stress

### Performance
- **Lightweight interactions** - Optimized for low-bandwidth scenarios
- **Graceful fallbacks** - Works without connectivity where possible
- **Fast load times** - Minimal dependencies

### User Experience
- **Visual feedback** - Animations and transitions guide user actions
- **Progress indication** - Users know where they are in the journey
- **Smart defaults** - Pre-filled information where possible
- **Error prevention** - Clear validation and guidance

## 🛠 Technology Stack

- **Framework**: React 18
- **Styling**: Tailwind CSS 3
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Package Manager**: npm

## 📱 Mobile-First Design

All screens are designed for mobile devices:
- Maximum width of 448px (mobile container)
- Touch-friendly interface
- Safe area support for notched devices
- Responsive padding and spacing

## 🔑 Key Components

### Button Component
Reusable button with variants:
- `primary` - Main call-to-action
- `secondary` - Alternative action
- `success` - Positive feedback
- `danger` - Destructive action
- `disabled` - Inactive state

### Card Component
Container component for content organization:
- `default` - Basic card with border
- `elevated` - Card with shadow
- `outlined` - Border-only card

## 💾 State Management

The app uses React's `useState` hook for managing:
- Current step in the user journey
- Form data across screens
- Selected options (symptoms, doctor, appointment time)
- UI state (animations, validations)

## 🔗 Navigation

Linear navigation through the 8-step journey with:
- `goToNextStep()` - Move to next screen
- `goToPreviousStep()` - Go back
- Data persistence across transitions

## 📤 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
# Deploy the dist/ folder
```

### Other Platforms
- Netlify
- Firebase Hosting
- AWS S3
- Any static hosting service

## 🐛 Browser Support

- Chrome/Chromium (latest)
- Safari (latest)
- Firefox (latest)
- Edge (latest)

## 📝 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',
    600: '#0284c7',
    // ...
  }
}
```

### Content
Update screen components in `src/screens/` to customize:
- Doctor list
- Available appointment slots
- Medication information
- Care instructions

## 🔐 Offline Support

The app gracefully handles low connectivity:
- Lightweight animations
- Cached data where possible
- Error messages guide users
- Core functionality remains available

## 📞 Support

For questions or issues, contact: ydiasniyonshuti@yahoo.fr

## 📄 License

© 2026 Patient Appointment System. All rights reserved.

---

**Last Updated**: April 30, 2026
