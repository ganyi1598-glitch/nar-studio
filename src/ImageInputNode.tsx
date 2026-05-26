import { Handle, Position, useReactFlow, type NodeProps } from 'reactflow';
import { useRef } from 'react';

interface ImageInputNodeData {
  label: string;
  imageUrl: string;
}

export default function ImageInputNode({ id, data }: NodeProps<ImageInputNodeData>) {
  const { setNodes } = useReactFlow();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 处理本地图片读取并转换为 Base64，存入节点数据
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const base64 = evt.target?.result as string;
        setNodes((nds) =>
          nds.map((n) => (n.id === id ? { ...n, data: { ...n.data, imageUrl: base64 } } : n))
        );
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="custom-node image-node">
      <div className="node-header">
        <span>{data.label}</span>
      </div>
      <div className="node-body">
        {/* 隐藏的原生输入框，通过点击容器触发 */}
        <input 
          type="file" 
          accept="image/*" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          onChange={handleFileChange} 
        />
        <div 
          className="image-container" 
          onClick={() => fileInputRef.current?.click()} 
          style={{ cursor: 'pointer', border: '1px dashed #007aff' }}
          title="点击上传本地参考图"
        >
          {data.imageUrl ? (
            <img src={data.imageUrl} alt="Upload" className="generated-image" />
          ) : (
            <div className="image-placeholder" style={{ color: '#007aff' }}>+ 点击上传垫图</div>
          )}
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="custom-handle" />
    </div>
  );
}