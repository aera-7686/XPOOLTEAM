import React, { useRef, useState, useCallback, useMemo, useEffect } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react';
import {
  Maximize2,
  Minimize2,
  MapPin,
  Crown,
} from 'lucide-react';
import CustomRoleNode from './CustomRoleNode';
import CustomEdge from './CustomEdge';

const nodeTypes = {
  customRole: CustomRoleNode,
};

const edgeTypes = {
  customEdge: CustomEdge,
};

const OrgChartCanvasInner = ({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onDisconnectEdge,
  onSelectRole,
  onAddSubordinate,
  onEditRole,
  onDeleteRole,
  onDuplicateRole,
  onAssignEmployee,
  isReadOnly = false,
  totalRoles = 0,
  vacantRoles = 0,
  canvasActionsRef,
}) => {
  const reactFlowWrapper = useRef(null);
  const { fitView, setCenter } = useReactFlow();

  const [showMinimap, setShowMinimap] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Jump directly to Founder position
  const handleFocusFounder = useCallback(() => {
    const founderNode = nodes.find(
      (n) => n.data?.role?.category === 'Founder' || n.data?.role?.title?.toLowerCase().includes('founder')
    );
    if (founderNode) {
      setCenter(founderNode.position.x + 135, founderNode.position.y + 70, {
        zoom: 1.1,
        duration: 600,
      });
      if (onSelectRole && founderNode.data?.role) {
        onSelectRole(founderNode.data.role);
      }
    } else {
      fitView({ padding: 0.2, duration: 400 });
    }
  }, [nodes, setCenter, fitView, onSelectRole]);

  // Expose canvas actions to parent for top Header buttons
  useEffect(() => {
    if (canvasActionsRef) {
      canvasActionsRef.current = {
        fitScreen: () => fitView({ padding: 0.18, duration: 400 }),
        focusFounder: handleFocusFounder,
      };
    }
  }, [canvasActionsRef, fitView, handleFocusFounder]);

  // Automatically fit nodes into screen view once nodes are loaded
  const initialFitRef = useRef(false);
  useEffect(() => {
    if (nodes.length > 0 && !initialFitRef.current) {
      const timer = setTimeout(() => {
        fitView({ padding: 0.18, duration: 500 });
        initialFitRef.current = true;
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [nodes.length, fitView]);

  // Toggle HTML5 Fullscreen
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      reactFlowWrapper.current?.requestFullscreen().then(() => {
        setIsFullscreen(true);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  }, []);

  // Enrich node data with callbacks
  const enrichedNodes = useMemo(() => {
    return nodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        isReadOnly,
        onSelectRole,
        onAddSubordinate,
        onEditRole,
        onDeleteRole,
        onDuplicateRole,
        onAssignEmployee,
      },
    }));
  }, [
    nodes,
    isReadOnly,
    onSelectRole,
    onAddSubordinate,
    onEditRole,
    onDeleteRole,
    onDuplicateRole,
    onAssignEmployee,
  ]);

  // Enrich edge data with read-only flag
  const enrichedEdges = useMemo(() => {
    return edges.map((edge) => ({
      ...edge,
      data: {
        ...edge.data,
        isReadOnly,
      },
    }));
  }, [edges, isReadOnly]);

  return (
    <div
      ref={reactFlowWrapper}
      className={`relative w-full h-full bg-slate-50/80 overflow-hidden flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 bg-white' : ''
      }`}
      style={{ minHeight: '500px', height: '100%', width: '100%' }}
    >
      {/* Floating Canvas Top Overlay Pill */}
      <div className="absolute top-4 left-4 right-4 z-10 pointer-events-none flex items-center justify-between gap-3">
        {/* Left: Quick Stats */}
        <div className="pointer-events-auto flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-200/90 shadow-sm text-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-bold text-slate-800">
            Total Containers: <strong className="text-slate-950 font-black">{totalRoles}</strong>
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500 text-[11px] font-medium hidden sm:inline">
            Click <strong className="text-amber-600 font-bold">+ Add Child</strong> on any container to branch
          </span>
        </div>

        {/* Right: Quick Canvas Tools (Focus Founder, Minimap, Fullscreen) */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/90 shadow-sm">
          {/* Focus Founder */}
          <button
            onClick={handleFocusFounder}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-amber-900 bg-amber-100/90 hover:bg-amber-200/90 transition-colors border border-amber-300/80 shadow-xs cursor-pointer"
            title="Locate and focus Founder position"
          >
            <Crown size={14} className="text-amber-600 fill-amber-500" />
            <span className="hidden sm:inline">Focus Founder</span>
          </button>

          {/* Minimap toggle */}
          <button
            onClick={() => setShowMinimap(!showMinimap)}
            className={`p-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              showMinimap ? 'bg-amber-100 text-amber-900' : 'text-slate-600 hover:bg-slate-100'
            }`}
            title="Toggle Minimap Navigation"
          >
            <MapPin size={15} />
          </button>

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors cursor-pointer"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Canvas'}
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </div>

      {/* Main React Flow Board */}
      <ReactFlow
        nodes={enrichedNodes}
        edges={enrichedEdges}
        onNodesChange={!isReadOnly ? onNodesChange : undefined}
        onEdgesChange={!isReadOnly ? onEdgesChange : undefined}
        onConnect={!isReadOnly ? onConnect : undefined}
        nodesDraggable={!isReadOnly}
        nodesConnectable={!isReadOnly}
        elementsSelectable={true}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        deleteKeyCode={!isReadOnly ? ['Backspace', 'Delete'] : []}
        edgesFocusable={!isReadOnly}
        fitView
        fitViewOptions={{ padding: 0.18 }}
        minZoom={0.15}
        maxZoom={2}
        defaultEdgeOptions={{
          type: 'customEdge',
          animated: false,
        }}
        style={{ width: '100%', height: '100%' }}
        className="w-full h-full flex-1"
      >
        <Background color="#CBD5E1" gap={24} size={1.2} />
        <Controls
          position="bottom-left"
          className="!bg-white !rounded-2xl !border !border-slate-200 !shadow-lg !overflow-hidden"
        />

        {showMinimap && (
          <MiniMap
            position="bottom-right"
            nodeStrokeWidth={3}
            nodeColor={(n) => {
              if (n.data?.role?.category === 'Founder') return '#FFC400';
              if (n.data?.role?.category === 'Board') return '#9333EA';
              if (n.data?.role?.is_vacant) return '#FCD34D';
              return '#3B82F6';
            }}
            maskColor="rgba(241, 245, 249, 0.75)"
            className="!bg-white !rounded-2xl !border !border-slate-200 !shadow-lg !overflow-hidden"
          />
        )}
      </ReactFlow>
    </div>
  );
};

export default function OrgChartCanvas(props) {
  return (
    <ReactFlowProvider>
      <OrgChartCanvasInner {...props} />
    </ReactFlowProvider>
  );
}
