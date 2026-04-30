import React, { useState } from 'react';
import SymptomInput from './screens/SymptomInput';
import DoctorDiscovery from './screens/DoctorDiscovery';
import AppointmentBooking from './screens/AppointmentBooking';
import Confirmation from './screens/Confirmation';
import HospitalArrival from './screens/HospitalArrival';
import WaitingExperience from './screens/WaitingExperience';
import PostVisitSummary from './screens/PostVisitSummary';
import FollowUpReminder from './screens/FollowUpReminder';

const steps = [
  'symptom',
  'doctor',
  'booking',
  'confirmation',
  'arrival',
  'waiting',
  'summary',
  'followup'
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    symptoms: [],
    selectedDoctor: null,
    appointmentTime: null,
    visitNotes: '',
    medications: []
  });

  const goToNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToDashboard = () => {
    setCurrentStep(0);
  };

  const goToHome = () => {
    setCurrentStep(0);
  };

  const renderScreen = () => {
    switch (steps[currentStep]) {
      case 'symptom':
        return <SymptomInput onNext={goToNextStep} formData={formData} setFormData={setFormData} />;
      case 'doctor':
        return <DoctorDiscovery onNext={goToNextStep} formData={formData} setFormData={setFormData} />;
      case 'booking':
        return <AppointmentBooking onNext={goToNextStep} formData={formData} setFormData={setFormData} />;
      case 'confirmation':
        return <Confirmation onNext={goToNextStep} formData={formData} />;
      case 'arrival':
        return <HospitalArrival onNext={goToNextStep} formData={formData} />;
      case 'waiting':
        return <WaitingExperience onNext={goToNextStep} />;
      case 'summary':
        return <PostVisitSummary onNext={goToNextStep} setFormData={setFormData} />;
      case 'followup':
        return (
          <FollowUpReminder
            formData={formData}
            setFormData={setFormData}
            onGoToDashboard={goToDashboard}
            onBackToHome={goToHome}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen">
      {renderScreen()}
    </div>
  );
}
