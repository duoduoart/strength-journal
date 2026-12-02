'use strict';

(() => {
  const paths = new Map();
  const primaryColor = 'rgba(101, 156, 61, .8)';
  const secondaryColor = 'rgba(221, 150, 82, .72)';

  function canvasLayer(canvas) {
    if (!(canvas?.width > 0 && canvas?.height > 0)) return null;
    const context = canvas.getContext?.('2d');
    return context ? { canvas, context } : null;
  }

  function paint(layer, viewBox, atlas, primary, secondary) {
    const { canvas, context } = layer;
    const [left, top, width, height] = viewBox;
    const scaleX = canvas.width / width;
    const scaleY = canvas.height / height;
    context.save();
    try {
      context.setTransform(scaleX, 0, 0, scaleY, -left * scaleX, -top * scaleY);
      context.clearRect(left, top, width, height);

      function fillRegions(regions, color) {
        context.fillStyle = color;
        for (const { group, d } of atlas) {
          if (!regions.has(group)) continue;
          if (!paths.has(d)) paths.set(d, new window.Path2D(d));
          context.fill(paths.get(d));
        }
      }

      fillRegions(secondary, secondaryColor);
      fillRegions(primary, primaryColor);
    } finally {
      context.restore();
    }
  }

  window.strengthMuscleMap = {
    draw(canvases, guide) {
      const atlas = window.strengthMusclePaths;
      if (!atlas || typeof window.Path2D !== 'function') return false;
      try {
        const front = canvasLayer(canvases?.front);
        const back = canvasLayer(canvases?.back);
        if (!front || !back) return false;
        const primary = new Set(guide?.primaryRegions ?? []);
        const secondary = new Set(guide?.secondaryRegions ?? []);
        for (const group of primary) secondary.delete(group);
        paint(front, atlas.viewBox, atlas.front, primary, secondary);
        paint(back, atlas.viewBox, atlas.back, primary, secondary);
        return true;
      } catch {
        return false;
      }
    },
  };
})();
