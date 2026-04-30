import React, { useState } from 'react';
import { Star, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';

const DOCTORS = [
  { id: 1, name: 'Dr. Sarah Johnson', specialty: 'General Practitioner', rating: 4.8, patients: 1250, distance: '0.5 km', avatar: '👩‍⚕️' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Internal Medicine', rating: 4.9, patients: 980, distance: '1.2 km', avatar: '👨‍⚕️' },
  { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Family Medicine', rating: 4.7, patients: 1100, distance: '0.8 km', avatar: '👩‍⚕️' },
  { id: 4, name: 'Dr. James Wilson', specialty: 'General Practitioner', rating: 4.6, patients: 850, distance: '2.0 km', avatar: '👨‍⚕️' },
];

export default function DoctorDiscovery({ onNext, formData, setFormData }) {
  const [selectedDoctor, setSelectedDoctor] = useState(formData.selectedDoctor || null);

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setFormData({ ...formData, selectedDoctor: doctor });
  };

  const handleNext = () => {
    if (selectedDoctor) {
      onNext();
    }
  };

  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-500 to-blue-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">Find a Doctor</h1>
        <p className="text-blue-100">Recommended doctors available for your symptoms</p>
      </div>

      {/* Doctors List */}
      <div className="p-6 space-y-3 pb-24">
        {DOCTORS.map(doctor => (
          <button
            key={doctor.id}
            onClick={() => handleSelectDoctor(doctor)}
            className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left ${
              selectedDoctor?.id === doctor.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="flex gap-3">
              <div className="text-3xl">{doctor.avatar}</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{doctor.name}</h3>
                <p className="text-sm text-gray-600">{doctor.specialty}</p>

                <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" /> {doctor.rating}
                  </span>
                  <span>({doctor.patients} patients)</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {doctor.distance}
                  </span>
                </div>
              </div>
              {selectedDoctor?.id === doctor.id && (
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
        <Button
          text="Continue"
          onClick={handleNext}
          variant={selectedDoctor ? 'primary' : 'disabled'}
          disabled={!selectedDoctor}
        />
        <p className="text-xs text-gray-500 text-center mt-4">
          Step 2 of 8
        </p>
      </div>
    </div>
  );
}
