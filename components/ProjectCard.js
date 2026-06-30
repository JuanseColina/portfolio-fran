import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaApple, FaAndroid, FaGlobe, FaPlay, FaImages, FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaCompress, FaInfoCircle, FaCode, FaTrophy } from 'react-icons/fa';
import ImageWithLoader from './ImageWithLoader';

const MediaView = ({ project }) => {
  const [selectedMedia, setSelectedMedia] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Combine images and videos into a single media array
  const mediaItems = [
    ...(project.videos || []).map((video, index) => ({ 
      type: 'video', 
      url: video, 
      title: `Video ${index + 1}` 
    })),
    ...(project.images || []).map((image, index) => ({ 
      type: 'image', 
      url: image, 
      title: `Screenshot ${index + 1}` 
    }))
  ];

  const nextMedia = () => {
    setSelectedMedia((prev) => (prev + 1) % mediaItems.length);
  };

  const prevMedia = () => {
    setSelectedMedia((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextMedia();
    if (e.key === 'ArrowLeft') prevMedia();
    if (e.key === 'Escape') {
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (isFullscreen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isFullscreen]);

  if (mediaItems.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        <FaImages size={48} className="mx-auto mb-4 opacity-50" />
        <p>No media available for this project</p>
      </div>
    );
  }

  const currentMedia = mediaItems[selectedMedia];

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* Main Media Display */}
        <div className="relative w-full max-w-4xl mx-auto">
          <div className="relative bg-gray-900 rounded-xl overflow-hidden" style={{ paddingTop: '56.25%' }}>
            {currentMedia.type === 'video' ? (
              <video
                src={currentMedia.url}
                controls
                className="absolute inset-0 w-full h-full object-contain"
                autoPlay
                playsInline
              />
            ) : (
              <ImageWithLoader
                src={currentMedia.url}
                alt={currentMedia.title}
                priority={selectedMedia === 0}
              />
            )}
            
            {/* Navigation Arrows */}
            {mediaItems.length > 1 && (
              <>
                <button
                onClick={prevMedia}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
              >
                <FaChevronLeft size={20} />
              </button>
              <button
                onClick={nextMedia}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
              >
                <FaChevronRight size={20} />
              </button>
            </>
          )}

          {/* Fullscreen Button */}
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
          >
            <FaExpand size={16} />
          </button>

          {/* Media Counter */}
          <div className="absolute bottom-2 left-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {selectedMedia + 1} / {mediaItems.length}
          </div>

          {/* Media Type Indicator */}
          <div className="absolute bottom-2 right-2 bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1">
            {currentMedia.type === 'video' ? <FaPlay size={12} /> : <FaImages size={12} />}
            {currentMedia.type === 'video' ? 'Video' : 'Image'}
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 max-w-4xl mx-auto">
        {mediaItems.map((media, index) => (
          <motion.button
            key={index}
            onClick={() => setSelectedMedia(index)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden transition-all ${
              selectedMedia === index 
                ? 'ring-2 ring-blue-500 scale-105' 
                : 'hover:scale-105 opacity-70 hover:opacity-100'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {media.type === 'video' ? (
              <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                <FaPlay className="text-white" size={16} />
              </div>
            ) : (
                <ImageWithLoader
                  src={media.url}
                  alt={media.title}
                  objectFit="cover"
                  className="rounded-lg"
                  showLabel={false}
                />
            )}
            
            {/* Media type indicator on thumbnail */}
            <div className="absolute top-1 right-1 bg-black/70 text-white p-1 rounded text-xs">
              {media.type === 'video' ? <FaPlay size={8} /> : <FaImages size={8} />}
            </div>
            
            {selectedMedia === index && (
              <div className="absolute inset-0 bg-blue-500/20" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Media Description */}
      <div className="text-center text-gray-300 max-w-2xl mx-auto">
        <p className="text-sm">
          Use arrow keys or click the arrows to navigate. Click the expand icon for fullscreen view.
        </p>
      </div>
    </div>

    {/* Fullscreen Modal */}
    <AnimatePresence>
      {isFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center"
          onClick={() => setIsFullscreen(false)}
          >
            <div className="relative w-full h-full flex items-center justify-center p-4">
              {/* Close Button */}
              <button
                onClick={() => setIsFullscreen(false)}
                className="absolute top-4 right-4 z-[100000] text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-3"
              >
                <FaTimes size={24} />
              </button>

              {/* Main Media */}
              <div 
                className="relative w-[min(90vw,440px)] h-[min(85vh,950px)]"
                onClick={(e) => e.stopPropagation()}
              >
                {currentMedia.type === 'video' ? (
                  <video
                    src={currentMedia.url}
                    controls
                    className="w-full h-full max-w-full max-h-full object-contain rounded-lg"
                    autoPlay
                    playsInline
                  />
                ) : (
                  <ImageWithLoader
                    src={currentMedia.url}
                    alt={currentMedia.title}
                  />
                )}
              </div>

              {/* Navigation in Fullscreen */}
              {mediaItems.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevMedia();
                    }}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition-all"
                  >
                    <FaChevronLeft size={24} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextMedia();
                    }}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-4 rounded-full transition-all"
                  >
                    <FaChevronRight size={24} />
                  </button>
                </>
              )}

              {/* Media Counter in Fullscreen */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full">
                {selectedMedia + 1} / {mediaItems.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Project Details Component
const ProjectDetails = ({ project }) => {
  // Use the learnings array directly from the project data
  const keyLearnings = project.learnings || [];
  const mainDescription = project.fullDescription || project.shortDescription;

  return (
    <div className="space-y-6">
      {/* Project Overview */}
      <div>
        <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
          <FaInfoCircle className="text-blue-400" />
          Project Overview
        </h3>
        <p className="text-gray-300 leading-relaxed">{mainDescription}</p>
      </div>

      {/* Technologies Used */}
      {project.technologies && project.technologies.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <FaCode className="text-green-400" />
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-2 bg-green-600/20 border border-green-600/30 text-green-400 rounded-lg text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Responsibilities */}
      {project.responsibilities && project.responsibilities.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <FaTrophy className="text-purple-400" />
            My Responsibilities
          </h3>
          <ul className="space-y-2">
            {project.responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                <span className="leading-relaxed">{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Key Learnings */}
      {keyLearnings.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
            <FaTrophy className="text-yellow-400" />
            Key Learnings & Achievements
          </h3>
          <ul className="space-y-2">
            {keyLearnings.map((learning, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-300">
                <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
                <span className="leading-relaxed">{learning}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Project Stats */}
      {project.stats && (
        <div>
          <h3 className="text-xl font-bold text-white mb-3">Project Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{project.stats.downloads}</div>
              <div className="text-gray-400 text-sm">Total Downloads</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-400">{project.stats.platforms.length}</div>
              <div className="text-gray-400 text-sm">Platforms</div>
            </div>
          </div>
        </div>
      )}

      {/* Available Platforms */}
      <div>
        <h3 className="text-xl font-bold text-white mb-3">Available On</h3>
        <div className="flex gap-3">
          {project.links.apple && (
            <a
              href={project.links.apple}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              <FaApple size={20} />
              <div className="text-left">
                <div className="font-medium">App Store</div>
                <div className="text-sm text-gray-400">iOS</div>
              </div>
            </a>
          )}
          {project.links.android && (
            <a
              href={project.links.android}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              <FaAndroid size={20} />
              <div className="text-left">
                <div className="font-medium">Play Store</div>
                <div className="text-sm text-gray-400">Android</div>
              </div>
            </a>
          )}
          {project.links.web && (
            <a
              href={project.links.web}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
            >
              <FaGlobe size={20} />
              <div className="text-left">
                <div className="font-medium">Web App</div>
                <div className="text-sm text-gray-400">Browser</div>
              </div>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// Modal Component
const ProjectModal = ({ isOpen, onClose, project, activeTab, setActiveTab }) => {
  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative z-[10000] w-[95vw] max-w-7xl max-h-[90vh] bg-gray-900 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-[10001] bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
          <div className="flex items-center justify-between p-4">
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors bg-black/50 rounded-full p-2"
            >
              <FaTimes size={20} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex">
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-3 text-center font-medium transition-all ${
                activeTab === 'details'
                  ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/5'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FaInfoCircle className="inline mr-2" />
              Details
            </button>
            {((project.videos && project.videos.length > 0) || (project.images && project.images.length > 0)) && (
              <button
                onClick={() => setActiveTab('media')}
                className={`flex-1 py-3 text-center font-medium transition-all ${
                  activeTab === 'media'
                    ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-400/5'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <FaImages className="inline mr-2" />
                Media
              </button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <AnimatePresence mode="wait">
            {activeTab === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectDetails project={project} />
              </motion.div>
            )}

            {activeTab === 'media' && (
              <motion.div
                key="media"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <MediaView project={project} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main Project Card Component
const ProjectCard = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  // Add null checks for responsibilities and technologies
  const responsibilitiesCount = project.responsibilities?.length || 0;
  const technologiesCount = project.technologies?.length || 0;

  return (
    <>
      <motion.div
        className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl h-[760px] flex flex-col"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -5 }}
      >
        {/* Main image */}
        <div 
          className="relative h-64 w-full cursor-pointer group bg-gray-900"
          onClick={() => {
            setActiveTab('details');
            setIsModalOpen(true);
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            loading="eager"
            style={{ objectFit: 'cover' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
          
          {/* Role badge */}
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
              {project.role || 'Developer'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          <h3 
            className="text-2xl font-bold text-white mb-2 cursor-pointer hover:text-blue-400 transition-colors"
            onClick={() => {
              setActiveTab('details');
              setIsModalOpen(true);
            }}
          >
            {project.title}
          </h3>
          <p className="text-gray-300 mb-4 line-clamp-3 flex-shrink-0">{project.shortDescription}</p>
          
          {/* Technologies */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="mb-3 flex-shrink-0">
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-green-600/20 border border-green-600/30 text-green-400 text-xs rounded font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="px-2 py-1 bg-gray-600/20 border border-gray-600/30 text-gray-400 text-xs rounded">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4 flex-shrink-0">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-600/20 text-blue-400 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-3 py-1 bg-gray-600 text-white text-sm rounded-full">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4 text-center flex-shrink-0">
            <div className="bg-gray-800 rounded-lg p-2">
              <div className="text-xs text-gray-400">Downloads</div>
              <div className="text-white font-bold text-sm">{project.stats?.downloads || 'N/A'}</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-2">
              <div className="text-xs text-gray-400">Platforms</div>
              <div className="text-white font-bold text-sm">{project.stats?.platforms?.length || 0}</div>
            </div>
          </div>

          {/* Spacer to push buttons to bottom */}
          <div className="flex-1"></div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3 mt-4">
            {/* Primary action - View Details */}
            <button
              onClick={() => {
                setActiveTab('details');
                setIsModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium"
            >
              <FaInfoCircle size={16} /> View Details & Media
            </button>

            {/* Links */}
            <div className="flex gap-2 flex-wrap">
              {project.links.apple && (
                <a
                  href={project.links.apple}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm flex-1 min-w-0"
                >
                  <FaApple size={14} /> <span className="truncate">App Store</span>
                </a>
              )}
              {project.links.android && (
                <a
                  href={project.links.android}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm flex-1 min-w-0"
                >
                  <FaAndroid size={14} /> <span className="truncate">Play Store</span>
                </a>
              )}
              {project.links.web && (
                <a
                  href={project.links.web}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm flex-1 min-w-0"
                >
                  <FaGlobe size={14} /> <span className="truncate">Web</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <ProjectModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            project={project}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectCard; 