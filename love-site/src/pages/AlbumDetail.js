import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchAlbumPhotos, fetchPhotos, uploadPhoto, fetchAlbums, BASE_URL } from '../api';
import './Album.css';

export default function AlbumDetail() {
  const { id } = useParams();
  const [photos, setPhotos] = useState([]);
  const [albumInfo, setAlbumInfo] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const isUncategorized = id === 'uncategorized';

  const load = async () => {
    // 1. 先加载相册信息（标题等），避免因为照片接口报错导致标题一直显示“加载中”
    if (!isUncategorized) {
      fetchAlbums().then(albums => {
        const found = albums.find(a => String(a.id) === String(id));
        if (found) {
          setAlbumInfo(found);
        } else {
          setAlbumInfo({ title: '相册未找到', description: '' });
        }
      }).catch(e => {
        setAlbumInfo({ title: '获取信息失败', description: e.message });
      });
    } else {
      setAlbumInfo({ title: '未分类照片', description: '查看没有归属相册的照片' });
    }

    // 2. 加载照片列表
    try {
      let list = [];
      if (isUncategorized) {
        list = await fetchPhotos();
        // Client-side filter if possible
        if (list.length > 0 && list[0].hasOwnProperty('album_id')) {
             list = list.filter(p => !p.album_id);
        }
      } else {
        list = await fetchAlbumPhotos(id);
      }
      setPhotos(list.sort((a,b) => (a.id < b.id ? 1 : -1)));
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const onFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      await uploadPhoto(file, isUncategorized ? null : id);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="album">
      <div style={{ marginBottom: 20 }}>
         <h2>{albumInfo?.title || '加载中...'}</h2>
         {albumInfo?.description && <p style={{ color: '#666' }}>{albumInfo.description}</p>}
      </div>

      <div className="uploader">
        <input type="file" accept="image/*" onChange={onFileChange} disabled={uploading} />
        {uploading && <span style={{ marginLeft: 10 }}>上传中…</span>}
        {error && <div className="error" style={{ marginTop: 10 }}>{error}</div>}
      </div>

      <div className="grid">
        {photos.length === 0 && <div style={{ padding: 20, color: '#888' }}>暂无照片</div>}
        {photos.map(p => (
          <div key={p.id} className="item">
            <img src={`${BASE_URL}${p.url}`} alt={p.originalFilename || 'photo'} />
          </div>
        ))}
      </div>
    </div>
  );
}
