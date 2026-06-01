import QuestionImportPage from "@/features/admin/QuestionImportPage";
import ProtectedLayout from "@/features/components/ProtectedLayout";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Create Test",
  description: "Create a timed assessment by uploading the CSV.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function Question() {
  return (
    <ProtectedLayout role={"admin"}>
      <QuestionImportPage />
    </ProtectedLayout>
  );
}
