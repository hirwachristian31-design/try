import React, { useState } from 'react';
import { Calendar, Clock } from 'lucide-react';
import Button from '../components/Button';

const AVAILABLE_SLOTS = [
  { id: 1, date: 'Today', time: '2:00 PM', available: true },
  { id: 2, date: 'Today', time: '3:30 PM', available: true },
  { id: 3, date: 'Today', time: '4:00 PM', available: false },
  { id: 4, date: 'Tomorrow', time: '9:00 AM', available: true },
  { id: 5, date: 'Tomorrow', time: '10:30 AM', available: true },
  { id: 6, date: 'Tomorrow', time: '2:00 PM', available: true },
];

export default function AppointmentBooking({ onNext, formData, setFormData }) {
  const [selectedSlot, setSelectedSlot] = useState(formData.appointmentTime || null);

  const handleSelectSlot = (slot) => {
    if (slot.available) {
      setSelectedSlot(slot);
      setFormData({ ...formData, appointmentTime: slot });
    }
  };

  const handleNext = () => {
    if (selectedSlot) {
      onNext();
    }
  };

  const groupedSlots = AVAILABLE_SLOTS.reduce((acc, slot) => {
    const existing = acc.find(group => group.date === slot.date);
    if (existing) {
      existing.slots.push(slot);
    } else {
      acc.push({ date: slot.date, slots: [slot] });
    }
    return acc;
  }, []);

  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="bg-gradient-to-b from-blue-500 to-blue-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold mb-2">Book Appointment</h1>
        <p className="text-blue-100">Select your preferred time slot</p>
      </div>

      {/* Doctor Info */}
      <div className="p-6 bg-blue-50 border-b border-blue-100">
        <div className="flex items-center gap-3">
          <div className="text-3xl">👩‍⚕️</div>
          <div>
            <h3 className="font-bold text-gray-900">{formData.selectedDoctor?.name}</h3>
            <p className="text-sm text-gray-600">{formData.selectedDoctor?.specialty}</p>
          </div>
        </div>
      </div>

      {/* Time Slots */}
      <div className="p-6 space-y-6 pb-24">
        {groupedSlots.map(group => (
          <div key={group.date}>
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {group.date}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {group.slots.map(slot => (
                <button
                  key={slot.id}
                  onClick={() => handleSelectSlot(slot)}
                  disabled={!slot.available}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    !slot.available
                      ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                      : selectedSlot?.id === slot.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold text-gray-900">{slot.time}</span>
                  </div>
                  {!slot.available && <p className="text-xs text-gray-500 mt-1">Booked</p>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
        <Button
          text="Confirm Booking"
          onClick={handleNext}
          variant={selectedSlot ? 'primary' : 'disabled'}
          disabled={!selectedSlot}
        />
        <p className="text-xs text-gray-500 text-center mt-4">
          Step 3 of 8
        </p>
      </div>
    </div>
  );
}
