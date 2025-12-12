import React, { useState, useEffect } from 'react';
import Checkbox from '../../shared/Checkbox';

function Features({ features, selectedFeatures = [], onFeatureChange }) {
  const [currentFeatures, setCurrentFeatures] = useState(selectedFeatures);

  useEffect(() => {
    setCurrentFeatures(selectedFeatures);
  }, [selectedFeatures]);

  const handleFeatureChange = (feature) => {
    const updatedFeatures = currentFeatures.includes(feature)
      ? currentFeatures.filter((pref) => pref !== feature)
      : [...currentFeatures, feature];

    setCurrentFeatures(updatedFeatures);
    onFeatureChange(updatedFeatures);
  };

  return (
    <div className="mb-6">
      <h2 className="text-base font-semibold mb-3 text-gray-700 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-green-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        Funcionalidades
      </h2>
      <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {features.map((feature, index) => (
          <label
            key={index}
            className="flex items-start gap-2 p-2 rounded-lg hover:bg-green-50 transition-colors cursor-pointer group"
          >
            <Checkbox
              value={feature}
              checked={currentFeatures.includes(feature)}
              onChange={() => handleFeatureChange(feature)}
              className="text-green-500"
            >
              <span className="text-sm text-gray-700 group-hover:text-green-700">
                {feature}
              </span>
            </Checkbox>
          </label>
        ))}
      </div>
    </div>
  );
}

export default Features;
