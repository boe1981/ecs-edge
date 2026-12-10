"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ArrowLeft, Check, X, Share2, RotateCcw, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { questionsForDate, todayKey, QUESTIONS_PER_DAY } from "@/lib/daily-quiz";

type SavedState = { answers: (number | null)[] };

const storageKey = (date: string) => `ecs-quiz:${date}`;

function formatDate(dateKey: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function useCountdownToMidnightIST() {
  const [label, setLabel] = React.useState("");
  React.useEffect(() => {
    const tick = () => {
      // IST is UTC+05:30 with no daylight saving.
      const now = Date.now();
      const istNow = now + 5.5 * 3600_000;
      const nextMidnightIst = Math.floor(istNow / 86_400_000 + 1) * 86_400_000;
      const ms = nextMidnightIst - istNow;
      const h = Math.floor(ms / 3600_000);
      const m = Math.floor((ms % 3600_000) / 60_000);
      setLabel(`${h}h ${m}m`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return label;
}

export default function QuizClient() {
  const [date, setDate] = React.useState<string | null>(null);
  const [answers, setAnswers] = React.useState<(number | null)[]>([]);
  const countdown = useCountdownToMidnightIST();
  const [shareMsg, setShareMsg] = React.useState("");

  // Resolve the date on the client only (avoids server/client day mismatch).
  React.useEffect(() => {
    const d = todayKey();
    setDate(d);
    try {
      const raw = localStorage.getItem(storageKey(d));
      if (raw) {
        const saved = JSON.parse(raw) as SavedState;
        if (Array.isArray(saved.answers)) {
          setAnswers(saved.answers);
          return;
        }
      }
    } catch {
      /* ignore */
    }
    setAnswers(Array(QUESTIONS_PER_DAY).fill(null));
  }, []);

  const questions = React.useMemo(() => (date ? questionsForDate(date) : []), [date]);

  const persist = (next: (number | null)[]) => {
    setAnswers(next);
    if (date) {
      try {
        localStorage.setItem(storageKey(date), JSON.stringify({ answers: next }));
      } catch {
        /* ignore */
      }
    }
  };

  const choose = (qi: number, oi: number) => {
    if (answers[qi] != null) return;
    const next = [...answers];
    next[qi] = oi;
    persist(next);
  };

  const reset = () => persist(Array(questions.length).fill(null));

  const answeredCount = answers.filter((a) => a != null).length;
  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
  const done = questions.length > 0 && answeredCount === questions.length;

  const share = async () => {
    const grid = questions.map((q, i) => (answers[i] === q.answer ? "🟩" : "🟥")).join("");
    const text = `ECS EDGE Daily Quiz — ${date}\n${score}/${questions.length} ${grid}\nhttps://ecsedge.org/quiz`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setShareMsg("Result copied — paste it anywhere to share.");
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/15">
              <Image src="/logo.png" alt="ECS EDGE Logo" width={40} height={40} className="h-10 w-10 object-contain p-1" />
            </div>
            <span className="text-sm font-semibold tracking-wide">ECS EDGE</span>
          </Link>
          <Link href="/" className="flex items-center gap-1 text-sm text-slate-300 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Workshop
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 md:py-14">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Brain className="h-4 w-4" /> Daily Quiz
        </div>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Endoscopic Cardiac Surgery — Daily Quiz</h1>
        <p className="mt-3 text-slate-300">
          {date ? formatDate(date) : " "} · {QUESTIONS_PER_DAY} questions · new set every day at midnight IST
        </p>

        {date && (
          <div className="mt-6 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-amber-300 transition-all"
                style={{ width: `${(answeredCount / Math.max(questions.length, 1)) * 100}%` }}
              />
            </div>
            <span className="text-sm text-slate-300">
              {answeredCount}/{questions.length}
            </span>
          </div>
        )}

        <ol className="mt-8 space-y-6">
          {questions.map((q, qi) => {
            const picked = answers[qi];
            const answered = picked != null;
            return (
              <li key={q.id} className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-5 md:p-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-400">Q{qi + 1}</span>
                  <Badge variant="secondary" className="rounded-full">
                    {q.topic}
                  </Badge>
                </div>
                <p className="mt-3 text-lg font-medium text-white">{q.question}</p>
                <div className="mt-4 grid gap-2">
                  {q.options.map((opt, oi) => {
                    const isCorrect = oi === q.answer;
                    const isPicked = oi === picked;
                    let cls = "border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30";
                    if (answered) {
                      if (isCorrect) cls = "border-emerald-400/60 bg-emerald-400/15";
                      else if (isPicked) cls = "border-rose-400/60 bg-rose-400/15";
                      else cls = "border-white/10 bg-white/5 opacity-60";
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={answered}
                        onClick={() => choose(qi, oi)}
                        className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm text-slate-100 transition ${cls} disabled:cursor-default`}
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/25 text-xs">
                          {answered && isCorrect ? (
                            <Check className="h-3.5 w-3.5 text-emerald-300" />
                          ) : answered && isPicked ? (
                            <X className="h-3.5 w-3.5 text-rose-300" />
                          ) : (
                            String.fromCharCode(65 + oi)
                          )}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className="mt-4 rounded-2xl bg-slate-950/50 p-4 text-sm leading-relaxed text-slate-200">
                    <span className={picked === q.answer ? "font-semibold text-emerald-300" : "font-semibold text-rose-300"}>
                      {picked === q.answer ? "Correct. " : "Not quite. "}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {done && (
          <div className="mt-8 rounded-3xl border border-amber-300/30 bg-amber-300/10 p-6 text-center">
            <div className="text-sm text-amber-200">Today&apos;s score</div>
            <div className="mt-1 text-5xl font-semibold text-white">
              {score}/{questions.length}
            </div>
            <div className="mt-2 text-2xl">
              {questions.map((q, i) => (answers[i] === q.answer ? "🟩" : "🟥")).join("")}
            </div>
            <p className="mt-3 text-sm text-slate-300">Next quiz in {countdown}.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button className="rounded-2xl" onClick={share}>
                <Share2 className="mr-2 h-4 w-4" /> Share result
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/20 bg-transparent text-slate-100 hover:bg-white/10" onClick={reset}>
                <RotateCcw className="mr-2 h-4 w-4" /> Try again
              </Button>
            </div>
            {shareMsg && <p className="mt-3 text-xs text-slate-300">{shareMsg}</p>}
          </div>
        )}

        <p className="mt-10 text-xs leading-relaxed text-slate-400">
          For education and self-assessment only; not clinical guidance. Your answers stay on your device. Spotted an error? Write to{" "}
          <a className="underline hover:text-white" href="mailto:info@ecsedge.org">
            info@ecsedge.org
          </a>
          .
        </p>
      </main>
    </div>
  );
}
