import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import './index.css';

const supabase = createClient(
  'https://rbdjzyanpyxsiqsgppyq.supabase.co',
  'sb_publishable_Kme-UhksagtxXVgnN4c1Ew_YULfvrQY'
);

const TABLE_NAME = 'site_content';
const ROW_ID = 'main';

const DEFAULT_DATA = {
  heroTitle: "NOT\nABSOLUTELY\nRATIONAL",
  heroSub: "WE ARE A SMALL & BEAUTIFUL BRAND DESIGN STUDIO.",
  heroTags: "BRANDING — UI/UX — MOTION — PHOTOGRAPHY",
  heroLetterSpacing: -4, 
  globalLetterSpacing: 5, 
  footerTitle: "LET'S TALK.",
  footerSocial: "XIAOHONGSHU: @NAR品牌设计",
  footerCopyright: "© 2026 NOT ABSOLUTELY RATIONAL. ALL RIGHTS RESERVED.",
  studioTitle: "ABOUT STUDIO",
  studioText: "理性构建框架，感性注入灵魂。\n\nNOT ABSOLUTELY RATIONAL (NAR) 是一家专门为商业品牌提供全案视觉定制的设计工作室。\n我们专注于将严谨的逻辑骨架与细腻的情感表达完美融合，服务涵盖视觉识别系统(VI)、高端包装设计、商业摄影、动态视觉及全案策划。",
  contactEmail: "HELLO@NAR.STUDIO",
  contactPhone: "TEL: +86 138-XXXX-XXXX",
  showRecruitment: true, 
  recruitmentText: "WE ARE HIRING.\n目前开放职位：资深品牌设计师 / 动效设计师 / 3D视觉渲染\n请将简历与作品集发送至邮箱，标题注明应聘岗位。",
  works: [
    { 
      id: 1, title: "NOMNOM", desc: "高端宠物食品 / 品牌 DNA / 包装视觉体系", 
      img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      blocks: [
        { id: 'b1', type: 'text-giant', content: 'NOMNOM: DESIGN FOR PET NATURAL INSTINCT.' },
        { id: 'b2', type: 'image-full', content: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80' },
        { id: 'b3', type: 'text-paragraph', content: '理性构建框架，全案梳理猫犬天性饮食习惯。' },
        { id: 'b4', type: 'image-double', content: 'https://images.unsplash.com/photo-1608454367599-c113959929df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', content2: 'https://images.unsplash.com/photo-1569591159212-b02ea8a9f239?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' }
      ]
    },
    { 
      id: 2, title: "SANJIANZHANG", desc: "闽南菜餐饮品牌 / VI 系统 / 节假日营销物料", 
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      blocks: []
    }
  ]
};

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('nar-builder-agency-data');
    if (saved) {
      try { return { ...DEFAULT_DATA, ...JSON.parse(saved) }; } catch (e) { return DEFAULT_DATA; }
    }
    return DEFAULT_DATA;
  });
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('works'); 
  const [activeWorkId, setActiveWorkId] = useState<number | null>(null); 
  const [cloudStatus, setCloudStatus] = useState('等待连接云端');

  const loadFromCloud = async () => {
    setCloudStatus('正在读取 Supabase 云端内容...');
    const { data: row, error } = await supabase
      .from(TABLE_NAME)
      .select('data')
      .eq('id', ROW_ID)
      .maybeSingle();

    if (error) {
      console.error(error);
      setCloudStatus('云端读取失败，当前显示本机缓存内容');
      return;
    }

    if (row?.data && Object.keys(row.data).length > 0) {
      setData({ ...DEFAULT_DATA, ...row.data });
      setCloudStatus('已读取云端内容');
    } else {
      setCloudStatus('云端暂无内容，当前使用默认内容。编辑后请点“保存到云端”。');
    }
  };

  const saveToCloud = async () => {
    setCloudStatus('正在保存到 Supabase 云端...');
    const { error } = await supabase
      .from(TABLE_NAME)
      .upsert({
        id: ROW_ID,
        data,
        updated_at: new Date().toISOString(),
      });

    if (error) {
      console.error(error);
      setCloudStatus('保存失败，请检查 Supabase 表和 API Key');
      window.alert('保存失败，请检查 Supabase 表和 API Key');
      return;
    }

    setCloudStatus(`已保存到云端：${new Date().toLocaleString()}`);
    window.alert('已保存到云端，访客刷新网站后会看到最新内容。');
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('admin') === 'nar') setIsAdmin(true);
    loadFromCloud();
  }, []);

  useEffect(() => {
    try { localStorage.setItem('nar-builder-agency-data', JSON.stringify(data)); } catch (e) {}
  }, [data]);

  const activeWork = (data.works || []).find((w: any) => w.id === activeWorkId);
  const updateField = (field: string, value: any) => setData((prev: any) => ({ ...prev, [field]: value }));
  const updateWork = (id: number, field: string, value: string) => setData((prev: any) => ({ ...prev, works: prev.works.map((w: any) => w.id === id ? { ...w, [field]: value } : w) }));
  const deleteWork = (id: number) => { if (window.confirm('确定删除此作品？')) { setData((prev: any) => ({ ...prev, works: prev.works.filter((w: any) => w.id !== id) })); if(activeWorkId === id) setCurrentView('works'); } };
  
  const addWork = () => {
    const newWork = { id: Date.now(), title: "NEW PROJECT", desc: "PROJECT DESCRIPTION", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80", blocks: [] };
    setData((prev: any) => ({ ...prev, works: [...prev.works, newWork] }));
  };

  const addBlockToWork = (type: 'text-giant' | 'text-paragraph' | 'image-full' | 'image-double') => {
    if (!activeWorkId) return;
    const newBlock = { id: `block-${Date.now()}`, type, content: type.startsWith('text') ? '点击侧边栏输入...' : 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80', content2: type === 'image-double' ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80' : undefined };
    setData((prev: any) => ({ ...prev, works: prev.works.map((w: any) => w.id === activeWorkId ? { ...w, blocks: [...(w.blocks || []), newBlock] } : w) }));
  };

  const updateBlockContent = (blockId: string, value: string, isSecondField = false) => {
    setData((prev: any) => ({ ...prev, works: prev.works.map((w: any) => w.id === activeWorkId ? { ...w, blocks: w.blocks.map((b: any) => b.id === blockId ? { ...b, [isSecondField ? 'content2' : 'content']: value } : b) } : w) }));
  };
  const deleteBlock = (blockId: string) => setData((prev: any) => ({ ...prev, works: prev.works.map((w: any) => w.id === activeWorkId ? { ...w, blocks: w.blocks.filter((b: any) => b.id !== blockId) } : w) }));

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1600; let width = img.width, height = img.height;
          if (width > MAX_WIDTH) { height = Math.round((height * MAX_WIDTH) / width); width = MAX_WIDTH; }
          canvas.width = width; canvas.height = height;
          const ctx = canvas.getContext('2d'); ctx?.drawImage(img, 0, 0, width, height);
          callback(canvas.toDataURL('image/jpeg', 0.7));
        };
        img.src = evt.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  // 【核心修复】：提取数值，使用 ?? 防治 0 值陷阱，并映射给 CSS Variables
  const heroSpacing = (data.heroLetterSpacing ?? -4) / 100;
  const globalSpacing = (data.globalLetterSpacing ?? 5) / 100;

  return (
    <div 
      className={`agency-container ${isSidebarOpen ? 'sidebar-active' : ''}`} 
      style={{ 
        '--hero-spacing': `${heroSpacing}em`, 
        '--global-spacing': `${globalSpacing}em` 
      } as React.CSSProperties}
    >
      
      <div className="main-content-wrapper">
        <nav className="agency-nav">
          <div className="nav-logo" onClick={() => { setCurrentView('works'); setActiveWorkId(null); }} style={{ cursor: 'pointer' }}>NAR.STUDIO</div>
          <div className="nav-links">
            <span className={currentView === 'works' || currentView === 'detail' ? 'nav-active' : ''} onClick={() => { setCurrentView('works'); setActiveWorkId(null); }}>WORKS</span>
            <span className={currentView === 'studio' ? 'nav-active' : ''} onClick={() => setCurrentView('studio')}>STUDIO</span>
            <span className={currentView === 'contact' ? 'nav-active' : ''} onClick={() => setCurrentView('contact')}>CONTACT</span>
          </div>
        </nav>

        {currentView === 'works' && (
          <>
            <header className="agency-hero">
              <div className="hero-text-wrapper">
                <h1 className="hero-giant" dangerouslySetInnerHTML={{ __html: (data.heroTitle || '').replace(/\n/g, '<br />') }} />
              </div>
              <div className="hero-sub-wrapper"><p className="hero-sub">{data.heroSub}</p></div>
            </header>

            <div className="marquee-container">
              <div className="marquee-content">
                <span>{data.heroTags} — {data.heroTags} — {data.heroTags} — </span>
                <span>{data.heroTags} — {data.heroTags} — {data.heroTags} — </span>
              </div>
            </div>

            <section className="agency-works">
              {(data.works || []).map((work: any, index: number) => (
                <div className="work-row" key={work.id} onClick={() => { setActiveWorkId(work.id); setCurrentView('detail'); }} style={{ cursor: 'pointer' }}>
                  <div className="work-row-text">
                    <span className="work-index">{((index + 1).toString().padStart(2, '0'))}</span>
                    <div className="work-title-group">
                      <h2 className="work-title">{work.title}</h2>
                      <p className="work-desc">{work.desc}</p>
                      <span className="view-case-hint">VIEW CASE ↗</span>
                    </div>
                  </div>
                  <div className="work-row-image"><img src={work.img} alt={work.title} /></div>
                </div>
              ))}
            </section>
          </>
        )}

        {currentView === 'detail' && activeWork && (
          <section className="agency-detail-view">
            <div className="detail-back-bar" onClick={() => { setCurrentView('works'); setActiveWorkId(null); }}>← BACK TO SELECTED WORKS</div>
            <header className="detail-hero-header">
              <h1 className="detail-main-title">{activeWork.title}</h1>
              <p className="detail-main-desc">{activeWork.desc}</p>
            </header>

            <div className="detail-blocks-builder">
              {(activeWork.blocks || []).map((block: any) => (
                <div className={`builder-block-item type-${block.type}`} key={block.id}>
                  {block.type === 'text-giant' && <h2 className="block-giant-text">{block.content}</h2>}
                  {block.type === 'text-paragraph' && <p className="block-paragraph-text">{block.content}</p>}
                  {block.type === 'image-full' && <div className="block-full-img"><img src={block.content} alt="Detail" /></div>}
                  {block.type === 'image-double' && (
                    <div className="block-double-img">
                      <div><img src={block.content} alt="Detail L" /></div>
                      <div><img src={block.content2} alt="Detail R" /></div>
                    </div>
                  )}
                </div>
              ))}
              {(!activeWork.blocks || activeWork.blocks.length === 0) && <div className="empty-detail-placeholder">暂无案例内容。</div>}
            </div>
          </section>
        )}

        {currentView === 'studio' && (
          <section className="agency-sub-view studio-view">
            <h1 className="view-title-giant">{data.studioTitle}</h1>
            <div className="view-content-grid">
              <p className="studio-body-text" dangerouslySetInnerHTML={{ __html: (data.studioText || '').replace(/\n/g, '<br />') }} />
            </div>
          </section>
        )}

        {currentView === 'contact' && (
          <section className="agency-sub-view contact-view">
            <h1 className="view-title-giant">{data.footerTitle}</h1>
            <div className="contact-details-grid">
              <div className="contact-block"><label>EMAIL</label><a href={`mailto:${data.contactEmail}`} className="contact-link-massive">{data.contactEmail}</a></div>
              <div className="contact-block"><label>PHONE / WECHAT</label><span className="contact-link-massive">{data.contactPhone}</span></div>
              <div className="contact-block"><label>SOCIAL DISPLAY</label><span className="contact-link-massive">{data.footerSocial}</span></div>
              {data.showRecruitment && (
                <div className="contact-block recruitment-block">
                  <label>JOIN US (招聘通道)</label>
                  <p className="contact-recruitment-text" dangerouslySetInnerHTML={{ __html: (data.recruitmentText || '').replace(/\n/g, '<br />') }} />
                </div>
              )}
            </div>
          </section>
        )}

        <footer className="agency-footer">
          {currentView === 'works' && <h2 onClick={() => setCurrentView('contact')} style={{ cursor: 'pointer' }}>{data.footerTitle}</h2>}
          <div className="footer-info">
            <p>{data.footerSocial}</p>
            <p>{data.footerCopyright}</p>
          </div>
        </footer>
      </div>

      {isAdmin && !isSidebarOpen && <button className="admin-trigger-btn" onClick={() => setIsSidebarOpen(true)}>⚙️ STUDIO CMS</button>}

      {isAdmin && isSidebarOpen && (
        <div className="admin-sidebar">
          <div className="sidebar-header">
            <h3>STUDIO WORKSPACE</h3>
            <button className="sidebar-close" onClick={() => setIsSidebarOpen(false)}>×</button>
          </div>
          
          <div className="sidebar-body">
            <div className="sidebar-section cloud-section">
              <h4>☁ CLOUD CMS 云端保存</h4>
              <p className="cloud-status-text">{cloudStatus}</p>
              <div className="cloud-actions">
                <button className="save-cloud-btn" onClick={saveToCloud}>保存到云端</button>
                <button className="load-cloud-btn" onClick={loadFromCloud}>重新读取云端</button>
              </div>
              <p className="sidebar-tip-text">修改内容后，点“保存到云端”，上线网站和其他设备刷新后就能同步看到。</p>
            </div>

            {currentView === 'detail' && activeWork ? (
              <div className="sidebar-section highlight-section">
                <h4>🧱 详情页组件拼装</h4>
                <div className="builder-tools-grid">
                  <button className="add-block-btn text" onClick={() => addBlockToWork('text-giant')}>+ 大字报标题</button>
                  <button className="add-block-btn text" onClick={() => addBlockToWork('text-paragraph')}>+ 说明正文</button>
                  <button className="add-block-btn img" onClick={() => addBlockToWork('image-full')}>+ 全宽单图</button>
                  <button className="add-block-btn img" onClick={() => addBlockToWork('image-double')}>+ 杂志并排双图</button>
                </div>
                <div className="added-blocks-list">
                  <h5>已上架组件列表 ({activeWork.blocks?.length || 0})</h5>
                  {(activeWork.blocks || []).map((block: any, idx: number) => (
                    <div className="admin-block-card-item" key={block.id}>
                      <div className="block-card-meta"><span>模块 {idx + 1}: <strong style={{color: '#00e5ff'}}>{block.type}</strong></span><button className="btn-icon danger" onClick={() => deleteBlock(block.id)}>🗑 删除</button></div>
                      {block.type.startsWith('text') ? <textarea value={block.content || ''} rows={2} onChange={(e) => updateBlockContent(block.id, e.target.value)} /> : (
                        <div className="block-img-inputs">
                          <label className="upload-btn small">传图A<input type="file" accept="image/*" hidden onChange={(e) => handleImageUpload(e, (base64) => updateBlockContent(block.id, base64))} /></label>
                          {block.type === 'image-double' && <label className="upload-btn small">传图B<input type="file" accept="image/*" hidden onChange={(e) => handleImageUpload(e, (base64) => updateBlockContent(block.id, base64, true))} /></label>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="sidebar-section">
              <h4>TYPOGRAPHY (字间距微调)</h4>
              <div className="form-group">
                <div className="slider-header-flex"><label>巨型主标字距 (Hero)</label><span className="slider-val">{(data.heroLetterSpacing ?? -4) / 100}em</span></div>
                <input type="range" min="-15" max="2" value={data.heroLetterSpacing ?? -4} onChange={(e) => updateField('heroLetterSpacing', Number(e.target.value))} className="sidebar-slider" />
              </div>
              <div className="form-group">
                <div className="slider-header-flex"><label>全局网格文本字距 (Global)</label><span className="slider-val">{(data.globalLetterSpacing ?? 5) / 100}em</span></div>
                <input type="range" min="-2" max="15" value={data.globalLetterSpacing ?? 5} onChange={(e) => updateField('globalLetterSpacing', Number(e.target.value))} className="sidebar-slider" />
              </div>
            </div>

            <div className="sidebar-section">
              <h4>HERO & HOME (首页模块)</h4>
              <div className="form-group"><label>巨型主标题</label><textarea rows={3} value={data.heroTitle || ''} onChange={(e) => updateField('heroTitle', e.target.value)} /></div>
              <div className="form-group"><label>副标题短句</label><input type="text" value={data.heroSub || ''} onChange={(e) => updateField('heroSub', e.target.value)} /></div>
              <div className="form-group"><label>滚屏跑马灯标签</label><input type="text" value={data.heroTags || ''} onChange={(e) => updateField('heroTags', e.target.value)} /></div>
            </div>

            <div className="sidebar-section">
              <h4>STUDIO VIEW (工作室介绍)</h4>
              <div className="form-group"><label>页面大标题</label><input type="text" value={data.studioTitle || ''} onChange={(e) => updateField('studioTitle', e.target.value)} /></div>
              <div className="form-group"><label>品牌宣言 / 正文</label><textarea rows={6} value={data.studioText || ''} onChange={(e) => updateField('studioText', e.target.value)} /></div>
            </div>

            <div className="sidebar-section">
              <h4>CONTACT & HIRING (联系与招聘)</h4>
              <div className="form-group"><label>页脚大标语</label><input type="text" value={data.footerTitle || ''} onChange={(e) => updateField('footerTitle', e.target.value)} /></div>
              <div className="form-group"><label>官方邮箱 (Email)</label><input type="text" value={data.contactEmail || ''} onChange={(e) => updateField('contactEmail', e.target.value)} /></div>
              <div className="form-group"><label>联系电话 (Phone)</label><input type="text" value={data.contactPhone || ''} onChange={(e) => updateField('contactPhone', e.target.value)} /></div>
              <div className="form-group"><label>小红书展示账号</label><input type="text" value={data.footerSocial || ''} onChange={(e) => updateField('footerSocial', e.target.value)} /></div>
              
              <div className="form-group toggle-group" style={{ marginTop: '20px', borderTop: '1px solid #222', paddingTop: '16px' }}>
                <label style={{ color: '#00e5ff' }}>开关：招聘信息展示位 (HIRING)</label>
                <button className={`toggle-btn ${data.showRecruitment ? 'active' : ''}`} onClick={() => updateField('showRecruitment', !data.showRecruitment)}>
                  {data.showRecruitment ? '🟢 招聘模块已开启' : '⚫ 招聘模块已关闭'}
                </button>
              </div>
              {data.showRecruitment && <div className="form-group"><textarea rows={4} value={data.recruitmentText || ''} onChange={(e) => updateField('recruitmentText', e.target.value)} /></div>}
            </div>

            <div className="sidebar-section">
              <h4>PROJECTS (封面流管理)</h4>
              {(data.works || []).map((work: any, index: number) => (
                <div className="admin-work-card" key={work.id}>
                  <div className="admin-work-header"><span className="badge">INDEX {index + 1}</span><button className="btn-icon danger" onClick={() => deleteWork(work.id)}>🗑</button></div>
                  <div className="form-group"><label>案例名称</label><input type="text" value={work.title || ''} onChange={(e) => updateWork(work.id, 'title', e.target.value)} /></div>
                  <div className="form-group"><label>细分描述</label><input type="text" value={work.desc || ''} onChange={(e) => updateWork(work.id, 'desc', e.target.value)} /></div>
                  <div className="form-group"><label className="upload-btn">🖼️ 更换封面图<input type="file" accept="image/*" hidden onChange={(e) => handleImageUpload(e, (base64) => updateWork(work.id, 'img', base64))} /></label></div>
                </div>
              ))}
              <button className="add-work-btn" onClick={addWork}>+ 注入新案例</button>
            </div>
            <div className="sidebar-footer"><button className="reset-btn" onClick={() => { if(window.confirm('是否初始化回默认？')) setData(DEFAULT_DATA); }}>↺ 恢复预置数据参数</button></div>
          </div>
        </div>
      )}
    </div>
  );
}