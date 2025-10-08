import { Link } from 'react-router-dom';
import { HomeIcon, UserCircleIcon } from '@heroicons/react/24/solid';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 bg-black/50 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-orange-500">
          ForumKita
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-gray-300 hover:text-white flex items-center space-x-2">
            <HomeIcon className="h-6 w-6" />
            <span>Home</span>
          </Link>
          <Link to="/profile" className="text-gray-300 hover:text-white flex items-center space-x-2">
            <UserCircleIcon className="h-6 w-6" />
            <span>Profile</span>
          </Link>
          <Link
            to="/login"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}