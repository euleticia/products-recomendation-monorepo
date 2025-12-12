import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';
import ToastContainer from './components/shared/ToastContainer';
import useToast from './hooks/useToast';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const { toasts, showError, removeToast } = useToast();

  const handleRecommendationsChange = (newRecommendations) => {
    setRecommendations(newRecommendations);
  };

  const handleShowError = (message) => {
    showError(message);
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden py-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>
      <div className="relative z-10 w-full flex flex-col items-center">
        <ToastContainer toasts={toasts} removeToast={removeToast} />
        <div className="mb-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent drop-shadow-sm">
              Recomendador de Produtos
            </span>
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
              RD Station
            </span>
          </h1>
          <div className="h-1.5 w-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 mx-auto rounded-full shadow-lg"></div>
        </div>
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full md:w-3/4 lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8 border border-white/20">
          <div className="col-span-2 mb-2">
            <p className="text-base text-gray-600 leading-relaxed">
              Selecione suas preferências e funcionalidades desejadas para
              receber recomendações personalizadas de produtos RD Station que
              melhor atendam às necessidades do seu negócio.
            </p>
          </div>
          <div>
            <Form
              onRecommendationsChange={handleRecommendationsChange}
              onShowError={handleShowError}
            />
          </div>
          <div>
            <RecommendationList recommendations={recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
