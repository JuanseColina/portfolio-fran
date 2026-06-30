import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaImages } from 'react-icons/fa';

const ImageWithLoader = ({ src, alt, className = '', objectFit = 'contain', priority = false, showLabel = true }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [src]);

  return (
    <>
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gray-900">
          <div className="w-2/3 max-w-[220px] h-1.5 rounded-full bg-gray-700 overflow-hidden">
            <motion.div
              className="h-full w-1/3 rounded-full bg-blue-500"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
            />
          </div>
          {showLabel && <span className="text-xs text-gray-500">Loading screenshot...</span>}
        </div>
      )}
      {hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-gray-900 text-gray-500">
          <FaImages size={28} className="opacity-50" />
          {showLabel && <span className="text-xs">Could not load image</span>}
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill
        loading={priority ? 'eager' : 'lazy'}
        style={{ objectFit }}
        className={`transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'} ${className}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </>
  );
};

export default ImageWithLoader;
