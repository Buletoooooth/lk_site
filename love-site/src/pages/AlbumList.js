import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAlbums, createAlbum, BASE_URL } from '../api';
import './AlbumList.css';

export default function AlbumList() {
  const [albums, setAlbums] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newAlbum, setNewAlbum] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAlbums();
  }, []);

  const loadAlbums = async () => {
    try {
      const data = await fetchAlbums();
      setAlbums(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newAlbum.title) return;
    try {
      await createAlbum(newAlbum);
      setShowModal(false);
      setNewAlbum({ title: '', description: '' });
      loadAlbums();
    } catch (e) {
      alert(e.message);
    }
  };

  const getCoverUrl = (album) => {
    if (album.cover_url) return `${BASE_URL}${album.cover_url}`;
    if (album.photos && album.photos.length > 0) return `${BASE_URL}${album.photos[0].url}`;
    return null;
  };

  return (
    <div className="album-list-page">
      <div className="album-header">
        <h2>相册列表</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + 创建新相册
        </button>
      </div>

      {loading && <div>加载中...</div>}
      {error && <div className="error">{error}</div>}

      <div className="album-grid">
        {/* Uncategorized Entry */}
        <Link to="/album/uncategorized" className="album-card">
          <div className="album-cover">
            <span style={{ fontSize: '40px' }}>📂</span>
          </div>
          <div className="album-info">
            <div className="album-title">未分类照片</div>
            <div className="album-desc">查看没有归属相册的照片</div>
          </div>
        </Link>

        {albums.map(album => {
          const cover = getCoverUrl(album);
          return (
            <Link to={`/album/${album.id}`} key={album.id} className="album-card">
              <div className="album-cover">
                {cover ? (
                  <img src={cover} alt={album.title} />
                ) : (
                  <span style={{ fontSize: '40px' }}>🖼️</span>
                )}
              </div>
              <div className="album-info">
                <div className="album-title">{album.title}</div>
                <div className="album-desc">{album.description || '暂无描述'}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {showModal && (
        <div className="create-album-modal">
          <div className="modal-content">
            <h3>创建新相册</h3>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label>相册名称</label>
                <input
                  type="text"
                  value={newAlbum.title}
                  onChange={e => setNewAlbum({ ...newAlbum, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>描述</label>
                <textarea
                  value={newAlbum.description}
                  onChange={e => setNewAlbum({ ...newAlbum, description: e.target.value })}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>取消</button>
                <button type="submit" className="btn btn-primary">创建</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
