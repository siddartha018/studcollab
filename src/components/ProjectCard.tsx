import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <img 
        src={project.coverImage} 
        alt={project.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
        <p className="mt-1 text-gray-600">{project.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {project.skills.map((skill, index) => (
            <span 
              key={index}
              className="px-2 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-sm text-gray-500">Duration</span>
            <span className="font-medium">{project.duration}</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="text-sm text-gray-500">Level</span>
            <span className="font-medium">{project.level}</span>
          </div>
        </div>
        
        <button className="mt-4 w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
          Collaborate
        </button>
      </div>
    </div>
  );
}