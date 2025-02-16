import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import ProfileCard from '../components/ProfileCard';
import { Profile } from '../types';

export default function BuddyFinder() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [domain, setDomain] = useState('');
  const [level, setLevel] = useState('');

  useEffect(() => {
    fetchProfiles();
  }, [domain, level]);

  async function fetchProfiles() {
    try {
      let query = supabase
        .from('profiles')
        .select('*');

      if (domain) {
        query = query.eq('domain', domain);
      }
      if (level) {
        query = query.eq('level', level);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      
      setProfiles(data || []);
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Buddy Finder</h1>
        
        <div className="mb-8 bg-white rounded-lg shadow-md p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="">All Domains</option>
                <option value="web">Web Development</option>
                <option value="data">Data Science</option>
                <option value="mobile">Mobile Development</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}