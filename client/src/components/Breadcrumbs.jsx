import { useLocation, Link } from "react-router-dom";

export default function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);
  
  // If we're on the home page, don't show breadcrumbs
  if (pathnames.length === 0) return null;

  // Generate breadcrumb items
  const breadcrumbItems = [];
  
  // Always start with Home
  breadcrumbItems.push({
    name: 'Home',
    path: '/',
    icon: '🏠'
  });

  // Add the current path segments
  let currentPath = '';
  pathnames.forEach((pathname, index) => {
    currentPath += `/${pathname}`;
    
    // Don't add breadcrumb for IDs (they're typically long strings)
    if (pathname.length > 15 && pathname.match(/^[a-f0-9]{24}$/)) {
      return;
    }
    
    let name = pathname.charAt(0).toUpperCase() + pathname.slice(1);
    let icon = '📄';
    
    // Customize names and icons based on path
    switch (pathname) {
      case 'dashboard':
        name = 'Dashboard';
        icon = '📊';
        break;
      case 'admin':
        name = 'Admin';
        icon = '👑';
        break;
      case 'members':
        name = 'Members';
        icon = '👥';
        break;
      case 'clubs':
        name = 'Clubs';
        icon = '🏢';
        break;
      case 'events':
        name = 'Events';
        icon = '📅';
        break;
      case 'slots':
        name = 'Slots';
        icon = '🕒';
        break;
      case 'new':
        name = 'Create New';
        icon = '➕';
        break;
      case 'edit':
        name = 'Edit';
        icon = '✏️';
        break;
      case 'add':
        name = 'Add';
        icon = '➕';
        break;
      case 'search':
        name = 'Search';
        icon = '🔍';
        break;
      case 'attendance':
        name = 'Attendance';
        icon = '📋';
        break;
      case 'login':
        name = 'Login';
        icon = '🔐';
        break;
      case 'help':
        name = 'Help';
        icon = '❓';
        break;
      case 'about':
        name = 'About';
        icon = 'ℹ️';
        break;
      default:
        // Try to make it look nicer
        name = pathname.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
    
    breadcrumbItems.push({
      name,
      path: currentPath,
      icon,
      isLast: index === pathnames.length - 1
    });
  });

  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border-b border-slate-700/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <nav className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <div key={item.path} className="flex items-center">
              {index > 0 && (
                <svg className="w-4 h-4 text-slate-500 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
              
              {item.isLast ? (
                <span className="flex items-center space-x-1 text-slate-300 font-medium">
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="flex items-center space-x-1 text-slate-400 hover:text-blue-400 transition-colors duration-200 font-medium"
                >
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
