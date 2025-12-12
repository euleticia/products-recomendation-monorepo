import React, { useState, useEffect } from 'react';
import Checkbox from '../../shared/Checkbox';

function Preferences({
  preferences,
  selectedPreferences = [],
  onPreferenceChange,
}) {
  const [currentPreferences, setCurrentPreferences] = useState(selectedPreferences);

  useEffect(() => {
    setCurrentPreferences(selectedPreferences);
  }, [selectedPreferences]);

  const handlePreferenceChange = (preference) => {
    const updatedPreferences = currentPreferences.includes(preference)
      ? currentPreferences.filter((pref) => pref !== preference)
      : [...currentPreferences, preference];

    setCurrentPreferences(updatedPreferences);
    onPreferenceChange(updatedPreferences);
  };

  return (
    <div className="mb-6">
      <h2 className="text-base font-semibold mb-3 text-gray-700 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-blue-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        Preferências
      </h2>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {preferences.map((preference, index) => (
          <label
            key={index}
            className="flex items-start gap-2 p-2 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group"
          >
            <Checkbox
              value={preference}
              checked={currentPreferences.includes(preference)}
              onChange={() => handlePreferenceChange(preference)}
              className="text-blue-500"
            >
              <span className="text-sm text-gray-700 group-hover:text-blue-700">
                {preference}
              </span>
            </Checkbox>
          </label>
        ))}
      </div>
    </div>
  );
}

export default Preferences;
