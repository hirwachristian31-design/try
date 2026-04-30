import React, { useEffect, useState } from 'react';
import { Users, Clock, AlertCircle } from 'lucide-react';
import Button from '../components/Button';

export default function WaitingExperience({ onNext }) {
  const [position, setPosition] = useState(5);
  const [remainingTime, setRemainingTime] = useState(18);
  const [showCalmingMessage, setShowCalmingMessage] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(prev => {
        if (prev <= 0) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (remainingTime === 0) {
      setTimeout(onNext, 2000);
    }
  }, [remainingTime, onNext]);

  return (
    <div className="mobile-container bg-gradient-to-b from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold">You're in the Waiting Room</h1>
        <p className="text-blue-100 mt-1">We're preparing everything for you</p>
      </div>

      <div className="p-6 pb-24 space-y-8">
        {/* Queue Position */}
        <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Your position in queue</p>
              <p className="text-4xl font-bold text-blue-600">#{position}</p>
            </div>
            <Users className="w-16 h-16 text-purple-300" />
          </div>
        </div>

        {/* Estimated Wait Time */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-lg p-6 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-gray-900">Estimated Wait Time</h3>
          </div>

          <div className="text-center">
            <div className="text-5xl font-bold text-purple-600 mb-2">
              {remainingTime < 10 ? '0' : ''}{remainingTime}:{remainingTime % 60 === 0 ? '00' : (remainingTime % 60 < 10 ? '0' : '') + (remainingTime % 60)}
            </div>
            <p className="text-gray-600">minutes remaining</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
              style={{ width: `${100 - (remainingTime / 18) * 100}%` }}
            />
          </div>
        </div>

        {/* Calming Messages */}
        {showCalmingMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
            <div className="flex items-start gap-3">
              <div className="text-2xl">✨</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Take a deep breath</p>
                <p className="text-xs text-gray-600 mt-1">
                  You're in good hands. Our team is preparing everything for your visit.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tips during wait */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="font-semibold text-gray-900 mb-3 text-sm">💡 While you wait:</p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex gap-2">
              <span>→</span>
              <span>Make sure your health information is up to date</span>
            </li>
            <li className="flex gap-2">
              <span>→</span>
              <span>Have your insurance card ready</span>
            </li>
            <li className="flex gap-2">
              <span>→</span>
              <span>Think about any questions for the doctor</span>
            </li>
          </ul>
        </div>

        {/* Need Help */}
        <button className="w-full bg-white border-2 border-gray-200 hover:border-red-300 rounded-lg p-4 text-center transition-colors">
          <p className="font-semibold text-gray-900">❓ Need Help?</p>
          <p className="text-xs text-gray-600 mt-1">Contact the reception desk</p>
        </button>
      </div>

      {/* Step counter */}
      <div className="fixed bottom-4 left-0 right-0 text-center">
        <p className="text-xs text-gray-500">Step 6 of 8</p>
      </div>
    </div>
  );
}
