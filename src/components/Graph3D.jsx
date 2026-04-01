import React, { useRef, useMemo, useEffect } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import SpriteText from 'three-spritetext';
import { useGraphHighlight } from '../hooks/useGraphHighlight';
import * as THREE from 'three';

/**
 * Create a pill-shaped canvas texture with proper rounded ends
 */
function createPillTexture(fillColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const w = canvas.width;
  const h = canvas.height;
  const r = h / 2;

  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  ctx.roundRect(0, 0, w, h, r);
  ctx.fillStyle = fillColor;
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Stark HUD pill — glowing cyan/blue
const highlightPillTexture = createPillTexture('rgba(1, 95, 136, 0.8)');

export default function Graph3D({ data }) {
  const fgRef = useRef();
  const {
    focusNode,
    hoverNode,
    highlightNodes,
    highlightLinks,
    handleNodeFocus,
    handleNodeHover
  } = useGraphHighlight(data);

  const objectCache = useRef(new Map());

  const handleClick = (node) => {
    if (!fgRef.current) return;
    const distance = 200;
    const distRatio = 1 + distance / Math.hypot(node.x, node.y, node.z);

    fgRef.current.cameraPosition(
      { x: node.x * distRatio, y: node.y * distRatio, z: node.z * distRatio },
      node,
      1000
    );
  };

  const getNodeThreeObject = React.useCallback(node => {
    const group = new THREE.Group();
    const geometry = new THREE.SphereGeometry(2, 16, 16);
    // Default: dark blue-grey sphere
    const material = new THREE.MeshBasicMaterial({ color: 0x1a3050, transparent: true, opacity: 0.9 });
    const sphere = new THREE.Mesh(geometry, material);
    group.add(sphere);

    const sprite = new SpriteText(node.label || node.id);
    sprite.textHeight = 4;
    sprite.fontWeight = "600";
    sprite.fontFace = "Poppins";
    sprite.color = '#6ec8e8'; // Default: muted cyan text
    sprite.position.y = 5;
    sprite.material.depthTest = false;
    sprite.material.depthWrite = false;
    sprite.renderOrder = 999;

    group.add(sprite);
    group.userData = { sphere, sprite };
    objectCache.current.set(node.id, group);

    return group;
  }, []);

  const getLinkThreeObject = React.useCallback(link => {
    const group = new THREE.Group();
    const isHighlighted = highlightLinks.has(link);

    let isConnected = false;
    if (focusNode) {
      const sId = link.source.id || link.source;
      const tId = link.target.id || link.target;
      isConnected = sId === focusNode.id || tId === focusNode.id;
    }

    // Only add pill background for highlighted links
    if (isHighlighted) {
      const pillMaterial = new THREE.SpriteMaterial({
        map: highlightPillTexture,
        depthTest: false,
        transparent: true,
      });
      const pillSprite = new THREE.Sprite(pillMaterial);
      const textLen = (link.type || 'LINK').length;
      pillSprite.scale.set(textLen * 1.1 + 3, 3.6, 1);
      pillSprite.renderOrder = 1000;
      group.add(pillSprite);
    }

    // Create the text label
    const sprite = new SpriteText(link.type || 'LINK');
    sprite.textHeight = 1.6;
    sprite.fontFace = "Poppins";
    sprite.fontWeight = "600";

    let textColor = '#2a4a66'; // Muted blue-teal for idle edges
    if (isHighlighted) {
      textColor = '#ffffff'; // Bright white on cyan pill
    } else if (focusNode && !isConnected) {
      textColor = 'rgba(10, 21, 32, 0.5)'; // Nearly invisible
    }

    sprite.color = textColor;
    sprite.material.depthTest = false;
    sprite.renderOrder = 1001;
    group.add(sprite);

    return group;
  }, [highlightLinks, focusNode]);

  // Sync Node visual changes
  useEffect(() => {
    data.nodes.forEach(node => {
      const group = objectCache.current.get(node.id);
      if (!group) return;
      const { sphere, sprite } = group.userData;

      let color = '#6ec8e8'; // Default: muted cyan
      let sphereColor = 0x1a3050; // Dark navy sphere
      let scale = 1;

      if (highlightNodes.has(node)) {
        color = '#ffffff'; // Bright white text
        sphereColor = 0x00b4ff; // Arc reactor blue glow
        scale = 1.3;
      } else if (focusNode && focusNode.id !== node.id) {
        color = 'rgba(100, 180, 220, 0.25)';
        sphereColor = 0x0a1a2a;
      }

      // Hover feedback
      if (hoverNode && hoverNode.id === node.id && !highlightNodes.has(node)) {
        color = '#aaddf5';
        sphereColor = 0x0d4a7a; // Brighter navy on hover
        scale = 1.15;
      }

      sprite.color = color;
      sphere.material.color.setHex(sphereColor);
      sphere.scale.set(scale, scale, scale);
    });
  }, [highlightNodes, focusNode, hoverNode, data.nodes]);

  // Force re-render link objects when highlight state changes
  useEffect(() => {
    if (fgRef.current) fgRef.current.refresh();
  }, [highlightLinks, focusNode]);

  return (
    <ForceGraph3D
      ref={fgRef}
      graphData={data}
      nodeLabel=""
      nodeThreeObject={getNodeThreeObject}
      linkColor={link => (highlightLinks.has(link) ? "#00b4ff" : "rgba(40, 100, 160, 0.35)")}
      linkWidth={link => (highlightLinks.has(link) ? 2 : 1)}
      linkDirectionalParticles={link => (highlightLinks.has(link) ? 3 : 0)}
      linkDirectionalParticleWidth={1.5}
      linkDirectionalParticleColor={() => "#00d4ff"}
      linkThreeObjectExtend={true}
      linkThreeObject={getLinkThreeObject}
      linkPositionUpdate={(group, { start, end }) => {
        if (group) {
          group.position.set(
            start.x + (end.x - start.x) / 2,
            (start.y + (end.y - start.y) / 2) + 2.5,
            start.z + (end.z - start.z) / 2
          );
        }
        return true;
      }}
      onNodeHover={handleNodeHover}
      onNodeClick={(node) => {
        handleNodeFocus(node);
        handleClick(node);
      }}
      onBackgroundClick={() => handleNodeFocus(null)}
      backgroundColor="rgba(0,0,0,0)"
    />
  );
}