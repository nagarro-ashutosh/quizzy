import type { Metadata } from "next";
import ResultPage from "../../../../features/participant/ResultPage";
import AppLayout from "@/features/components/AppLayout";
import { Typography } from "@mui/material";

export const metadata: Metadata = {
  title: "Shared Assessment Result",
  description:
    "Shared assessment result summary with score and per-question breakdown.",
  alternates: {
    canonical: "/share/results",
  },
  openGraph: {
    title: "Shared Assessment Result",
    description: "Open a shared Quizzy result summary.",
    type: "article",
  },
};

export default function Page() {
  return (
    <AppLayout>
      <section aria-label="Shared result">
        <ResultPage isSharedPage={true} />
      </section>
    </AppLayout>
  );
}
