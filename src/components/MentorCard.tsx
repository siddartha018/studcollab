import { Mentor } from '../types';

interface MentorCardProps {
  mentor: Mentor;
}

export default function MentorCard({ mentor }: MentorCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4">
        <img 
          src={mentor.avatar} 
          alt={mentor.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{mentor.name}</h3>
          <p className="text-gray-600">{mentor.domain}</p>
        </div>
      </div>
      
      <div className="mt-4">
        <p className="text-gray-600">Experience: {mentor.experience}</p>
        <p className="text-gray-600">Rate: {mentor.rate}</p>
      </div>
      
      <div className="mt-4">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Achievements</h4>
        <ul className="list-disc list-inside text-gray-600">
          {mentor.achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </div>
      
      <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
        Request Mentorship
      </button>
    </div>
  );
}