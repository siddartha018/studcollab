import { Link } from 'react-router-dom';
import { Users, Lightbulb, GraduationCap, Rocket } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Collab to Grow
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join a talented student community and collaborate on exciting projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link to="/projects" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Lightbulb className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Student Projects</h2>
            <p className="text-gray-600">Discover and collaborate on innovative student projects</p>
          </Link>

          <Link to="/buddy-finder" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Users className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Buddy Finder</h2>
            <p className="text-gray-600">Find the perfect project partner based on skills and interests</p>
          </Link>

          <Link to="/mentorship" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <GraduationCap className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Mentorship</h2>
            <p className="text-gray-600">Connect with experienced mentors in your field</p>
          </Link>

          <Link to="/startup" className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <Rocket className="h-12 w-12 text-indigo-600 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Startup Projects</h2>
            <p className="text-gray-600">Work on real startup projects and gain industry experience</p>
          </Link>
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-4">Feedback Form</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                rows={4}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="Your feedback..."
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}