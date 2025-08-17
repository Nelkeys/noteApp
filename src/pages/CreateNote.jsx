import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave, FaTimes, FaEye, FaEyeSlash, FaBars } from "react-icons/fa";
import Button from "../components/UI/Button";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

const CreateNote = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) return;

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000)); // fake API
    setIsSaving(false);
    navigate("/");
  };

  const handleCancel = () => navigate(-1);

  // Quill toolbar options
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["blockquote", "code-block"],
      ["link"],
      ["clean"],
    ],
  };

  return (
    <div className="min-h-full bg-white dark:bg-neutral-900 flex flex-col">
      {/* Header */}
      <div className="border-b border-neutral-200 dark:border-neutral-700 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Create Note
        </h1>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Public/Private Toggle */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-sm text-neutral-600 dark:text-neutral-400">
              {isPublic ? (
                <FaEye className="h-4 w-4" />
              ) : (
                <FaEyeSlash className="h-4 w-4" />
              )}
              <span>{isPublic ? "Public" : "Private"}</span>
            </div>
            <button
              onClick={() => setIsPublic(!isPublic)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                isPublic
                  ? "bg-primary-600"
                  : "bg-neutral-300 dark:bg-neutral-600"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                  isPublic ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Action Buttons */}
          <Button variant="outline" onClick={handleCancel} icon={FaTimes}>
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            icon={FaSave}
            loading={isSaving}
            disabled={!title.trim() || !content.trim()}
          >
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden  text-neutral-700 dark:text-neutral-300"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars className="h-6 w-6" />
        </button>
      </div>

      {/* Sidebar Drawer (mobile only) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 bg-opacity-40"
            onClick={() => setSidebarOpen(false)}
          ></div>

          {/* Sidebar */}
          <div className="ml-auto w-64 bg-white dark:bg-neutral-800 shadow-lg p-4 flex flex-col space-y-6 z-90">
            {/* Close button */}
            <button
              className="self-end text-neutral-700 dark:text-neutral-300"
              onClick={() => setSidebarOpen(false)}
            >
              <FaTimes className="h-6 w-6" />
            </button>

            {/* Public/Private Toggle */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-neutral-700 dark:text-neutral-300">
                {isPublic ? "Public" : "Private"}
              </span>
              <button
                onClick={() => setIsPublic(!isPublic)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  isPublic
                    ? "bg-primary-600"
                    : "bg-neutral-300 dark:bg-neutral-600"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    isPublic ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Action Buttons */}
            <Button variant="outline" onClick={handleCancel} icon={FaTimes}>
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              icon={FaSave}
              loading={isSaving}
              disabled={!title.trim() || !content.trim()}
            >
              {isSaving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex-1 overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col min-h-[calc(100vh-100px)]">
          {/* Title Input */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-3xl font-bold text-neutral-900 dark:text-white bg-transparent border-none outline-none placeholder-neutral-400"
              autoFocus
            />
          </div>

          {/* Rich Text Editor */}
          <div className="flex-1 h-full mb-6">
            <ReactQuill
              theme="snow"
              value={content}
              onChange={setContent}
              modules={quillModules}
              placeholder="Start writing your note..."
              className="h-full rounded-lg bg-transparent text-neutral-900 dark:text-neutral-100"
            />
          </div>

          {/* Privacy Notice */}
          {isPublic && (
            <div className="mt-6 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
              <div className="flex items-start">
                <FaEye className="h-5 w-5 text-primary-600 dark:text-primary-400 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-primary-900 dark:text-primary-100">
                    Public Note
                  </h3>
                  <p className="text-sm text-primary-700 dark:text-primary-300 mt-1">
                    This note will be visible to other users in the Featured
                    Notes section. You can change this setting anytime.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateNote;
