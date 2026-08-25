import React from 'react';
import { ArrowRight, Sparkles, Code, Coins, Wrench, Shield, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const LandingHero: React.FC = () => {
  const { setIsOnboardingOpen, setCurrentTab, insights, setActiveInsightModal } = useApp();

  const previewPromptInsight = insights.find(i => i.id === 'insight-4') || insights[0];
  const previewTokenInsight = insights.find(i => i.id === 'insight-1') || insights[1];
  const previewUsecaseInsight = insights.find(i => i.id === 'insight-3') || insights[2];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-10 md:py-16 px-4 max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e1e8fd] text-[#4648d4] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Daily LLM Intelligence</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#141b2b] leading-[1.15]">
          Master AI, One Insight at a Time
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-[#464554] max-w-2xl mx-auto leading-relaxed">
          Elevate your LLM workflow with 3–5 curated, actionable insights daily. Designed for students, developers, and tech enthusiasts.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setIsOnboardingOpen(true)}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#4648d4] hover:bg-[#383ab5] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            id="hero-get-started-btn"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCurrentTab('archive')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white hover:bg-[#f1f3ff] text-[#141b2b] border border-[#D1D5DB] font-semibold text-sm transition-all"
            id="hero-view-archive-btn"
          >
            View Archive
          </button>
        </div>
      </section>

      {/* Today's Preview Section */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-[#141b2b]">Today's Preview</h2>
          <p className="text-sm text-[#767586]">A taste of what our community reads daily.</p>
        </div>

        {/* Bento Grid layout matching Mockup 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Large Bento Card (Prompting) */}
          <div
            onClick={() => setActiveInsightModal(previewPromptInsight)}
            className="lg:col-span-2 bg-white rounded-xl border border-[#D1D5DB] p-6 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            id="preview-bento-large"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider bg-[#8B5CF6]/10 text-[#8B5CF6]">
                  <Code className="w-3.5 h-3.5" />
                  <span>Prompting</span>
                </span>
                <span className="text-xs font-medium text-[#464554] bg-[#dce2f7]/60 px-2.5 py-0.5 rounded capitalize">
                  Beginner
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#141b2b] hover:text-[#4648d4] transition-colors mb-2">
                Few-Shot Chain of Thought Dynamics
              </h3>

              <p className="text-sm text-[#464554] leading-relaxed mb-5">
                Discover how interpolating reasoning steps within your few-shot examples significantly reduces hallucination rates in complex math queries compared to zero-shot CoT alone.
              </p>

              {/* Code preview block */}
              <div className="bg-[#F9FAFB] rounded-lg p-4 border border-[#D1D5DB] font-mono text-xs text-[#141b2b] space-y-2 mb-6 overflow-x-auto">
                <div>
                  <span className="text-[#4648d4] font-semibold">System:</span> "Follow this format: Q -&gt; R -&gt; A"
                </div>
                <div>
                  <span className="text-[#3B82F6] font-semibold">User:</span> "Solve 24x + 12 = 84"
                </div>
                <div>
                  <span className="text-[#10B981] font-semibold">Assistant:</span> "Q: 24x + 12 = 84. R: Subtract 12 from both sides to get 24x = 72. Divide by 24 to get x = 3. A: x = 3"
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#e9edff] text-xs text-[#767586]">
              <span>4 min read</span>
              <span className="text-xs font-semibold text-[#4648d4] flex items-center">
                Read Full Insight <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </span>
            </div>
          </div>

          {/* Right Column Stack (2 Smaller Bento Cards) */}
          <div className="space-y-6 flex flex-col justify-between">
            {/* Card 1: Token Efficiency */}
            <div
              onClick={() => setActiveInsightModal(previewTokenInsight)}
              className="bg-white rounded-xl border border-[#D1D5DB] p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex-1 flex flex-col justify-between"
              id="preview-bento-token"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#10B981]/10 text-[#006c49]">
                    <Coins className="w-3.5 h-3.5" />
                    <span>Tokens</span>
                  </span>
                  <span className="text-xs font-medium text-[#464554] bg-[#dce2f7]/60 px-2 py-0.5 rounded capitalize">
                    Intermediate
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#141b2b] hover:text-[#4648d4] transition-colors mb-2">
                  Save 40% Tokens with System Prompt Consolidation
                </h4>

                <p className="text-xs text-[#464554] leading-relaxed line-clamp-3 mb-4">
                  Discover a simple framing technique that forces the LLM to output concise, structured data without sacrificing reasoning quality.
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#e9edff] text-xs text-[#767586]">
                <span>4 min read</span>
                <span className="text-xs font-semibold text-[#4648d4] flex items-center">
                  Read <ArrowRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </div>

            {/* Card 2: Use Case */}
            <div
              onClick={() => setActiveInsightModal(previewUsecaseInsight)}
              className="bg-white rounded-xl border border-[#D1D5DB] p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex-1 flex flex-col justify-between"
              id="preview-bento-usecase"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold uppercase tracking-wider bg-[#F59E0B]/10 text-[#b45309]">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Use Case</span>
                  </span>
                  <span className="text-xs font-medium text-[#464554] bg-[#dce2f7]/60 px-2 py-0.5 rounded capitalize">
                    Intermediate
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#141b2b] hover:text-[#4648d4] transition-colors mb-2">
                  Turn Meeting Notes into Action Items
                </h4>

                <p className="text-xs text-[#464554] leading-relaxed line-clamp-3 mb-4">
                  A robust workflow utilizing few-shot prompting to accurately extract decisions, assignees, and deadlines from messy, unstructured transcripts.
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#e9edff] text-xs text-[#767586]">
                <span>5 min read</span>
                <span className="text-xs font-semibold text-[#4648d4] flex items-center">
                  Read <ArrowRight className="w-3 h-3 ml-0.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
