tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        ems: {
          bg: '#FAFAFA',
          navy: '#0F3D5E',
          navyDark: '#09283F',
          gold: '#C99E28',
          goldText: '#8A6708',
          goldLight: '#FBF6E8',
          terracotta: '#C83E2B',
          terracottaLight: '#FDF0EE',
          graphite: '#1E242B',
          muted: '#64748B',
          border: '#E5E7EB',
        }
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(15, 61, 94, 0.08)',
        'card-active': '0 12px 28px -8px rgba(15, 61, 94, 0.16)',
      }
    }
  }
};

// Tratamento imediato da logo PNG transparente antes do carregamento do DOM
function handleLogoImageLoaded(imgEl) {
  if (!imgEl || imgEl.dataset.transparentProcessed === 'true') return;
  try {
    const w = imgEl.naturalWidth || 200;
    const h = imgEl.naturalHeight || 200;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(imgEl, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    // Flood-fill a partir das bordas para tornar transparente apenas o fundo branco externo,
    // preservando o anel branco interno da marca EMS
    const visited = new Uint8Array(w * h);
    const queue = [];
    const isNearWhite = (idx) => {
      const r = data[idx * 4];
      const g = data[idx * 4 + 1];
      const b = data[idx * 4 + 2];
      return r > 238 && g > 238 && b > 238;
    };

    for (let x = 0; x < w; x++) {
      if (isNearWhite(x)) { visited[x] = 1; queue.push(x); }
      const bottom = (h - 1) * w + x;
      if (isNearWhite(bottom)) { visited[bottom] = 1; queue.push(bottom); }
    }
    for (let y = 0; y < h; y++) {
      const left = y * w;
      if (isNearWhite(left) && !visited[left]) { visited[left] = 1; queue.push(left); }
      const right = y * w + (w - 1);
      if (isNearWhite(right) && !visited[right]) { visited[right] = 1; queue.push(right); }
    }

    let head = 0;
    while (head < queue.length) {
      const p = queue[head++];
      data[p * 4 + 3] = 0;
      const px = p % w;
      const py = (p - px) / w;
      const neighbors = [];
      if (px > 0) neighbors.push(p - 1);
      if (px < w - 1) neighbors.push(p + 1);
      if (py > 0) neighbors.push(p - w);
      if (py < h - 1) neighbors.push(p + w);
      for (let i = 0; i < neighbors.length; i++) {
        const np = neighbors[i];
        if (!visited[np] && isNearWhite(np)) {
          visited[np] = 1;
          queue.push(np);
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    imgEl.dataset.transparentProcessed = 'true';
    imgEl.src = canvas.toDataURL('image/png');
  } catch (err) {
    // Mantém exibição padrão caso haja restrição de CORS no canvas
  }
}

function handleLogoImageFallback(imgEl) {
  if (!imgEl) return;
  if (!imgEl.dataset.triedJpg) {
    imgEl.dataset.triedJpg = 'true';
    imgEl.src = 'images/Logo_EMS.jpg';
    return;
  }
  imgEl.classList.add('hidden');
  const fallbackSvg = document.getElementById('ems-logo-fallback-svg');
  if (fallbackSvg) fallbackSvg.classList.remove('hidden');
}
