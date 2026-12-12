import React from 'react';
import {
  FlaskConical,
  Droplets,
  ClipboardList,
  TestTubes,
  Shield,
  Microscope,
  Bug,
  Syringe,
  Dna,
  HeartPulse,
  Pill,
} from 'lucide-react';

interface SpecialtyIconProps {
  name: string;
  className?: string;
}

export const SpecialtyIcon: React.FC<SpecialtyIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'science':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'water_drop':
      return <Droplets className={className} aria-hidden="true" />;
    case 'clinical_notes':
      return <ClipboardList className={className} aria-hidden="true" />;
    case 'labs':
      return <TestTubes className={className} aria-hidden="true" />;
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'biotech':
      return <Microscope className={className} aria-hidden="true" />;
    case 'bug_report':
      return <Bug className={className} aria-hidden="true" />;
    case 'vaccines':
      return <Syringe className={className} aria-hidden="true" />;
    case 'genetics':
      return <Dna className={className} aria-hidden="true" />;
    case 'health_and_safety':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'medication':
      return <Pill className={className} aria-hidden="true" />;
    default:
      return <Microscope className={className} aria-hidden="true" />;
  }
};
