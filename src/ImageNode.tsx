import { Handle, Position, type NodeProps } from 'reactflow';
export default function ImageNode({ data }: NodeProps<any>) {
  return (
    <div className={`custom-node image-node ${data.status === 'running' ? 'node-running' : ''} ${data.status === 'completed' ? 'node-completed' : ''}`}>
      <Handle type="target" position={Position.Left} className="custom-handle" />
      <div className="node-header bg-blue"><span>🖼️ {data.label}</span></div>
      <div className="node-body">
        <div className="image-container">
          {data.status === 'running' ? (
            <div className="image-placeholder loading-text">潜空间解码中... {Math.floor(data.progress || 0)}%</div>
          ) : data.imageUrl ? (
            <img src={data.imageUrl} alt="AI" className="generated-image" />
          ) : <div className="image-placeholder">等待图像数据输入</div>}
        </div>
      </div>
      {data.status === 'running' && <div className="node-progress-bar" style={{ width: `${data.progress || 0}%` }} />}
    </div>
  );
}