import React from 'react';
import { useNavigate } from 'react-router-dom';
import NoteCard from '../components/UI/NoteCard';
import FloatingActionButton from '../components/UI/FloatingActionButton';

// Mock data
const notes = [
  {
    id: '1',
    title: 'Project Planning Meeting Notes',
    preview:
      'Discussed upcoming milestones, resource allocation, and timeline adjustments. Key action items include updating the project roadmap and scheduling follow-up meetings with stakeholders.',
    author: 'John Doe',
    date: 'Mar 15, 2024',
    isPublic: false,
  },
  {
    id: '2',
    title: 'React Best Practices',
    preview:
      'A comprehensive guide to modern React development patterns, including hooks, context API, and performance optimization techniques.',
    author: 'Jane Smith',
    date: 'Mar 14, 2024',
    isPublic: true,
  },
  {
    id: '3',
    title: 'Design System Documentation',
    preview:
      'Color palettes, typography guidelines, component specifications, and usage examples for our design system.',
    author: 'Alice Johnson',
    date: 'Mar 13, 2024',
    isPublic: false,
  },
  {
    id: '4',
    title: 'Weekly Retrospective',
    preview:
      'Team retrospective covering what went well, what could be improved, and action items for next sprint.',
    author: 'Bob Wilson',
    date: 'Mar 12, 2024',
    isPublic: false,
  },
  {
    id: '5',
    title: 'API Integration Guide',
    preview:
      'Step-by-step instructions for integrating third-party APIs, including authentication, error handling, and rate limiting considerations.',
    author: 'Carol Davis',
    date: 'Mar 11, 2024',
    isPublic: true,
  },
  {
    id: '6',
    title: 'Quick Ideas & Thoughts',
    preview:
      'Random thoughts and ideas that came up during the week. Need to organize these better and turn some into actionable items.',
    author: 'John Doe',
    date: 'Mar 10, 2024',
    isPublic: false,
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const handleNoteClick = (id) => {
    navigate(`/note/${id}`);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">My Notes</h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          {notes.length} notes • Last updated today
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {notes.map((note, index) => (
          <div key={note.id} style={{ animationDelay: `${index * 0.1}s` }}>
            <NoteCard {...note} onClick={() => handleNoteClick(note.id)} />
          </div>
        ))}
      </div>

      <FloatingActionButton />
    </div>
  );
};

export default Dashboard;
