import React, { useState, useEffect } from 'react';
import { FileText, Pill, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../components/Button';

export default function PostVisitSummary({ onNext, setFormData }) {
  const [showAnimation, setShowAnimation] = useState(false);
  const [visitNotes] = useState('Patient presented with symptoms of cold. Prescribed antibiotics and recommended rest. Follow-up in 1 week.');
  const [medications] = useState([
    { name: 'Amoxicillin', dosage: '500mg', frequency: 'Every 8 hours', days: 7 },
    { name: 'Cough Syrup', dosage: '10ml', frequency: 'Before bed', days: 5 },
  ]);

  useEffect(() => {
    setShowAnimation(true);
  }, []);

  const handleContinue = () => {
    setFormData(prev => ({
      ...prev,
      visitNotes,
      medications
    }));
    onNext();
  };

  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-green-500 to-green-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">Visit Complete!</h1>
        <p className="text-green-100">Your consultation summary</p>
      </div>

      <div className={`p-6 pb-24 space-y-6 transition-all duration-500 ${showAnimation ? 'opacity-100' : 'opacity-0'}`}>
        {/* Visit Summary */}
        <div className="bg-white rounded-lg border-2 border-green-200 p-4 space-y-3">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-gray-900">Consultation Summary</h3>
          </div>
          <div className="bg-green-50 rounded p-3 text-gray-700 text-sm leading-relaxed">
            {visitNotes}
          </div>
        </div>

        {/* Medications */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Pill className="w-5 h-5 text-blue-600" />
            <h3 className="font-bold text-gray-900">Your Medications</h3>
          </div>

          <div className="space-y-2">
            {medications.map((med, idx) => (
              <div
                key={idx}
                className="bg-white border-l-4 border-blue-500 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <h4 className="font-bold text-gray-900">{med.name}</h4>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold">Dosage:</span> {med.dosage}
                  </p>
                  <p>
                    <span className="font-semibold">Frequency:</span> {med.frequency}
                  </p>
                  <p className="col-span-2">
                    <span className="font-semibold">Duration:</span> {med.days} days
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-900 text-sm mb-2">Important:</p>
            <ul className="text-sm text-gray-700 space-y-1 ml-4">
              <li>• Take all medications as prescribed</li>
              <li>• Stop if you experience severe side effects</li>
              <li>• Rest and get plenty of fluids</li>
              <li>• Schedule follow-up appointment</li>
            </ul>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-bold text-gray-900 mb-3">📋 What's Next?</h4>
          <div className="space-y-2 text-sm text-gray-700">
            <p>✓ Follow-up appointment scheduled for 1 week</p>
            <p>✓ Medication reminders will be sent daily</p>
            <p>✓ You can download your prescription</p>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
        <Button
          text="Set Medication Reminders"
          onClick={handleContinue}
          variant="primary"
        />
        <p className="text-xs text-gray-500 text-center mt-4">
          Step 7 of 8
        </p>
      </div>
    </div>
  );
}
