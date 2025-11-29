
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Users, Scissors, Image, LogOut, FolderDown, Home } from 'lucide-react';
import { downloadProject } from '../lib/download';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('admin_pin_verified');
    navigate('/admin');
  };

  const menuItems = [
    { name: 'Appointments', path: '/admin/appointments', icon: Calendar },
    { name: 'Barbers', path: '/admin/barbers', icon: Users },
    { name: 'Services', path: '/admin/services', icon: Scissors },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
  ];

  return (
    <div className="min-h-screen flex bg-dark-950 text-neutral-200">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-900 border-r border-dark-800 flex flex-col fixed h-full z-10 hidden md:flex">
        <div className="p-6 border-b border-dark-800">
          <h2 className="font-serif text-xl font-bold text-gold-500">Admin Portal</h2>
          <p className="text-xs text-neutral-500 mt-1">Dollar Management</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-gold-600/10 text-gold-500 border border-gold-600/20' 
                    : 'text-neutral-400 hover:bg-dark-800 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-dark-800">
            <button
              onClick={downloadProject}
              className="flex items-center gap-3 px-4 py-3 w-full text-left text-neutral-400 hover:bg-dark-800 hover:text-white rounded-md transition-colors"
            >
              <FolderDown size={18} />
              <span className="font-medium">Download Code</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-dark-800">
          <Link 
            to="/" 
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-neutral-400 hover:bg-dark-800 hover:text-white rounded-md transition-colors mb-2"
          >
            <Home size={18} />
            <span>Back to Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-400 hover:bg-red-900/10 rounded-md transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-dark-900 border-b border-dark-800 z-20 flex items-center justify-between p-4">
         <div className="flex items-center gap-3">
           <Link to="/" className="text-neutral-400 hover:text-white p-1">
              <Home size={20} />
           </Link>
           <span className="font-serif font-bold text-gold-500">Admin</span>
         </div>
         <button onClick={handleLogout} className="text-xs text-red-400">Logout</button>
      </div>

      {/* Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 mt-12 md:mt-0 overflow-y-auto mb-16 md:mb-0">
        {children}
      </main>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-dark-900 border-t border-dark-800 flex justify-around p-2 z-20">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
             <Link
                key={item.path}
                to={item.path}
                className={`p-2 rounded-full ${isActive ? 'text-gold-500 bg-dark-800' : 'text-neutral-500'}`}
             >
               <Icon size={20} />
             </Link>
          )
        })}
        <button onClick={downloadProject} className="p-2 rounded-full text-neutral-500">
          <FolderDown size={20} />
        </button>
      </nav>
    </div>
  );
};

export default AdminLayout;
