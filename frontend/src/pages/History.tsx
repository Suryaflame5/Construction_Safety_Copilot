import { useState, useEffect } from 'react';
import client from '../api/client';
import { ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

export default function History() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await client.get('/predictions/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-green-400 bg-green-500/10 border-green-500/30';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'High': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
      case 'Critical': return 'text-red-alert bg-red-alert/10 border-red-alert/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  return (
    <div className="bg-surface border border-gray-800 rounded-lg p-6 min-h-full">
      <h2 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider flex items-center">
        <ClipboardDocumentListIcon className="h-6 w-6 text-amber-alert mr-2" />
        Assessment Log
      </h2>

      {loading ? (
        <div className="text-gray-400 py-10 text-center">Loading logs...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-400">
            <thead className="text-xs uppercase bg-dark-slate text-gray-500">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Site ID</th>
                <th className="px-4 py-3">Probability</th>
                <th className="px-4 py-3">Risk Level</th>
                <th className="px-4 py-3">Recommendations</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record.id} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3">{new Date(record.timestamp).toLocaleString()}</td>
                  <td className="px-4 py-3 font-medium text-white">Site {record.site_id}</td>
                  <td className="px-4 py-3">{record.predicted_incident_probability.toFixed(1)}%</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold border ${getRiskColor(record.predicted_risk_level)}`}>
                      {record.predicted_risk_level}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <ul className="list-disc list-inside">
                      {record.recommendations.map((rec: string, idx: number) => (
                        <li key={idx} className="truncate max-w-xs" title={rec}>{rec}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    No assessment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
