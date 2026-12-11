import { Building, ChevronLeftIcon, ChevronRightIcon, KeySquare } from 'lucide-react';

export const getIconComponent = (label: string) => {
  switch (label) {
    case 'Workers':
      return KeySquare;
    case 'Employers':
      return Building;
    case 'Previous':
      return ChevronLeftIcon;
    case 'Next':
      return ChevronRightIcon;
    default:
      throw new Error(`Invalid name prop: ${label}`);
  }
};

export const options = {
  skills: {
    id: 'skills',
    options: ['All skill', 'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Welder'],
  },
  location: {
    id: 'location',
    options: ['Within 10 km', 'Within 1 km', 'Within 5 km'],
  },
  availability: {
    id: 'is_active',
    options: ['Any availability', 'Available', 'Unavailable'],
  },
  sortBy: {
    id: 'sortBy',
    options: ['Nearest first', 'Name', 'Skill', 'Availability'],
  },
};
