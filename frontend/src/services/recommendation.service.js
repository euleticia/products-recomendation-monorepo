const calculateProductScore = (
  product,
  selectedPreferences,
  selectedFeatures
) => {
  if (!product || !selectedPreferences || !selectedFeatures) {
    return 0;
  }

  const matchingPreferences =
    product.preferences?.filter((pref) => selectedPreferences.includes(pref))
      .length || 0;

  const matchingFeatures =
    product.features?.filter((feature) => selectedFeatures.includes(feature))
      .length || 0;

  return matchingPreferences + matchingFeatures;
};

const getMatchingProducts = (
  products,
  selectedPreferences,
  selectedFeatures
) => {
  if (!products || products.length === 0) {
    return [];
  }

  return products
    .map((product, index) => ({
      product,
      score: calculateProductScore(
        product,
        selectedPreferences,
        selectedFeatures
      ),
      originalIndex: index,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return b.originalIndex - a.originalIndex;
    });
};

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  },
  products = []
) => {
  if (!products || products.length === 0) {
    return [];
  }

  const {
    selectedPreferences = [],
    selectedFeatures = [],
    selectedRecommendationType = '',
  } = formData;

  if (
    (!selectedPreferences || selectedPreferences.length === 0) &&
    (!selectedFeatures || selectedFeatures.length === 0)
  ) {
    return [];
  }

  const matchingProducts = getMatchingProducts(
    products,
    selectedPreferences,
    selectedFeatures
  );

  if (matchingProducts.length === 0) {
    return [];
  }

  if (selectedRecommendationType === 'SingleProduct') {
    return [matchingProducts[0].product];
  }

  if (selectedRecommendationType === 'MultipleProducts') {
    return matchingProducts.map(({ product }) => product);
  }

  return [];
};

const recommendationService = { getRecommendations };

export default recommendationService;
