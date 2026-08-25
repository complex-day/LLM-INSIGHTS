import { Insight } from '../types';

export const INITIAL_INSIGHTS: Insight[] = [
  {
    id: 'insight-1',
    title: 'Save 40% Tokens with System Prompt Consolidation',
    slug: 'save-40-percent-tokens-system-prompt-consolidation',
    category: 'token',
    categoryLabel: 'Cost Optimization',
    difficulty: 'intermediate',
    difficultyLabel: 'Intermediate',
    readTime: '4 min read',
    summary: 'Discover a simple framing technique that forces the LLM to output concise, structured data without sacrificing reasoning quality. We test this across GPT-4 and Claude 3.5.',
    problem: 'Many developers repeat context instructions in every single user prompt within a session. This redundant text consumes significant input tokens over long conversations, increasing costs and potentially distracting the LLM from the actual task at hand.',
    solution: 'Move all persistent instructions, persona definitions, and output formatting rules into the foundational System Prompt. Reserve the User Prompt exclusively for new data, questions, or specific tasks. This drastically reduces per-message overhead.',
    beforeCodeLabel: 'Before (Inefficient)',
    beforeCode: `User: You are a helpful Python 
coding assistant. Always format 
your code using PEP8 standards.
Please write a function to 
calculate the Fibonacci sequence.`,
    afterCodeLabel: 'After (Optimized)',
    afterCode: `System: You are a Python assistant. 
Follow PEP8 standards.

User: Write a function to 
calculate Fibonacci.`,
    tryItChecklist: [
      "Review your application's current prompt templates.",
      "Identify sentences that appear in every user request.",
      "Extract those sentences and append them to your system instructions.",
      "Measure the token usage difference on your next 10 API calls."
    ],
    tags: ['Cost Optimization', 'Prompt Architecture', 'Tokens', 'Best Practices'],
    targetAudience: ['developer', 'student'],
    publishedDate: '2026-08-25',
    author: 'LLM Mastery Team',
    readCount: 1240,
    bookmarkCount: 432,
    viewsCount: 1200,
    featuredSize: 'normal',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'insight-2',
    title: "Claude 3.5 Sonnet: What's Actually New",
    slug: 'claude-35-sonnet-whats-actually-new',
    category: 'news',
    categoryLabel: 'News',
    difficulty: 'all',
    difficultyLabel: 'All Levels',
    readTime: '7 min read',
    summary: "Anthropic just dropped a major update. We break down the real-world implications of the new artifact system, improved coding capabilities, and why benchmarks don't tell the whole story.",
    problem: 'Benchmarks often highlight synthetic score gains, leaving practitioners guessing which features actually change developer workflows and production system reliability.',
    solution: 'Claude 3.5 Sonnet brings 200K token context with ultra-fast latency, high visual comprehension for architecture diagrams, and native live Artifacts rendering for interactive React and SVG generation.',
    beforeCodeLabel: 'Standard Text Output',
    beforeCode: `// Model returns inline code blocks
// User must copy, paste, and run locally
function calculateTax(income) {
  return income * 0.25;
}`,
    afterCodeLabel: 'Live Artifact Rendering',
    afterCode: `<antArtifact identifier="tax-calc" type="application/vnd.ant.react" title="Tax Calculator">
  export default function App() {
    const [income, setIncome] = useState(75000);
    return <InteractiveCalculator income={income} />;
  }
</antArtifact>`,
    tryItChecklist: [
      'Enable Artifacts mode in your workbench.',
      'Prompt Claude with a full SVG flow diagram or React component request.',
      'Benchmark speed improvements on 50k+ token codebases vs Opus.'
    ],
    tags: ['Anthropic', 'Claude 3.5', 'Artifacts', 'Frontier Models', 'News'],
    targetAudience: ['developer', 'student', 'general'],
    publishedDate: '2026-08-25',
    author: 'Elena Rostova, AI Research Lead',
    readCount: 3410,
    bookmarkCount: 890,
    viewsCount: 3800,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    featuredSize: 'wide',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'insight-3',
    title: 'Turn Meeting Notes into Action Items',
    slug: 'turn-meeting-notes-into-action-items',
    category: 'usecase',
    categoryLabel: 'Use Case',
    difficulty: 'intermediate',
    difficultyLabel: 'Intermediate',
    readTime: '5 min read',
    summary: 'A robust workflow utilizing few-shot prompting to accurately extract decisions, assignees, and deadlines from messy, unstructured transcriptions.',
    problem: 'Raw meeting transcripts are full of filler words, false starts, and ambiguous assignments that cause standard summarize prompts to hallucinate missed action items.',
    solution: 'Implement an Anchor-Extract schema with 2 few-shot examples that parse speaker intent into deterministic JSON with exact timestamps, assignee names, and priority ratings.',
    beforeCodeLabel: 'Vague Extraction Prompt',
    beforeCode: `User: Here are the meeting notes. Summarize what everyone needs to do:
"So Alex said maybe he'd fix the login bug by Thursday, but Sarah thought David should check the DB first."`,
    afterCodeLabel: 'Anchor-Extract Structured Schema',
    afterCode: `System: Extract actions into JSON: [{"task": str, "owner": str, "deadline": str, "confidence": float}]
Examples:
Input: "Alex said he'd handle bug by Fri" -> [{"task": "Fix bug", "owner": "Alex", "deadline": "Friday", "confidence": 0.95}]

User: Process: "Alex said maybe he'd fix login bug by Thursday, Sarah suggested David inspect DB."`,
    tryItChecklist: [
      'Copy the Anchor-Extract JSON schema into your notes parser.',
      'Provide 2 clear positive examples and 1 ambiguous example.',
      'Enforce JSON schema validation mode on your API call.'
    ],
    tags: ['Productivity', 'JSON Extraction', 'Few-Shot', 'Meeting Notes', 'Workflows'],
    targetAudience: ['general', 'developer', 'student'],
    publishedDate: '2026-08-25',
    author: 'Marcus Vance, Productivity Architect',
    readCount: 1890,
    bookmarkCount: 612,
    viewsCount: 2100,
    featuredSize: 'normal',
    isRead: true,
    isBookmarked: true,
  },
  {
    id: 'insight-4',
    title: 'Few-Shot Chain of Thought Dynamics',
    slug: 'few-shot-chain-of-thought-dynamics',
    category: 'prompt',
    categoryLabel: 'Prompting',
    difficulty: 'beginner',
    difficultyLabel: 'Beginner',
    readTime: '4 min read',
    summary: 'Discover how interpolating reasoning steps within your few-shot examples significantly reduces hallucination rates in complex math queries compared to zero-shot CoT alone.',
    problem: 'Zero-shot "Think step by step" often leads to rationalization traps where the model generates plausible-sounding incorrect math derivations.',
    solution: 'Structure few-shot examples using the strict "Q -> R -> A" (Question -> Stepwise Reasoning -> Final Answer) format to enforce formal deductive paths.',
    systemPromptSnippet: 'Follow this format: Q -> R -> A',
    userPromptSnippet: 'Solve 24x + 12 = 84',
    assistantPromptSnippet: 'Q: 24x + 12 = 84. R: Subtract 12 from both sides to get 24x = 72. Divide by 24 to get x = 3. A: x = 3',
    beforeCodeLabel: 'Zero-Shot CoT',
    beforeCode: `User: If a train leaves Chicago at 60mph and another leaves at 80mph 200 miles apart, when do they meet? Think step by step.`,
    afterCodeLabel: 'Q -> R -> A Pattern',
    afterCode: `System: Provide solutions using explicit notation:
Q: [Question]
R: [Step-by-step arithmetic without assumptions]
A: [Final numerical value]

User: Train A at 60mph and Train B at 80mph start 200 miles apart towards each other. When do they meet?`,
    tryItChecklist: [
      'Format your system prompt with the Q -> R -> A constraint.',
      'Add 2 worked examples demonstrating fractional simplification.',
      'Check output accuracy on 5 multi-step logic riddles.'
    ],
    tags: ['Chain of Thought', 'Reasoning', 'Math', 'Prompt Engineering'],
    targetAudience: ['student', 'developer'],
    publishedDate: '2026-08-24',
    author: 'Dr. Aris Thorne',
    readCount: 2200,
    bookmarkCount: 750,
    viewsCount: 2500,
    featuredSize: 'large',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'insight-5',
    title: 'JSON Schema Minification & Token Stripping',
    slug: 'json-schema-minification-token-stripping',
    category: 'token',
    categoryLabel: 'Token Efficiency',
    difficulty: 'beginner',
    difficultyLabel: 'Beginner',
    readTime: '3 min read',
    summary: 'Shave off 20% to 35% of your input tokens by standardizing JSON schemas, removing descriptive redundancy, and stripping whitespace before API calls.',
    problem: 'Large standard JSON schemas with verbose descriptions and indentations waste hundreds of tokens per function call payload.',
    solution: 'Minify whitespace and use concise single-letter or abbreviated field definitions in tools definitions without sacrificing LLM parse accuracy.',
    beforeCodeLabel: 'Verbose Indented Schema (210 tokens)',
    beforeCode: `{
  "type": "object",
  "properties": {
    "user_identification_number": {
      "type": "string",
      "description": "The unique numerical identifier for the requested registered user"
    }
  }
}`,
    afterCodeLabel: 'Minified Schema (48 tokens)',
    afterCode: `{"type":"object","properties":{"userId":{"type":"string"}},"required":["userId"]}`,
    tryItChecklist: [
      'Minify schema JSON objects before passing to API parameters.',
      'Replace overly verbose property descriptions with concise type cues.',
      'Benchmark savings on high-volume production endpoints.'
    ],
    tags: ['JSON', 'Token Savings', 'Cost Reduction', 'Optimization'],
    targetAudience: ['developer'],
    publishedDate: '2026-08-24',
    author: 'LLM Mastery Team',
    readCount: 1450,
    bookmarkCount: 520,
    viewsCount: 1600,
    featuredSize: 'normal',
    isRead: false,
    isBookmarked: true,
  },
  {
    id: 'insight-6',
    title: 'Automated Code Review System Prompts',
    slug: 'automated-code-review-system-prompts',
    category: 'usecase',
    categoryLabel: 'Use Case',
    difficulty: 'advanced',
    difficultyLabel: 'Advanced',
    readTime: '6 min read',
    summary: 'Structuring specialized system prompts for pull request analysis to catch subtle security vulnerabilities and concurrency bugs without hallucinatory noise.',
    problem: 'General LLM code reviewers flood pull requests with nitpicks and false positives about code style instead of critical logic and security flaws.',
    solution: 'Use a tri-stage prompt that restricts review exclusively to OWASP Top 10 vulnerabilities, resource leaks, and edge-case boundary failures.',
    beforeCodeLabel: 'Generic Review Prompt',
    beforeCode: `User: Review this PR diff and tell me if anything is wrong.
[diff content]`,
    afterCodeLabel: 'Specialized Security & Logic Rubric',
    afterCode: `System: You are an AppSec Code Reviewer. ONLY report issues in these categories:
1. SQL Injection / Unsanitized queries
2. Race conditions & Unhandled Promise rejections
3. Memory / connection pool leaks
Do NOT comment on formatting, variable naming, or comments.`,
    tryItChecklist: [
      'Set strict negative constraints in the reviewer system prompt.',
      'Require line-number anchored diff citations for every flagged issue.',
      'Test with a known SQL injection snippet to verify true positive detection.'
    ],
    tags: ['Code Review', 'Security', 'DevOps', 'GitHub Actions'],
    targetAudience: ['developer'],
    publishedDate: '2026-08-23',
    author: 'Siddharth Rao, Staff Security Engineer',
    readCount: 2980,
    bookmarkCount: 1040,
    viewsCount: 3200,
    featuredSize: 'normal',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'insight-7',
    title: 'GPT-4 Turbo Vision Capabilities Unpacked',
    slug: 'gpt-4-turbo-vision-capabilities-unpacked',
    category: 'tool',
    categoryLabel: 'Model Updates',
    difficulty: 'intermediate',
    difficultyLabel: 'Intermediate',
    readTime: '8 min read',
    summary: 'An in-depth look at new multi-modal vision features. Discover how to process architectural diagrams, UI mockups, and handwritten notes using the latest vision API endpoints.',
    problem: 'Developers struggle with token explosion and resolution downsampling when sending high-res UI screenshots to multimodal models.',
    solution: 'Understand the high-detail vs low-detail tile calculation algorithm (512x512 tiles @ 170 tokens each) to optimize image crops and maximize OCR precision.',
    beforeCodeLabel: 'Unbounded High-Res Image (1200+ tokens)',
    beforeCode: `// Passing uncompressed 4K image directly
const response = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: [{ type: "image_url", image_url: { url: raw4kImageUrl, detail: "high" } }] }]
});`,
    afterCodeLabel: 'Targeted Crop & Resolution Scaling (340 tokens)',
    afterCode: `// Pre-crop relevant component bounding box & set detail
const response = await openai.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: [{ type: "image_url", image_url: { url: croppedComponentUrl, detail: "low" } }] }]
});`,
    tryItChecklist: [
      'Check image aspect ratio before dispatching vision requests.',
      'Select detail: "low" for icon/layout recognition, "high" only for small text.',
      'Pre-process diagram crops on client canvas to eliminate empty padding.'
    ],
    tags: ['Vision', 'Multimodal', 'GPT-4', 'Image Processing', 'Tools'],
    targetAudience: ['developer', 'student'],
    publishedDate: '2026-08-22',
    author: 'LLM Mastery Team',
    readCount: 2150,
    bookmarkCount: 680,
    viewsCount: 2400,
    featuredSize: 'normal',
    isRead: false,
    isBookmarked: false,
  },
  {
    id: 'insight-8',
    title: 'Mitigating Bias and Drift in RAG Systems',
    slug: 'mitigating-bias-in-rag-systems',
    category: 'usecase',
    categoryLabel: 'AI Ethics',
    difficulty: 'intermediate',
    difficultyLabel: 'Intermediate',
    readTime: '5 min read',
    summary: 'Strategies for ensuring your vector retrieval corpus does not amplify historical prejudices or outdated corporate knowledge in generation.',
    problem: 'Retrieval Augmented Generation often retrieves the top-K cosine similarity matches, which can over-represent biased legacy documents over verified current policies.',
    solution: 'Apply Hybrid Dense+Sparse Search with Reciprocal Rank Fusion (RRF) paired with metadata freshness boosts and explicit constitutional guardrails.',
    beforeCodeLabel: 'Pure Dense Cosine Search',
    beforeCode: `// Dense embedding search alone can favor repetitive outdated documents
const results = await vectorIndex.query({ vector: queryEmbedding, topK: 5 });`,
    afterCodeLabel: 'Hybrid RRF + Temporal Decay Boost',
    afterCode: `// Combine semantic vector + BM25 keyword + recency decay weight
const results = await hybridIndex.search({
  query: textQuery,
  vector: queryEmbedding,
  filter: { status: "verified" },
  decay: { field: "updated_at", scale: "180d" }
});`,
    tryItChecklist: [
      'Implement metadata tagging (date, department, compliance verification) on all chunks.',
      'Test queries on controversial historical policy edge cases.',
      'Configure guardrail prompt to flag conflicting corpus sources.'
    ],
    tags: ['RAG', 'Vector Search', 'AI Ethics', 'Information Retrieval'],
    targetAudience: ['developer', 'general'],
    publishedDate: '2026-08-21',
    author: 'Dr. Clara Thorne',
    readCount: 1620,
    bookmarkCount: 490,
    viewsCount: 1800,
    featuredSize: 'normal',
    isRead: true,
    isBookmarked: false,
  },
  {
    id: 'insight-9',
    title: 'Optimizing Token Usage in RAG Pipelines',
    slug: 'optimizing-token-usage-in-rag-pipelines',
    category: 'token',
    categoryLabel: 'Use Case',
    difficulty: 'advanced',
    difficultyLabel: 'Advanced',
    readTime: '8 min read',
    summary: 'Strategies for condensing retrieved context chunks before sending them to the generation model, saving cost without sacrificing response quality.',
    problem: 'Stuffing 10 full document chunks (500 words each) into prompt context wastes 6,000+ tokens on irrelevant paragraphs.',
    solution: 'Deploy lightweight Contextual Compression and Sentence Window extraction to trim retrieved chunks down to the single most relevant 3-sentence window.',
    beforeCodeLabel: 'Full Chunk Stuffing (5,000 tokens)',
    beforeCode: `Context:
[Chunk 1: 500 words of background intro...]
[Chunk 2: 500 words of unrelated legal boilerplate...]
[Chunk 3: 500 words with actual answer on line 4]`,
    afterCodeLabel: 'Compressed Window Extraction (400 tokens)',
    afterCode: `Context:
- Relevant excerpt [Source A, P.14]: "Production batch size is capped at 50,000 units/day under Q3 guidelines."`,
    tryItChecklist: [
      'Enable cross-encoder re-ranking to filter top-3 most specific sentences.',
      'Measure cost reduction across 100 RAG queries.',
      'Verify answer accuracy score against baseline golden dataset.'
    ],
    tags: ['RAG', 'Token Optimization', 'Cost Saving', 'Advanced'],
    targetAudience: ['developer'],
    publishedDate: '2026-08-20',
    author: 'LLM Mastery Team',
    readCount: 3100,
    bookmarkCount: 1120,
    viewsCount: 3500,
    featuredSize: 'normal',
    isRead: false,
    isBookmarked: false,
  }
];

export const INITIAL_USER: import('../types').User = {
  id: 'usr-default-john',
  name: 'John',
  email: 'john@example.com',
  userType: 'developer',
  interests: ['ChatGPT', 'Claude', 'Prompting', 'Coding', 'Tokens', 'AI Agents'],
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  streakDays: 7,
  lastStreakDate: new Date().toISOString().split('T')[0],
  emailNotifications: true,
  deliveryTime: 'Morning (9 AM)',
  createdAt: '2026-08-01T08:00:00Z',
  hasCompletedOnboarding: true,
};

export const ALL_INTEREST_TOPICS = [
  'ChatGPT',
  'Claude',
  'Gemini',
  'Midjourney',
  'Prompting',
  'AI Agents',
  'Coding',
  'Writing',
  'Image Gen',
  'Video AI',
  'Voice AI',
  'Automation',
  'Fine-Tuning',
  'LangChain',
  'RAG Systems',
  'Token Optimization'
];
