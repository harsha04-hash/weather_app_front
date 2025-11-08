import { motion } from 'framer-motion';

export default function WeatherCard({ data }) {
  if (!data) return null;

  const { location, current } = data;
  const temp = Math.round(current?.temp_c ?? 0);
  const condition = current?.condition?.text || '';
  const humidity = current?.humidity;
  const icon = current?.condition?.icon ? `https:${current.condition.icon}` : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-6 glass rounded-2xl p-6 text-white/95 shadow-xl border border-white/10"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">{location?.name}, {location?.country}</h2>
          <p className="text-white/80">{condition}</p>
        </div>
        {icon && <img src={icon} alt={condition} className="w-16 h-16" />}
      </div>
      <div className="mt-4 flex items-end gap-6">
        <div className="text-6xl font-bold">{temp}°C</div>
        <div className="text-white/80">Humidity: {humidity}%</div>
      </div>
    </motion.div>
  );
}
