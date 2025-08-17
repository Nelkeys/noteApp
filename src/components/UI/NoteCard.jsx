import React from "react";
import { FaHeart, FaRegBookmark, FaUser, FaCalendarAlt } from "react-icons/fa";

const NoteCard = ({
  title,
  preview,
  author,
  date,
  isPublic = false,
  isLiked = false,
  isSaved = false,
  onClick,
  onLike,
  onSave,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6 hover:shadow-lg dark:hover:shadow-2xl transition-all duration-300 cursor-pointer group animate-fade-in"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-lg text-neutral-900 dark:text-white line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
          {title}
        </h3>
        {isPublic && (
          <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-2 py-1 rounded-full text-xs font-medium">
            Public
          </span>
        )}
      </div>

      <p className="text-neutral-600 dark:text-neutral-300 text-sm mb-4 line-clamp-3">
        {preview}
      </p>

      <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <FaUser className="h-3 w-3 mr-1" />
            {author}
          </div>
          <div className="flex items-center">
            <FaCalendarAlt className="h-3 w-3 mr-1" />
            {date}
          </div>
        </div>

        {(onLike || onSave) && (
          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {onLike && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onLike();
                }}
                className={`p-1.5 rounded-full transition-colors duration-200 ${
                  isLiked
                    ? "text-red-500 hover:text-red-600"
                    : "text-neutral-400 hover:text-red-500"
                }`}
              >
                <FaHeart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              </button>
            )}
            {onSave && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSave();
                }}
                className={`p-1.5 rounded-full transition-colors duration-200 ${
                  isSaved
                    ? "text-primary-500 hover:text-primary-600"
                    : "text-neutral-400 hover:text-primary-500"
                }`}
              >
                <FaRegBookmark
                  className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteCard;
