import React, { useState } from 'react';
import { X, Sparkles, Wand2, ArrowRight, Check, RefreshCw, BookOpen, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Category, Difficulty, Insight } from '../../types';

export const AiInsightGeneratorModal: React.FC = () => {
  const { isAiGeneratorOpen, setIsAiGeneratorOpen, addGeneratedInsight, user } = useApp();

  const [topicPrompt, setTopicPrompt] = useState('LangGraph multi-agent routing with token budgets');
  const [category, setCategory] = useState<Category>('prompt');
  const [difficulty, setDifficulty] = useState<Difficulty>('intermediate');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isAiGeneratorOpen) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulating deep generation or Gemini synthesis formatted into the exact Insight schema
    setTimeout(() => {
      const topic = topicPrompt.trim() || 'Modern LLM Context Compression';
      const newInsight: Insight = {
        id: `custom-insight-${Date.now()}`,
        title: `Mastering ${topic}`,
        slug: `mastering-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        category,
        categoryLabel: category === 'prompt' ? 'Prompt Architecture' : category === 'token' ? 'Cost & Tokens' : 'Practical Workflow',
        difficulty,
        difficultyLabel: difficulty.charAt(0).toUpperCase() + difficulty.slice(1),
        readTime: '5 min read',
        summary: `A production-ready technique for implementing ${topic} effectively with minimal token overhead and deterministic structured outputs.`,
        problem: `When building with ${topic}, naive single-pass prompts often lead to context overflow, hallucinations in routing tables, and redundant round-trips.`,
        solution: `Implement a state-guarded coordinator schema that partitions state updates into discrete sub-graphs with tight negative boundary rules.`,
        beforeCodeLabel: 'Naive Implementation',
        beforeCode: `// Unconstrained agent state
const agent = createReactAgent({
  llm: model,
  tools: [searchTool, dbTool, codeTool],
  prompt: "You are an agent. Solve this: " + userInput
});`,
        afterCodeLabel: 'State-Guarded Schema',
        afterCode: `// Schema-constrained router
const workflow = new StateGraph({
  channels: { route: "string", tokenBudget: "int" }
})
.addNode("router", async (state) => ({ route: "specialist_db" }))
.addEdge("router", "specialist_db");`,
        tryItChecklist: [
          `Define explicit state keys for your ${topic} workflow.`,
          'Set a hard ceiling on tool execution loop depth (max 3 iterations).',
          'Benchmark prompt latency and token usage on 10 edge cases.'
        ],
        tags: [topic, 'Generated Insight', 'Advanced', 'Architecture'],
        targetAudience: [user.userType],
        publishedDate: new Date().toISOString().split('T')[0],
        author: 'AI Synthesis Engine',
        readCount: 1,
        bookmarkCount: 0,
        viewsCount: 42,
        isRead: false,
        isBookmarked: false,
        featuredSize: 'normal',
      };

      addGeneratedInsight(newInsight);
      setIsGenerating(false);
      setIsAiGeneratorOpen(false);
    }, 800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#293040]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsAiGeneratorOpen(false)}
      id="ai-generator-backdrop"
    >
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-[#D1D5DB] my-auto text-[#141b2b]"
        onClick={(e) => e.stopPropagation()}
        id="ai-generator-container"
      >
        {/* Header */}
        <div className="p-6 border-b border-[#e9edff] flex items-center justify-between bg-[#f9f9ff]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#4648d4] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-[#141b2b]">AI Insight Synthesis</h2>
              <p className="text-xs text-[#464554]">
                Generate an actionable, structured insight card on any custom topic or stack.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAiGeneratorOpen(false)}
            className="p-1.5 rounded-full text-[#767586] hover:bg-[#e1e8fd]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
              Topic, Stack, or Problem Area
            </label>
            <input
              type="text"
              value={topicPrompt}
              onChange={(e) => setTopicPrompt(e.target.value)}
              placeholder="e.g. Next.js 15 Server Actions, LangChain RAG, Few-Shot Classification..."
              className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              id="ai-topic-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              >
                <option value="prompt">Prompt Engineering</option>
                <option value="token">Token Optimization</option>
                <option value="usecase">Use Case</option>
                <option value="news">Model Updates</option>
                <option value="tool">Tool Spotlight</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141b2b] uppercase tracking-wider mb-1.5">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full px-3.5 py-2.5 bg-[#f9f9ff] border border-[#D1D5DB] rounded-lg text-sm text-[#141b2b] focus:outline-none focus:border-[#4648d4]"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div className="p-3 bg-[#e9edff] rounded-lg text-xs text-[#464554] space-y-1">
            <span className="font-semibold text-[#4648d4] block">What this generates:</span>
            <p>• Root problem breakdown & strategic solution</p>
            <p>• Before vs After code comparison in JetBrains Mono</p>
            <p>• Actionable checklist & live token calculator</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#e9edff] bg-[#f9f9ff] flex items-center justify-end gap-3">
          <button
            onClick={() => setIsAiGeneratorOpen(false)}
            className="px-4 py-2 text-xs font-semibold text-[#464554] hover:text-[#141b2b]"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !topicPrompt.trim()}
            className="px-6 py-2.5 bg-[#4648d4] hover:bg-[#383ab5] text-white rounded-lg text-xs font-semibold shadow-md flex items-center gap-2 transition-all disabled:opacity-50"
            id="synthesize-insight-submit-btn"
          >
            {isGenerating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>{isGenerating ? 'Synthesizing Insight...' : 'Synthesize Insight'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
