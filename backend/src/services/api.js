const API_BASE = "http://localhost:8000";

export async function uploadDataset(formData) {
  const res = await fetch(`${API_BASE}/datasets/`, {
    method: "POST",
    body: formData
  });
  return res.json();
}

export async function listAlgorithms() {
  const res = await fetch(`${API_BASE}/algorithms/`);
  return res.json();
}

export async function runBenchmark(datasetId, algorithmId) {
  const res = await fetch(`${API_BASE}/runs/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dataset_id: datasetId, algorithm_id: algorithmId })
  });
  return res.json();
}

export async function listDatasets() {
  const res = await fetch(`${API_BASE}/datasets/`);
  return res.json();
}
