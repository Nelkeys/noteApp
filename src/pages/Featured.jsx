import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NoteCard from '../components/UI/NoteCard';
import FloatingActionButton from '../components/UI/FloatingActionButton';

// Mock data for featured notes
const featuredNotes = [
  {
    id: '1',
    title: 'The Future of Web Development',
    preview:
      'Exploring emerging trends in web development including WebAssembly, edge computing, and the evolution of JavaScript frameworks.',
    author: 'Sarah Chen',
    date: 'Mar 16, 2024',
    isPublic: true,
    isLiked: false,
    isSaved: false,
    likes: 142,
  },
  {
    id: '2',
    title: 'Mastering CSS Grid Layout',
    preview:
      'A deep dive into CSS Grid with practical examples and real-world use cases that will transform your layout skills.',
    author: 'Mike Rodriguez',
    date: 'Mar 15, 2024',
    isPublic: true,
    isLiked: true,
    isSaved: true,
    likes: 89,
  },
  {
    id: '3',
    title: 'Productivity Hacks for Developers',
    preview:
      'Time-tested strategies and tools that successful developers use to maximize their productivity and maintain work-life balance.',
    author: 'Emma Thompson',
    date: 'Mar 14, 2024',
    isPublic: true,
    isLiked: false,
    isSaved: false,
    likes: 237,
  },
  {
    id: '4',
    title: 'Building Accessible Web Applications',
    preview:
      'Essential guidelines and practical techniques for creating inclusive web experiences that work for everyone.',
    author: 'David Park',
    date: 'Mar 13, 2024',
    isPublic: true,
    isLiked: true,
    isSaved: false,
    likes: 156,
  },
  {
    id: '5',
    title: 'Understanding Design Systems',
    preview:
      'How to create, maintain, and scale design systems that improve consistency and collaboration across teams.',
    author: 'Lisa Wang',
    date: 'Mar 12, 2024',
    isPublic: true,
    isLiked: false,
    isSaved: true,
    likes: 98,
  },
];

const Featured = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState(featuredNotes);

  const handleNoteClick = (id) => {
    navigate(`/note/${id}`);
  };

  const handleLike = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              isLiked: !note.isLiked,
              likes: note.isLiked ? note.likes - 1 : note.likes + 1,
            }
          : note
      )
    );
  };

  const handleSave = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isSaved: !note.isSaved } : note
      )
    );
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
          Featured Notes
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Discover inspiring notes from the community
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {notes.map((note, index) => (
          <div key={note.id} style={{ animationDelay: `${index * 0.1}s` }}>
            <NoteCard
              {...note}
              onClick={() => handleNoteClick(note.id)}
              onLike={() => handleLike(note.id)}
              onSave={() => handleSave(note.id)}
            />
          </div>
        ))}
      </div>

      <FloatingActionButton />
    </div>
  );
};

export default Featured;
