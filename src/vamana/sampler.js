import createVamana from './web/vamana.mjs';
import wasmUrl from './web/vamana.wasm?url';
import datasetUrl from './web/demo.fvecs?url';
import groundTruthUrl from './web/demo-groundtruth.ivecs?url';

const rowBytes = 12;
let resources;

async function loadResources() {
  const [wasm, response, truthResponse] = await Promise.all([
    createVamana({ locateFile: () => wasmUrl }),
    fetch(datasetUrl),
    fetch(groundTruthUrl),
  ]);
  if (!response.ok) throw new Error('The dataset could not load.');
  if (!truthResponse.ok) throw new Error('The ground-truth file could not load.');
  const [datasetBuffer, truthBuffer] = await Promise.all([
    response.arrayBuffer(),
    truthResponse.arrayBuffer(),
  ]);
  const data = new DataView(datasetBuffer);
  const groundTruth = new DataView(truthBuffer);
  const total = data.byteLength / rowBytes;
  const sampleSize = wasm._sample_size();
  const maxK = wasm._sample_max_k();
  if (!Number.isInteger(total) || total < sampleSize) {
    throw new Error('The dataset must contain at least ' + sampleSize + ' complete 2D points.');
  }
  if (groundTruth.byteLength !== total * total * Int32Array.BYTES_PER_ELEMENT) {
    throw new Error('The ground-truth file does not match the dataset size.');
  }
  return { wasm, data, groundTruth, total, sampleSize, maxK };
}

export async function drawSample() {
  resources ??= loadResources().catch(error => {
    resources = undefined;
    throw error;
  });
  const { wasm, data, groundTruth, total, sampleSize, maxK } = await resources;

  const ids = new Set();
  while (ids.size < sampleSize) {
    ids.add(Math.floor(Math.random() * total));
  }
  // Give dataset IDs and Vamana's local IDs the same tie order.
  const sampledIds = Array.from(ids).sort((a, b) => a - b);
  const points = sampledIds.map(id => {
    const offset = id * rowBytes;
    const x = data.getFloat32(offset + 4, true);
    const y = data.getFloat32(offset + 8, true);
    if (data.getInt32(offset, true) !== 2 || !Number.isFinite(x) || !Number.isFinite(y)) {
      throw new Error('The dataset must contain two finite coordinates per point.');
    }
    return { id, x, y };
  });

  wasm.HEAPF32.set(points.flatMap(({ x, y }) => [x, y]), wasm._sample_coordinates() / 4);
  wasm._sample_search();
  const indicesOffset = wasm._sample_indices() / 4;
  const distancesOffset = wasm._sample_distances() / 8;
  const neighbors = points.map((_, query) => Array.from({ length: maxK }, (_, rank) => {
    const offset = query * maxK + rank;
    return [wasm.HEAP32[indicesOffset + offset], wasm.HEAPF64[distancesOffset + offset]];
  }));

  const localIds = new Map(sampledIds.map((id, index) => [id, index]));
  const exact = sampledIds.map(id => {
    const rowStart = id * total * Int32Array.BYTES_PER_ELEMENT;
    const width = groundTruth.getInt32(rowStart, true);
    if (width !== total - 1) throw new Error('A ground-truth row has an invalid size.');
    const result = [];
    // Keep only sampled points. Their order in the full ranking stays exact.
    for (let rank = 1; rank <= width && result.length < maxK; rank++) {
      const neighborId = groundTruth.getInt32(rowStart + rank * Int32Array.BYTES_PER_ELEMENT, true);
      if (neighborId === id || neighborId < 0 || neighborId >= total) {
        throw new Error('A ground-truth row contains an invalid point ID.');
      }
      const index = localIds.get(neighborId);
      if (index !== undefined) result.push(index);
    }
    if (result.length !== maxK || new Set(result).size !== maxK) {
      throw new Error('A ground-truth row does not contain enough distinct sampled neighbors.');
    }
    return result;
  });
  return { dataset: '2D demo', total, points, neighbors, exact };
}
