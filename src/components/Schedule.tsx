import React, { useState } from "react";
import { Calendar, Clock, MapPin, Bell } from "lucide-react";
import ZipResultPopup from "../components/ZipResultPopup";

export function Schedule() {
  const [zipCode, setZipCode] = useState("");
  const [popupOpen, setPopupOpen] = useState(false);
  const [result, setResult] = useState<{ zipCode: string; address: string } | null>(null);
  const [error, setError] = useState("");

  const handleCheckSchedule = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!zipCode.trim()) return;

    setError("");
    setResult(null);

    try {
      const res = await fetch(`http://localhost:5000/api/zip/${zipCode}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }

      setPopupOpen(true); // show popup always after search
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setPopupOpen(true);
    }
  };

  return (
    <section id="schedule" className="py-20 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-green-600 mb-4">Collection Schedule</h2>
          <h3 className="text-gray-900 mb-6">Find Your Pickup Days</h3>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Enter your ZIP code to find your collection schedule and get reminders for pickup days.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <form onSubmit={handleCheckSchedule} className="bg-gray-50 p-8 rounded-xl border border-gray-200">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="zipCode" className="block text-gray-700 mb-2">
                  ZIP Code
                </label>
                <input
                  id="zipCode"
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  placeholder="Enter your ZIP code"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  maxLength={6}
                />
              </div>

              <div className="sm:self-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Check Schedule
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" />
      </div>

      <ZipResultPopup
        visible={popupOpen}
        onClose={() => setPopupOpen(false)}
        zipCode={result?.zipCode}
        address={result?.address}
        error={error}
      />


    </section>
  );
}