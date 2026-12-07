import { Report } from "@/components/report";
import { ScoreTool } from "@/components/score-tool";

export default function Home() {
  return (
    <div className="space-y-8">
      <ScoreTool />
      <div id="report" className="scroll-mt-6"><Report /></div>
    </div>
  );
}
