<script setup>
// Decorative topology only: no real infrastructure addresses or monitoring data.
const nodes = [
  { x: 510, y: 72, hub: false },
  { x: 650, y: 154, hub: false },
  { x: 720, y: 46, hub: false },
  { x: 815, y: 220, hub: true },
  { x: 892, y: 94, hub: false },
  { x: 1014, y: 45, hub: true },
  { x: 1048, y: 195, hub: true },
  { x: 1191, y: 119, hub: false },
  { x: 1338, y: 56, hub: false },
  { x: 1385, y: 213, hub: true },
  { x: 1222, y: 262, hub: true },
  { x: 1398, y: 386, hub: false },
  { x: 1284, y: 448, hub: false },
  { x: 1110, y: 401, hub: true },
  { x: 968, y: 339, hub: false },
  { x: 800, y: 425, hub: false },
  { x: 628, y: 336, hub: false },
  { x: 1470, y: 120, hub: false },
];

const connections = [
  [0, 1], [1, 2], [1, 3], [1, 16], [2, 4], [3, 4],
  [3, 6], [3, 14], [3, 16], [4, 5], [4, 6], [5, 7],
  [6, 7], [6, 10], [6, 14], [7, 8], [7, 9], [7, 10],
  [8, 9], [8, 17], [9, 10], [9, 11], [9, 17], [10, 11],
  [10, 13], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16],
].map(([from, to], index) => ({
  id: index,
  path: `M ${nodes[from].x} ${nodes[from].y} L ${nodes[to].x} ${nodes[to].y}`,
}));

const packets = [
  { connection: 2, delay: -0.9, duration: 5.7 },
  { connection: 6, delay: -2.7, duration: 6.3 },
  { connection: 11, delay: -1.4, duration: 5.2 },
  { connection: 14, delay: -4.2, duration: 7.1 },
  { connection: 17, delay: -2.2, duration: 5.9 },
  { connection: 20, delay: -4.7, duration: 6.6 },
  { connection: 24, delay: -1.8, duration: 6.0 },
  { connection: 27, delay: -3.1, duration: 5.4 },
];
</script>

<template>
  <div class="network-background" aria-hidden="true">
    <svg
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMaxYMid slice"
      focusable="false"
      class="network-topology"
    >
      <g class="network-links">
        <path
          v-for="connection in connections"
          :key="connection.id"
          :d="connection.path"
          vector-effect="non-scaling-stroke"
        />
      </g>
      <g class="network-packets">
        <path
          v-for="packet in packets"
          :key="packet.connection"
          :d="connections[packet.connection].path"
          pathLength="100"
          vector-effect="non-scaling-stroke"
          :style="{
            '--packet-duration': packet.duration + 's',
            '--packet-delay': packet.delay + 's',
          }"
        />
      </g>
      <g>
        <g
          v-for="(node, index) in nodes"
          :key="index"
          class="network-node"
          :class="{ hub: node.hub }"
        >
          <circle
            v-if="node.hub"
            class="node-ring"
            :cx="node.x"
            :cy="node.y"
            r="7"
            vector-effect="non-scaling-stroke"
          />
          <circle :cx="node.x" :cy="node.y" :r="node.hub ? 2.8 : 1.8" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.network-background {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  color: var(--blue);
  mask-image: radial-gradient(ellipse at 84% 48%, #000 0%, #000 30%, transparent 82%);
}
.network-topology {
  display: block;
  width: 100%;
  height: 100%;
}
.network-links {
  fill: none;
  stroke: currentColor;
  stroke-width: 1;
  opacity: .24;
}
.network-node {
  fill: currentColor;
  opacity: .35;
}
.network-node.hub { opacity: .55; }
.node-ring {
  fill: none;
  stroke: currentColor;
  stroke-width: 1;
  opacity: .6;
}
.network-packets {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  opacity: .72;
}
.network-packets path {
  stroke-dasharray: 1.5 98.5;
  animation: transmit var(--packet-duration) linear var(--packet-delay) infinite;
}
@keyframes transmit {
  from { stroke-dashoffset: 100; }
  to { stroke-dashoffset: 0; }
}
:global([data-theme="light"]) .network-background {
  opacity: .62;
}
@media (max-width: 800px) {
  .network-background {
    opacity: .65;
    mask-image: radial-gradient(ellipse at 100% 28%, #000 0%, #000 16%, transparent 72%);
  }
  .network-topology { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .network-packets { display: none; }
  .network-packets path { animation: none; }
}
</style>
