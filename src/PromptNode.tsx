import { Handle, Position, useReactFlow, type NodeProps } from 'reactflow';
export default function PromptNode({ id, data }: NodeProps<any>) {
  const { setNodes } = useReactFlow();
  return (
    <div className={`custom-node prompt-node ${data.status === 'running' ? 'node-running' : ''} ${data.status === 'completed' ? 'node-completed' : ''}`}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
      <div className="node-header bg-green"><span>📝 {data.label}</span></div>
      <div className="node-body">
        <textarea className="nodrag" defaultValue={data.text} onChange={(e) => setNodes(nds => nds.map(n => n.id === id ? { ...n, data: { ...n.data, text: e.target.value } } : n))} />
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
      {data.status === 'running' && <div className="node-progress-bar" style={{ width: `${data.progress || 0}%` }} />}
    </div>
  );
}