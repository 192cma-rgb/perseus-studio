import React from 'react';
import { motion } from 'framer-motion';

export function ConstellationBg() {
  // Create some static random positions for nodes to avoid hydration mismatches
  const nodes = [
    { x: 10, y: 20 }, { x: 30, y: 40 }, { x: 20, y: 70 },
    { x: 50, y: 30 }, { x: 70, y: 15 }, { x: 80, y: 60 },
    { x: 60, y: 80 }, { x: 90, y: 35 }, { x: 40, y: 90 }
  ];

  const edges = [
    [0, 1], [1, 2], [1, 3], [3, 4], [3, 5],
    [5, 6], [4, 7], [5, 7], [2, 8], [6, 8]
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 dark:opacity-30 flex items-center justify-center">
      <motion.svg
        className="w-[120%] h-[120%] min-w-[800px] text-accent"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        animate={{
          rotate: [0, 2, -2, 0],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {edges.map(([a, b], i) => (
          <line
            key={`edge-${i}`}
            x1={`${nodes[a].x}%`}
            y1={`${nodes[a].y}%`}
            x2={`${nodes[b].x}%`}
            y2={`${nodes[b].y}%`}
            stroke="currentColor"
            strokeWidth="0.2"
            strokeOpacity="0.5"
          />
        ))}
        {nodes.map((node, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={`${node.x}%`}
            cy={`${node.y}%`}
            r="0.8"
            fill="currentColor"
            animate={{
              opacity: [0.5, 1, 0.5],
              r: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_80%)]"></div>
    </div>
  );
}