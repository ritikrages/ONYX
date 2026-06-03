export type LearningStage =
  | "path"
  | "course"
  | "lesson"
  | "practice"
  | "tutor"
  | "assessment"
  | "recommendations";


export type TutorMode =
  | "Explain Concept"
  | "Guide Practice"
  | "Debug Code"
  | "Generate Quiz"
  | "Summarize Lesson"
  | "Adaptive Hinting"
  | "Learning Roadmap";

export type LearningModuleId =
  | "neural-foundations"
  | "adaptive-intelligence"
  | "ai-collaboration"
  | "coding-systems"
  | "cognitive-labs"
  | "spatial-learning"
  | "institution-tracks"
  | "live-tutor-sessions";

export type LearningModule = {
  id: LearningModuleId;
  title: string;
  description: string;
  accent: "cyn" | "vio" | "ind" | "grn" | "blu" | "viy";
  stages: {
    nextStage: LearningStage;
    nextActionLabel: string;
    completedCount: number;
    totalCount: number;
  };
  curriculum: {
    lesson: { title: string; durationMins: number };
    practice: { title: string; difficulty: "Intro" | "Core" | "Advanced" };
    quiz: { title: string; questionCount: number };
  };
  recommendations: Array<{ title: string; reason: string }>;
};

export type LearningPath = {
  id: "foundations-to-mastery";
  title: string;
  description: string;
  progressPct: number;
  activeModuleId: LearningModuleId;
  activeStage: LearningStage;
  tutorMode: TutorMode;
};

export type LearningState = {
  user: {
    name: string;
    levelLabel: string;
  };
  path: LearningPath;
  modules: LearningModule[];
  analytics: {
    learningMomentum: string;
    mastery: string;
    adaptivePacing: string;
    tutorEngagement: string;
    codingConsistency: string;
    practiceCompletion: string;
    learningEvolution: string;
  };
};

export type TutorContext = {
  activeModuleId: LearningModuleId;
  activeLessonTitle: string;
  activePracticeTitle: string;
  activeAssessmentTitle: string;
  tutorMode: TutorMode;
};

export type NextAction = {
  id:
    | "continue-lesson"
    | "start-course"
    | "start-practice"
    | "tutor-assistance"
    | "take-assessment"
    | "view-recommendations"
    | "open-coding-labs";
  title: string;
  description: string;
  ctaLabel: string;
};

export type WorkflowCompletion = {
  // 0..1 normalized completion signals
  path: number;
  course: number;
  lesson: number;
  practice: number;
  assessment: number;
  tutor: number;
};

export type ProgressSignals = {
  masteryBand: "Emerging" | "Developing" | "Proficient" | "Mastery";
  adaptivePacingLabel: string;
  conceptMasteryLabel: string;
};

export type AdaptiveRecommendations = Array<{
  title: string;
  reason: string;
  suggestedActionId: NextAction["id"];
}>;

export function getMockLearningState(userName: string): LearningState {

  const activeModuleId: LearningModuleId = "coding-systems";

  const modules: LearningModule[] = [
    {
      id: "neural-foundations",
      title: "Neural Foundations",
      description: "Build durable intuition with micro-lessons and adaptive checks.",
      accent: "vio",
      stages: {
        nextStage: "lesson",
        nextActionLabel: "Continue Lesson",
        completedCount: 6,
        totalCount: 9,
      },
      curriculum: {
        lesson: { title: "Knowledge Graphs: The Learning Spine", durationMins: 18 },
        practice: { title: "Map concepts to nodes", difficulty: "Intro" },
        quiz: { title: "Adaptive Concept Check", questionCount: 8 },
      },
      recommendations: [
        { title: "Concept Breakdown", reason: "Your recall is strong—focus on transfer." },
        { title: "2-minute Spaced Review", reason: "Consolidate this week’s graph links." },
      ],
    },
    {
      id: "adaptive-intelligence",
      title: "Adaptive Intelligence",
      description: "Turn effort into momentum using calibration loops.",
      accent: "ind",
      stages: {
        nextStage: "practice",
        nextActionLabel: "Practice Quiz",
        completedCount: 4,
        totalCount: 7,
      },
      curriculum: {
        lesson: { title: "Feedback Loops & Mastery Signals", durationMins: 16 },
        practice: { title: "Adaptive retrieval drills", difficulty: "Core" },
        quiz: { title: "Mastery Pulse", questionCount: 10 },
      },
      recommendations: [
        { title: "Tutor Hinting Session", reason: "You’re close—reduce confusion points." },
        { title: "Checkpoint Sprint", reason: "Lock the next mastery band." },
      ],
    },
    {
      id: "ai-collaboration",
      title: "AI Collaboration",
      description: "Learn with structured dialogue that improves with each iteration.",
      accent: "cyn",
      stages: {
        nextStage: "tutor",
        nextActionLabel: "Start Tutor Assistance",
        completedCount: 3,
        totalCount: 6,
      },
      curriculum: {
        lesson: { title: "Reasoning in Threads", durationMins: 14 },
        practice: { title: "Collaboration prompts", difficulty: "Intro" },
        quiz: { title: "Explain-Back Evaluation", questionCount: 6 },
      },
      recommendations: [
        { title: "Summarize & Reflect", reason: "Improve retention through narration." },
      ],
    },
    {
      id: "coding-systems",
      title: "Coding Systems",
      description: "Practice coding like a system: lesson → challenge → review → adaptive fixes.",
      accent: "cyn",
      stages: {
        nextStage: "assessment",
        nextActionLabel: "Practice Quiz",
        completedCount: 5,
        totalCount: 8,
      },
      curriculum: {
        lesson: { title: "Debugging as a Loop", durationMins: 20 },
        practice: { title: "Refactor a component with constraints", difficulty: "Core" },
        quiz: { title: "Assessment: Logic & Reasoning", questionCount: 12 },
      },
      recommendations: [
        { title: "Debug Code Mode", reason: "Your attempts show recurring edge-case misses." },
        { title: "Generate Quiz", reason: "Target the concept gap your answers flagged." },
      ],
    },
    {
      id: "cognitive-labs",
      title: "Cognitive Labs",
      description: "Short labs for synthesis—turn concepts into working mental models.",
      accent: "grn",
      stages: {
        nextStage: "practice",
        nextActionLabel: "Start Lab Practice",
        completedCount: 2,
        totalCount: 5,
      },
      curriculum: {
        lesson: { title: "Cognitive Transfer Patterns", durationMins: 12 },
        practice: { title: "Synthesis drills", difficulty: "Core" },
        quiz: { title: "Lab Checkpoint", questionCount: 7 },
      },
      recommendations: [
        { title: "AI Collaboration Threads", reason: "Use dialogue to sharpen your reasoning." },
      ],
    },
    {
      id: "spatial-learning",
      title: "Spatial Learning",
      description: "Learn through structure and spatial metaphors for hard concepts.",
      accent: "blu",
      stages: {
        nextStage: "lesson",
        nextActionLabel: "Continue Lesson",
        completedCount: 1,
        totalCount: 4,
      },
      curriculum: {
        lesson: { title: "Spatial Models for Thinking", durationMins: 15 },
        practice: { title: "Mental map exercises", difficulty: "Intro" },
        quiz: { title: "Visualization Check", questionCount: 5 },
      },
      recommendations: [
        { title: "Explain Concept", reason: "Your confusion drops after visuals." },
      ],
    },
    {
      id: "institution-tracks",
      title: "Institution Tracks",
      description: "Cohorts and institutional workflows with shared outcomes.",
      accent: "viy",
      stages: {
        nextStage: "recommendations",
        nextActionLabel: "View Cohort Outcomes",
        completedCount: 0,
        totalCount: 3,
      },
      curriculum: {
        lesson: { title: "Track Onboarding", durationMins: 8 },
        practice: { title: "Submission workflow", difficulty: "Intro" },
        quiz: { title: "Alignment Check", questionCount: 4 },
      },
      recommendations: [
        { title: "Institution Hub", reason: "Join your cohort’s adaptive schedule." },
      ],
    },
    {
      id: "live-tutor-sessions",
      title: "Live Tutor Sessions",
      description: "Real-time coaching with learning context embedded in every step.",
      accent: "ind",
      stages: {
        nextStage: "tutor",
        nextActionLabel: "Book Live Session",
        completedCount: 0,
        totalCount: 2,
      },
      curriculum: {
        lesson: { title: "Session Preparation", durationMins: 6 },
        practice: { title: "Bring a challenge", difficulty: "Intro" },
        quiz: { title: "Preflight Micro-Check", questionCount: 3 },
      },
      recommendations: [
        { title: "Roadmap Mode", reason: "Get an institutional-grade progression plan." },
      ],
    },
  ];

  const activeModule = modules.find((m) => m.id === activeModuleId)!;

  return {
    user: {
      name: userName || "Neural",
      levelLabel: "Level 24",
    },
    path: {
      id: "foundations-to-mastery",
      title: "Foundations → Mastery",
      description: "Adaptive learning path driven by mastery signals.",
      progressPct: 62,
      activeModuleId,
      activeStage: activeModule.stages.nextStage,
      tutorMode: "Debug Code",
    },
    modules,
    analytics: {
      learningMomentum: "Steady momentum with targeted micro-checkpoints",
      mastery: "Concept mastery trending upward in system-thinking",
      adaptivePacing: "Adaptive pacing locked to your performance curve",
      tutorEngagement: "Tutor sessions increasing clarity and reducing friction",
      codingConsistency: "Consistent practice with fewer regressions",
      practiceCompletion: "High completion on practice + review loops",
      learningEvolution: "Learning evolution indicates better transfer to new tasks",
    },
  };
}

