import { useState } from 'react';
import client from '../api/client';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldExclamationIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

export default function Predictions() {
  const [formData, setFormData] = useState({
    site_id: 1,
    worker_count: 50,
    temperature_celsius: 25,
    humidity_percent: 60,
    wind_speed_kmh: 15,
    workers_with_helmet_pct: 100,
    workers_with_vest_pct: 100,
    workers_with_gloves_pct: 95,
    workers_with_boots_pct: 100,
    equipment_age_years: 2.5,
    equipment_last_maintained_days: 15,
    working_at_height: 0,
    electrical_work: 0,
    excavation_active: 0,
    previous_incidents_30d: 0,
    supervisor_present: 1,
    training_completed_pct: 98,
    safety_audit_score: 95
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    // Check if event target has checked property (i.e. is an input checkbox)
    let val: any = value;
    if (type === 'checkbox') {
        val = (e.target as HTMLInputElement).checked ? 1 : 0;
    } else if (type === 'number') {
        val = Number(value);
    }
    
    setFormData(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await client.post('/predictions/assess-risk', formData);
      setResult(res.data);
    } catch (err: any) {
      setError(err.message || 'Failed to assess risk');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-500 bg-green-500/10 border-green-500/30';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/30';
      case 'Critical': return 'text-red-alert bg-red-alert/10 border-red-alert/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
      <div className="xl:col-span-2 bg-surface border border-gray-800 rounded-lg p-6 overflow-y-auto">
        <h2 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider flex items-center">
          <ShieldExclamationIcon className="h-6 w-6 text-amber-alert mr-2" />
          Live Risk Assessment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* General Settings */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-amber-alert uppercase border-b border-gray-700 pb-2">Site Conditions</h3>
              <div>
                <label className="block text-xs text-gray-400 uppercase mb-1">Site ID</label>
                <input type="number" name="site_id" value={formData.site_id} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 uppercase mb-1">Worker Count</label>
                <input type="number" name="worker_count" value={formData.worker_count} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Temp (°C)</label>
                  <input type="number" name="temperature_celsius" value={formData.temperature_celsius} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Wind (km/h)</label>
                  <input type="number" name="wind_speed_kmh" value={formData.wind_speed_kmh} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
              </div>
            </div>

            {/* PPE Compliance */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-amber-alert uppercase border-b border-gray-700 pb-2">PPE Compliance %</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Helmets</label>
                  <input type="number" name="workers_with_helmet_pct" value={formData.workers_with_helmet_pct} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Vests</label>
                  <input type="number" name="workers_with_vest_pct" value={formData.workers_with_vest_pct} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Gloves</label>
                  <input type="number" name="workers_with_gloves_pct" value={formData.workers_with_gloves_pct} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 uppercase mb-1">Boots</label>
                  <input type="number" name="workers_with_boots_pct" value={formData.workers_with_boots_pct} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
                </div>
              </div>
            </div>

            {/* Operations */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-amber-alert uppercase border-b border-gray-700 pb-2">Active Operations</h3>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="working_at_height" name="working_at_height" checked={formData.working_at_height === 1} onChange={handleChange} className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
                <label htmlFor="working_at_height" className="text-sm text-gray-300">Working at Height</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="electrical_work" name="electrical_work" checked={formData.electrical_work === 1} onChange={handleChange} className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
                <label htmlFor="electrical_work" className="text-sm text-gray-300">Electrical Work</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="excavation_active" name="excavation_active" checked={formData.excavation_active === 1} onChange={handleChange} className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
                <label htmlFor="excavation_active" className="text-sm text-gray-300">Active Excavation</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="supervisor_present" name="supervisor_present" checked={formData.supervisor_present === 1} onChange={handleChange} className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
                <label htmlFor="supervisor_present" className="text-sm text-gray-300">Supervisor Present</label>
              </div>
            </div>

            {/* Safety Metrics */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-amber-alert uppercase border-b border-gray-700 pb-2">Safety Metrics</h3>
              <div>
                <label className="block text-xs text-gray-400 uppercase mb-1">Previous Incidents (30d)</label>
                <input type="number" name="previous_incidents_30d" value={formData.previous_incidents_30d} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 uppercase mb-1">Training Completed %</label>
                <input type="number" name="training_completed_pct" value={formData.training_completed_pct} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 uppercase mb-1">Last Audit Score</label>
                <input type="number" name="safety_audit_score" value={formData.safety_audit_score} onChange={handleChange} className="w-full bg-dark-slate border border-gray-700 rounded px-3 py-2 text-white" />
              </div>
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-amber-alert hover:bg-yellow-500 text-gray-900 font-bold py-4 px-4 rounded transition-colors uppercase tracking-widest flex items-center justify-center space-x-2"
          >
            {loading ? <ArrowPathIcon className="h-5 w-5 animate-spin" /> : <ShieldExclamationIcon className="h-5 w-5" />}
            <span>{loading ? 'Processing...' : 'Run Risk Analysis'}</span>
          </button>
        </form>
      </div>

      <div className="xl:col-span-1">
        <AnimatePresence>
          {result ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface border border-gray-800 rounded-lg p-6 h-full"
            >
              <h2 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider">Analysis Result</h2>
              
              <div className="flex flex-col items-center mb-8">
                <div className={`w-40 h-40 rounded-full flex flex-col items-center justify-center border-4 ${getRiskColor(result.predicted_risk_level)} mb-4 relative`}>
                  {result.predicted_risk_level === 'Critical' && (
                    <div className="absolute inset-0 rounded-full border-4 border-red-alert animate-ping opacity-20"></div>
                  )}
                  <span className="text-4xl font-display font-bold">{result.predicted_incident_probability.toFixed(1)}%</span>
                  <span className="text-xs uppercase tracking-widest mt-1">Probability</span>
                </div>
                <div className={`px-4 py-1 rounded text-sm font-bold uppercase tracking-wider ${getRiskColor(result.predicted_risk_level)}`}>
                  {result.predicted_risk_level} Risk
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-300 uppercase mb-3">AI Recommendations</h3>
                <ul className="space-y-2">
                  {result.recommendations.map((rec: string, idx: number) => (
                    <li key={idx} className="bg-dark-slate border border-gray-700 rounded p-3 text-sm text-gray-300 flex items-start">
                      <span className="text-amber-alert mr-2">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ) : (
             <div className="bg-surface border border-gray-800 border-dashed rounded-lg p-6 h-full flex flex-col items-center justify-center text-gray-500">
               <ShieldExclamationIcon className="h-16 w-16 mb-4 opacity-50" />
               <p className="text-center text-sm uppercase tracking-wider">Awaiting parameters to generate risk assessment</p>
             </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
