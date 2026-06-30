import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import projects from '../data/projects';

const ProjectsSection = () => {
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Platform options
  const platforms = ['iOS', 'Android', 'Web'];

  // Filter projects
  useEffect(() => {
    let filtered = projects;

    // Filter by platform
    if (activeFilter !== 'all') {
      filtered = filtered.filter(project => 
        project.stats.platforms.includes(activeFilter)
      );
    }

    // Filter by search
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchLower) ||
        project.shortDescription.toLowerCase().includes(searchLower) ||
        project.role.toLowerCase().includes(searchLower)
      );
    }

    setFilteredProjects(filtered);
  }, [activeFilter, searchTerm]);

  return (
    <section id="projects" className="py-20 px-4 bg-gray-950">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A collection of my most notable game development projects, showcasing my roles, responsibilities, and key learnings.
          </p>
        </div>

        {/* Search bar */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-center items-center">
          <div className="w-full md:w-96">
            <input
              type="text"
              placeholder="Search projects by title, description, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No results message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No projects found matching your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection; 