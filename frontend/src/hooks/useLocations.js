import { useState, useEffect } from 'react';
import api from '../services/api';

export const useLocations = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/locations')
      .then(res => setLocations(res.data))
      .catch(err => console.error('Ошибка загрузки городов:', err))
      .finally(() => setLoading(false));
  }, []);

  return { locations, loading };
};