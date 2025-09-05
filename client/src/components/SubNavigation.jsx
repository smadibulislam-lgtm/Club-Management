import { Link, useLocation } from "react-router-dom";

export default function SubNavigation() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Define sub-navigation for different sections
  const getSubNavItems = () => {
    if (currentPath.startsWith('/members')) {
      return [
        { name: 'All Members', path: '/members', icon: '👥' },
        { name: 'Search Members', path: '/members/search', icon: '🔍' },
        { name: 'Add Member', path: '/members/add', icon: '➕', adminOnly: true },
      ];
    }

    if (currentPath.startsWith('/clubs')) {
      return [
        { name: 'All Clubs', path: '/clubs', icon: '🏢' },
        { name: 'Create Club', path: '/clubs/new', icon: '➕', adminOnly: true },
      ];
    }

    if (currentPath.startsWith('/events')) {
      return [
        { name: 'All Events', path: '/events', icon: '📅' },
        { name: 'Create Event', path: '/events/new', icon: '➕', adminOnly: true },
      ];
    }

    if (currentPath.startsWith('/slots')) {
      return [
        { name: 'All Slots', path: '/slots', icon: '🕒' },
        { name: 'Book Slot', path: '/slots/new', icon: '➕' },
      ];
    }

    if (currentPath.startsWith('/dashboard') || currentPath.startsWith('/admin')) {
      const userRole = localStorage.getItem("userRole");
      const items = [
        { name: 'Overview', path: '/dashboard', icon: '📊' },
      ];
      
      if (userRole === 'admin') {
        items.push({ name: 'Admin Panel', path: '/admin', icon: '👑' });
      }
      
      return items;
    }

    return [];
  };

  const subNavItems = getSubNavItems();
  const userRole = localStorage.getItem("userRole");

  // Don't show sub-navigation if there are no items
  if (subNavItems.length === 0) return null;

  // Filter out admin-only items for non-admin users
  const filteredItems = subNavItems.filter(item => {
    if (item.adminOnly && userRole !== 'admin') return false;
    return true;
  });

  if (filteredItems.length === 0) return null;

  return (
    <div className="bg-slate-800/20 backdrop-blur-sm border-b border-slate-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 py-3 overflow-x-auto">
          {filteredItems.map((item) => {
            const isActive = currentPath === item.path || 
                           (item.path !== '/dashboard' && currentPath.startsWith(item.path));
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
