import type { Metadata } from "next";
import QuizClient from "./QuizClient";

export const metadata: Metadata = {
  title: "Daily ECS Quiz | ECS EDGE",
  description:
    "Five new questions every day on endoscopic cardiac surgery: patient selection, perfusion, TEE, mitral repair, TECAB and more. Free, no sign-up.",
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: "Daily ECS Quiz | ECS EDGE",
    description: "Five new endoscopic cardiac surgery questions every day. Free, no sign-up.",
    url: "https://ecsedge.org/quiz",
    siteName: "ECS EDGE",
    images: [{ url: "/og-ecs-edge.jpg", width: 1200, height: 630, alt: "ECS EDGE Daily Quiz" }],
    type: "website",
  },
};

export default function QuizPage() {
  return <QuizClient />;
}
