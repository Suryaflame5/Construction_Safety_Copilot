import { Link, useLocation } from 'react-router-dom';
import { HomeIcon, ShieldExclamationIcon, ClipboardDocumentListIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

export default function Sidebar() {
  const location = useLocation();
  
  const navItems = [
    { name: 'Dashboard', path: '/', icon: HomeIcon },
    { name: 'Assess Risk', path: '/predictions', icon: ShieldExclamationIcon },
    { name: 'History', path: '/history', icon: ClipboardDocumentListIcon },
    { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="w-64 bg-surface border-r border-gray-800 flex flex-col">
      <div className="p-6 flex items-center space-x-3">
        <ShieldExclamationIcon className="h-8 w-8 text-amber-alert" />
        <h1 className="text-xl font-bold font-display uppercase tracking-wider text-white">
          Safety<span className="text-amber-alert">Copilot</span>
        </h1>
      </div>
      
      <nav className="flex-1 mt-6">
        <ul className="space-y-2 px-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-amber-alert/10 text-amber-alert border border-amber-alert/20' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${isActive ? 'text-amber-alert' : ''}`} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-6 border-t border-gray-800">
        <div className="flex items-center space-x-3 text-sm text-gray-400">
          <div className="h-2 w-2 rounded-full bg-green-500"></div>
          <span>System Online</span>
        </div>
      </div>
    </div>
  );
}
