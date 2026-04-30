import React, { useEffect, useState } from 'react';
import { CheckCircle, Bell, MapPin, Clock, Calendar } from 'lucide-react';
import Button from '../components/Button';

export default function Confirmation({ onNext, formData }) {
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  return (
    <div className="mobile-container">
      {/* Success Animation */}
      <div className="bg-gradient-to-b from-green-50 to-blue-50 min-h-screen flex flex-col items-center justify-center p-6">
        <div className={`transition-all duration-500 transform ${showAnimation ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
          <div className="mb-6 flex justify-center">
            <CheckCircle className="w-20 h-20 text-green-500 animate-bounce" />
          </div>

          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            Appointment Confirmed!
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Your appointment has been successfully booked
          </p>

          {/* Appointment Details Card */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6 space-y-4">
            <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
              <div className="text-3xl">👩‍⚕️</div>
              <div>
                <p className="text-sm text-gray-600">Doctor</p>
                <p className="font-bold text-gray-900">{formData.selectedDoctor?.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <Calendar className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold">{formData.appointmentTime?.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <Clock className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-semibold">{formData.appointmentTime?.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <MapPin className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-sm text-gray-600">Location</p>
                <p className="font-semibold">City Hospital, Room 302</p>
              </div>
            </div>
          </div>

          {/* Reminders */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 space-y-2">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">You will receive reminders</p>
                <p className="text-xs text-gray-600 mt-1">24 hours and 1 hour before your appointment</p>
              </div>
            </div>
          </div>

          {/* Important Info */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8 text-sm text-gray-700">
            <p className="font-semibold text-gray-900 mb-2">📋 Please remember to:</p>
            <ul className="space-y-1 ml-4 text-xs">
              <li>• Arrive 10 minutes early</li>
              <li>• Bring your ID and health insurance card</li>
              <li>• Bring a list of current medications</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 w-full">
            <Button text="Next: Hospital Arrival Info" onClick={onNext} variant="primary" />
          </div>
        </div>
      </div>

      {/* Step counter */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-xs text-gray-500">Step 4 of 8</p>
      </div>
    </div>
  );
}
