import React, { useState } from 'react';
import { Activity, Heart, Thermometer, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const COMMON_SYMPTOMS = [
  { id: 'fever', name: 'Fever', icon: Thermometer, severity: 'high' },
  { id: 'cough', name: 'Cough', icon: Activity, severity: 'medium' },
  { id: 'headache', name: 'Headache', icon: AlertCircle, severity: 'medium' },
  { id: 'fatigue', name: 'Fatigue', icon: Heart, severity: 'low' },
  { id: 'sorethroat', name: 'Sore Throat', icon: AlertCircle, severity: 'medium' },
  { id: 'nausea', name: 'Nausea', icon: Activity, severity: 'medium' },
];

export default function SymptomInput({ onNext, formData, setFormData }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState(formData.symptoms || []);

  const toggleSymptom = (symptomId) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleNext = () => {
    setFormData({ ...formData, symptoms: selectedSymptoms });
    onNext();
  };

  return (
    <div className="mobile-container">
      {/* Header with calming gradient */}
      <div className="bg-gradient-to-b from-blue-500 to-blue-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">How are you feeling?</h1>
        <p className="text-blue-100">Select the symptoms you're experiencing</p>
      </div>

      {/* Symptoms Grid */}
      <div className="p-6 space-y-4">
        <p className="text-sm text-gray-600 font-medium">Select your symptoms (optional):</p>

        <div className="grid grid-cols-2 gap-3">
          {COMMON_SYMPTOMS.map(symptom => {
            const Icon = symptom.icon;
            const isSelected = selectedSymptoms.includes(symptom.id);

            return (
              <button
                key={symptom.id}
                onClick={() => toggleSymptom(symptom.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${
                  isSelected ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <p className="text-sm font-medium text-gray-700">{symptom.name}</p>
              </button>
            );
          })}
        </div>

        {/* Description field */}
        <div className="mt-6">
          <label className="text-sm font-medium text-gray-700 block mb-2">
            Additional details (optional)
          </label>
          <textarea
            placeholder="Describe how you're feeling..."
            className="w-full p-4 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none resize-none"
            rows="3"
          />
        </div>
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
        <Button
          text={selectedSymptoms.length > 0 ? 'Continue' : 'Skip'}
          onClick={handleNext}
          variant="primary"
        />
        <p className="text-xs text-gray-500 text-center mt-4">
          Step 1 of 8
        </p>
      </div>
    </div>
  );
}
