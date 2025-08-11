import React from 'react';
import { clsx } from 'clsx';
import './Card.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  shadow = 'md'
}) => {
  return (
    <div
      className={clsx(
        'card',
        `card--padding-${padding}`,
        `card--shadow-${shadow}`,
        className
      )}
    >
      {children}
    </div>
  );
};
