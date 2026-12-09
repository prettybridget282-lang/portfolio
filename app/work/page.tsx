import type { Metadata } from "next";
import { AllWork } from "@/app/components/all-work";

export const metadata: Metadata = { title: "All work" };

// "View all" on the home page lands here (9 Dec): every project, Biba-style.
export default function AllWorkPage() {
  return (
    <main>
      <AllWork />
    </main>
  );
}
