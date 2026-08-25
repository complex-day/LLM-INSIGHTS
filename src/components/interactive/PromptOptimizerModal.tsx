import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const PromptOptimizerModal: React.FC = () => {
  const { isPromptOptimizerOpen, setIsPromptOptimizerOpen } = useApp();

  const [inputPrompt, setInputPrompt] = useState(
    `You are an expert Python developer and database administrator. When answering, always make sure to use clean code formatting, add docstrings to every function, adhere strictly to PEP8 style rules, and provide full error handling with try-except blocks. Please write a Python function that connects to PostgreSQL and fetches the latest 10 users.`
  );

  const [optimizedOutput, setOptimizedOutput] = useState<{
    systemPrompt: string;
    userPrompt: string;
    originalTokens: number;
    optimizedTokens: number;
    savingsPct: number;
  } | null>(null);

  const [isOptimizing, setIsOptimizing] = useState(false);
  const [copiedSystem, setCopiedSystem] = useState(false);
  const [copiedUser, setCopiedUser] = useState(false);

  if (!isPromptOptimizerOpen) return null;

  const handleOptimize = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      const text = inputPrompt.trim();
      const rawWords = text.split(/\s+/).length;
      const origTok = Math.round(rawWords * 1.35);

      // Intelligent extraction simulation / transformation
      const systemPrompt = `Role: Senior Python & DB Engineer\nRules: PEP8, full docstrings, try-except error handling, output clean code only.`;
      const userPrompt = `Write a function connecting to PostgreSQL to fetch latest 10 users.`;

      const optTok = Math.round((systemPrompt.split(/\s+/).length + userPrompt.split(/\s+/).length) * 1.35);
      const savings = Math.max(10, Math.round(((origTok - optTok) / origTok) * 100));

      setOptimizedOutput({
        systemPrompt,
        userPrompt,
        originalTokens: origTok,
        optimizedTokens: optTok,
        savingsPct: savings,
      });
      setIsOptimizing(false);
    }, 400);
  };

  const handleCopy = (text: string, type: 'sys' | 'usr') => {
    navigator.clipboard.writeText(text);
    if (type === 'sys') {
      setCopiedSystem(true);
      setTimeout(() => setCopiedSystem(false), 2000);
    } else {
      setCopiedUser(true);
      setTimeout(() => setCopiedUser(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#293040]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsPromptOptimizerOpen(false)}
      id="prompt-optimizer-backdrop"
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-[#D1D5DB] my-auto text-[#141b2b]"
        onClick={(e) => e.stopPropagation()}
        id="prompt-optimizer-container"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#e9edff] flex items-center justify-between bg-[#f9f9ff]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#8B5CF6] text-white flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-[#141b2b]">Prompt Token Optimizer</h2>
              <p className="text-xs text-[#464554]">
                Convert verbose instructions into cost-effective System / User prompt architectures.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsPromptOptimizerOpen(false)}
            className="p-1.5 rounded-full text-[#767586] hover:bg-[#e1e8fd]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
              Original Prompt
            </label>
            <textarea
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              rows={4}
              placeholder="Paste your prompt here..."
              className="w-full text-xs font-mono p-3 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-[#141b2b] focus:outline-none focus:border-[#8B5CF6]"
            />
          </div>

          <button
            onClick={handleOptimize}
            disabled={isOptimizing || !inputPrompt.trim()}
            className="w-full py-2.5 bg-[#8B5CF6] hover:bg-[#7c4de8] text-white font-semibold text-xs rounded-lg shadow-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            id="run-optimization-btn"
          >
            {isOptimizing ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{isOptimizing ? 'Analyzing & Compressing...' : 'Optimize & Calculate Token Savings'}</span>
          </button>

          {/* Results */}
          {optimizedOutput && (
            <div className="space-y-4 pt-2 border-t border-[#e9edff]">
              {/* Token Savings Metric Badge */}
              <div className="bg-[#10B981]/10 border border-[#10B981]/30 p-3.5 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-6">
                  <div>
                    <span className="text-[#464554] block">Before</span>
                    <span className="font-bold text-[#EF4444] text-sm">{optimizedOutput.originalTokens} tokens</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#767586]" />
                  <div>
                    <span className="text-[#464554] block">After</span>
                    <span className="font-bold text-[#10B981] text-sm">{optimizedOutput.optimizedTokens} tokens</span>
                  </div>
                </div>

                <span className="px-2.5 py-1 bg-[#10B981] text-white font-bold rounded-lg shadow-2xs">
                  {optimizedOutput.savingsPct}% Token Reduction
                </span>
              </div>

              {/* System and User prompt blocks */}
              <div className="space-y-3">
                {/* System block */}
                <div className="border border-[#D1D5DB] rounded-lg overflow-hidden">
                  <div className="bg-[#f1f3ff] px-3 py-1.5 flex items-center justify-between text-xs font-semibold text-[#4648d4]">
                    <span>System Prompt (Persistent)</span>
                    <button
                      onClick={() => handleCopy(optimizedOutput.systemPrompt, 'sys')}
                      className="text-[#4648d4] hover:text-[#141b2b] flex items-center gap-1 text-[11px]"
                    >
                      {copiedSystem ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedSystem ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="p-3 bg-[#293040] text-[#edf0ff] font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                    {optimizedOutput.systemPrompt}
                  </div>
                </div>

                {/* User block */}
                <div className="border border-[#D1D5DB] rounded-lg overflow-hidden">
                  <div className="bg-[#f1f3ff] px-3 py-1.5 flex items-center justify-between text-xs font-semibold text-[#3B82F6]">
                    <span>User Prompt (Dynamic)</span>
                    <button
                      onClick={() => handleCopy(optimizedOutput.userPrompt, 'usr')}
                      className="text-[#3B82F6] hover:text-[#141b2b] flex items-center gap-1 text-[11px]"
                    >
                      {copiedUser ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedUser ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="p-3 bg-[#293040] text-[#edf0ff] font-mono text-xs overflow-x-auto whitespace-pre-wrap">
                    {optimizedOutput.userPrompt}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
