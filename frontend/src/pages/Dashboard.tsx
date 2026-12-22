import { useState, useEffect } from 'react';
import client from '../api/client';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { 
  BuildingOfficeIcon, ShieldExclamationIcon, 
  ExclamationTriangleIcon, CheckBadgeIcon 
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [overview, setOverview] = useState<any>(null);
  const [riskTrend, setRiskTrend] = useState<any[]>([]);
  const [ppeCompliance, setPpeCompliance] = useState<any[]>([]);
  const [heatmap, setHeatmap] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, trendRes, ppeRes, heatmapRes] = await Promise.all([
          client.get('/analytics/overview'),
          client.get('/analytics/risk-trend'),
          client.get('/analytics/ppe-compliance'),
          client.get('/analytics/incident-heatmap')
        ]);
        
        setOverview(overviewRes.data);
        setRiskTrend(trendRes.data);
        setPpeCompliance(ppeRes.data);
        setHeatmap(heatmapRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-full text-amber-alert">Loading System Data...</div>;
  }

  const riskOrder: Record<string, number> = { Critical: 4, High: 3, Medium: 2, Low: 1 };
  const highestRiskSite = [...heatmap].sort(
    (a, b) => (riskOrder[b.risk_level] || 0) - (riskOrder[a.risk_level] || 0) ||
      (Number(b.incident_probability) || 0) - (Number(a.incident_probability) || 0)
  )[0];
  const hasElevatedRisk = highestRiskSite && (riskOrder[highestRiskSite.risk_level] || 0) >= 3;

  const kpis = [
    { name: 'Active Sites', value: overview?.sites_monitored || 0, icon: BuildingOfficeIcon, color: 'text-blue-400' },
    { name: 'Global Risk Score', value: `${(overview?.avg_risk_score || 0).toFixed(1)}%`, icon: ShieldExclamationIcon, color: 'text-amber-alert' },
    { name: 'Recent Incidents', value: overview?.incidents_this_month || 0, icon: ExclamationTriangleIcon, color: 'text-red-alert' },
    { name: 'PPE Compliance', value: `${(overview?.compliance_rate || 0).toFixed(1)}%`, icon: CheckBadgeIcon, color: 'text-green-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Decision-support notice: model output is not a substitute for a competent site inspection. */}
      <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-100/90">
        <strong className="font-semibold text-amber-200">Decision support only.</strong> Risk estimates depend on the quality and recency of site inputs; they are not safety certifications or proof that a work area is safe. A qualified safety officer must verify conditions and follow applicable site procedures.
      </div>

      {/* Alert is derived from the current analytics response; never show a hard-coded incident. */}
      {hasElevatedRisk && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-alert/10 border border-red-alert/60 rounded-lg p-4 flex items-center justify-between gap-4"
          role="alert"
        >
          <div className="flex items-center space-x-3">
            <ExclamationTriangleIcon className="h-6 w-6 text-red-alert pulsing-dot shrink-0" />
            <span className="text-white font-medium">
              {highestRiskSite.risk_level} risk currently reported for Site {highestRiskSite.site_id}
              {Number.isFinite(Number(highestRiskSite.incident_probability))
                ? ` — model estimate ${Number(highestRiskSite.incident_probability).toFixed(0)}%.`
                : '.'}
              {' '}Verify the underlying inspection data before acting.
            </span>
          </div>
        </motion.div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, idx) => (
          <motion.div 
            key={kpi.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-surface border border-gray-800 rounded-lg p-6 flex items-center justify-between"
          >
            <div>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">{kpi.name}</p>
              <p className="text-3xl font-display font-bold text-white">{kpi.value}</p>
            </div>
            <div className={`p-3 rounded-full bg-white/5 ${kpi.color}`}>
              <kpi.icon className="h-8 w-8" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Trend Chart */}
        <div className="lg:col-span-2 bg-surface border border-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-display font-bold text-white mb-6 uppercase tracking-wider">30-Day Risk Probability Trend</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={riskTrend}>
                <defs>
                  <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="date" stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12}} />
                <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF', fontSize: 12}} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1C2333', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#F59E0B' }}
                />
                <Area type="monotone" dataKey="avg_probability" stroke="#F59E0B" fillOpacity={1} fill="url(#colorRisk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PPE Radar Chart */}
        <div className="bg-surface border border-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-display font-bold text-white mb-6 uppercase tracking-wider">PPE Compliance Radar</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={ppeCompliance}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="item" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9CA3AF', fontSize: 10 }} />
                <Radar name="Compliance %" dataKey="compliance_pct" stroke="#10B981" fill="#10B981" fillOpacity={0.5} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#1C2333', borderColor: '#374151', color: '#fff' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="bg-surface border border-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-display font-bold text-white mb-6 uppercase tracking-wider">Site Risk Heatmap</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {heatmap.map((site) => {
            const colors = {
              'Low': 'bg-green-500/20 text-green-400 border-green-500/30',
              'Medium': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
              'High': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
              'Critical': 'bg-red-500/20 text-red-400 border-red-500/30'
            };
            const colorClass = colors[site.risk_level as keyof typeof colors] || colors['Low'];
            
            return (
              <div key={site.site_id} className={`border rounded-lg p-4 flex flex-col items-center justify-center ${colorClass} relative overflow-hidden`}>
                {site.risk_level === 'Critical' && (
                  <div className="absolute top-0 right-0 w-2 h-2 bg-red-alert rounded-full m-2 pulsing-dot"></div>
                )}
                <span className="text-xs font-bold uppercase mb-1 opacity-70">Site {site.site_id}</span>
                <span className="text-2xl font-display font-bold">{site.incident_probability.toFixed(0)}%</span>
                <span className="text-xs uppercase tracking-wider mt-1">{site.risk_level}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
