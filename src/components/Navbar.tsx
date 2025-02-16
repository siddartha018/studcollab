import { useState } from 'react';
import { Search, Users, Lightbulb, GraduationCap, Rocket, UserCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <Users className="h-8 w-8 text-indigo-600" />
                <span className="text-xl font-bold text-gray-900">CollabToGrow</span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-4">
                <Link to="/projects" className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-100">
                  <Lightbulb className="h-5 w-5" />
                  <span>Student Projects</span>
                </Link>
                
                <Link to="/buddy-finder" className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-100">
                  <Users className="h-5 w-5" />
                  <span>Buddy Finder</span>
                </Link>
                
                <Link to="/mentorship" className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-100">
                  <GraduationCap className="h-5 w-5" />
                  <span>Mentorship</span>
                </Link>
                
                <Link to="/startup" className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-gray-100">
                  <Rocket className="h-5 w-5" />
                  <span>Startup Projects</span>
                </Link>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-64 px-4 py-2 pl-10 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
              
              {user ? (
                <div className="relative group">
                  <button className="p-2 rounded-full hover:bg-gray-100">
                    <UserCircle className="h-6 w-6 text-gray-600" />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}