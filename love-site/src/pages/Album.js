import React, { useEffect, useState } from 'react';
import { fetchPhotos, uploadPhoto, BASE_URL, headPing } from '../api';
import './Album.css';

export default function Album() {
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const load = async () => {
    try {
      const list = await fetchPhotos();
      setPhotos(list.sort((a,b) => (a.id < b.id ? 1 : -1)));
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => { load(); }, []);

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    console.log('[Album] selected file:', file.name, file.type, file.size);
    setError('');
    setUploading(true);
    try {
      const res = await uploadPhoto(file);
      console.log('[Album] upload response:', res);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const ping = async () => {
    setError('');
    setInfo('');
    try {
      const ok = await headPing();
      if (!ok) throw new Error('HEAD /api/photos 不可达');
      const list = await fetchPhotos();
      setInfo(`连接正常，当前照片数量：${list.length}`);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="album">
      <h2>我们的相册</h2>
      <div className="uploader">
        <div style={{ marginBottom: 8, fontSize: 12, color: '#666' }}>
          API: {BASE_URL} <button onClick={ping} style={{ marginLeft: 8 }}>检查服务</button>
          {info && <span style={{ marginLeft: 8, color: '#2a7' }}>{info}</span>}
        </div>
        <input type="file" accept="image/*" onChange={onFileChange} disabled={uploading} />
        {uploading && <span>上传中…</span>}
        {error && <span className="error">{error}</span>}
      </div>
      <div className="grid">
        {photos.map(p => (
          <div key={p.id} className="item">
            <img src={`${BASE_URL}${p.url}`} alt={p.originalFilename || 'photo'} />
          </div>
        ))}
      </div>
    </div>
  );
}
