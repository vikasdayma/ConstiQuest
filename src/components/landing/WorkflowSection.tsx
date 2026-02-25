// import { useCallback, useMemo } from "react";
// import { motion } from "framer-motion";
// import ReactFlow, {
//   Background,
//   Controls,
//   type Node,
//   type Edge,
//   MarkerType,
//   Position,
// } from "reactflow";
// import "reactflow/dist/style.css";

// const nodeStyle = {
//   background: "hsl(40, 33%, 97%)",
//   border: "1px solid hsl(40, 15%, 88%)",
//   borderRadius: "12px",
//   padding: "12px 20px",
//   fontSize: "13px",
//   fontWeight: 500,
//   color: "hsl(0, 0%, 12%)",
//   fontFamily: '"DM Sans", sans-serif',
// };

// const inputStyle = { ...nodeStyle, borderLeft: "3px solid hsl(100, 15%, 49%)" };
// const processStyle = { ...nodeStyle, borderLeft: "3px solid hsl(20, 50%, 87%)" };
// const outputStyle = { ...nodeStyle, borderLeft: "3px solid hsl(0, 0%, 12%)" };

// const initialNodes: Node[] = [
//   { id: "1", position: { x: 100, y: 0 }, data: { label: "📄 Upload Resumes" }, style: inputStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
//   { id: "2", position: { x: 350, y: 0 }, data: { label: "📋 Job Description Input" }, style: inputStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
//   { id: "3", position: { x: 150, y: 120 }, data: { label: "🧠 NLP Processing" }, style: processStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
//   { id: "4", position: { x: 300, y: 120 }, data: { label: "🔗 Semantic Matching" }, style: processStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
//   { id: "5", position: { x: 150, y: 240 }, data: { label: "📊 Score Calculation" }, style: outputStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
//   { id: "6", position: { x: 300, y: 240 }, data: { label: "🏆 Ranked Output" }, style: outputStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
// ];

// const edgeDefaults = {
//   type: "smoothstep" as const,
//   animated: true,
//   markerEnd: { type: MarkerType.ArrowClosed, color: "hsl(100, 15%, 49%)" },
//   style: { stroke: "hsl(100, 15%, 49%)", strokeWidth: 1.5 },
// };

// const initialEdges: Edge[] = [
//   { id: "e1-3", source: "1", target: "3", ...edgeDefaults },
//   { id: "e2-4", source: "2", target: "4", ...edgeDefaults },
//   { id: "e3-5", source: "3", target: "5", ...edgeDefaults },
//   { id: "e4-5", source: "4", target: "5", ...edgeDefaults },
//   { id: "e4-6", source: "4", target: "6", ...edgeDefaults },
//   { id: "e5-6", source: "5", target: "6", ...edgeDefaults },
// ];

// const WorkflowSection = () => {
//   const nodes = useMemo(() => initialNodes, []);
//   const edges = useMemo(() => initialEdges, []);

//   return (
//     <section id="workflow" className="py-24">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-100px" }}
//           className="text-center mb-12"
//         >
//           <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
//             How It Works
//           </h2>
//           <p className="text-muted-foreground max-w-xl mx-auto">
//             A visual representation of the system's data flow.
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
//           style={{ height: 420 }}
//         >
//           <ReactFlow
//             nodes={nodes}
//             edges={edges}
//             fitView
//             attributionPosition="bottom-left"
//             proOptions={{ hideAttribution: true }}
//             nodesDraggable={false}
//             nodesConnectable={false}
//             zoomOnScroll={false}
//             panOnDrag={false}
//           >
//             <Background color="hsl(40, 15%, 88%)" gap={20} size={1} />
//           </ReactFlow>
//         </motion.div>

//         <p className="text-center text-xs text-muted-foreground mt-4 italic">
       
//         </p>
//       </div>
//     </section>
//   );
// };

// export default WorkflowSection;

import { useMemo } from "react";
import { motion } from "framer-motion";
import ReactFlow, {
  Background,
  type Node,
  type Edge,
  MarkerType,
  Position,
} from "reactflow";
import "reactflow/dist/style.css";

const nodeStyle = {
  background: "#fafaf9",
  border: "1px solid #e5e1da",
  borderRadius: "12px",
  padding: "12px 20px",
  fontSize: "13px",
  fontWeight: 500,
  color: "#1c1917",
  fontFamily: '"DM Sans", sans-serif',
};


const inputStyle   = { ...nodeStyle, borderLeft: "3px solid #3d6b33", background: "#e6f0e4" };
const processStyle = { ...nodeStyle, borderLeft: "3px solid #a85f1e", background: "#faeadb" };
const outputStyle  = { ...nodeStyle, borderLeft: "3px solid #2e5490", background: "#e3ecf7" };

const initialNodes: Node[] = [
  { id: "1", position: { x: 100, y: 0   }, data: { label: "📄 Upload Resumes"        }, style: inputStyle,   sourcePosition: Position.Bottom, targetPosition: Position.Top },
  { id: "2", position: { x: 350, y: 0   }, data: { label: "📋 Job Description Input" }, style: inputStyle,   sourcePosition: Position.Bottom, targetPosition: Position.Top },
  { id: "3", position: { x: 150, y: 120 }, data: { label: "🧠 NLP Processing"        }, style: processStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
  { id: "4", position: { x: 300, y: 120 }, data: { label: "🔗 Semantic Matching"     }, style: processStyle, sourcePosition: Position.Bottom, targetPosition: Position.Top },
  { id: "5", position: { x: 150, y: 240 }, data: { label: "📊 Score Calculation"     }, style: outputStyle,  sourcePosition: Position.Bottom, targetPosition: Position.Top },
  { id: "6", position: { x: 300, y: 240 }, data: { label: "🏆 Ranked Output"         }, style: outputStyle,  sourcePosition: Position.Bottom, targetPosition: Position.Top },
];


const edgeDefaults = {
  type: "smoothstep" as const,
  animated: true,
  markerEnd: { type: MarkerType.ArrowClosed, color: "#7a9975" },
  style: { stroke: "#7a9975", strokeWidth: 1.5 },
};

const initialEdges: Edge[] = [
  { id: "e1-3", source: "1", target: "3", ...edgeDefaults },
  { id: "e2-4", source: "2", target: "4", ...edgeDefaults },
  { id: "e3-5", source: "3", target: "5", ...edgeDefaults },
  { id: "e4-5", source: "4", target: "5", ...edgeDefaults },
  { id: "e4-6", source: "4", target: "6", ...edgeDefaults },
  { id: "e5-6", source: "5", target: "6", ...edgeDefaults },
];

const WorkflowSection = () => {
  const nodes = useMemo(() => initialNodes, []);
  const edges = useMemo(() => initialEdges, []);

  return (
    <section id="workflow" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A visual representation of the system's data flow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
          style={{ height: 420 }}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges}
            fitView
            fitViewOptions={{ padding: 0.21 }}  /* ← ~95% zoom, adds breathing room */
            attributionPosition="bottom-left"
            proOptions={{ hideAttribution: true }}
            /* ── interaction: fully locked down so page scroll is never stolen ── */
            nodesDraggable={false}
            nodesConnectable={false}
            nodesFocusable={false}
            edgesFocusable={false}
            zoomOnScroll={false}        /* wheel scrolls the PAGE, not the canvas */
            zoomOnPinch={false}
            zoomOnDoubleClick={false}
            panOnDrag={false}
            panOnScroll={false}
            preventScrolling={false}   /* ← key: lets wheel events bubble up */
            elementsSelectable={false}
          >
        <Background color="rgba(111,111,111,1)" gap={20} size={1} />
          </ReactFlow>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkflowSection;