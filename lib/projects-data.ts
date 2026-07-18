export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  techStack: string[];
  techTags: string[];
  result: string;
  isProprietary: boolean;
  repoKeywords: string[];
  liveUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  challenges: string;
  lessonsLearned: string;
  futureImprovements: string;
}

export const projects: Project[] = [
  {
    id: "voiceflow-ivr",
    title: "VoiceFlow IVR",
    shortDescription:
      "An end-to-end voice-driven IVR pipeline that captures spoken input, routes it through a structured call-flow engine, and returns synthesized spoken responses — with an LLM fallback for ambiguous queries.",
    category: "ML / Systems",
    techStack: [
      "Python",
      "Finite State Machines",
      "Speech-to-Text / Text-to-Speech",
      "LLM Fallback Routing",
      "Telecom IVR Architecture",
    ],
    techTags: ["Python", "ML", "NLP", "Systems Design"],
    result: "Improved end-to-end IVR accuracy by 25%",
    isProprietary: true,
    repoKeywords: [],
    overview:
      "Built during the Pulse Telesystems internship, VoiceFlow IVR is an end-to-end voice-driven interactive voice response system. It captures the caller's spoken input, routes it through a structured call-flow engine built from a business-provided flowchart, and returns a synthesized spoken response matched to the caller's query. This project and the Caller Intent Classification Engine (below) were built together during the same internship and are presented as two focused projects — the pipeline/orchestration layer and the ML classification layer — since they demonstrate distinct skill sets: systems/backend design vs. ML modeling.",
    problem:
      "Traditional IVR systems dead-end on ambiguous or short-utterance inputs, leading to frustrated callers and increased support load. Keypad-only navigation is rigid and doesn't handle natural language queries, while existing voice-enabled IVRs lacked graceful fallback mechanisms for low-confidence inputs.",
    solution:
      "Designed a structured call-flow state machine that mirrors the business's actual routing flowchart, handling both natural speech and DTMF keypad input. Integrated an LLM-based fallback layer that steps in on low-confidence or ambiguous turns instead of dead-ending the call. The system was designed to be deployable within a live telecom call-flow, not a demo toy.",
    architecture:
      "The pipeline follows a three-stage architecture: (1) Speech-to-text conversion of the caller's spoken input, (2) Intent classification via the ML engine to determine routing, and (3) A finite state machine that manages call-flow transitions based on the classified intent, with text-to-speech synthesis for the response. When the intent classifier's confidence falls below a tuned threshold, the query is handed off to the LLM fallback layer for natural language processing.",
    features: [
      "Natural speech and DTMF keypad input handling",
      "Structured call-flow state machine built from business flowcharts",
      "LLM-based fallback layer for low-confidence queries",
      "Speech-to-text and text-to-speech integration",
      "Designed for live telecom deployment",
    ],
    challenges:
      "The primary challenge was handling the diversity of real telecom inputs — short utterances, background noise, accented speech, and keypad input — all within a system that needed to respond in real time. Tuning the confidence threshold for the LLM fallback handoff required extensive experimentation to balance accuracy with response latency.",
    lessonsLearned:
      "Building for production telecom environments taught the critical importance of graceful degradation. Rather than optimizing for perfect accuracy, the focus shifted to ensuring no caller ever hits a dead end. The LLM fallback approach proved that hybrid ML + rule-based systems can be more robust than pure ML solutions in constrained, real-time environments.",
    futureImprovements:
      "Integrate real-time caller sentiment analysis to dynamically adjust call-flow routing, add multi-language support for diverse caller bases, and implement A/B testing infrastructure to continuously optimize the confidence threshold and routing logic.",
  },
  {
    id: "caller-intent-engine",
    title: "Caller Intent Classification Engine",
    shortDescription:
      "The ML-based intent classification model that powers VoiceFlow IVR's routing decisions, classifying caller queries in real time with confidence-based LLM fallback routing.",
    category: "Machine Learning",
    techStack: [
      "Python",
      "ML Intent Classification",
      "Confidence Threshold Tuning",
      "Pipeline Integration",
    ],
    techTags: ["Python", "ML", "NLP", "Classification"],
    result: "Reduced misrouted calls by 18%",
    isProprietary: true,
    repoKeywords: [],
    overview:
      "Built during the Pulse Telesystems internship alongside VoiceFlow IVR, this is the ML-based intent classification model that powers the IVR pipeline's routing decisions. It classifies each caller query into the correct intent in real time, feeds that decision to the call-flow state machine, and uses a tuned confidence threshold to decide when a query is too ambiguous to route automatically and should hand off to the LLM fallback instead.",
    problem:
      "Existing intent classification in IVR systems suffered from high misrouting rates, particularly for short utterances and ambiguous queries. Binary classification approaches either routed incorrectly or escalated too aggressively, frustrating callers in both cases.",
    solution:
      "Developed a multi-class ML intent classifier with a carefully tuned confidence threshold mechanism. Instead of forcing a classification on every input, the model evaluates its own confidence level and routes low-confidence queries to the LLM fallback layer, ensuring that ambiguous inputs are handled gracefully rather than misrouted.",
    architecture:
      "The engine receives preprocessed text from the speech-to-text stage, vectorizes it, and runs it through the trained classification model. The output includes both the predicted intent class and a confidence score. This score is compared against a tuned threshold — queries above the threshold are routed via the state machine, while those below are handed to the LLM fallback for natural language processing.",
    features: [
      "Real-time intent classification for live calls",
      "Confidence-based threshold for fallback routing",
      "Tight integration with VoiceFlow IVR pipeline",
      "Optimized for short utterances and telecom edge cases",
    ],
    challenges:
      "The main challenge was tuning the confidence threshold to minimize both misroutes (threshold too low) and unnecessary LLM fallbacks (threshold too high). The training data from real telecom scenarios was noisy and imbalanced, requiring careful preprocessing and augmentation to achieve reliable performance.",
    lessonsLearned:
      "Learned that in production ML systems, the confidence calibration and fallback strategy can matter more than raw model accuracy. A 95% accurate model with a poorly tuned threshold performs worse in practice than an 85% accurate model with intelligent fallback routing.",
    futureImprovements:
      "Implement online learning to continuously improve the model from live call data, add contextual intent classification that considers the caller's position in the call flow, and explore transformer-based models for better handling of conversational context.",
  },
  {
    id: "hand-gesture-classifier",
    title: "Hand Gesture Classifier",
    shortDescription:
      "A real-time computer vision system that detects and classifies hand gestures from a live camera feed at 30+ FPS, with a built-in capture mode for teaching the system new gestures on demand.",
    category: "Computer Vision",
    techStack: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "Real-time Video Processing",
      "On-demand Retraining Pipeline",
    ],
    techTags: ["Python", "Computer Vision", "OpenCV", "MediaPipe"],
    result: "88% accuracy at 30+ FPS",
    isProprietary: false,
    repoKeywords: ["gesture", "hand", "opencv", "mediapipe", "vision"],
    overview:
      "A real-time computer vision system that detects and classifies hand gestures from a live camera feed, using MediaPipe for hand landmark tracking and OpenCV for frame processing and classification logic. Tuned to maintain accuracy while staying responsive at real-time speeds. Built with extensibility in mind — includes a capture mode that lets users record samples of new gestures directly through the camera, then retrains the classifier on that user-provided data.",
    problem:
      "Most gesture recognition systems are locked to a fixed, closed set of predefined gestures and cannot adapt to new use cases without developer intervention. Additionally, many solutions sacrifice either accuracy or real-time performance, making them impractical for interactive applications.",
    solution:
      "Built a modular system that combines MediaPipe's hand landmark tracking with a custom classification layer. The capture mode allows users to record training samples for new gesture classes directly through the camera interface, and the system can retrain its classifier on demand — so it's not locked to a fixed gesture set.",
    architecture:
      "The system follows a three-stage pipeline: (1) Frame capture and preprocessing via OpenCV, (2) Hand landmark detection and extraction using MediaPipe, and (3) Gesture classification using the trained model. The capture mode adds a fourth stage that records labeled landmark data for new gestures and triggers model retraining.",
    features: [
      "Live gesture capture for new gesture classes",
      "On-demand model retraining on user-provided samples",
      "Real-time inference feedback at 30+ FPS",
      "MediaPipe hand landmark tracking",
      "Extensible architecture — not locked to fixed gestures",
    ],
    challenges:
      "Balancing accuracy with real-time performance was the core challenge. Hand landmark extraction needs to be fast enough for 30+ FPS video while the classification logic adds minimal overhead. Handling varying lighting conditions, hand orientations, and partial occlusions required robust preprocessing.",
    lessonsLearned:
      "Real-time CV systems require fundamentally different optimization strategies than batch processing. Every millisecond matters, and the choice of feature representation (landmarks vs. raw pixels) can make or break real-time viability. MediaPipe's landmark approach proved far more efficient than raw image classification for this use case.",
    futureImprovements:
      "Add multi-hand gesture support, implement gesture sequences (combinations of gestures over time), and explore integration with AR/VR frameworks for immersive interaction. Could also add a web-based interface for the capture and training workflow.",
  },
  {
    id: "speech-translator",
    title: "AI-Powered Speech Translator App",
    shortDescription:
      "An Android prototype that captures spoken input and translates it in real time using OpenAI and Google Gemini, enabling cross-language conversations without typing.",
    category: "Mobile / AI",
    techStack: [
      "Android",
      "OpenAI API",
      "Google Gemini API",
      "Speech Input Handling",
    ],
    techTags: ["Android", "OpenAI", "Gemini", "Mobile"],
    result: "92% translation accuracy across 10+ languages",
    isProprietary: false,
    repoKeywords: ["translator", "speech", "android", "translate", "gemini", "openai"],
    overview:
      "An Android app prototype that captures spoken input and translates it in real time using OpenAI and Google Gemini APIs. Designed to let two people converse across languages without typing, handling natural, conversational phrasing rather than just clean formal text.",
    problem:
      "Most translation apps require text input or handle only formal, structured sentences. Real conversations involve colloquialisms, incomplete sentences, and natural phrasing that traditional translation tools struggle with, creating friction in cross-language communication.",
    solution:
      "Built an Android app that captures speech input directly and routes it through dual AI backends (OpenAI and Google Gemini) for translation. The use of large language models allows the system to handle conversational phrasing, idioms, and context-dependent meaning far better than traditional translation engines.",
    architecture:
      "The app captures audio via Android's speech input APIs, converts it to text, and sends it to the AI translation backend. The system can route through either OpenAI or Google Gemini for translation, with the response delivered back as translated text. The dual-API approach provides redundancy and allows comparison of translation quality.",
    features: [
      "Real-time speech-to-translation pipeline",
      "Support for 10+ languages",
      "Dual AI backend (OpenAI + Google Gemini)",
      "Natural conversational phrasing handling",
      "No-typing conversation interface",
    ],
    challenges:
      "The main challenges were handling real-time speech input with varying audio quality and accents, managing API latency to keep the conversation feeling natural, and handling edge cases like code-switching (mixing languages mid-sentence) that confuse traditional translation systems.",
    lessonsLearned:
      "Learned the importance of API abstraction layers when working with multiple AI providers. The dual-backend approach not only provides redundancy but revealed interesting differences in how each model handles conversational vs. formal language. Mobile-specific constraints (battery, network latency) required careful optimization of API call patterns.",
    futureImprovements:
      "Add offline translation capability for common language pairs, implement conversation history and context tracking for more coherent multi-turn translations, and add support for real-time voice output (text-to-speech) in the target language for a fully hands-free experience.",
  },
  {
    id: "stock-market-api",
    title: "Stock Market News API",
    shortDescription:
      "A live REST API built with Node.js that aggregates and normalizes stock market news from 5+ financial data sources into a single consistent response format, with intelligent caching.",
    category: "Backend / API",
    techStack: [
      "Node.js",
      "REST API Design",
      "Multi-Source Data Aggregation",
      "Caching",
    ],
    techTags: ["Node.js", "REST API", "Backend", "Caching"],
    result: "Reduced data-fetch latency by 30% using caching",
    isProprietary: false,
    repoKeywords: ["stock", "market", "news", "api", "node", "finance"],
    overview:
      "A live REST API built with Node.js that aggregates and normalizes the latest stock market news from 5+ financial data sources into a single consistent response format. Downstream consumers get a unified schema regardless of which sources the data came from, eliminating the need to handle five different APIs and response formats. Includes a caching layer to avoid redundant upstream calls on repeated or frequent queries.",
    problem:
      "Financial data consumers (dashboards, trading bots, analytics tools) need to pull news from multiple sources for comprehensive coverage, but each source has its own API format, authentication mechanism, and rate limits. Integrating multiple sources directly means maintaining multiple parsers and handling inconsistencies.",
    solution:
      "Built a single REST API that acts as a unified gateway — it fetches from 5+ financial news sources, normalizes the response into a consistent schema, deduplicates overlapping stories, and serves the result through a single endpoint. Added an intelligent caching layer that reduces redundant upstream API calls.",
    architecture:
      "The API follows a pipeline pattern: (1) Request handling and validation, (2) Cache lookup — if a fresh cached response exists, it's returned immediately, (3) If cache miss, parallel fetches to all upstream financial data sources, (4) Response normalization and deduplication across sources, (5) Cache storage, (6) Unified response delivery.",
    features: [
      "Unified schema across 5+ financial data sources",
      "Intelligent caching layer for reduced latency",
      "Response normalization and deduplication",
      "Single REST endpoint for downstream consumers",
      "Handles upstream API rate limits gracefully",
    ],
    challenges:
      "The main challenge was handling the inconsistency across financial data sources — different field names, date formats, categorization schemes, and update frequencies. Cache invalidation strategy also required careful design to balance freshness (financial news is time-sensitive) with API rate limit management.",
    lessonsLearned:
      "Data aggregation projects teach that the normalization layer is where most of the complexity lives, not the fetching. Designing a robust, extensible schema that can accommodate new sources without breaking existing consumers is a valuable architectural skill. Cache design for time-sensitive data requires different strategies than typical web caching.",
    futureImprovements:
      "Add WebSocket support for real-time push updates, implement sentiment analysis on aggregated news, add filtering by ticker symbol or sector, and build a lightweight dashboard frontend for visual monitoring of the aggregation pipeline.",
  },
];

export const allTechTags = Array.from(
  new Set(projects.flatMap((p) => p.techTags))
).sort();
