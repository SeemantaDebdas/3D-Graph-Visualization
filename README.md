# 3D Network Graph Visualization

![3D Graph Visualization](assets/screenshot.png)

A high-performance, interactive 3D network graph visualization tool built with React, Three.js, and `react-force-graph-3d`. This application allows users to explore complex relational data in an immersive 3D environment with smooth animations and intuitive interactions.

## 🚀 Features

- **Interactive 3D Rendering**: Fully navigable 3D space using OrbitControls (rotate, zoom, pan).
- **Dynamic Node Labels**: 3D text labels for every node using `three-spritetext` for optimal performance.
- **Smart Hover Interactions**: 
  - Dynamic highlighting of hovered nodes and their direct neighbors.
  - Automatic dimming of unrelated nodes/links to reduce visual noise.
- **Node Focus Mechanism**: Smooth camera transitions to focus on a specific node and its local neighborhood upon clicking.
- **Advanced Visuals**: 
  - Subtle Bloom post-processing effect for a premium "tech" aesthetic.
  - Custom link styling and color palettes.
- **Control Interface**: Includes "Reset View" to quickly return to the global perspective.

## 🛠️ Tech Stack

- **React**: Core UI framework.
- **react-force-graph-3d**: 3D force-directed graph component.
- **Three.js**: underlying 3D engine.
- **three-spritetext**: Efficient 3D text rendering for node labels.
- **Postprocessing**: For high-quality visual effects (Bloom).
- **Vite**: Ultra-fast development environment and build tool.

## 📂 Project Structure

```text
/src
  /components
    Graph3D.jsx         # Core 3D graph logic and rendering
    GraphControls.jsx   # UI overlay for controls and titles
  /data
    mockGraph.js        # Dataset containing nodes and links
  /hooks
    useHighlight.js     # Custom logic for hover state management
  App.jsx               # Root application entry point
  index.css             # Global styling and aesthetic tokens
```

## 🚥 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (installed with Node.js)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SeemantaDebdas/3D-Graph-Visualization.git
   cd 3D-Graph-Visualization
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173`.

## 🎨 Customization

### Adjusting the Dataset
Modify `src/data/mockGraph.js` to change the underlying nodes and links. The graph supports common data formats for `ForceGraph3D`.

### Fine-Tuning Physics
The physics engine (forces, distance, centering) can be adjusted within `src/components/Graph3D.jsx` using `d3Force` methods.

## 📄 License

This project is open-source and available under the MIT License.
