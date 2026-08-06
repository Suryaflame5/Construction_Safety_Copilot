import { useStore } from '../store/useStore';
import { UserCircleIcon, ArrowRightOnRectangleIcon, BellAlertIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const { user, logout } = useStore();

  return (
    <header className="h-16 bg-surface border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center text-sm text-gray-400">
        <span>Site Command Center Alpha</span>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="text-gray-400 hover:text-amber-alert relative">
          <BellAlertIcon className="h-6 w-6" />
          <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-alert pulsing-dot"></span>
        </button>
        
        <div className="flex items-center space-x-3 border-l border-gray-700 pl-6">
          <UserCircleIcon className="h-8 w-8 text-gray-400" />
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">{user?.username || 'Admin'}</span>
            <span className="text-xs text-gray-500">Safety Officer</span>
          </div>
          <button 
            onClick={logout}
            className="ml-4 p-2 text-gray-400 hover:text-red-alert rounded-md hover:bg-white/5"
            title="Logout"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
