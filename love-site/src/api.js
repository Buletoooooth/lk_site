// Simple API helper. Adjust BASE_URL to your server when deployed.
export const BASE_URL = process.env.REACT_APP_API_BASE || 'http://localhost:8080';

export async function fetchPhotos() {
  try {
    const res = await fetch(`${BASE_URL}/api/photos`, {
      method: 'GET',
      // mode: 'cors', // default in browser
      // credentials: 'omit', // default
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`GET /api/photos failed: ${res.status} ${res.statusText} ${text}`.trim());
    }
    return res.json();
  } catch (e) {
    // Network/CORS errors end up here
    throw new Error(`Network error calling ${BASE_URL}/api/photos: ${e.message}`);
  }
}

export async function fetchAlbums() {
  try {
    const res = await fetch(`${BASE_URL}/api/albums`);
    if (!res.ok) {
      throw new Error(`GET /api/albums failed: ${res.status}`);
    }
    return res.json();
  } catch (e) {
    throw new Error(`Network error calling ${BASE_URL}/api/albums: ${e.message}`);
  }
}

export async function createAlbum(data) {
  try {
    const res = await fetch(`${BASE_URL}/api/albums`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      throw new Error(`POST /api/albums failed: ${res.status}`);
    }
    return res.json();
  } catch (e) {
    throw new Error(`Network error calling ${BASE_URL}/api/albums: ${e.message}`);
  }
}

export async function fetchAlbumPhotos(albumId) {
  try {
    const res = await fetch(`${BASE_URL}/api/albums/${albumId}/photos`);
    if (!res.ok) {
      throw new Error(`GET /api/albums/${albumId}/photos failed: ${res.status}`);
    }
    return res.json();
  } catch (e) {
    throw new Error(`Network error calling ${BASE_URL}/api/albums/${albumId}/photos: ${e.message}`);
  }
}

export async function uploadPhoto(file, albumId) {
  const form = new FormData();
  form.append('file', file);
  if (albumId) {
    form.append('album_id', albumId);
  }
  try {
    const res = await fetch(`${BASE_URL}/api/photos`, {
      method: 'POST',
      body: form,
      // credentials: 'omit',
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`POST /api/photos failed: ${res.status} ${res.statusText} ${text}`.trim());
    }
    return res.json();
  } catch (e) {
    throw new Error(`Network error calling ${BASE_URL}/api/photos: ${e.message}`);
  }
}

export async function headPing() {
  try {
    const res = await fetch(`${BASE_URL}/api/photos`, { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}
