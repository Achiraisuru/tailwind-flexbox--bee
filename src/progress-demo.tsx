"use client";

import { Progress } from "@/components/ui/progress";

type ProgressDemoProps = {
  progress: number;
};

export function ProgressDemo({ progress }: ProgressDemoProps) {
  return <Progress value={progress} className="w-full" />;
}
