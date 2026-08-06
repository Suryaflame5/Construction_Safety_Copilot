import { Cog6ToothIcon } from '@heroicons/react/24/outline';

export default function Settings() {
  return (
    <div className="bg-surface border border-gray-800 rounded-lg p-6 max-w-2xl">
      <h2 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider flex items-center">
        <Cog6ToothIcon className="h-6 w-6 text-amber-alert mr-2" />
        System Settings
      </h2>

      <div className="space-y-8">
        <div>
          <h3 className="text-sm font-bold text-gray-300 uppercase mb-4 border-b border-gray-800 pb-2">Alert Thresholds</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm">Critical Risk Threshold</p>
                <p className="text-xs text-gray-500">Trigger automatic evacuation protocols</p>
              </div>
              <input type="number" defaultValue={75} className="w-20 bg-dark-slate border border-gray-700 rounded px-3 py-1 text-white text-right" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm">PPE Compliance Warning</p>
                <p className="text-xs text-gray-500">Alert when compliance drops below %</p>
              </div>
              <input type="number" defaultValue={90} className="w-20 bg-dark-slate border border-gray-700 rounded px-3 py-1 text-white text-right" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-gray-300 uppercase mb-4 border-b border-gray-800 pb-2">Notifications</h3>
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
              <span className="text-sm text-gray-300">Email alerts for Critical events</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
              <span className="text-sm text-gray-300">SMS alerts for Critical events</span>
            </label>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input type="checkbox" className="h-4 w-4 rounded border-gray-700 bg-dark-slate text-amber-alert focus:ring-amber-alert" />
              <span className="text-sm text-gray-300">Daily summary reports</span>
            </label>
          </div>
        </div>
        
        <div className="pt-4">
          <button className="bg-amber-alert hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded transition-colors uppercase tracking-widest text-sm">
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
