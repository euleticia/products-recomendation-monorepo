import React from 'react';
import Checkbox from '../../shared/Checkbox';

function RecommendationType({ selectedRecommendationType = '', onRecommendationTypeChange }) {
  return (
    <div className="mb-6">
      <h2 className="text-base font-semibold mb-3 text-gray-700 flex items-center gap-2">
        <svg
          className="w-5 h-5 text-purple-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
          />
        </svg>
        Tipo de Recomendação
      </h2>
      <div className="flex gap-4">
        <label
          className={`flex-1 p-3 rounded-lg border-2 cursor-pointer transition-all ${
            selectedRecommendationType === 'SingleProduct'
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
          }`}
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="SingleProduct"
            checked={selectedRecommendationType === 'SingleProduct'}
            onChange={() => onRecommendationTypeChange('SingleProduct')}
            className="mr-2"
          >
            <span className="text-sm font-medium text-gray-700">Produto Único</span>
          </Checkbox>
        </label>
        <label
          className={`flex-1 p-3 rounded-lg border-2 cursor-pointer transition-all ${
            selectedRecommendationType === 'MultipleProducts'
              ? 'border-purple-500 bg-purple-50'
              : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/50'
          }`}
        >
          <Checkbox
            type="radio"
            name="recommendationType"
            value="MultipleProducts"
            checked={selectedRecommendationType === 'MultipleProducts'}
            onChange={() => onRecommendationTypeChange('MultipleProducts')}
            className="mr-2"
          >
            <span className="text-sm font-medium text-gray-700">Múltiplos Produtos</span>
          </Checkbox>
        </label>
      </div>
    </div>
  );
}

export default RecommendationType;
