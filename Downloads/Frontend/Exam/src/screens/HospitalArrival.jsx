import React, { useState } from 'react';
import { MapPin, Navigation, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

export default function HospitalArrival({ onNext, formData }) {
  const [arrivalChecked, setArrivalChecked] = useState(false);

  const handleCheckIn = () => {
    setArrivalChecked(true);
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-purple-500 to-purple-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">Hospital Arrival</h1>
        <p className="text-purple-100">Check in and prepare for your appointment</p>
      </div>

      <div className="p-6 pb-24 space-y-6">
        {/* Location Card */}
        <div className="bg-white rounded-lg border-2 border-purple-200 p-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-6 h-6 text-purple-600 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900">City Hospital</h3>
              <p className="text-sm text-gray-600 mt-1">123 Medical Center Drive</p>
              <p className="text-sm text-gray-600">Floor 3, Room 302</p>
            </div>
          </div>
        </div>

        {/* Directions */}
        <button className="w-full bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg p-4 flex items-center justify-between transition-colors">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-gray-900">Get Directions</span>
          </div>
          <span className="text-sm text-gray-600">→</span>
        </button>

        {/* Time Check */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900">Your appointment is at</p>
              <p className="text-lg font-bold text-blue-600 mt-1">
                {formData.appointmentTime?.time}
              </p>
              <p className="text-sm text-gray-600 mt-1">Please arrive 10 minutes early</p>
            </div>
          </div>
        </div>

        {/* Pre-Arrival Checklist */}
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900">Before you check in:</h3>
          <div className="space-y-2">
            {['Have your ID ready', 'Note your symptoms', 'List your current medications'].map((item, idx) => (
              <label key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 cursor-pointer hover:bg-gray-100">
                <input type="checkbox" className="w-5 h-5 text-purple-600 rounded" />
                <span className="text-gray-700">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Current Status */}
        {!arrivalChecked && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900">Have you arrived at the hospital?</p>
              <p className="text-sm text-gray-600 mt-1">Let us know so we can guide you through the check-in process</p>
            </div>
          </div>
        )}

        {arrivalChecked && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 animate-pulse">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-gray-900">You're checked in!</p>
              <p className="text-sm text-gray-600 mt-1">Head to Room 302 on Floor 3</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
        <Button
          text={arrivalChecked ? 'Go to Waiting Area' : 'Check In'}
          onClick={handleCheckIn}
          variant="primary"
        />
        <p className="text-xs text-gray-500 text-center mt-4">
          Step 5 of 8
        </p>
      </div>
    </div>
  );
}
