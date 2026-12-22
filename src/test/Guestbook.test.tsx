import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Guestbook from '../components/Guestbook';

const mockConfig = {
  sections: {
    guestbook: true,
  },
  sectionConfigs: {
    guestbook: {
      title: { en: 'Birthday Wishes' },
      subtitle: { en: 'Leave a Wish for Yuveen' },
    }
  },
  familyRegistryNotes: [
    {
      id: 'note-1',
      author: { en: 'With Love from Mummy & Daddy' },
      text: { en: 'Happy 1st birthday to our sweetest little fairy!' },
      role: { en: "Yuveen's Parents" }
    }
  ],
  formspreeId: 'mock-formspree-id'
};

const mockUseLanguage = vi.fn(() => ({
  config: mockConfig,
  language: 'en',
  t: (key: string, def: string) => def || key,
}));

vi.mock('../LanguageContext', () => ({
  useLanguage: () => mockUseLanguage(),
}));

vi.mock('motion/react', () => ({
  motion: {
    form: ({ children, className, onSubmit, ...props }: any) => (
      <form className={className} onSubmit={onSubmit} {...props}>{children}</form>
    ),
    div: ({ children, className, ...props }: any) => <div className={className} {...props}>{children}</div>,
    button: ({ children, className, ...props }: any) => <button className={className} {...props}>{children}</button>,
  },
}));

describe('Guestbook and Birthday Wishes tests', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders standard Birthday Wishes headers and note cards properly', () => {
    render(<Guestbook />);

    expect(screen.getByText('Birthday Wishes')).toBeInTheDocument();
    expect(screen.getByText('Leave a Wish for Yuveen')).toBeInTheDocument();

    // Check birthday wish note card text
    expect(screen.getByText('"Happy 1st birthday to our sweetest little fairy!"')).toBeInTheDocument();
    expect(screen.getByText('With Love from Mummy & Daddy')).toBeInTheDocument();
    expect(screen.getByText("Yuveen's Parents")).toBeInTheDocument();
  });

  it('displays a success banner when a birthday wish is posted successfully', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockImplementation(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ success: true }),
      } as Response)
    );

    render(<Guestbook />);

    const nameInput = screen.getByPlaceholderText('e.g. Aunty Maya');
    const wishInput = screen.getByPlaceholderText('Write your sweet birthday wish here...');
    const submitBtn = screen.getByText('Send Birthday Wish');

    fireEvent.change(nameInput, { target: { value: 'Uncle Sam' } });
    fireEvent.change(wishInput, { target: { value: 'Happy 1st birthday Yuveen!' } });
    fireEvent.click(submitBtn);

    expect(screen.getByText('Sending Wish...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Birthday wish sent! Thank you for celebrating.')).toBeInTheDocument();
    });

    // Check payload data matching form inputs
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://formspree.io/f/mock-formspree-id',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          name: 'Uncle Sam',
          wish: 'Happy 1st birthday Yuveen!'
        }),
      })
    );
  });

  it('displays a detailed error message when Formspree endpoint rejects submission', async () => {
    vi.spyOn(global, 'fetch').mockImplementation(() =>
      Promise.resolve({
        ok: false,
        json: () => Promise.resolve({ error: 'Form is closed' }),
      } as Response)
    );

    render(<Guestbook />);

    const nameInput = screen.getByPlaceholderText('e.g. Aunty Maya');
    const wishInput = screen.getByPlaceholderText('Write your sweet birthday wish here...');
    const submitBtn = screen.getByText('Send Birthday Wish');

    fireEvent.change(nameInput, { target: { value: 'Failure Case' } });
    fireEvent.change(wishInput, { target: { value: 'This should fail' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText('Form is closed')).toBeInTheDocument();
    });
  });
});
