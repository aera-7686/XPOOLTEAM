import dagre from 'dagre';

const NODE_WIDTH = 260;
const NODE_HEIGHT = 65;

/**
 * Automatically calculates visual hierarchy layout using Dagre directed graph
 * @param {Array} nodes - React Flow nodes
 * @param {Array} edges - React Flow edges
 * @param {String} direction - 'TB' (top-to-bottom) or 'LR' (left-to-right)
 */
export function getAutoLayoutedElements(nodes, edges, direction = 'TB') {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({
    rankdir: direction,
    nodesep: 70,
    ranksep: 90,
    align: 'DL',
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, {
      width: node.measured?.width || NODE_WIDTH,
      height: node.measured?.height || NODE_HEIGHT,
    });
  });

  edges.forEach((edge) => {
    // Only add edge to layout graph if both source and target exist
    if (dagreGraph.hasNode(edge.source) && dagreGraph.hasNode(edge.target)) {
      dagreGraph.setEdge(edge.source, edge.target);
    }
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    if (!nodeWithPosition) return node;

    // Shift Dagre center coordinates to top-left corner
    const targetX = nodeWithPosition.x - (node.measured?.width || NODE_WIDTH) / 2;
    const targetY = nodeWithPosition.y - (node.measured?.height || NODE_HEIGHT) / 2;

    return {
      ...node,
      targetPosition: isHorizontal ? 'left' : 'top',
      sourcePosition: isHorizontal ? 'right' : 'bottom',
      position: {
        x: Math.round(targetX),
        y: Math.round(targetY),
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}

/**
 * Grid snap helper to keep cards neatly aligned
 */
export function snapToGrid(x, y, gridSize = 20) {
  return {
    x: Math.round(x / gridSize) * gridSize,
    y: Math.round(y / gridSize) * gridSize,
  };
}
