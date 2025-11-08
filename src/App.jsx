import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import api from './api';
import SearchBar from './components/SearchBar.jsx';
import RecentSearches from './components/RecentSearches.jsx';
import WeatherCard from './components/WeatherCard.jsx';

function pickTheme(conditionText = '', isDay = 1) {
  const t = conditionText.toLowerCase();
  const night = isDay === 0;
  if (night) return 'theme-night';
  if (t.includes('thunder')) return 'theme-thunder';
  if (t.includes('rain') || t.includes('drizzle')) return 'theme-rainy';
  if (t.includes('snow') || t.includes('sleet') || t.includes('blizzard')) return 'theme-snowy';
  if (t.includes('cloud') || t.includes('overcast')) return 'theme-cloudy';
  if (t.includes('fog') || t.includes('mist') || t.includes('haze')) return 'theme-fog';
  if (t.includes('sunny') || t.includes('clear')) return 'theme-sunny';
  return 'theme-cloudy';
}

export default function App() {
  const [recent, setRecent] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchRecent() {
    try {
      const { data } = await api.get('/api/recent');
      setRecent(data.cities || []);
    } catch (e) {
      // ignore silently for recent list
    }
  }

  async function search(city) {
    try {
      setError('');
      setLoading(true);
      // store search (unique, keep max 5)
      await api.post('/api/search', { city });
      const { data } = await api.get(`/api/weather/${encodeURIComponent(city)}`);
      setWeather(data);
      // refresh recents
      fetchRecent();
    } catch (e) {
      setError(e?.response?.data?.message || e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRecent();
  }, []);

  const theme = useMemo(() => {
    if (!weather?.current) return 'theme-cloudy';
    return pickTheme(weather.current.condition?.text, weather.current.is_day);
  }, [weather]);

  return (
    <div className={`${theme} min-h-screen bg-[length:200%_200%] animate-gradient transition-colors`}> 
      <div className="max-w-3xl mx-auto px-4 py-10">
        <motion.h1
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-white text-3xl md:text-4xl font-bold mb-6 drop-shadow"
        >
          Weather Now
        </motion.h1>
        <SearchBar onSearch={search} />
        <RecentSearches items={recent} onSelect={search} />
        {loading && (
          <div className="mt-6 text-white/90">Loading...</div>
        )}
        {error && (
          <div className="mt-6 text-red-100 glass rounded-xl p-4 border border-red-200/30">{error}</div>
        )}
        <WeatherCard data={weather} />
      </div>
    </div>
  );
}
