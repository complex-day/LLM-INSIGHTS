import React, { useState } from 'react';
import {
  GraduationCap,
  Code2,
  Sparkles,
  Check,
  ArrowRight,
  ArrowLeft,
  X,
  Mail,
  Clock,
  Rocket,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserType } from '../../types';
import { ALL_INTEREST_TOPICS } from '../../data/initialInsights';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const { user, completeOnboarding } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedType, setSelectedType] = useState<UserType>(user.userType || 'developer');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(user.interests || ['ChatGPT', 'Claude', 'Prompting']);
  const [name, setName] = useState<string>(user.name || 'Alex');
  const [email, setEmail] = useState<string>(user.email || 'alex@example.com');
  const [emailNotifications, setEmailNotifications] = useState<boolean>(user.emailNotifications ?? true);
  const [deliveryTime, setDeliveryTime] = useState<string>(user.deliveryTime || 'Morning (9 AM)');

  if (!isOpen) return null;

  const toggleInterest = (topic: string) => {
    if (selectedInterests.includes(topic)) {
      setSelectedInterests(prev => prev.filter(t => t !== topic));
    } else {
      setSelectedInterests(prev => [...prev, topic]);
    }
  };

  const handleFinish = () => {
    completeOnboarding({
      name: name.trim() || 'Alex',
      email: email.trim() || 'alex@example.com',
      userType: selectedType,
      interests: selectedInterests,
      emailNotifications,
      deliveryTime,
      hasCompletedOnboarding: true,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#293040]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      id="onboarding-modal-backdrop"
    >
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-[#D1D5DB] my-auto text-[#141b2b]"
        onClick={(e) => e.stopPropagation()}
        id="onboarding-modal-container"
      >
        {/* Header with Step Progress */}
        <div className="p-6 border-b border-[#e9edff] flex items-center justify-between bg-[#f9f9ff]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4648d4]">
              Step {step} of 3
            </span>
            <div className="flex items-center gap-1.5 mt-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-8 bg-[#4648d4]' : 'w-4 bg-[#D1D5DB]'}`} />
              <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-8 bg-[#4648d4]' : 'w-4 bg-[#D1D5DB]'}`} />
              <div className={`h-1.5 rounded-full transition-all duration-300 ${step >= 3 ? 'w-8 bg-[#4648d4]' : 'w-4 bg-[#D1D5DB]'}`} />
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full text-[#767586] hover:bg-[#e1e8fd] transition-colors"
            id="onboarding-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6">
          {/* STEP 1: Persona */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#141b2b]">
                  I'm learning AI as a...
                </h2>
                <p className="text-sm text-[#464554] mt-1">
                  We'll customize your daily insights and code templates based on your role.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {/* Student */}
                <div
                  onClick={() => setSelectedType('student')}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                    selectedType === 'student'
                      ? 'border-[#4648d4] bg-[#e1e8fd]/50 shadow-xs'
                      : 'border-[#D1D5DB] hover:border-[#c0c1ff] bg-white'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg ${selectedType === 'student' ? 'bg-[#4648d4] text-white' : 'bg-[#f1f3ff] text-[#4648d4]'}`}>
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-[#141b2b]">Student</h3>
                      {selectedType === 'student' && <Check className="w-5 h-5 text-[#4648d4]" />}
                    </div>
                    <p className="text-xs text-[#464554] mt-0.5">
                      Academic research, concepts, reasoning benchmarks, and foundational learning.
                    </p>
                  </div>
                </div>

                {/* Developer */}
                <div
                  onClick={() => setSelectedType('developer')}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                    selectedType === 'developer'
                      ? 'border-[#4648d4] bg-[#e1e8fd]/50 shadow-xs'
                      : 'border-[#D1D5DB] hover:border-[#c0c1ff] bg-white'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg ${selectedType === 'developer' ? 'bg-[#4648d4] text-white' : 'bg-[#f1f3ff] text-[#4648d4]'}`}>
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-[#141b2b]">Developer</h3>
                      {selectedType === 'developer' && <Check className="w-5 h-5 text-[#4648d4]" />}
                    </div>
                    <p className="text-xs text-[#464554] mt-0.5">
                      Building apps, API optimization, token conservation, prompt schemas, and agents.
                    </p>
                  </div>
                </div>

                {/* General User */}
                <div
                  onClick={() => setSelectedType('general')}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                    selectedType === 'general'
                      ? 'border-[#4648d4] bg-[#e1e8fd]/50 shadow-xs'
                      : 'border-[#D1D5DB] hover:border-[#c0c1ff] bg-white'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg ${selectedType === 'general' ? 'bg-[#4648d4] text-white' : 'bg-[#f1f3ff] text-[#4648d4]'}`}>
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-[#141b2b]">General User</h3>
                      {selectedType === 'general' && <Check className="w-5 h-5 text-[#4648d4]" />}
                    </div>
                    <p className="text-xs text-[#464554] mt-0.5">
                      Daily productivity workflows, writing, summarizing, and industry breakthroughs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Topics */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#141b2b]">
                  What AI topics interest you?
                </h2>
                <p className="text-sm text-[#464554] mt-1">
                  Select topics you'd like to see daily. You can change these anytime.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 max-h-60 overflow-y-auto pr-1">
                {ALL_INTEREST_TOPICS.map(topic => {
                  const isSelected = selectedInterests.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleInterest(topic)}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#4648d4] text-white shadow-xs'
                          : 'bg-[#f1f3ff] text-[#464554] hover:bg-[#e1e8fd] border border-[#D1D5DB]'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      <span>{topic}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Email & Time */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#141b2b]">
                  Want daily insights via email?
                </h2>
                <p className="text-sm text-[#464554] mt-1">
                  Get your personalized digest delivered to your inbox every morning.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#767586] absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full pl-10 pr-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                    Preferred Delivery Time
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#767586] absolute left-3.5 top-3" />
                    <select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
                    >
                      <option value="Morning (9 AM)">Morning (9 AM)</option>
                      <option value="Afternoon (1 PM)">Afternoon (1 PM)</option>
                      <option value="Evening (7 PM)">Evening (7 PM)</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="w-4 h-4 rounded text-[#4648d4] focus:ring-[#4648d4]"
                  />
                  <span className="text-xs text-[#464554]">
                    Send me the curated daily LLM digest
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation Buttons */}
        <div className="p-6 border-t border-[#e9edff] bg-[#f9f9ff] flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
              className="px-4 py-2 text-sm font-medium text-[#464554] hover:text-[#141b2b] flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
              className="px-6 py-2.5 bg-[#4648d4] hover:bg-[#383ab5] text-white rounded-lg text-sm font-semibold shadow-xs flex items-center gap-1.5"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 bg-[#4648d4] hover:bg-[#383ab5] text-white rounded-lg text-sm font-semibold shadow-md flex items-center gap-2"
              id="finish-onboarding-btn"
            >
              <Rocket className="w-4 h-4" />
              <span>Get Started!</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
