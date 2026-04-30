import React, { useState } from 'react';
import { Bell, Calendar, Pill, RefreshCw } from 'lucide-react';
import Button from '../components/Button';

export default function FollowUpReminder({ formData, setFormData, onGoToDashboard, onBackToHome }) {
  const [reminders, setReminders] = useState({
    medications: true,
    checkUp: true,
    followUpTime: '09:00',
  });

  const [completedSteps, setCompletedSteps] = useState(false);

  const handleToggle = (key) => {
    setReminders(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleComplete = () => {
    setFormData(prev => ({
      ...prev,
      ...reminders
    }));
    setCompletedSteps(true);
  };

  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-indigo-500 to-indigo-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">Follow-Up Care</h1>
        <p className="text-indigo-100">Set your reminders for medications and check-ups</p>
      </div>

      {!completedSteps ? (
        <>
          <div className="p-6 pb-24 space-y-6">
            {/* Medication Reminders */}
            <div className="bg-white rounded-lg border-2 border-indigo-200 p-4">
              <label className="flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <Pill className="w-6 h-6 text-blue-600" />
                  <div>
                    <h3 className="font-bold text-gray-900">Medication Reminders</h3>
                    <p className="text-xs text-gray-600 mt-1">Daily reminders at 8:00 AM, 2:00 PM, 8:00 PM</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={reminders.medications}
                  onChange={() => handleToggle('medications')}
                  className="w-6 h-6 text-blue-600 rounded cursor-pointer"
                />
              </label>
            </div>

            {/* Follow-up Appointment */}
            <div className="bg-white rounded-lg border-2 border-indigo-200 p-4">
              <label className="flex items-center justify-between cursor-pointer mb-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-green-600" />
                  <div>
                    <h3 className="font-bold text-gray-900">Follow-up Appointment</h3>
                    <p className="text-xs text-gray-600 mt-1">Reminder 1 week from today</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={reminders.checkUp}
                  onChange={() => handleToggle('checkUp')}
                  className="w-6 h-6 text-green-600 rounded cursor-pointer"
                />
              </label>

              {reminders.checkUp && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg">
                  <label className="block text-sm text-gray-700 mb-2 font-semibold">
                    Reminder time
                  </label>
                  <input
                    type="time"
                    value={reminders.followUpTime}
                    onChange={(e) => setReminders(prev => ({ ...prev, followUpTime: e.target.value }))}
                    className="w-full p-2 border border-gray-200 rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Health Tips */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-purple-600" />
                Care Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Stay hydrated and get 8 hours of sleep</li>
                <li>✓ Avoid strenuous activities for 2-3 days</li>
                <li>✓ Keep track of symptoms in the app</li>
                <li>✓ Contact us if symptoms worsen</li>
              </ul>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-bold text-red-900 mb-2">Emergency?</h3>
              <button className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">
                Call Emergency Services (911)
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
            <Button
              text="Complete & Set Reminders"
              onClick={handleComplete}
              variant="primary"
            />
            <p className="text-xs text-gray-500 text-center mt-4">
              Step 8 of 8
            </p>
          </div>
        </>
      ) : (
        /* Success Screen */
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] p-6 text-center">
          <div className="mb-6 animate-bounce">
            <div className="text-6xl">🎉</div>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            You're All Set!
          </h2>

          <p className="text-gray-600 mb-8 max-w-xs">
            Your appointment journey is complete. You'll receive reminders at:
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 w-full mb-8 space-y-3">
            {reminders.medications && (
              <div className="flex items-center gap-3">
                <Pill className="w-5 h-5 text-blue-600" />
                <p className="text-gray-700"><strong>Medications:</strong> 8:00 AM, 2:00 PM, 8:00 PM</p>
              </div>
            )}
            {reminders.checkUp && (
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-green-600" />
                <p className="text-gray-700"><strong>Follow-up:</strong> {reminders.followUpTime}</p>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-indigo-600" />
              <p className="text-gray-700"><strong>Notifications:</strong> Enabled</p>
            </div>
          </div>

          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors mb-4"
            onClick={onGoToDashboard}
          >
            Go to Dashboard
          </button>

          <button
            className="w-full border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={onBackToHome}
          >
            Back to Home
          </button>
        </div>
      )}
    </div>
  );
}
