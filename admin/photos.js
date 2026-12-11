// Shrinks photos in the browser before they're uploaded. A phone photo is often 4000px wide and several MB;
// the site needs far less. Each size comes back as WebP (or JPEG where the browser can't make WebP).
async function decode(file) {
  try { return await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch {
    const url = URL.createObjectURL(file), img = new Image();
    img.src = url;
    try { await img.decode(); return img; } finally { URL.revokeObjectURL(url); }
  }
}
const toBlob = (canvas, type, quality) => new Promise(r => canvas.toBlob(r, type, quality));

// sizes: the longest side of each copy, e.g. [2000, 720]. Returns { blobs, ext }.
export async function prepare(file, sizes) {
  if (file.type && !file.type.startsWith("image/")) throw new Error(`${file.name} isn't a picture.`);
  let src;
  try { src = await decode(file); }
  catch { throw new Error(`Couldn't open ${file.name}. If it's an iPhone (HEIC) photo, save it as a JPEG first.`); }
  const W = src.naturalWidth || src.width, H = src.naturalHeight || src.height;
  const blobs = [];
  for (const max of sizes) {
    const k = Math.min(1, max / Math.max(W, H)), w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
    // Halve in steps on the way down, which keeps fine detail (brush strokes, weave) from turning to noise.
    let from = src, fw = W, fh = H;
    while (fw / 2 >= w * 1.2) {
      const half = document.createElement("canvas");
      half.width = Math.round(fw / 2); half.height = Math.round(fh / 2);
      half.getContext("2d").drawImage(from, 0, 0, half.width, half.height);
      from = half; fw = half.width; fh = half.height;
    }
    const canvas = document.createElement("canvas");
    canvas.width = w; canvas.height = h;
    const g = canvas.getContext("2d");
    g.imageSmoothingQuality = "high";
    g.drawImage(from, 0, 0, w, h);
    let blob = await toBlob(canvas, "image/webp", .85);
    if (!blob || blob.type !== "image/webp") {
      g.globalCompositeOperation = "destination-over";
      g.fillStyle = "#161311";
      g.fillRect(0, 0, w, h);
      blob = await toBlob(canvas, "image/jpeg", .88);
    }
    blobs.push(blob);
  }
  src.close?.();
  return { blobs, ext: blobs[0].type === "image/webp" ? "webp" : "jpg" };
}
