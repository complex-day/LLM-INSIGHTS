import React, { useState } from 'react';
import {
  User as UserIcon,
  Flame,
  BookOpen,
  Bookmark,
  Award,
  Settings,
  Mail,
  Clock,
  Download,
  Trash2,
  Check,
  Plus,
  X,
  Camera,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserType } from '../../types';
import { ALL_INTEREST_TOPICS } from '../../data/initialInsights';

export const ProfileSettingsView: React.FC = () => {
  const { user, updateUser, stats, insights, readingHistory, triggerConfetti, resetAllData } = useApp();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [userType, setUserType] = useState<UserType>(user.userType);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [emailNotifications, setEmailNotifications] = useState(user.emailNotifications);
  const [deliveryTime, setDeliveryTime] = useState(user.deliveryTime);
  const [interests, setInterests] = useState<string[]>(user.interests);
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [customTopic, setCustomTopic] = useState('');
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
  ];

  const handleSaveProfile = () => {
    updateUser({
      name: name.trim() || user.name,
      email: email.trim() || user.email,
      userType,
      avatarUrl,
      emailNotifications,
      deliveryTime,
      interests,
    });
    setSavedFeedback(true);
    triggerConfetti();
    setTimeout(() => setSavedFeedback(false), 3000);
  };

  const handleAddTopic = () => {
    if (customTopic.trim() && !interests.includes(customTopic.trim())) {
      setInterests(prev => [...prev, customTopic.trim()]);
      setCustomTopic('');
      setIsAddingTopic(false);
    }
  };

  const handleRemoveTopic = (topic: string) => {
    setInterests(prev => prev.filter(t => t !== topic));
  };

  const handleExportData = () => {
    const data = {
      profile: user,
      stats,
      readingHistory,
      bookmarkedInsights: insights.filter(i => i.isBookmarked),
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `llm-mastery-data-${user.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141b2b]">
          Profile & Settings
        </h1>
        <p className="text-sm text-[#464554] mt-1">
          Manage your preferences and track your learning progress.
        </p>
      </div>

      {/* 2-Column Grid Layout matching Mockup 8 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Personal Info & Account Actions (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Personal Info Card */}
          <div className="bg-white rounded-xl border border-[#D1D5DB] p-6 shadow-2xs space-y-5">
            <h2 className="text-lg font-bold text-[#141b2b]">Personal Info</h2>

            {/* Avatar Row */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={avatarUrl}
                  alt={name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#4648d4]"
                />
                <button
                  onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  className="absolute bottom-0 right-0 p-1 rounded-full bg-[#4648d4] text-white hover:bg-[#383ab5] shadow-xs"
                  title="Change avatar"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              <div>
                <button
                  onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  className="text-xs font-semibold text-[#4648d4] hover:underline"
                >
                  Change Photo
                </button>
                <p className="text-[11px] text-[#767586] mt-0.5">JPG, PNG or GIF. Max 2MB.</p>
              </div>
            </div>

            {/* Avatar Picker popover */}
            {showAvatarPicker && (
              <div className="p-3 bg-[#f1f3ff] rounded-lg border border-[#D1D5DB] space-y-2">
                <span className="text-xs font-semibold text-[#141b2b]">Choose preset avatar:</span>
                <div className="flex items-center gap-3">
                  {sampleAvatars.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="Preset"
                      onClick={() => {
                        setAvatarUrl(url);
                        setShowAvatarPicker(false);
                      }}
                      className={`w-10 h-10 rounded-full object-cover cursor-pointer border-2 hover:scale-105 transition-all ${
                        avatarUrl === url ? 'border-[#4648d4]' : 'border-transparent'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-4 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                  id="profile-name-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                  id="profile-email-input"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                  User Type
                </label>
                <select
                  value={userType}
                  onChange={(e) => setUserType(e.target.value as UserType)}
                  className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                  id="profile-usertype-select"
                >
                  <option value="developer">Developer</option>
                  <option value="student">Student</option>
                  <option value="general">General User</option>
                </select>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={handleSaveProfile}
                  className="px-5 py-2.5 bg-[#4648d4] hover:bg-[#383ab5] text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5"
                  id="profile-save-btn"
                >
                  {savedFeedback ? <Check className="w-4 h-4 text-white" /> : null}
                  <span>{savedFeedback ? 'Saved Successfully!' : 'Save Changes'}</span>
                </button>

                {savedFeedback && (
                  <span className="text-xs text-[#10B981] font-semibold animate-pulse">
                    Profile updated
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Account Actions Card */}
          <div className="bg-white rounded-xl border border-[#D1D5DB] p-6 shadow-2xs space-y-4">
            <h2 className="text-lg font-bold text-[#141b2b]">Account</h2>

            <div className="space-y-3 pt-1">
              <button
                onClick={handleExportData}
                className="w-full px-4 py-2.5 border border-[#D1D5DB] hover:bg-[#f1f3ff] rounded-lg text-xs font-semibold text-[#141b2b] flex items-center justify-center gap-2 transition-colors"
                id="export-data-btn"
              >
                <Download className="w-4 h-4 text-[#4648d4]" />
                <span>Download My Learning Data (JSON)</span>
              </button>

              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full px-4 py-2.5 border border-[#EF4444]/30 hover:bg-[#EF4444]/10 rounded-lg text-xs font-semibold text-[#EF4444] flex items-center justify-center gap-2 transition-colors"
                id="reset-account-btn"
              >
                <Trash2 className="w-4 h-4" />
                <span>Reset All History & Data</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Stats & Preferences (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Your Stats Bento Card */}
          <div className="bg-white rounded-xl border border-[#D1D5DB] p-6 shadow-2xs space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#141b2b]">Your Stats</h2>
              <span className="text-xs font-semibold text-[#4648d4] bg-[#e1e8fd] px-2.5 py-1 rounded-full">
                Level: Mastery Prodigy
              </span>
            </div>

            {/* 4 Metric Stats Bento */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Metric 1 */}
              <div className="p-4 rounded-xl bg-[#f9f9ff] border border-[#D1D5DB] text-center space-y-1">
                <div className="flex items-center justify-center gap-1 text-[#F59E0B]">
                  <Flame className="w-4 h-4 fill-[#F59E0B]" />
                  <span className="text-2xl font-bold text-[#141b2b]">{stats.streakDays}</span>
                </div>
                <span className="text-xs font-medium text-[#464554] block">Day Streak</span>
              </div>

              {/* Metric 2 */}
              <div className="p-4 rounded-xl bg-[#f9f9ff] border border-[#D1D5DB] text-center space-y-1">
                <span className="text-2xl font-bold text-[#141b2b]">{stats.totalInsightsRead}</span>
                <span className="text-xs font-medium text-[#464554] block">Insights Read</span>
              </div>

              {/* Metric 3 */}
              <div className="p-4 rounded-xl bg-[#f9f9ff] border border-[#D1D5DB] text-center space-y-1">
                <span className="text-2xl font-bold text-[#141b2b]">{stats.totalBookmarks}</span>
                <span className="text-xs font-medium text-[#464554] block">Bookmarks</span>
              </div>

              {/* Metric 4 */}
              <div className="p-4 rounded-xl bg-[#f9f9ff] border border-[#D1D5DB] text-center space-y-1">
                <span className="text-2xl font-bold text-[#4648d4]">{stats.rank}</span>
                <span className="text-xs font-medium text-[#464554] block">Rank</span>
              </div>
            </div>

            {/* Content Breakdown Section */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-semibold text-[#141b2b] uppercase tracking-wider block">
                Content Breakdown
              </span>

              {/* Multi-segment Progress Bar */}
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-[#e9edff]">
                <div style={{ width: `${stats.contentBreakdown.prompts}%` }} className="bg-[#8B5CF6]" title={`Prompts: ${stats.contentBreakdown.prompts}%`} />
                <div style={{ width: `${stats.contentBreakdown.tokens}%` }} className="bg-[#10B981]" title={`Tokens: ${stats.contentBreakdown.tokens}%`} />
                <div style={{ width: `${stats.contentBreakdown.news}%` }} className="bg-[#3B82F6]" title={`News: ${stats.contentBreakdown.news}%`} />
                <div style={{ width: `${stats.contentBreakdown.useCases}%` }} className="bg-[#F59E0B]" title={`Use Cases: ${stats.contentBreakdown.useCases}%`} />
              </div>

              {/* Legend row */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#464554] pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                  <span>Prompts ({stats.contentBreakdown.prompts}%)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  <span>Tokens ({stats.contentBreakdown.tokens}%)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                  <span>News ({stats.contentBreakdown.news}%)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  <span>Use Cases ({stats.contentBreakdown.useCases}%)</span>
                </span>
              </div>
            </div>
          </div>

          {/* Preferences Card */}
          <div className="bg-white rounded-xl border border-[#D1D5DB] p-6 shadow-2xs space-y-6">
            <h2 className="text-lg font-bold text-[#141b2b]">Preferences</h2>

            {/* Topics & Interests */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-[#141b2b] uppercase tracking-wider block">
                Interests & Focus Areas
              </span>

              <div className="flex flex-wrap gap-2">
                {interests.map(topic => (
                  <span
                    key={topic}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f1f3ff] text-[#4648d4] text-xs font-semibold border border-[#D1D5DB]"
                  >
                    <span>{topic}</span>
                    <button
                      onClick={() => handleRemoveTopic(topic)}
                      className="text-[#767586] hover:text-[#EF4444]"
                      title="Remove topic"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}

                {isAddingTopic ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={customTopic}
                      onChange={(e) => setCustomTopic(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddTopic()}
                      placeholder="e.g. Fine-Tuning"
                      className="px-2.5 py-1 text-xs bg-[#f9f9ff] border border-[#4648d4] rounded-full focus:outline-none w-32"
                      autoFocus
                    />
                    <button
                      onClick={handleAddTopic}
                      className="p-1 rounded-full bg-[#4648d4] text-white hover:bg-[#383ab5]"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setIsAddingTopic(false)}
                      className="p-1 rounded-full bg-[#D1D5DB] text-[#464554]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAddingTopic(true)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-dashed border-[#4648d4] text-[#4648d4] text-xs font-semibold hover:bg-[#e1e8fd] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Topic</span>
                  </button>
                )}
              </div>
            </div>

            {/* Email Notifications Toggle */}
            <div className="flex items-center justify-between pt-2 border-t border-[#e9edff]">
              <div>
                <span className="text-sm font-semibold text-[#141b2b] block">Email Notifications</span>
                <span className="text-xs text-[#767586]">Receive daily morning digest and weekly summaries</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#D1D5DB] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#4648d4]" />
              </label>
            </div>

            {/* Delivery Time selector */}
            <div className="space-y-1.5 pt-2">
              <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider">
                Daily Digest Delivery Time
              </label>
              <select
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              >
                <option value="Morning (9 AM)">Morning (9 AM)</option>
                <option value="Afternoon (1 PM)">Afternoon (1 PM)</option>
                <option value="Evening (7 PM)">Evening (7 PM)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Delete/Reset Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full space-y-4 border border-[#EF4444]/30 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-bold text-[#141b2b]">Reset All Data?</h3>
              <p className="text-xs text-[#464554]">
                This will reset your profile, streak counter, bookmarks, and reading history to initial defaults. This action cannot be undone.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2 text-xs font-medium border border-[#D1D5DB] rounded-lg hover:bg-[#f1f3ff]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetAllData();
                  setShowDeleteConfirm(false);
                }}
                className="flex-1 py-2 text-xs font-semibold bg-[#EF4444] text-white rounded-lg hover:bg-[#dc2626]"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
