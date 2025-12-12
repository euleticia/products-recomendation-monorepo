import { useState, useCallback } from 'react';

function useToast() {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'error', duration = 3000) => {
    const id = Date.now() + Math.random();
    const newToast = { id, message, type, duration };

    setToasts((prevToasts) => [...prevToasts, newToast]);

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const showError = useCallback(
    (message, duration) => {
      return showToast(message, 'error', duration);
    },
    [showToast]
  );

  const showSuccess = useCallback(
    (message, duration) => {
      return showToast(message, 'success', duration);
    },
    [showToast]
  );

  return {
    toasts,
    showToast,
    showError,
    showSuccess,
    removeToast,
  };
}

export default useToast;
