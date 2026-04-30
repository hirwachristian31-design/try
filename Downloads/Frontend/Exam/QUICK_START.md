# 🚀 Developer Quick Start

## Get Up and Running in 5 Minutes

### 1. Install Node.js (if not already installed)
- Download: https://nodejs.org/ (LTS recommended)
- Install and verify: `node --version` && `npm --version`

### 2. Clone/Extract Project
```bash
cd c:\Users\user\Downloads\Frontend\Exam
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development
```bash
npm run dev
```

**Expected Output:**
```
➜ Local: http://localhost:3000/
```

App opens automatically in browser! 🎉

---

## Common Commands

### Development
```bash
npm run dev          # Start development server
npm run dev -- --port 3001  # Custom port
```

### Production
```bash
npm run build        # Create optimized build
npm run preview      # Preview production build
```

---

## Project Overview

| Aspect | Details |
|--------|---------|
| **Framework** | React 18.2.0 |
| **Styling** | Tailwind CSS 3.3.2 |
| **Build Tool** | Vite |
| **Icons** | Lucide React |
| **Total Size** | ~50KB gzipped |
| **Mobile Screens** | 8 complete screens |
| **Components** | 2 reusable (Button, Card) |

---

## File Structure (Quick Reference)

```
src/
├── screens/         # 8 user journey screens
├── components/      # Reusable UI components
├── App.jsx         # Main app with navigation
├── main.jsx        # Entry point
└── index.css       # Global styles

Configuration:
├── tailwind.config.js    # Style customization
├── vite.config.js        # Build settings
├── package.json          # Dependencies
└── index.html           # HTML template
```

---

## Navigation Structure

```
App State:
├── currentStep: 0-7 (which screen to show)
├── formData: (user data across all screens)
└── Navigation Methods:
    ├── goToNextStep()      → increment step
    └── goToPreviousStep()  → decrement step

Screens (in order):
0. SymptomInput      → User describes symptoms
1. DoctorDiscovery   → Pick a doctor
2. AppointmentBooking → Pick time slot
3. Confirmation      → Review & confirm
4. HospitalArrival   → Check in at hospital
5. WaitingExperience → Wait with countdown
6. PostVisitSummary  → Medical info from doctor
7. FollowUpReminder  → Set medication reminders
```

---

## Modifying the App

### Add a New Symptom
**File**: `src/screens/SymptomInput.jsx`
```javascript
const COMMON_SYMPTOMS = [
  // ... existing symptoms
  { id: 'newid', name: 'New Symptom', icon: Heart, severity: 'medium' },
];
```

### Add a Doctor
**File**: `src/screens/DoctorDiscovery.jsx`
```javascript
const DOCTORS = [
  // ... existing doctors
  { id: 5, name: 'Dr. New', specialty: 'Specialty', rating: 4.8, ... },
];
```

### Change Colors
**File**: `tailwind.config.js`
```javascript
colors: {
  primary: {
    500: '#your-color',  // Change here
    600: '#darker-shade',
  }
}
```

### Add New Step
1. Create `src/screens/NewScreen.jsx`
2. Add to `steps` array in `App.jsx`
3. Add case to switch statement
4. Pass props (onNext, formData, setFormData)

---

## Debugging Tips

### Check Console Errors
```
Open DevTools: F12 → Console
Look for red errors
```

### React DevTools
```
Install: React Developer Tools extension
Helps debug component state
```

### Network Tab
```
DevTools → Network
Check API calls (if connected to backend)
```

---

## Common Issues & Solutions

### Issue: Port 3000 Already in Use
```bash
npm run dev -- --port 3001
```

### Issue: Module Not Found
```bash
rm -r node_modules package-lock.json
npm install
```

### Issue: Styling Not Applied
```bash
# Rebuild Tailwind classes
npm run build
# Check class names are in template
```

### Issue: App Not Responding
```bash
# Check browser console for errors (F12)
# Restart dev server (Ctrl+C, then npm run dev)
```

---

## Testing Locally

### Test All Screens
1. Start app: `npm run dev`
2. Go through all 8 steps
3. Verify data persists across screens
4. Check button states
5. Test on mobile (DevTools device mode)

### Mobile Testing
```
DevTools → Toggle device toolbar (Ctrl+Shift+M)
Test on iPhone, Android sizes
```

---

## Deployment Checklist

Before deploying:
- [ ] `npm run build` succeeds without errors
- [ ] `dist/` folder created
- [ ] Test production build: `npm run preview`
- [ ] Check bundle size: `npm run build -- --analyze`
- [ ] All screens tested
- [ ] No console errors

---

## Environment Variables (Optional)

**File**: `.env.local`
```
VITE_APP_NAME=Patient Appointment System
VITE_API_URL=http://your-api.com
```

Access in code:
```javascript
import.meta.env.VITE_APP_NAME
```

---

## Performance Optimization Tips

### Monitor Bundle Size
```bash
npm run build --analyze
```

### Lazy Load Screens (Advanced)
```javascript
const SymptomInput = React.lazy(() => import('./screens/SymptomInput'));
```

### Optimize Images
- Use SVG icons (✅ lucide-react does this)
- Use emojis instead of PNG files (✅ current approach)

---

## Code Style Guidelines

### Component Structure
```javascript
// 1. Imports
import React, { useState } from 'react';

// 2. Constants
const DATA = [...];

// 3. Component definition
export default function MyScreen({ props }) {
  // 4. State
  const [state, setState] = useState();
  
  // 5. Effects
  useEffect(() => {}, []);
  
  // 6. Handlers
  const handleAction = () => {};
  
  // 7. Render
  return (
    <div>
      {/* JSX here */}
    </div>
  );
}
```

### Naming Conventions
```javascript
// Components: PascalCase
MyComponent

// Functions: camelCase
handleClick, getData

// Constants: UPPER_SNAKE_CASE
BUTTON_SIZE, API_ENDPOINT

// CSS Classes: lowercase with hyphens
className="mobile-container"
```

---

## Resources

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Vite Docs**: https://vitejs.dev
- **Lucide Icons**: https://lucide.dev
- **VS Code**: https://code.visualstudio.com

---

## Getting Help

### Documentation Files
- `README.md` - Full project info
- `SETUP.md` - Installation & deployment
- `ARCHITECTURE.md` - How app works
- `DESIGN_SYSTEM.md` - Styling guide
- `SCREENS.md` - Each screen details
- `CHECKLIST.md` - Project requirements

### Contact
📧 ydiasniyonshuti@yahoo.fr

---

**Last Updated**: April 30, 2026 | **Version**: 1.0.0
