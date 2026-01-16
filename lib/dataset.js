/**
 * Fetch evaluation data from HuggingFace Dataset
 */

const DATASET_NAME = "andrewtran117/evalcardstesting";
const HF_DATASETS_API = `https://datasets-server.huggingface.co/rows?dataset=${DATASET_NAME}&config=default&split=train`;

export async function getEvaluations() {
  try {
    const response = await fetch(HF_DATASETS_API, {
      cache: 'no-store', // Always fetch fresh data
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status}`);
    }

    const data = await response.json();

    // The API returns rows in data.rows, each with a 'row' property containing the actual data
    return data.rows.map(item => item.row);
  } catch (error) {
    console.error('Error fetching evaluations:', error);
    return [];
  }
}
