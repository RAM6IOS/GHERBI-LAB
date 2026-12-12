import React, { useState } from 'react';
import { FlaskConical } from 'lucide-react';

const LOCAL_LOGO_URL = '/assets/aistudio/download_d00550ac.png';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-12 w-12' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M24 3L42 13.5V34.5L24 45L6 34.5V13.5L24 3Z"
          fill="#F4F8FB"
          stroke="#0A1B6B"
          strokeWidth="2.5"
        />
        <path
          d="M20 14H28M22 14V21.5L15.5 31.5C14.8 32.6 15.6 34 16.9 34H31.1C32.4 34 33.2 32.6 32.5 31.5L26 21.5V14"
          stroke="#0A1B6B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 29H30.5L32 31.5C32.4 32.2 31.9 33 31.1 33H16.9C16.1 33 15.6 32.2 16 31.5L17.5 29Z"
          fill="#00A9B5"
        />
        <circle cx="24" cy="25" r="1.5" fill="#00A9B5" />
      </svg>
    );
  }

  return (
    <img
      src={LOCAL_LOGO_URL}
      alt="Logo GHERBI LAB"
      onError={() => setImgFailed(true)}
      className={`${className} object-contain rounded-lg`}
    />
  );
};

interface LabImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const LabImage: React.FC<LabImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-mist via-surface-ice to-turquoise-tint text-brand-navy p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/60 flex items-center justify-center text-light-secondary shadow-sm">
          <FlaskConical className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="font-headline text-sm font-semibold text-brand-navy max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
