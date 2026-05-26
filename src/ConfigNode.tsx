import { Handle, Position, useReactFlow, type NodeProps } from 'reactflow';
export default function ConfigNode({ id, data }: NodeProps<any>) {
  const { setNodes } = useReactFlow();
  const updateData = (k: string, v: any) => setNodes(nds => nds.map(n => n.id === id ? { ...n, data: { ...n.data, [k]: v } } : n));
  return (
    <div className={`custom-node config-node ${data.status === 'running' ? 'node-running' : ''} ${data.status === 'completed' ? 'node-completed' : ''}`}>
      <div className="node-header bg-purple"><span>⚙️ {data.label}</span></div>
      <div className="node-body">
        <div className="param-row"><label>AI 模型</label>
          <select className="nodrag" defaultValue="sdxl"><option value="sdxl">SDXL 1.0</option></select>
        </div>
        <div className="param-row"><label>迭代步数 (Steps)</label>
          <input type="range" min="1" max="60" defaultValue={25} className="nodrag slider" />
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
      {data.status === 'running' && <div className="node-progress-bar" style={{ width: `${data.progress || 0}%` }} />}
    </div>
  );
}