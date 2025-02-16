import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import MentorCard from '../components/MentorCard';
import { Mentor } from '../types';

export default function Mentorship() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [domain, setDomain] = useState('');
  const [priceRange, setPriceRange] = useState('');

  useEffect(() => {
    fetchMentors();
  }, [domain, priceRange]);

  async function fetchMentors() {
    try {
      let query = supabase
        .from('mentors')
        .select(`
          *,
          profile:profiles(*)
        `);

      if (domain) {
        query = query.eq('profile.domain', domain);
      }

      const { data, error } = await query;
      
      if (error) throw error;
      
      const formattedMentors = data?.map(mentor => ({
        id: mentor.id,
        name: mentor.profile.name,
        domain: mentor.profile.domain,
        experience: mentor.experience,
        rate: mentor.rate,
        achievements: [], // TODO: Fetch achievements
        avatar: mentor.profile.avatar_url
      }));

      setMentors(formattedMentors || []);
    } catch (error) {
      console.error('Error fetching mentors:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Expert Guidance</h1>
        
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
                <option value="ml">Machine Learning</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Development</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                <option value="">Any Price</option>
                <option value="0-25">$0-25/hour</option>
                <option value="25-50">$25-50/hour</option>
                <option value="50+">$50+/hour</option>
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
            {mentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}