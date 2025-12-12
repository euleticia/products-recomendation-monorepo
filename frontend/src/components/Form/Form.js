import React from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsChange, onShowError }) {
  const { preferences, features, products } = useProducts();
  const { formData, handleChange, reset } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });

  const { getRecommendations } = useRecommendations(products);

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasPreferences = formData.selectedPreferences?.length > 0;
    const hasFeatures = formData.selectedFeatures?.length > 0;
    const hasRecommendationType = formData.selectedRecommendationType !== '';

    if (!hasPreferences && !hasFeatures) {
      if (onShowError) {
        onShowError(
          'Por favor, selecione pelo menos uma preferência ou funcionalidade.'
        );
      }
      return;
    }

    if (!hasRecommendationType) {
      if (onShowError) {
        onShowError('Por favor, selecione um tipo de recomendação.');
      }
      return;
    }

    const dataRecommendations = getRecommendations(formData);

    if (onRecommendationsChange) {
      onRecommendationsChange(dataRecommendations);
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    reset();
    if (onRecommendationsChange) {
      onRecommendationsChange([]);
    }
  };

  return (
    <form
      className="max-w-md mx-auto p-6 bg-white/50 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100"
      onSubmit={handleSubmit}
    >
      <Preferences
        preferences={preferences}
        selectedPreferences={formData.selectedPreferences}
        onPreferenceChange={(selected) =>
          handleChange('selectedPreferences', selected)
        }
      />
      <Features
        features={features}
        selectedFeatures={formData.selectedFeatures}
        onFeatureChange={(selected) =>
          handleChange('selectedFeatures', selected)
        }
      />
      <RecommendationType
        selectedRecommendationType={formData.selectedRecommendationType}
        onRecommendationTypeChange={(selected) =>
          handleChange('selectedRecommendationType', selected)
        }
      />
      <div className="flex gap-3 mt-6">
        <SubmitButton text="Obter recomendação" />
        <button
          type="button"
          onClick={handleReset}
          className="px-6 py-2.5 text-gray-700 font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg shadow-sm hover:shadow transition-all duration-200 border border-gray-200"
        >
          Limpar
        </button>
      </div>
    </form>
  );
}

export default Form;
