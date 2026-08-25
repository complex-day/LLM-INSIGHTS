import React, { useState } from 'react';
import {
  X,
  Bookmark,
  AlertTriangle,
  CheckCircle,
  Code2,
  Wrench,
  Check,
  Copy,
  Sparkles,
  Share2,
  ArrowRight,
  Flame,
  CheckCheck,
} from 'lucide-react';
import { Insight } from '../../types';
import { useApp } from '../../context/AppContext';

interface InsightDetailModalProps {
  insight: Insight;
  onClose: () => void;
}

export const InsightDetailModal: React.FC<InsightDetailModalProps> = ({ insight, onClose }) => {
  const { markAsRead, toggleBookmark } = useApp();
  const [copiedBefore, setCopiedBefore] = useState(false);
  const [copiedAfter, setCopiedAfter] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [customTestInput, setCustomTestInput] = useState('');
  const [simulatorOutput, setSimulatorOutput] = useState<{
    originalTokens: number;
    optimizedTokens: number;
    savingsPercent: number;
    optimizedPrompt: string;
  } | null>(null);

  const handleCopy = (text: string, type: 'before' | 'after') => {
    navigator.clipboard.writeText(text);
    if (type === 'before') {
      setCopiedBefore(true);
      setTimeout(() => setCopiedBefore(false), 2000);
    } else {
      setCopiedAfter(true);
      setTimeout(() => setCopiedAfter(false), 2000);
    }
  };

  const toggleCheckStep = (index: number) => {
    setCheckedSteps(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleRunSimulator = () => {
    const text = customTestInput.trim() || insight.beforeCode || insight.problem;
    const wordCount = text.split(/\s+/).length;
    const estOriginalTokens = Math.round(wordCount * 1.35);
    const estOptimizedTokens = Math.round(estOriginalTokens * 0.58);
    const savings = Math.round(((estOriginalTokens - estOptimizedTokens) / estOriginalTokens) * 100);

    setSimulatorOutput({
      originalTokens: estOriginalTokens,
      optimizedTokens: estOptimizedTokens,
      savingsPercent: savings,
      optimizedPrompt: `System: Apply concise, schema-anchored formatting.\n\nUser: ${text.slice(0, 120)}...`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#293040]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      id="insight-modal-backdrop"
    >
      <div
        className="bg-white w-full max-w-3xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] border border-[#c7c4d7]/60 my-auto text-[#141b2b]"
        onClick={(e) => e.stopPropagation()}
        id={`insight-modal-container-${insight.id}`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between p-5 sm:p-6 border-b border-[#c7c4d7]/40 bg-[#f9f9ff] sticky top-0 z-20">
          <div className="space-y-2 pr-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold bg-[#10B981]/10 text-[#006c49]">
                <span>{insight.categoryLabel || insight.category}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold bg-[#F59E0B]/10 text-[#b45309]">
                <span>{insight.difficultyLabel || insight.difficulty}</span>
              </span>
              <span className="text-xs text-[#767586] bg-[#e1e8fd] px-2 py-0.5 rounded">
                {insight.readTime}
              </span>
            </div>
            <h2 className="font-bold text-xl sm:text-2xl text-[#141b2b] leading-tight">
              {insight.title}
            </h2>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => toggleBookmark(insight.id)}
              aria-label="Bookmark this insight"
              className={`p-2 rounded-full transition-colors ${
                insight.isBookmarked
                  ? 'text-[#4648d4] bg-[#e1e8fd]'
                  : 'text-[#464554] hover:bg-[#e1e8fd]'
              }`}
              id="modal-bookmark-btn"
            >
              <Bookmark className={`w-5 h-5 ${insight.isBookmarked ? 'fill-[#4648d4]' : ''}`} />
            </button>

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-full text-[#464554] hover:text-[#141b2b] hover:bg-[#e1e8fd] transition-colors"
              id="modal-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-7 text-[#141b2b]">
          {/* The Problem Section */}
          <section className="space-y-2.5">
            <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 text-[#141b2b]">
              <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
              <span>The Problem</span>
            </h3>
            <p className="text-sm sm:text-base text-[#464554] leading-relaxed">
              {insight.problem}
            </p>
          </section>

          {/* The Solution Section */}
          <section className="space-y-2.5">
            <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 text-[#141b2b]">
              <CheckCircle className="w-5 h-5 text-[#10B981]" />
              <span>The Solution</span>
            </h3>
            <p className="text-sm sm:text-base text-[#464554] leading-relaxed">
              {insight.solution}
            </p>
          </section>

          {/* Prompt Architecture Code Comparison */}
          {(insight.beforeCode || insight.afterCode) && (
            <section className="space-y-3">
              <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 text-[#141b2b]">
                <Code2 className="w-5 h-5 text-[#3B82F6]" />
                <span>Prompt Architecture</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Before Block */}
                {insight.beforeCode && (
                  <div className="border border-[#D1D5DB] rounded-lg overflow-hidden bg-white shadow-2xs">
                    <div className="bg-[#f1f3ff] px-3.5 py-2 border-b border-[#D1D5DB] flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#464554]">
                        {insight.beforeCodeLabel || 'Before (Inefficient)'}
                      </span>
                      <button
                        onClick={() => handleCopy(insight.beforeCode!, 'before')}
                        className="text-xs text-[#767586] hover:text-[#141b2b] flex items-center gap-1"
                        title="Copy code"
                      >
                        {copiedBefore ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedBefore ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="p-4 bg-[#293040] text-[#edf0ff] font-mono text-xs leading-relaxed overflow-x-auto">
                      <pre><code>{insight.beforeCode}</code></pre>
                    </div>
                  </div>
                )}

                {/* After Block */}
                {insight.afterCode && (
                  <div className="border border-[#10B981]/40 rounded-lg overflow-hidden bg-white shadow-2xs">
                    <div className="bg-[#10B981]/10 px-3.5 py-2 border-b border-[#10B981]/30 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#006c49] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-[#10B981]" />
                        <span>{insight.afterCodeLabel || 'After (Optimized)'}</span>
                      </span>
                      <button
                        onClick={() => handleCopy(insight.afterCode!, 'after')}
                        className="text-xs text-[#006c49] hover:text-[#002113] flex items-center gap-1"
                        title="Copy code"
                      >
                        {copiedAfter ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedAfter ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <div className="p-4 bg-[#293040] text-[#edf0ff] font-mono text-xs leading-relaxed overflow-x-auto">
                      <pre><code>{insight.afterCode}</code></pre>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Try It Yourself Actionable Checklist */}
          {insight.tryItChecklist && insight.tryItChecklist.length > 0 && (
            <section className="bg-[#f1f3ff] p-4 sm:p-5 rounded-lg border border-[#c7c4d7]/60 space-y-3">
              <h4 className="font-semibold text-sm sm:text-base text-[#141b2b] flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#4648d4]" />
                <span>Try It Yourself</span>
              </h4>
              <ul className="space-y-2.5 text-sm text-[#464554]">
                {insight.tryItChecklist.map((item, idx) => {
                  const isChecked = !!checkedSteps[idx];
                  return (
                    <li
                      key={idx}
                      onClick={() => toggleCheckStep(idx)}
                      className="flex items-start gap-2.5 cursor-pointer select-none group"
                    >
                      <div
                        className={`w-4 h-4 rounded border mt-0.5 flex items-center justify-center transition-colors shrink-0 ${
                          isChecked
                            ? 'bg-[#4648d4] border-[#4648d4] text-white'
                            : 'border-[#767586] group-hover:border-[#4648d4] bg-white'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className={`leading-snug ${isChecked ? 'line-through text-[#767586]' : 'text-[#141b2b]'}`}>
                        {item}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Interactive Live Simulator Mini-Workbench */}
          <section className="bg-white p-4 sm:p-5 rounded-lg border border-[#D1D5DB] space-y-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm sm:text-base text-[#141b2b] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                <span>Token Efficiency Calculator</span>
              </h4>
              <button
                onClick={handleRunSimulator}
                className="text-xs px-2.5 py-1 bg-[#8B5CF6] text-white rounded font-medium hover:bg-[#7c4de8] transition-colors"
                id="calculate-tokens-btn"
              >
                Calculate Savings
              </button>
            </div>

            <textarea
              value={customTestInput}
              onChange={(e) => setCustomTestInput(e.target.value)}
              placeholder="Paste your prompt to simulate token savings with this technique..."
              rows={2}
              className="w-full text-xs font-mono bg-[#f9f9ff] border border-[#D1D5DB] rounded-md p-2.5 text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              id="token-calculator-input"
            />

            {simulatorOutput && (
              <div className="bg-[#e9edff] p-3 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[#464554] block">Before:</span>
                    <span className="font-bold text-[#EF4444]">{simulatorOutput.originalTokens} tokens</span>
                  </div>
                  <div>
                    <span className="text-[#464554] block">After:</span>
                    <span className="font-bold text-[#10B981]">{simulatorOutput.optimizedTokens} tokens</span>
                  </div>
                  <div>
                    <span className="text-[#464554] block">Reduction:</span>
                    <span className="font-bold text-[#4648d4]">~{simulatorOutput.savingsPercent}% saved</span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {insight.tags.map(t => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-full bg-[#e1e8fd] text-[#4648d4] font-medium"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#c7c4d7]/40 bg-[#f9f9ff] flex items-center justify-between sticky bottom-0 z-20">
          <div className="flex items-center gap-2 text-xs text-[#767586]">
            <span>Author: {insight.author}</span>
          </div>

          <button
            onClick={() => {
              markAsRead(insight.id);
            }}
            className={`font-medium text-sm py-2 px-6 rounded-lg shadow-sm transition-all flex items-center gap-2 ${
              insight.isRead
                ? 'bg-[#10B981] text-white hover:bg-[#00885d]'
                : 'bg-[#4648d4] hover:bg-[#383ab5] text-white'
            }`}
            id="mark-as-read-btn"
          >
            {insight.isRead ? (
              <>
                <CheckCheck className="w-4 h-4" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Mark as Read</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
