import { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4">
        <img 
          src={profile.avatar_url || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e'} 
          alt={profile.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{profile.name}</h3>
          <p className="text-gray-600">{profile.domain || 'Not specified'}</p>
        </div>
      </div>
      
      <div className="mt-4">
        <div className="flex flex-wrap gap-2">
          {profile.skills?.map((skill, index) => (
            <span 
              key={index}
              className="px-2 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full"
            >
              {skill}
            </span>
          )) || (
            <span className="text-gray-500">No skills specified</span>
          )}
        </div>
      </div>
      
      <div className="mt-4 flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">
          Level: {profile.level || 'Not specified'}
        </span>
        <div className="flex space-x-2">
          {profile.github && (
            <a 
              href={`https://github.com/${profile.github}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-600 hover:text-gray-900"
            >
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a 
              href={`https://linkedin.com/in/${profile.linkedin}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-600 hover:text-gray-900"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
      
      <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
        Connect
      </button>
    </div>
  );
}