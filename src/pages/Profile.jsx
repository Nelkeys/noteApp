import React, { useState } from 'react';
import { FiEdit, FiMail, FiCalendar, FiFileText } from 'react-icons/fi';
import Button from '../components/UI/Button';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const userStats = [
    { label: 'Total Notes', value: '24', icon: FiFileText },
    { label: 'Public Notes', value: '8', icon: FiFileText },
    { label: 'Days Active', value: '45', icon: FiCalendar },
  ];

  return (
    <div className="p-4 sm:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 t">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
            Profile
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6 flex flex-col h-full">
              {/* Top Section */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 gap-4">
                <div className="flex items-center">
                  <div className="h-20 w-20 sm:h-24 sm:w-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold mr-4 sm:mr-6">
                    NE
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                      Nelson Ekoh
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-400 flex items-center mt-1">
                      <FiMail className="h-4 w-4 mr-2" />
                      nelsonekoh212@gmail.com
                    </p>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                      Member since March 2024
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  icon={FiEdit}
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
              </div>

              {/* About / Edit Section */}
              <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                  About
                </h3>

                {!isEditing ? (
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Passionate developer and note-taking enthusiast. I love
                    organizing thoughts, sharing knowledge, and building better
                    workflows. Always learning something new!
                  </p>
                ) : (
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        defaultValue="Nelson Ekoh"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-transparent dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="nelsonekoh212@gmail.com"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-transparent dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        About
                      </label>
                      <textarea
                        rows={4}
                        defaultValue="Passionate developer and note-taking enthusiast. I love organizing thoughts, sharing knowledge, and building better workflows. Always learning something new!"
                        className="w-full px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-transparent dark:bg-neutral-900 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div className="flex justify-end">
                      <Button type="submit" variant="primary">
                        Save Changes
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                Statistics
              </h3>
              <div className="space-y-4">
                {userStats.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <Icon className="h-5 w-5 text-neutral-400 mr-3" />
                      <span className="text-neutral-600 dark:text-neutral-300">
                        {label}
                      </span>
                    </div>
                    <span className="text-xl font-bold text-neutral-900 dark:text-white">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  Export Notes
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Import Notes
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Download Data
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
