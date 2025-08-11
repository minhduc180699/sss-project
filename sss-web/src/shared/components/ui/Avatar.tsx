import React from 'react';
import { clsx } from 'clsx';
import './Avatar.css';

interface AvatarProps {
  src?: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fallback?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  alt,
  size = 'md',
  fallback
}) => {
  const [imageError, setImageError] = React.useState(false);
  
  const handleImageError = () => {
    setImageError(true);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const displayFallback = fallback || getInitials(alt);

  return (
    <div className={clsx('avatar', `avatar--${size}`)}>
      {src && !imageError ? (
        <img
          src={src}
          alt={alt}
          onError={handleImageError}
          className="avatar__image"
        />
      ) : (
        <div className="avatar__fallback">
          {displayFallback}
        </div>
      )}
    </div>
  );
};
