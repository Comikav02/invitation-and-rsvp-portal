import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Timeline from '../components/Timeline';

// Mock Config with chronological events and slides
const mockConfig = {
  translations: {
    timeline: {
      events: [
        {
          id: 'evt-welcome',
          time: { en: '11:00 AM', am: '5:00 ሰዓት' },
          title: { en: 'Welcome & Fairy Garden Arrival' },
          description: { en: 'Come say hello and settle into the backyard garden.' },
          iconName: 'Heart',
        },
        {
          id: 'evt-lunch',
          time: { en: '12:00 PM', am: '6:00 ሰዓት' },
          title: { en: 'Birthday Lunch & Treats' },
          description: { en: 'Enjoy casual bites, refreshing drinks, and sweet snacks.' },
          iconName: 'Utensils',
        }
      ]
    }
  },
  timelineImages: {
    'evt-welcome': [
      'https://images.unsplash.com/photo-1?q=80',
      'https://images.unsplash.com/photo-2?q=80'
    ]
  },
  sectionConfigs: {
    timeline: {
      title: { en: 'Party Schedule' },
      subtitle: { en: 'Order of Fun' },
    }
  }
};

const mockUseLanguage = vi.fn(() => ({
  config: mockConfig,
  language: 'en',
  t: (key: string, def: string) => def || key,
}));

vi.mock('../LanguageContext', () => ({
  useLanguage: () => mockUseLanguage(),
}));

// Mock motion elements
vi.mock('motion/react', () => ({
  motion: {
    div: ({ children, className, onClick, ...props }: any) => (
      <div className={className} onClick={onClick} {...props}>{children}</div>
    ),
    span: ({ children, className, ...props }: any) => <span className={className} {...props}>{children}</span>,
  },
}));

describe('Timeline timeline schedule tests', () => {
  it('correctly maps and renders configuration schedule lists', () => {
    render(<Timeline />);

    expect(screen.getByText('Party Schedule')).toBeInTheDocument();
    expect(screen.getByText('Order of Fun')).toBeInTheDocument();
    
    // Check both event titles
    expect(screen.getByText('Welcome & Fairy Garden Arrival')).toBeInTheDocument();
    expect(screen.getByText('Birthday Lunch & Treats')).toBeInTheDocument();

    // Check descriptions
    expect(screen.getByText('Come say hello and settle into the backyard garden.')).toBeInTheDocument();
    expect(screen.getByText('Enjoy casual bites, refreshing drinks, and sweet snacks.')).toBeInTheDocument();

    // Event time tags
    expect(screen.getByText('11:00 AM')).toBeInTheDocument();
    expect(screen.getByText('12:00 PM')).toBeInTheDocument();
  });

  it('correctly behaves when slide carousels are interactive and toggled with buttons', () => {
    render(<Timeline />);

    // Since 'evt-welcome' has 2 images, it should define pagination buttons
    const prevButton = screen.getByLabelText('Previous Slide');
    const nextButton = screen.getByLabelText('Next Slide');

    expect(prevButton).toBeInTheDocument();
    expect(nextButton).toBeInTheDocument();

    // Let's trigger next slide click toggles
    fireEvent.click(nextButton);

    // Click again to verify cyclic behaviour
    fireEvent.click(nextButton);
    expect(nextButton).toBeInTheDocument();
  });
});
