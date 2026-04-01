# 3D Graph Visualization Tool (React + react-force-graph)

## Overview

Build a 3D interactive graph visualization tool using mock data. The tool should support node exploration, hover interactions, and camera focus behavior with light visual polish.

---

## Tech Stack

* React (latest stable)
* react-force-graph (3D)
* three.js (via react-force-graph)
* drei (optional, for text rendering helpers)
* postprocessing (for subtle visual effects)

---

## Core Features

### 1. 3D Graph Rendering

* Use `react-force-graph-3d`
* Render nodes and links in 3D space
* Enable orbit controls (default behavior)

---

### 2. Mock Data Structure

```ts
type Node = {
  id: string;
  label: string;
  group?: number;
};

type Link = {
  source: string;
  target: string;
};

type GraphData = {
  nodes: Node[];
  links: Link[];
};
```

#### Example Data

```js
const data = {
  nodes: [
    { id: "A", label: "Node A" },
    { id: "B", label: "Node B" },
    { id: "C", label: "Node C" }
  ],
  links: [
    { source: "A", target: "B" },
    { source: "A", target: "C" }
  ]
};
```

---

### 3. 3D Text Nodes

#### Requirement

Each node must display a label as 3D text.

#### Approach

* Override default node rendering using `nodeThreeObject`
* Use `three-spritetext` for performance

#### Implementation

```js
import SpriteText from "three-spritetext";

nodeThreeObject={node => {
  const sprite = new SpriteText(node.label);
  sprite.color = "white";
  sprite.textHeight = 8;
  return sprite;
}}
```

---

### 4. Hover Interactions

#### Requirements

* Highlight hovered node
* Highlight connected links
* Highlight neighboring nodes
* Dim unrelated nodes

#### State Management

```js
const [hoverNode, setHoverNode] = useState(null);
const [highlightNodes, setHighlightNodes] = useState(new Set());
const [highlightLinks, setHighlightLinks] = useState(new Set());
```

#### Logic

* On hover:

  * Add node to highlight set
  * Traverse graph to find neighbors
  * Add links and nodes to highlight sets

* On unhover:

  * Clear all highlight sets

---

### 5. Click to Focus (Neighborhood View)

#### Behavior

* Clicking a node:

  * Moves camera toward the node
  * Frames the node and its immediate neighbors
  * Slight zoom-in animation

#### Implementation

```js
fgRef.current.cameraPosition(
  {
    x: node.x * 1.5,
    y: node.y * 1.5,
    z: node.z * 1.5
  },
  node,
  1000
);
```

#### Optional Enhancements

* Isolate subgraph
* Add reset camera button

---

### 6. Link Styling

```js
linkWidth={link => highlightLinks.has(link) ? 3 : 1}
linkColor={link => highlightLinks.has(link) ? "orange" : "#999"}
```

---

### 7. Node Styling

```js
nodeColor={node => {
  if (highlightNodes.has(node)) return "orange";
  if (hoverNode) return "rgba(255,255,255,0.2)";
  return "white";
}}
```

---

### 8. Post-Processing Effects (Subtle)

#### Goal

Enhance visuals without affecting performance significantly.

#### Effects

* Bloom (low intensity)
* FXAA (anti-aliasing)
* Optional depth of field

#### Guidelines

* Bloom strength: ~0.3
* Keep effects minimal
* Ensure smooth performance

---

### 9. Performance Considerations

* Limit node count (100–500 for mock data)
* Use SpriteText instead of heavy 3D geometry
* Avoid frequent state updates on hover
* Optimize re-renders

---

### 10. Project Structure

```
/src
  /components
    Graph3D.jsx
    GraphControls.jsx
  /data
    mockGraph.js
  /hooks
    useGraphHighlight.js
  App.jsx
```

---

### 11. Graph3D Component Responsibilities

* Initialize ForceGraph3D
* Handle hover and click interactions
* Manage camera transitions
* Apply node/link styling
* Integrate post-processing

---

### 12. Optional Enhancements (Future Scope)

* Node clustering
* Search and focus node
* Dynamic data loading
* Edge direction indicators
* Physics tuning (link distance, charge strength)

---

## Deliverables

* Fully functional React application
* Interactive 3D graph visualization
* Clean and modular codebase
* Mock dataset included
* Smooth user interactions

---

## Acceptance Criteria

* [ ] Graph renders in 3D
* [ ] Nodes display readable text labels
* [ ] Hover highlights nodes and neighbors
* [ ] Clicking node focuses camera smoothly
* [ ] Subtle post-processing is applied
* [ ] Performance remains smooth

---

## Notes

* Prioritize smooth UX over heavy visuals
* Keep interactions responsive
* Build with scalability in mind
* Start simple, then layer complexity
