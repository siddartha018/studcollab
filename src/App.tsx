import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Projects from './pages/Projects';
import BuddyFinder from './pages/BuddyFinder';
import Mentorship from './pages/Mentorship';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/buddy-finder" element={<BuddyFinder />} />
            <Route path="/mentorship" element={<Mentorship />} />
            <Route path="/startup" element={<Projects />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;