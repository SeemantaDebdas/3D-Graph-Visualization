import { useState, useCallback, useRef } from 'react';

export function useGraphHighlight(graphData) {
  const [focusNode, setFocusNode] = useState(null);
  const [hoverNode, setHoverNode] = useState(null);
  const [highlightNodes, setHighlightNodes] = useState(new Set());
  const [highlightLinks, setHighlightLinks] = useState(new Set());
  const prevFocusNodeRef = useRef(null);

  const handleNodeFocus = useCallback(
    node => {
      // Avoid redundant calculations if the focused node hasn't changed
      if ((!node && !prevFocusNodeRef.current) || 
          (node && prevFocusNodeRef.current && node.id === prevFocusNodeRef.current.id)) {
        return;
      }
      prevFocusNodeRef.current = node;

      if (!node) {
        setHighlightNodes(new Set());
        setHighlightLinks(new Set());
        setFocusNode(null);
        return;
      }

      const newHighlightNodes = new Set([node]);
      const newHighlightLinks = new Set();
      
      // Find neighbors
      graphData.links.forEach(link => {
        // source/target could be objects after force graph init
        const sourceId = link.source.id || link.source;
        const targetId = link.target.id || link.target;
        
        let neighborCount = 0;
        if (sourceId === node.id) {
          newHighlightLinks.add(link);
          const neighbor = typeof link.target === 'object' ? link.target : graphData.nodes.find(n => n.id === targetId);
          if (neighbor) newHighlightNodes.add(neighbor);
        } else if (targetId === node.id) {
          newHighlightLinks.add(link);
          const neighbor = typeof link.source === 'object' ? link.source : graphData.nodes.find(n => n.id === sourceId);
          if (neighbor) newHighlightNodes.add(neighbor);
        }
      });

      setHighlightNodes(newHighlightNodes);
      setHighlightLinks(newHighlightLinks);
      setFocusNode(node);
    },
    [graphData]
  );

  const handleNodeHover = useCallback(
    node => setHoverNode(node || null),
    []
  );

  return { focusNode, hoverNode, highlightNodes, highlightLinks, handleNodeFocus, handleNodeHover };
}
