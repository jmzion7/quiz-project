"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityType =
  | "bold-adventurer"
  | "sweet-enthusiast"
  | "social-butterfly"
  | "night-owl"
  | "health-nut"
  | "artisan-snob";

interface PersonalityInfo {
  name: string;
  coffee: string;
  tagline: string;
  image: string;
}

const personalities: Record<PersonalityType, PersonalityInfo> = {
  "bold-adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/images/bold-adventurer.jpg",
  },
  "sweet-enthusiast": {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/images/sweet-enthusiast.jpg",
  },
  "social-butterfly": {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
    image: "/images/social-butterfly.jpg",
  },
  "night-owl": {
    name: "Night Owl",
    coffee: "Red Eye",
    tagline: "Sleep is optional",
    image: "/images/night-owl.jpg",
  },
  "health-nut": {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    image: "/images/health-nut.jpg",
  },
  "artisan-snob": {
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/images/artisan-snob.jpg",
  },
};

interface Answer {
  text: string;
  emoji: string;
  type: PersonalityType;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "What's your ideal Saturday morning?",
    answers: [
      { text: "Up early for a run or adventure", emoji: "🏃", type: "bold-adventurer" },
      { text: "Slow morning, comfy blanket, good book", emoji: "📚", type: "sweet-enthusiast" },
      { text: "Brunch plans with friends", emoji: "🥂", type: "social-butterfly" },
      { text: "Still recovering from last night", emoji: "😴", type: "night-owl" },
      { text: "Yoga or a healthy smoothie first", emoji: "🧘", type: "health-nut" },
      { text: "Farmers market for specialty ingredients", emoji: "🥐", type: "artisan-snob" },
    ],
  },
  {
    question: "You're planning a vacation. What sounds best?",
    answers: [
      { text: "Backpacking somewhere off the beaten path", emoji: "🎒", type: "bold-adventurer" },
      { text: "Beach resort with umbrella drinks", emoji: "🏖️", type: "sweet-enthusiast" },
      { text: "Group trip with your closest friends", emoji: "👯", type: "social-butterfly" },
      { text: "City known for nightlife", emoji: "🌃", type: "night-owl" },
      { text: "Wellness retreat or hiking trip", emoji: "🥾", type: "health-nut" },
      { text: "Food & wine tour in a foreign country", emoji: "🍷", type: "artisan-snob" },
    ],
  },
  {
    question: "It's Friday night. Where are you?",
    answers: [
      { text: "Trying that new extreme escape room", emoji: "🔐", type: "bold-adventurer" },
      { text: "Movie night with snacks at home", emoji: "🍿", type: "sweet-enthusiast" },
      { text: "House party or bar with the crew", emoji: "🎉", type: "social-butterfly" },
      { text: "Out until 3am, obviously", emoji: "🌙", type: "night-owl" },
      { text: "Early gym session, then early to bed", emoji: "💪", type: "health-nut" },
      { text: "Intimate dinner at an underrated restaurant", emoji: "🍽️", type: "artisan-snob" },
    ],
  },
  {
    question: "What's on your breakfast plate?",
    answers: [
      { text: "Black coffee, maybe some eggs, let's go", emoji: "🍳", type: "bold-adventurer" },
      { text: "Pancakes with extra syrup", emoji: "🥞", type: "sweet-enthusiast" },
      { text: "Whatever everyone else is having", emoji: "🤷", type: "social-butterfly" },
      { text: "Breakfast? It's 2pm", emoji: "⏰", type: "night-owl" },
      { text: "Avocado toast and a green juice", emoji: "🥑", type: "health-nut" },
      { text: "Sourdough I made myself with cultured butter", emoji: "🍞", type: "artisan-snob" },
    ],
  },
  {
    question: "How do you approach a new hobby?",
    answers: [
      { text: "Jump in headfirst, figure it out later", emoji: "🚀", type: "bold-adventurer" },
      { text: "Pick something cozy and relaxing", emoji: "🧶", type: "sweet-enthusiast" },
      { text: "Whatever my friends are into", emoji: "👥", type: "social-butterfly" },
      { text: "Anything I can do late at night", emoji: "🦉", type: "night-owl" },
      { text: "Something active that keeps me fit", emoji: "🏋️", type: "health-nut" },
      { text: "Research obsessively, buy the best gear", emoji: "🔍", type: "artisan-snob" },
    ],
  },
  {
    question: "What's your texting style?",
    answers: [
      { text: "Short, direct, no fluff", emoji: "💬", type: "bold-adventurer" },
      { text: "Lots of emojis and exclamation points!!", emoji: "✨", type: "sweet-enthusiast" },
      { text: "Always in multiple group chats", emoji: "📱", type: "social-butterfly" },
      { text: '"Sorry just saw this" at midnight', emoji: "🌜", type: "night-owl" },
      { text: "Voice memos while walking", emoji: "🎙️", type: "health-nut" },
      { text: "Perfectly punctuated paragraphs", emoji: "📝", type: "artisan-snob" },
    ],
  },
];

type QuizState = "welcome" | "quiz" | "results";

export default function Home() {
  const [state, setState] = useState<QuizState>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);

  const handleStart = () => {
    setState("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (type: PersonalityType) => {
    const newAnswers = [...answers, type];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setState("results");
    }
  };

  const handleRestart = () => {
    setState("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const calculateResults = () => {
    const counts: Record<PersonalityType, number> = {
      "bold-adventurer": 0,
      "sweet-enthusiast": 0,
      "social-butterfly": 0,
      "night-owl": 0,
      "health-nut": 0,
      "artisan-snob": 0,
    };

    answers.forEach((type) => {
      counts[type]++;
    });

    const results = Object.entries(counts)
      .map(([type, count]) => ({
        type: type as PersonalityType,
        percentage: Math.round((count / questions.length) * 100),
      }))
      .sort((a, b) => b.percentage - a.percentage);

    return results;
  };

  if (state === "welcome") {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-[#fffbf5] rounded-2xl shadow-lg p-8 md:p-12 max-w-lg w-full text-center">
          <div className="text-6xl mb-6">☕</div>
          <h1 className="text-3xl md:text-4xl font-bold text-[#3d3024] mb-4">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-lg text-[#5c4d3d] mb-8">
            Answer 6 quick questions and discover which coffee drink matches your vibe.
            Your perfect cup is waiting!
          </p>
          <button
            onClick={handleStart}
            className="bg-[#8b7355] hover:bg-[#a08b70] text-white font-semibold py-3 px-8 rounded-xl text-lg transition-colors duration-200"
          >
            Start Quiz
          </button>
          <p className="text-sm text-[#8b7355] mt-6">
            Brought to you by Basecamp Coffee
          </p>
        </div>
      </div>
    );
  }

  if (state === "quiz") {
    const question = questions[currentQuestion];

    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-[#fffbf5] rounded-2xl shadow-lg p-6 md:p-10 max-w-2xl w-full">
          <div className="text-center mb-6">
            <p className="text-[#8b7355] font-semibold">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <div className="w-full bg-[#e8ddd0] rounded-full h-2 mt-2">
              <div
                className="bg-[#8b7355] h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-[#3d3024] text-center mb-8">
            {question.question}
          </h2>

          <div className="grid gap-3">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer.type)}
                className="flex items-center gap-4 bg-white hover:bg-[#f5ebe0] border-2 border-[#e8ddd0] hover:border-[#8b7355] rounded-xl p-4 text-left transition-all duration-200"
              >
                <span className="text-2xl">{answer.emoji}</span>
                <span className="text-[#3d3024] font-medium">{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (state === "results") {
    const results = calculateResults();

    return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#fffbf5] rounded-2xl shadow-lg p-6 md:p-10 mb-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-[#3d3024] mb-2">
              Your Coffee Personality Results
            </h1>
            <p className="text-[#5c4d3d]">
              Here&apos;s your complete coffee personality breakdown
            </p>
          </div>

          <div className="space-y-4">
            {results.map((result, index) => {
              const personality = personalities[result.type];
              const isTop = index === 0;

              return (
                <div
                  key={result.type}
                  className={`bg-[#fffbf5] rounded-2xl shadow-lg overflow-hidden ${
                    isTop ? "ring-2 ring-[#8b7355]" : ""
                  }`}
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0">
                      <Image
                        src={personality.image}
                        alt={personality.name}
                        fill
                        className="object-cover"
                      />
                      {isTop && (
                        <div className="absolute top-3 left-3 bg-[#8b7355] text-white text-xs font-bold px-3 py-1 rounded-full">
                          TOP MATCH
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl md:text-2xl font-bold text-[#3d3024]">
                          {personality.name}
                        </h3>
                        <span className="text-2xl md:text-3xl font-bold text-[#8b7355]">
                          {result.percentage}%
                        </span>
                      </div>
                      <div className="w-full bg-[#e8ddd0] rounded-full h-3 mb-4">
                        <div
                          className="bg-[#8b7355] h-3 rounded-full transition-all duration-500"
                          style={{ width: `${result.percentage}%` }}
                        />
                      </div>
                      <p className="text-[#5c4d3d] italic mb-2">
                        &ldquo;{personality.tagline}&rdquo;
                      </p>
                      <p className="text-[#3d3024] font-semibold">
                        Your drink: {personality.coffee}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={handleRestart}
              className="bg-[#8b7355] hover:bg-[#a08b70] text-white font-semibold py-3 px-8 rounded-xl text-lg transition-colors duration-200"
            >
              Take Quiz Again
            </button>
            <p className="text-sm text-[#8b7355] mt-4">
              Share your results with friends!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
