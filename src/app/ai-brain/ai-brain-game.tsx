"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  BookOpen,
  Bot,
  BrainCircuit,
  ChartLine,
  Check,
  ChevronRight,
  CircleHelp,
  Home,
  Layers,
  LockKeyhole,
  Medal,
  Network,
  RotateCcw,
  Scan,
  Sparkles,
  Star,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  finalQuestions as finalQuestionsEn,
  levels as levelsEn,
  type Level,
  type Question,
} from "./content";
import { finalQuestionsFr, levelsFr } from "./content.fr";
import { uiCopy, type BrainLocale } from "./ui-copy";

type View = "dashboard" | "lesson" | "quiz" | "results";

type SavedProgress = {
  xp: number;
  completed: number[];
  responses: Record<string, boolean>;
  finalCompleted: boolean;
};

const STORAGE_KEY = "inside-ai-brain-progress-v1";

const EMPTY_PROGRESS: SavedProgress = {
  xp: 0,
  completed: [],
  responses: {},
  finalCompleted: false,
};

const lessonIcons = {
  orbit: Layers,
  book: BookOpen,
  scan: Scan,
  chart: ChartLine,
  network: Network,
};

const aiTermsEn = [
  {
    term: "AI — Artificial intelligence",
    aliases: ["AI", "artificial intelligence"],
    description:
      "The broad field of making computers do tasks that usually need human-like thinking.",
  },
  {
    term: "ML — Machine learning",
    aliases: ["ML", "machine learning"],
    description:
      "A way to build AI where a computer learns patterns from examples instead of following only hand-written rules.",
  },
  {
    term: "DL — Deep learning",
    aliases: ["DL", "deep learning"],
    description:
      "A kind of machine learning that uses a neural network with many connected layers.",
  },
  {
    term: "XP — Experience points",
    aliases: ["XP", "experience points"],
    description:
      "Points you earn as you complete activities in the learning adventure.",
  },
  {
    term: "Data",
    aliases: ["data", "dataset", "datasets"],
    description:
      "Information a computer can work with, such as photos, messages, or numbers.",
  },
  {
    term: "Model",
    aliases: ["model", "models"],
    description:
      "A computer program that has learned patterns from examples and uses them to make predictions.",
  },
  {
    term: "Training",
    aliases: ["training", "train", "trained"],
    description:
      "The process of showing a model examples so it can learn patterns.",
  },
  {
    term: "Label",
    aliases: ["label", "labels"],
    description:
      "The known answer paired with an example, such as “cat” for a cat photo.",
  },
  {
    term: "Supervised learning",
    aliases: ["supervised learning", "supervised"],
    description:
      "Learning from examples that each come with a known answer, or label.",
  },
  {
    term: "Prediction",
    aliases: ["prediction", "predictions", "predict", "predicts", "predicting"],
    description:
      "A model's best estimate of the answer for something new.",
  },
  {
    term: "Classification",
    aliases: ["classification", "classifier", "classifiers"],
    description:
      "Predicting which category something belongs to, such as spam or not spam.",
  },
  {
    term: "Class",
    aliases: ["class", "classes", "category", "categories"],
    description:
      "A category a model can choose, such as “cat,” “dog,” or “spam.”",
  },
  {
    term: "Regression",
    aliases: ["regression"],
    description:
      "Predicting a number, such as a temperature or house price.",
  },
  {
    term: "Neural network",
    aliases: ["neural network", "neural networks"],
    description:
      "A computer system made of connected units that process information in layers.",
  },
  {
    term: "Neuron",
    aliases: ["neuron", "neurons"],
    description:
      "A small computing unit in a neural network; it is not a tiny human brain.",
  },
  {
    term: "Input layer",
    aliases: ["input layer", "input layers"],
    description:
      "The first layer of a neural network, where information enters.",
  },
  {
    term: "Hidden layer",
    aliases: ["hidden layer", "hidden layers"],
    description:
      "A layer between the input and output that helps transform information.",
  },
  {
    term: "Output layer",
    aliases: ["output layer", "output layers"],
    description:
      "The last layer of a neural network, where its result comes out.",
  },
  {
    term: "Weight",
    aliases: ["weight", "weights"],
    description:
      "A value a neural network adjusts during training to change how strongly information passes between units.",
  },
  {
    term: "Feed-forward network",
    aliases: ["feed-forward network", "feed-forward", "feed forward network"],
    description:
      "A neural network where information moves from input, through its layers, to output.",
  },
  {
    term: "Accuracy",
    aliases: ["accuracy"],
    description:
      "The percentage of answers that were correct.",
  },
] as const;

const aiTermsFr = [
  {
    term: "IA — Intelligence artificielle",
    aliases: ["IA", "AI", "intelligence artificielle", "artificial intelligence"],
    description:
      "Le domaine qui consiste à faire réaliser par des machines des tâches qui demandent généralement une forme d'intelligence.",
  },
  {
    term: "ML — Apprentissage automatique",
    aliases: ["ML", "machine learning", "apprentissage automatique"],
    description:
      "Une façon de créer de l'IA où un ordinateur apprend des modèles à partir d'exemples, plutôt que de suivre uniquement des règles écrites à la main.",
  },
  {
    term: "Apprentissage profond (deep learning)",
    aliases: ["DL", "deep learning", "apprentissage profond"],
    description:
      "Un type d'apprentissage automatique qui utilise un réseau de neurones composé de plusieurs couches connectées.",
  },
  {
    term: "XP — Points d'expérience",
    aliases: ["XP", "points d'expérience"],
    description:
      "Les points gagnés en terminant les activités de cette aventure.",
  },
  {
    term: "Données",
    aliases: ["données", "donnée", "jeu de données"],
    description:
      "Des informations qu'un ordinateur peut traiter, comme des photos, des messages ou des nombres.",
  },
  {
    term: "Modèle",
    aliases: ["modèle", "modèles"],
    description:
      "Un programme informatique qui a appris des modèles à partir d'exemples et s'en sert pour faire des prédictions.",
  },
  {
    term: "Entraînement",
    aliases: ["entraînement", "entraîné", "entraîner", "apprentissage"],
    description:
      "Le processus qui consiste à présenter des exemples à un modèle pour qu'il apprenne des modèles.",
  },
  {
    term: "Étiquette",
    aliases: ["étiquette", "étiquettes", "label", "labels"],
    description:
      "La réponse connue associée à un exemple, comme « chat » pour la photo d'un chat.",
  },
  {
    term: "Apprentissage supervisé",
    aliases: ["apprentissage supervisé", "supervisé", "supervisée"],
    description:
      "Une méthode où le modèle apprend à partir d'exemples associés à une réponse connue, appelée étiquette.",
  },
  {
    term: "Prédiction",
    aliases: ["prédiction", "prédictions", "prédit", "prédite", "prédire", "prédites"],
    description:
      "La meilleure estimation faite par un modèle pour répondre à une nouvelle situation.",
  },
  {
    term: "Classification",
    aliases: ["classification", "classificateur"],
    description:
      "Le fait de prédire la catégorie à laquelle appartient un élément, par exemple spam ou non.",
  },
  {
    term: "Classe",
    aliases: ["classe", "classes", "catégorie", "catégories"],
    description:
      "Une catégorie qu'un modèle peut choisir, comme « chat », « chien » ou « spam ».",
  },
  {
    term: "Régression",
    aliases: ["régression"],
    description:
      "Le fait de prédire un nombre, comme une température ou le prix d'une maison.",
  },
  {
    term: "Réseau de neurones",
    aliases: ["réseau de neurones", "réseaux de neurones"],
    description:
      "Un système informatique composé d'unités connectées qui traitent l'information en plusieurs couches.",
  },
  {
    term: "Neurone",
    aliases: ["neurone", "neurones"],
    description:
      "Une petite unité de calcul dans un réseau de neurones ; ce n'est pas un mini-cerveau humain.",
  },
  {
    term: "Couche d'entrée",
    aliases: ["couche d'entrée", "couches d'entrée"],
    description:
      "La première couche d'un réseau de neurones, celle qui reçoit les informations.",
  },
  {
    term: "Couche cachée",
    aliases: ["couche cachée", "couches cachées"],
    description:
      "Une couche située entre l'entrée et la sortie, qui aide à transformer l'information.",
  },
  {
    term: "Couche de sortie",
    aliases: ["couche de sortie", "couches de sortie"],
    description:
      "La dernière couche d'un réseau de neurones, celle qui produit son résultat.",
  },
  {
    term: "Poids",
    aliases: ["poids"],
    description:
      "Une valeur qu'un réseau de neurones ajuste pendant l'entraînement pour modifier le passage de l'information entre ses unités.",
  },
  {
    term: "Réseau à propagation avant",
    aliases: ["réseau à propagation avant", "propagation avant"],
    description:
      "Un réseau de neurones où l'information avance de l'entrée vers les couches internes, puis vers la sortie.",
  },
  {
    term: "Taux de bonnes réponses",
    aliases: ["taux de bonnes réponses", "exactitude"],
    description:
      "Le pourcentage de réponses qui sont correctes.",
  },
] as const;

const aiTermsByLocale = {
  en: aiTermsEn,
  fr: aiTermsFr,
};

function getQuestionTerms(question: Question, locale: BrainLocale) {
  const aiTerms = aiTermsByLocale[locale];
  const questionText = [
    question.prompt,
    question.detail,
    question.explanation,
    ...(question.mode === "number" ? [] : question.options),
  ].join(" ");

  return aiTerms.filter(({ aliases }) =>
    aliases.some((alias) =>
      new RegExp(
        `(^|[^\\p{L}\\p{N}])${alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}\\p{N}])`,
        "iu",
      ).test(questionText),
    ),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseProgress(value: unknown): SavedProgress {
  if (!isRecord(value)) {
    throw new Error("Saved learning progress has an unexpected format.");
  }

  const responses: Record<string, boolean> = {};
  if (isRecord(value.responses)) {
    for (const [id, response] of Object.entries(value.responses)) {
      if (typeof response === "boolean") responses[id] = response;
    }
  }

  const completed = Array.isArray(value.completed)
    ? value.completed.filter(
        (id): id is number =>
          typeof id === "number" &&
          Number.isInteger(id) &&
          levelsEn.some((level) => level.id === id),
      )
    : [];
  const xp =
    typeof value.xp === "number" && Number.isFinite(value.xp)
      ? Math.max(0, Math.floor(value.xp))
      : 0;

  return {
    xp,
    completed: [...new Set(completed)],
    responses,
    finalCompleted: value.finalCompleted === true,
  };
}

function getLevelPosition(level: Level, responses: Record<string, boolean>) {
  const nextIndex = level.questions.findIndex(
    (question) => !Object.hasOwn(responses, question.id),
  );
  return nextIndex === -1 ? level.questions.length : nextIndex;
}

function getAccuracy(progress: SavedProgress) {
  const values = Object.values(progress.responses);
  if (values.length === 0) return 0;
  return Math.round((values.filter(Boolean).length / values.length) * 100);
}

function getAchievements(
  progress: SavedProgress,
  badges: readonly { name: string; detail: string }[],
  levelCount: number,
) {
  const hasCompleted = progress.completed.length > 0;
  const finalAnswers = finalQuestionsEn
    .map((question) => progress.responses[question.id])
    .filter((answer): answer is boolean => answer !== undefined);
  const perfectFinish =
    progress.finalCompleted &&
    finalAnswers.length === finalQuestionsEn.length &&
    finalAnswers.every(Boolean);

  return [
    { ...badges[0], icon: Sparkles, unlocked: hasCompleted },
    { ...badges[1], icon: Scan, unlocked: progress.completed.includes(3) },
    { ...badges[2], icon: BrainCircuit, unlocked: progress.completed.length === levelCount },
    { ...badges[3], icon: Trophy, unlocked: perfectFinish },
  ];
}

function scoreNumber(question: Extract<Question, { mode: "number" }>, value: string) {
  if (value.trim() === "") return false;
  const number = Number(value);
  return Number.isFinite(number) && number >= question.min && number <= question.max;
}

function fill(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

function NeuralArtwork({
  compact = false,
  locale,
}: {
  compact?: boolean;
  locale: BrainLocale;
}) {
  const copy = uiCopy[locale];
  return (
    <div
      className={`neural-artwork${compact ? " neural-artwork-compact" : ""}`}
      aria-label={copy.artworkAria}
      role="img"
    >
      <div className="neural-artwork-orbit neural-artwork-orbit-outer" />
      <div className="neural-artwork-orbit neural-artwork-orbit-inner" />
      <svg
        className="neural-lines"
        viewBox="0 0 360 260"
        fill="none"
        aria-hidden="true"
      >
        <path d="M56 77 165 49l138 33M56 77l111 75 136-70M56 77l111 75 138 77M56 77l109 130 140-53M56 77l109 130 138 75M165 49l2 103M165 49l2 158M303 82l-136 70 136 77M303 82l-138 130M167 152l136 105" />
      </svg>
      {[
        "node node-input node-1",
        "node node-input node-2",
        "node node-input node-3",
        "node node-hidden node-4",
        "node node-hidden node-5",
        "node node-hidden node-6",
        "node node-output node-7",
        "node node-output node-8",
        "node node-output node-9",
      ].map((className, index) => (
        <span className={className} key={index} />
      ))}
      <span className="neural-artwork-core">
        <BrainCircuit aria-hidden="true" />
      </span>
      <span className="neural-caption neural-caption-input">{copy.artworkInput}</span>
      <span className="neural-caption neural-caption-hidden">{copy.artworkLearning}</span>
      <span className="neural-caption neural-caption-output">{copy.artworkOutput}</span>
    </div>
  );
}

function LevelBadge({ level, size = "normal" }: { level: Level; size?: "normal" | "small" }) {
  const Icon = lessonIcons[level.icon];
  return (
    <span className={`level-badge level-badge-${level.color}${size === "small" ? " level-badge-small" : ""}`}>
      <Icon aria-hidden="true" />
    </span>
  );
}

export default function AiBrainGame({ locale }: { locale: BrainLocale }) {
  const shouldReduceMotion = useReducedMotion();
  const copy = uiCopy[locale];
  const levels = locale === "fr" ? levelsFr : levelsEn;
  const finalQuestions = locale === "fr" ? finalQuestionsFr : finalQuestionsEn;
  const [progress, setProgress] = useState<SavedProgress>(EMPTY_PROGRESS);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("dashboard");
  const [activeLevel, setActiveLevel] = useState(1);
  const [feedbackQuestionId, setFeedbackQuestionId] = useState<string | null>(null);
  const [selectedChoice, setSelectedChoice] = useState("");
  const [orderedItems, setOrderedItems] = useState<string[]>([]);
  const [numberAnswer, setNumberAnswer] = useState("");
  const [muted, setMuted] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [termsOpen, setTermsOpen] = useState(false);
  const [termsQuestionId, setTermsQuestionId] = useState<string | null>(null);
  const soundContext = useRef<AudioContext | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setProgress(parseProgress(JSON.parse(saved) as unknown));
    } catch (error) {
      console.error("Could not load Inside the AI Brain progress.", error);
      setStorageError(copy.storageLoadError);
    } finally {
      setReady(true);
    }
  }, [copy.storageLoadError]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Could not save Inside the AI Brain progress.", error);
      setStorageError(copy.storageSaveError);
    }
  }, [copy.storageSaveError, progress, ready]);

  useEffect(
    () => () => {
      if (soundContext.current && soundContext.current.state !== "closed") {
        void soundContext.current.close().catch((error: unknown) => {
          console.error("Could not close the game audio context.", error);
        });
      }
    },
    [],
  );

  const playSound = useCallback(
    (correct: boolean) => {
      if (muted || typeof window === "undefined" || !window.AudioContext) return;
      try {
        const context = soundContext.current ?? new window.AudioContext();
        soundContext.current = context;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const now = context.currentTime;
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(correct ? 660 : 240, now);
        oscillator.frequency.exponentialRampToValueAtTime(correct ? 880 : 180, now + 0.13);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.12, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + 0.21);
      } catch (error) {
        console.error("Could not play the game sound.", error);
      }
    },
    [muted],
  );

  const currentLevel = levels.find((level) => level.id === activeLevel) ?? levels[0];
  const allLevelsComplete = progress.completed.length === levels.length;
  const questionPool = view === "quiz" ? finalQuestions : currentLevel.questions;
  const unansweredIndex =
    view === "quiz"
      ? finalQuestions.findIndex((question) => !Object.hasOwn(progress.responses, question.id))
      : getLevelPosition(currentLevel, progress.responses);
  const feedbackIndex = feedbackQuestionId
    ? questionPool.findIndex(
        (question) =>
          question.id === feedbackQuestionId &&
          Object.hasOwn(progress.responses, feedbackQuestionId),
      )
    : -1;
  const questionIndex = feedbackIndex >= 0 ? feedbackIndex : unansweredIndex;
  const currentQuestion =
    questionIndex < 0 ? undefined : (questionPool[questionIndex] as Question);
  const currentQuestionTerms = currentQuestion
    ? getQuestionTerms(currentQuestion, locale)
    : [];
  const questionTermsOpen = currentQuestion?.id === termsQuestionId;
  const hasResponse = currentQuestion
    ? Object.hasOwn(progress.responses, currentQuestion.id)
    : false;
  const wasCorrect = currentQuestion ? progress.responses[currentQuestion.id] : false;
  const achievements = getAchievements(progress, copy.badges, levels.length);
  const accuracy = getAccuracy(progress);
  const progressPercent = Math.round(
    (progress.completed.length / levels.length) * 100,
  );

  useEffect(() => {
    setSelectedChoice("");
    setNumberAnswer("");
    setOrderedItems(
      currentQuestion?.mode === "order" ? [...currentQuestion.options] : [],
    );
  }, [currentQuestion?.id]);

  function openLevel(level: Level) {
    const unlocked = level.id === 1 || progress.completed.includes(level.id - 1);
    if (!unlocked) return;
    setActiveLevel(level.id);
    setFeedbackQuestionId(null);
    setView("lesson");
  }

  function startLearning() {
    if (allLevelsComplete) {
      if (progress.finalCompleted) setView("results");
      else {
        setFeedbackQuestionId(null);
        setView("quiz");
      }
      return;
    }
    const nextLevel =
      levels.find((level) => !progress.completed.includes(level.id)) ?? levels[0];
    setActiveLevel(nextLevel.id);
    setFeedbackQuestionId(null);
    setView("lesson");
  }

  function submitAnswer() {
    if (!currentQuestion || hasResponse) return;

    let correct = false;
    if (currentQuestion.mode === "choice") {
      correct = selectedChoice === currentQuestion.answer;
    } else if (currentQuestion.mode === "order") {
      correct = orderedItems.every(
        (item, index) => item === currentQuestion.answer[index],
      );
    } else {
      correct = scoreNumber(currentQuestion, numberAnswer);
    }

    playSound(correct);
    setFeedbackQuestionId(currentQuestion.id);
    setProgress((previous) => {
      if (Object.hasOwn(previous.responses, currentQuestion.id)) return previous;
      const responses = { ...previous.responses, [currentQuestion.id]: correct };
      const lastQuestion = questionIndex === questionPool.length - 1;
      const completed =
        view === "lesson" && lastQuestion
          ? [...new Set([...previous.completed, currentLevel.id])]
          : previous.completed;
      return {
        ...previous,
        xp: previous.xp + (correct ? 25 : 8),
        responses,
        completed,
        finalCompleted: view === "quiz" && lastQuestion ? true : previous.finalCompleted,
      };
    });
  }

  function continueAfterAnswer() {
    if (view === "quiz" && questionIndex === finalQuestions.length - 1) {
      setFeedbackQuestionId(null);
      setView("results");
      return;
    }
    if (view === "lesson" && questionIndex === currentLevel.questions.length - 1) {
      setFeedbackQuestionId(null);
      const nextLevel = levels.find((level) => level.id === currentLevel.id + 1);
      if (nextLevel) {
        setActiveLevel(nextLevel.id);
      } else {
        setView("dashboard");
      }
      return;
    }
    setFeedbackQuestionId(null);
    setSelectedChoice("");
    setNumberAnswer("");
    setOrderedItems([]);
  }

  function shiftOrderedItem(index: number, direction: -1 | 1) {
    setOrderedItems((items) => {
      const target = index + direction;
      if (target < 0 || target >= items.length) return items;
      const next = [...items];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function resetProgress() {
    setProgress(EMPTY_PROGRESS);
    setActiveLevel(1);
    setView("dashboard");
    setSelectedChoice("");
    setOrderedItems([]);
    setNumberAnswer("");
    setStorageError("");
  }

  if (!ready) {
    return (
      <main className="brain-app brain-app-loading" aria-label={copy.loadingAria}>
        <div className="loading-mark"><BrainCircuit aria-hidden="true" /><span>{copy.loading}</span></div>
      </main>
    );
  }

  return (
    <main className="brain-app">
      <div className="brain-background" aria-hidden="true">
        <span className="background-glow background-glow-left" />
        <span className="background-glow background-glow-right" />
        <span className="background-stars" />
      </div>
      <div className="app-frame">
        <header className="topbar">
          <button
            className="brand-lockup"
            onClick={() => setView("dashboard")}
            aria-label={copy.homeAria}
          >
            <span className="brand-icon"><BrainCircuit aria-hidden="true" /></span>
            <span className="brand-name">{copy.brandLead} <strong>{copy.brandFocus}</strong><small>{copy.brandSubline}</small></span>
          </button>
          <nav className="top-navigation" aria-label={copy.navigationAria}>
            <button className={view === "dashboard" ? "nav-link nav-link-active" : "nav-link"} onClick={() => setView("dashboard")}>
              <Home aria-hidden="true" /> {copy.home}
            </button>
            <button className="nav-link" onClick={startLearning}>
              {copy.learningPath} <ChevronRight aria-hidden="true" />
            </button>
            <button className={view === "results" ? "nav-link nav-link-active" : "nav-link"} onClick={() => setView(allLevelsComplete ? progress.finalCompleted ? "results" : "quiz" : "dashboard")} disabled={!allLevelsComplete}>
              <Trophy aria-hidden="true" /> {copy.finalQuiz}
            </button>
            <button
              className={termsOpen ? "nav-link nav-link-active" : "nav-link"}
              type="button"
              onClick={() => setTermsOpen((open) => !open)}
              aria-expanded={termsOpen}
              aria-controls="ai-terms-panel"
              aria-label={copy.termsAria}
              title={copy.termsAria}
            >
              <CircleHelp aria-hidden="true" /> {copy.terms}
            </button>
            <Link
              className="nav-link language-switch"
              href={locale === "fr" ? "/en/ai-brain" : "/ai-brain"}
              lang={locale === "fr" ? "en" : "fr"}
              aria-label={copy.languageAria}
              title={copy.languageTitle}
            >
              {copy.language}
            </Link>
          </nav>
          <div className="topbar-player">
            <button
              className="sound-toggle"
              onClick={() => setMuted((value) => !value)}
              aria-label={muted ? copy.turnSoundOn : copy.muteSound}
              title={muted ? copy.turnSoundOn : copy.muteSound}
            >
              {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
            </button>
            <span className="player-xp"><Sparkles aria-hidden="true" /> {progress.xp} XP</span>
            <span className="player-avatar" aria-label={locale === "fr" ? "Votre profil" : "Your player profile"}>A</span>
          </div>
        </header>

        <aside
          className="terms-panel"
          id="ai-terms-panel"
          aria-label={copy.termsPanelAria}
          hidden={!termsOpen}
        >
            <div className="terms-panel-heading">
              <div>
                <div className="eyebrow">{copy.termsEyebrow}</div>
                <h2>{copy.termsTitle}</h2>
                <p>{copy.termsIntro}</p>
              </div>
              <button
                className="terms-close"
                type="button"
                onClick={() => setTermsOpen(false)}
                aria-label={copy.closeTerms}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <dl className="terms-list">
              {aiTermsByLocale[locale].map(({ term, description }) => (
                <div className="term-definition" key={term}>
                  <dt>{term}</dt>
                  <dd>{description}</dd>
                </div>
              ))}
            </dl>
        </aside>

        {storageError && (
          <p className="storage-warning" role="status">{storageError}</p>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {view === "dashboard" && (
            <motion.div
              key="dashboard"
              className="page-content"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="welcome-line"><span className="online-dot" /> {copy.dashboard.welcome} <span className="welcome-divider">/</span> <span>{copy.dashboard.ready}</span></div>
              <section className="hero-panel">
                <div className="hero-copy">
                  <div className="eyebrow"><Sparkles aria-hidden="true" /> {copy.dashboard.heroEyebrow}</div>
                  <h1>{copy.dashboard.heroTitle} <span>{copy.dashboard.heroHighlight}</span></h1>
                  <p>{copy.dashboard.heroDescription}</p>
                  <div className="hero-actions">
                    <button className="primary-button" onClick={startLearning}>
                      {progress.completed.length ? copy.dashboard.resume : copy.dashboard.start} <ArrowRight aria-hidden="true" />
                    </button>
                    <span className="hero-duration"><Target aria-hidden="true" /> {copy.dashboard.levels} <span>·</span> 1 {copy.finalQuiz.toLocaleLowerCase(locale)}</span>
                  </div>
                  <div className="hero-footnote"><span><Check aria-hidden="true" /> {copy.dashboard.noExperience}</span><span><Check aria-hidden="true" /> {copy.dashboard.autoSave}</span></div>
                </div>
                <div className="hero-art">
                  <span className="art-glow" aria-hidden="true" />
                  <NeuralArtwork locale={locale} />
                  <div className="floating-note note-input"><span className="note-dot note-dot-cyan" /> {copy.dashboard.learnFromData}</div>
                  <div className="floating-note note-output"><span className="note-dot note-dot-violet" /> {copy.dashboard.makePrediction}</div>
                  <div className="floating-xp"><Sparkles aria-hidden="true" /><strong>{progress.xp}</strong><span>{copy.dashboard.xpEarned}</span></div>
                </div>
              </section>

              <section className="stats-strip" aria-label={copy.dashboard.statsAria}>
                <div className="stat-cell"><span className="stat-icon stat-cyan"><Sparkles aria-hidden="true" /></span><span><strong>{progress.xp}</strong><small>{copy.dashboard.totalXp}</small></span></div>
                <div className="stat-cell"><span className="stat-icon stat-blue"><Layers aria-hidden="true" /></span><span><strong>{progress.completed.length}<i> / {levels.length}</i></strong><small>{copy.dashboard.levelsCleared}</small></span></div>
                <div className="stat-cell"><span className="stat-icon stat-violet"><Target aria-hidden="true" /></span><span><strong>{accuracy}<i>%</i></strong><small>{copy.dashboard.accuracy}</small></span></div>
                <div className="stat-cell"><span className="stat-icon stat-amber"><Medal aria-hidden="true" /></span><span><strong>{achievements.filter((badge) => badge.unlocked).length}<i> / {achievements.length}</i></strong><small>{copy.dashboard.badgesEarned}</small></span></div>
              </section>

              <section className="learning-section" id="learning-path">
                <div className="section-heading">
                  <div><div className="eyebrow">{copy.dashboard.pathEyebrow}</div><h2>{copy.dashboard.pathTitle}</h2><p>{copy.dashboard.pathDescription}</p></div>
                  <div className="path-completion"><span>{progressPercent}% {copy.dashboard.complete}</span><div className="path-progress-track"><span style={{ width: `${progressPercent}%` }} /></div></div>
                </div>
                <div className="level-grid">
                  {levels.map((level, index) => {
                    const complete = progress.completed.includes(level.id);
                    const unlocked = level.id === 1 || progress.completed.includes(level.id - 1);
                    const Icon = lessonIcons[level.icon];
                    const status = complete
                      ? copy.dashboard.levelDone
                      : unlocked
                        ? copy.dashboard.levelStart
                        : copy.dashboard.levelLocked;
                    return (
                      <motion.button
                        key={level.id}
                        className={`level-card level-card-${level.color}${unlocked ? "" : " level-card-locked"}`}
                        onClick={() => openLevel(level)}
                        disabled={!unlocked}
                        whileHover={shouldReduceMotion || !unlocked ? undefined : { y: -4 }}
                        whileTap={unlocked ? { scale: 0.985 } : undefined}
                        aria-label={fill(copy.dashboard.levelAria, {
                          level: level.id,
                          name: level.name,
                          status,
                        })}
                      >
                        <div className="level-card-top"><span className="level-number">{copy.dashboard.level} {String(level.id).padStart(2, "0")}</span>{complete ? <span className="level-status status-complete"><Check aria-hidden="true" /> {copy.dashboard.cleared}</span> : unlocked ? <span className="level-status status-ready">{copy.dashboard.readyStatus} <ArrowRight aria-hidden="true" /></span> : <span className="level-status status-locked"><LockKeyhole aria-hidden="true" /> {copy.dashboard.locked}</span>}</div>
                        <span className="level-card-icon"><Icon aria-hidden="true" /></span>
                        <h3>{level.name}</h3>
                        <p>{level.subtitle}</p>
                        <div className="level-card-bottom"><span>{complete ? copy.dashboard.challengeComplete : copy.dashboard.biteSizedChallenges}</span><span className="level-card-arrow">{complete ? <Check aria-hidden="true" /> : unlocked ? <ChevronRight aria-hidden="true" /> : <LockKeyhole aria-hidden="true" />}</span></div>
                      </motion.button>
                    );
                  })}
                </div>
              </section>

              <section className="bottom-panels">
                <div className="achievements-panel">
                  <div className="panel-title-row"><div><div className="eyebrow">{copy.dashboard.achievementsEyebrow}</div><h2>{copy.dashboard.achievementsTitle}</h2></div><span className="badge-count">{achievements.filter((badge) => badge.unlocked).length} / {achievements.length}</span></div>
                  <div className="badge-list">
                    {achievements.map((badge) => {
                      const Icon = badge.icon;
                      return <div className={`badge-row${badge.unlocked ? " badge-unlocked" : ""}`} key={badge.name}><span className="badge-icon"><Icon aria-hidden="true" /></span><span className="badge-copy"><strong>{badge.name}</strong><small>{badge.detail}</small></span><BadgeCheck className="badge-check" aria-label={badge.unlocked ? copy.results.unlocked : copy.results.notUnlocked} /></div>;
                    })}
                  </div>
                </div>
                <div className="final-quiz-card">
                  <span className="quiz-card-icon"><Trophy aria-hidden="true" /></span>
                  <div className="eyebrow">{copy.dashboard.finalEyebrow}</div>
                  <h2>{copy.dashboard.finalTitle}</h2>
                  <p>{copy.dashboard.finalDescription}</p>
                  <div className="quiz-unlock-line"><span className={allLevelsComplete ? "quiz-unlocked-dot" : "quiz-locked-dot"} />{allLevelsComplete ? progress.finalCompleted ? copy.dashboard.finalCompleted : copy.dashboard.finalUnlocked : fill(copy.dashboard.levelsComplete, { completed: progress.completed.length, total: levels.length })}</div>
                  {allLevelsComplete && <button className="text-button" onClick={() => setView(progress.finalCompleted ? "results" : "quiz")}>{progress.finalCompleted ? copy.dashboard.seeResults : copy.dashboard.takeFinalQuiz} <ArrowRight aria-hidden="true" /></button>}
                </div>
              </section>
              <footer className="app-footer"><span>{copy.dashboard.footerCuriosity}</span><span>{copy.dashboard.footerTagline}</span></footer>
            </motion.div>
          )}

          {(view === "lesson" || view === "quiz") && (
            <motion.div
              key={`${view}-${activeLevel}`}
              className="page-content play-content"
              initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              <button className="back-button" onClick={() => setView("dashboard")}><Home aria-hidden="true" /> {copy.play.back}</button>
              <div className="play-header">
                <div className="play-header-title">
                  {view === "quiz" ? <span className="quiz-header-icon"><Trophy aria-hidden="true" /></span> : <LevelBadge level={currentLevel} />}
                  <div><div className="eyebrow">{view === "quiz" ? copy.play.quizEyebrow : fill(copy.play.levelEyebrow, { level: String(currentLevel.id).padStart(2, "0") })}</div><h1>{view === "quiz" ? copy.play.quizTitle : currentLevel.name}</h1></div>
                </div>
                <div className="play-xp"><Sparkles aria-hidden="true" /><strong>{progress.xp}</strong> XP</div>
              </div>
              <div className="play-progress"><span className="play-progress-label">{view === "quiz" ? copy.play.quizProgress : copy.play.challengeProgress} <span>{Math.min(questionIndex + (hasResponse ? 1 : 0), questionPool.length)} / {questionPool.length}</span></span><div className="path-progress-track"><span style={{ width: `${(Math.min(questionIndex + (hasResponse ? 1 : 0), questionPool.length) / questionPool.length) * 100}%` }} /></div></div>

              {view === "lesson" && (
                <section className="lesson-intro">
                  <div className="lesson-intro-icon"><CircleHelp aria-hidden="true" /></div>
                  <div><div className="eyebrow">{copy.play.shortVersion}</div><p>{currentLevel.intro}</p></div>
                </section>
              )}

              {currentQuestion && (
                <div className="challenge-layout">
                  <section className="challenge-card">
                    <div className="challenge-topline"><span className="challenge-type">{view === "quiz" ? <><Trophy aria-hidden="true" /> {copy.play.knowledgeCheck}</> : <><Target aria-hidden="true" /> {copy.play.yourChallenge}</>}</span><span className="challenge-counter">{copy.play.challenge} {Math.min(questionIndex + 1, questionPool.length)} <span>{copy.play.of}</span> {questionPool.length}</span></div>
                    <h2>{currentQuestion.prompt}</h2>
                    <p className="challenge-detail">{currentQuestion.detail}</p>
                    {currentQuestion.mode === "number" && (
                      <aside className="ai-concept-callout">
                        <strong>{copy.play.aiConcept}</strong>
                        <span>{copy.play.regression}</span>
                        <p>{copy.play.regressionDescription}</p>
                      </aside>
                    )}
                    {currentQuestionTerms.length > 0 && (
                      <div className="question-terms">
                        <button
                          className="question-terms-toggle"
                          type="button"
                          onClick={() =>
                            setTermsQuestionId(
                              questionTermsOpen ? null : currentQuestion.id,
                            )
                          }
                          aria-expanded={questionTermsOpen}
                          aria-controls={`question-terms-${currentQuestion.id}`}
                        >
                          <CircleHelp aria-hidden="true" />
                          {questionTermsOpen
                            ? copy.play.hideTerms
                            : fill(
                                currentQuestionTerms.length === 1
                                  ? copy.play.explainTerm
                                  : copy.play.explainTerms,
                                { count: currentQuestionTerms.length },
                              )}
                        </button>
                        <dl
                          className="question-terms-list"
                          id={`question-terms-${currentQuestion.id}`}
                          hidden={!questionTermsOpen}
                        >
                          {currentQuestionTerms.map(({ term, description }) => (
                            <div className="question-term" key={term}>
                              <dt>{term}</dt>
                              <dd>{description}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                    <div className="challenge-interaction">
                      {currentQuestion.mode === "choice" && (
                        <div className="answer-options" role="group" aria-label={copy.play.chooseAnswer}>
                          {currentQuestion.options.map((option, index) => (
                            <button
                              className={`answer-option${selectedChoice === option ? " answer-option-selected" : ""}`}
                              key={option}
                              onClick={() => setSelectedChoice(option)}
                              disabled={hasResponse}
                              aria-pressed={selectedChoice === option}
                            >
                              <span className="option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span><span className="option-indicator">{selectedChoice === option && <Check aria-hidden="true" />}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {currentQuestion.mode === "order" && (
                        <div className="order-list">
                          <p className="order-instructions">{copy.play.orderInstructions}</p>
                          {orderedItems.map((item, index) => (
                            <div className="order-item" key={item}><span className="order-index">{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><span className="order-controls"><button onClick={() => shiftOrderedItem(index, -1)} disabled={index === 0 || hasResponse} aria-label={fill(copy.play.moveUp, { item })}><ArrowUp aria-hidden="true" /></button><button onClick={() => shiftOrderedItem(index, 1)} disabled={index === orderedItems.length - 1 || hasResponse} aria-label={fill(copy.play.moveDown, { item })}><ArrowDown aria-hidden="true" /></button></span></div>
                          ))}
                        </div>
                      )}
                      {currentQuestion.mode === "number" && (
                        <form className="number-answer-form" onSubmit={(event) => { event.preventDefault(); submitAnswer(); }}>
                          <label htmlFor="number-answer">{copy.play.estimate} <span>({currentQuestion.unit})</span></label>
                          <div className="number-input-row"><input id="number-answer" type="number" step="any" value={numberAnswer} onChange={(event) => setNumberAnswer(event.target.value)} placeholder={copy.play.enterNumber} disabled={hasResponse} /><button className="primary-button number-submit" type="submit" disabled={!numberAnswer.trim() || hasResponse}>{copy.play.check} <ArrowRight aria-hidden="true" /></button></div>
                          <span className="number-input-hint">{copy.play.reasonableEstimate}</span>
                        </form>
                      )}
                    </div>

                    {hasResponse ? (
                      <div className={`answer-feedback${wasCorrect ? " feedback-correct" : " feedback-incorrect"}`} role="status">
                        <div className="feedback-icon">{wasCorrect ? <Check aria-hidden="true" /> : <CircleHelp aria-hidden="true" />}</div>
                        <div className="feedback-copy"><strong>{wasCorrect ? copy.play.correct : copy.play.tryAgain} <span>{fill(copy.play.xp, { points: wasCorrect ? 25 : 8 })}</span></strong><p>{currentQuestion.explanation}</p></div>
                        <button className="primary-button feedback-continue" onClick={continueAfterAnswer}>{questionIndex === questionPool.length - 1 ? view === "quiz" ? copy.play.seeResults : currentLevel.id === levels.length ? copy.play.finishLevel : copy.play.completeLevel : copy.play.nextChallenge} <ArrowRight aria-hidden="true" /></button>
                      </div>
                    ) : currentQuestion.mode !== "number" && (
                      <div className="challenge-actions"><span className="challenge-reward"><Sparkles aria-hidden="true" /> {copy.play.earnXp}</span><button className="primary-button submit-answer" onClick={submitAnswer} disabled={currentQuestion.mode === "choice" ? !selectedChoice : orderedItems.length !== currentQuestion.answer.length}>{copy.play.lockAnswer} <ArrowRight aria-hidden="true" /></button></div>
                    )}
                  </section>

                  <aside className="learning-aside">
                    {view === "lesson" ? (
                      <>
                        <div className="visual-explainer-card"><div className="eyebrow">{copy.play.visualEyebrow}</div><h3>{currentLevel.visualTitle}</h3><p>{currentLevel.visualDescription}</p>{currentLevel.id === 1 ? <div className="nested-diagram"><div className="nested-ai"><span>{locale === "fr" ? "INTELLIGENCE ARTIFICIELLE" : "ARTIFICIAL INTELLIGENCE"}</span><div className="nested-ml"><span>{locale === "fr" ? "APPRENTISSAGE AUTOMATIQUE" : "MACHINE LEARNING"}</span><div className="nested-dl"><span>{locale === "fr" ? <>APPRENTISSAGE<br />PROFOND</> : <>DEEP<br />LEARNING</>}</span></div></div></div><span className="diagram-caption">{copy.play.diagramCaption}</span></div> : currentLevel.id === 5 ? <div className="layer-diagram"><span className="layer-label">{locale === "fr" ? "ENTRÉE" : "INPUT"}</span><span className="layer-connector" /><span className="layer-label layer-label-active">{locale === "fr" ? "CACHÉE" : "HIDDEN"}</span><span className="layer-connector" /><span className="layer-label">{locale === "fr" ? "SORTIE" : "OUTPUT"}</span></div> : <div className="example-pills">{currentLevel.id === 2 ? <><span>{locale === "fr" ? "entrée" : "input"}</span><ArrowRight aria-hidden="true" /><span>{copy.play.knownLabel}</span><ArrowRight aria-hidden="true" /><span>{copy.play.learnPattern}</span></> : currentLevel.id === 3 ? <><span>{locale === "fr" ? "photo" : "photo"}</span><ArrowRight aria-hidden="true" /><span>{locale === "fr" ? "chat ou chien ?" : "cat or dog?"}</span></> : <><span>{locale === "fr" ? "mesures" : "measurements"}</span><ArrowRight aria-hidden="true" /><span>{locale === "fr" ? "un nombre estimé" : "an estimated number"}</span></>}</div>}</div>
                        <div className="hint-card"><span className="hint-icon"><Sparkles aria-hidden="true" /></span><div><strong>{copy.play.curiosityTitle}</strong><p>{copy.play.curiosityDescription}</p></div></div>
                        <div className="next-level-card"><span className="next-level-icon"><Layers aria-hidden="true" /></span><span><small>{copy.play.learningPath}</small><strong>{fill(copy.play.levelsCleared, { completed: progress.completed.length, total: levels.length })}</strong></span><ArrowRight aria-hidden="true" /></div>
                      </>
                    ) : (
                      <>
                        <div className="visual-explainer-card final-aside-card"><div className="eyebrow">{copy.play.finalJourneyEyebrow}</div><NeuralArtwork compact locale={locale} /><h3>{copy.play.finalJourneyTitle}</h3><p>{copy.play.finalJourneyDescription}</p></div>
                        <div className="hint-card"><span className="hint-icon"><Sparkles aria-hidden="true" /></span><div><strong>{copy.play.almostThere}</strong><p>{copy.play.savedAsYouGo}</p></div></div>
                      </>
                    )}
                  </aside>
                </div>
              )}

              {!currentQuestion && (
                <section className="completion-panel">
                  <span className="completion-icon">{view === "quiz" ? <Trophy aria-hidden="true" /> : <BadgeCheck aria-hidden="true" />}</span>
                  <div className="eyebrow">{view === "quiz" ? copy.play.quizEyebrow : fill(copy.play.levelComplete, { level: String(currentLevel.id).padStart(2, "0") })}</div>
                  <h2>{view === "quiz" ? copy.play.brainBuzzing : copy.play.connectedDots}</h2>
                  <p>{view === "quiz" ? copy.play.quizComplete : copy.play.levelCompleteDescription}</p>
                  <div className="completion-reward"><Sparkles aria-hidden="true" /> {view === "quiz" ? fill(copy.play.overallAccuracy, { accuracy }) : fill(copy.play.levelReward, { xp: progress.xp })}</div>
                  <button className="primary-button" onClick={() => { if (view === "quiz") setView("results"); else if (currentLevel.id < levels.length) { setActiveLevel(currentLevel.id + 1); } else { setView("dashboard"); } }}>
                    {view === "quiz" ? copy.play.finishQuiz : currentLevel.id < levels.length ? fill(copy.play.onToLevel, { level: currentLevel.id + 1 }) : copy.play.backDashboard} <ArrowRight aria-hidden="true" />
                  </button>
                </section>
              )}
              <footer className="app-footer"><span>{copy.play.footer}</span><span>{copy.dashboard.footerTagline}</span></footer>
            </motion.div>
          )}

          {view === "results" && (
            <motion.div
              key="results"
              className="page-content results-content"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <section className="results-card">
                <div className="results-art"><span className="results-sparkle results-sparkle-a">✳</span><span className="results-sparkle results-sparkle-b">✦</span><NeuralArtwork compact locale={locale} /><span className="results-art-caption"><Sparkles aria-hidden="true" /> {copy.results.artCaption}</span></div>
                <div className="results-heading"><div className="eyebrow"><Trophy aria-hidden="true" /> {copy.results.eyebrow}</div><h1>{copy.results.title} <span>{copy.results.titleHighlight}</span></h1><p>{copy.results.description}</p></div>
                <div className="results-stats"><div><Sparkles aria-hidden="true" /><strong>{progress.xp}</strong><span>{copy.results.totalXp}</span></div><div><Target aria-hidden="true" /><strong>{accuracy}%</strong><span>{copy.results.accuracy}</span></div><div><Layers aria-hidden="true" /><strong>{progress.completed.length}/{levels.length}</strong><span>{copy.results.levelsCleared}</span></div><div><Check aria-hidden="true" /><strong>{Object.values(progress.responses).filter(Boolean).length}</strong><span>{copy.results.answersCorrect}</span></div></div>
                <div className="results-badges"><div className="eyebrow">{copy.results.badges}</div><div className="results-badge-list">{achievements.map((badge) => { const Icon = badge.icon; return <span className={`results-badge${badge.unlocked ? " results-badge-unlocked" : ""}`} key={badge.name}><Icon aria-hidden="true" /> {badge.name}{badge.unlocked && <Check aria-label={copy.results.unlocked} />}</span>; })}</div></div>
                <div className="results-actions"><button className="primary-button" onClick={() => setView("dashboard")}><Home aria-hidden="true" /> {copy.results.dashboard}</button><button className="secondary-button" onClick={resetProgress}><RotateCcw aria-hidden="true" /> {copy.results.replay}</button></div>
                <p className="results-footnote">{copy.results.footnote}</p>
              </section>
              <footer className="app-footer"><span>{copy.results.footer}</span><span>{copy.dashboard.footerTagline}</span></footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
