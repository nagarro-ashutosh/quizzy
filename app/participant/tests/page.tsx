import ProtectedLayout from "@/features/components/ProtectedLayout";
import TestListPage from "@/features/participant/TestListPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Tests",
  description:
    "Participant test listing with pending, attempted, and expired assessment states.",
  alternates: {
    canonical: "/participant/tests",
  },
  // robots: {
  //   index: true,
  //   follow: true,
  // },
};
export default function Page() {
  return (
    <ProtectedLayout role="participant">
      <TestListPage />
    </ProtectedLayout>
  );
}
