/*
  Maps a lesson block to its component by `type`. Unknown types render a quiet
  notice rather than crashing (defensive — content is authored separately).
  courseId / lessonId / blockIndex are threaded to blocks that persist state
  (quiz, mission) so their storage keys are course-scoped and content-versioned.
*/
import TextBlock from "./TextBlock.jsx";
import Callout from "./Callout.jsx";
import CodeBlock from "./CodeBlock.jsx";
import Walkthrough from "./Walkthrough.jsx";
import Quiz from "./Quiz.jsx";
import PredictOutput from "./PredictOutput.jsx";
import SpotTheBug from "./SpotTheBug.jsx";
import Sandbox from "./Sandbox.jsx";
import Compare from "./Compare.jsx";
import Table from "./Table.jsx";
import Mission from "./Mission.jsx";

const REGISTRY = {
  text: TextBlock,
  callout: Callout,
  code: CodeBlock,
  walkthrough: Walkthrough,
  quiz: Quiz,
  "predict-output": PredictOutput,
  "spot-the-bug": SpotTheBug,
  sandbox: Sandbox,
  compare: Compare,
  table: Table,
  mission: Mission,
};

export default function BlockRenderer({ block, courseId, lessonId, blockIndex }) {
  const Component = REGISTRY[block.type];
  if (!Component) {
    return (
      <div className="block block-unknown">
        <p className="unknown-note">Unsupported block type: {String(block.type)}</p>
      </div>
    );
  }
  return <Component block={block} courseId={courseId} lessonId={lessonId} blockIndex={blockIndex} />;
}
