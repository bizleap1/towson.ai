"use client";

import SubPageClient from "./SubPageClient";
import TrainingSection from "./TrainingSection";

export default function TrainingenPageClient() {
  return <SubPageClient>{(goToContact) => <TrainingSection onOpenContact={goToContact} />}</SubPageClient>;
}
