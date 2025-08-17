import React from "react";
import { useDarkMode } from '../hooks/useDarkMode';
import { FiShield, FiTrash2 } from "react-icons/fi";
import { FaMoon, FaSun } from "react-icons/fa";
import { MdOutlineMonitor } from "react-icons/md";
import { GoBellSlash } from "react-icons/go";
import Button from "../components/UI/Button";

const Settings = () => {
  const [isDark, setIsDark] = useDarkMode();

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Customize your NotesApp experience
          </p>
        </div>

        <div className="space-y-8">
          {/* Appearance */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4 flex items-center">
              <MdOutlineMonitor className="h-5 w-5 mr-3" />
              Appearance
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">
                    Theme
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Choose how NotesApp looks to you
                  </p>
                </div>
                <div className="flex items-center space-x-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg p-1">
                  <button
                    onClick={() => setIsDark(false)}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      !isDark
                        ? "bg-white dark:bg-neutral-600 text-neutral-900 dark:text-white shadow-sm"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    <FaSun className="h-4 w-4 mr-2" />
                    Light
                  </button>
                  <button
                    onClick={() => setIsDark(true)}
                    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isDark
                        ? "bg-white dark:bg-neutral-600 text-neutral-900 dark:text-white shadow-sm"
                        : "text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    <FaMoon className="h-4 w-4 mr-2" />
                    Dark
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4 flex items-center">
              <GoBellSlash className="h-5 w-5 mr-3" />
              Notifications
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">
                    Email Notifications
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Receive email updates about your notes
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6 transition-transform" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">
                    Push Notifications
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Get notified about new comments and likes
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-neutral-300 dark:bg-neutral-600">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Privacy & Security */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-white mb-4 flex items-center">
              <FiShield className="h-5 w-5 mr-3" />
              Privacy & Security
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">
                    Profile Visibility
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Control who can see your profile
                  </p>
                </div>
                <select className="px-3 py-2 border border-neutral-200 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white">
                  <option>Everyone</option>
                  <option>Members Only</option>
                  <option>Private</option>
                </select>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl border border-red-200 dark:border-red-800 p-6">
            <h2 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-4 flex items-center">
              <FiTrash2 className="h-5 w-5 mr-3" />
              Danger Zone
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">
                    Delete Account
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                >
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
