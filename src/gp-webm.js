// Each lossy WebP image contains one independently decodable VP8 keyframe.
// Keep the compressed payload and give each frame its own replay timestamp.
export function vp8Frame(url) {
  if (!url.startsWith("data:image/webp;"))
    throw Error("WebP encoding unavailable");
  const bytes = Uint8Array.from(atob(url.split(",")[1]), (c) =>
    c.charCodeAt(0),
  );
  const data = new DataView(bytes.buffer);
  for (let i = 12; i + 8 <= bytes.length;) {
    const n = data.getUint32(i + 4, true);
    if (
      data.getUint32(i) === 0x56503820 &&
      n >= 10 &&
      i + 8 + n <= bytes.length
    )
      return bytes.subarray(i + 8, i + 8 + n);
    i += 8 + n + (n % 2);
  }
  throw Error("Expected a lossy WebP frame");
}
function integer(n) {
  const bytes = [n & 255];
  while ((n = Math.floor(n / 256))) bytes.unshift(n & 255);
  return Uint8Array.from(bytes);
}
function element(id, ...parts) {
  const body = new Blob(parts);
  const size = body.size;
  let length = 1;
  while (size >= 2 ** (7 * length) - 1) length++;
  return new Blob([integer(id), integer(size + 2 ** (7 * length)), body]);
}
const uint = (id, value) => element(id, integer(value));
export function webm(frames, width, height, ms) {
  if (!frames.length || ms * frames.length > 32000)
    throw Error("Invalid clip length");
  const duration = new ArrayBuffer(8);
  new DataView(duration).setFloat64(0, ms * frames.length);
  const header = element(
    0x1a45dfa3,
    uint(0x4286, 1),
    uint(0x42f7, 1),
    uint(0x42f2, 4),
    uint(0x42f3, 8),
    element(0x4282, "webm"),
    uint(0x4287, 2),
    uint(0x4285, 2),
  );
  const info = element(
    0x1549a966,
    uint(0x2ad7b1, 1000000),
    element(0x4d80, "Coastline GP"),
    element(0x5741, "Coastline GP"),
    element(0x4489, duration),
  );
  const track = element(
    0x1654ae6b,
    element(
      0xae,
      uint(0xd7, 1),
      uint(0x73c5, 1),
      uint(0x83, 1),
      element(0x86, "V_VP8"),
      uint(0x23e383, ms * 1000000),
      element(0xe0, uint(0xb0, width), uint(0xba, height)),
    ),
  );
  const blocks = frames.map((frame, i) => {
    const t = i * ms;
    return element(0xa3, new Uint8Array([0x81, t >> 8, t & 255, 0x80]), frame);
  });
  const cluster = element(0x1f43b675, uint(0xe7, 0), ...blocks);
  return new Blob([header, element(0x18538067, info, track, cluster)], {
    type: "video/webm",
  });
}
