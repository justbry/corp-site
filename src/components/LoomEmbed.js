import React from 'react';
import clsx from 'clsx';

const LoomEmbed = ({ src, className }) => {
  return (
    <div className={clsx('loom-embed w-full', className)}>
      <iframe
        src={src}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Loom Video"
        className="w-full h-[300px]" // Default dimensions, can be overridden by className
      ></iframe>
    </div>
  );
};

export default LoomEmbed;