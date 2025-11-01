import { Progress } from "@/components/ui/progress";

type ProgressDemoProps = {
  progress: number;
};

export function ProgressBar({ progress }: ProgressDemoProps) {
  return <Progress value={progress} className="w-full" />;
}
