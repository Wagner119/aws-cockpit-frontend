/**
 * API Service für AWS Metrics Backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

interface S3Bucket {
  name: string;
  creationDate: string;
}

interface S3MetricsResponse {
  success: boolean;
  service: string;
  metrics: {
    totalBuckets: number;
    buckets: S3Bucket[];
  };
  timestamp: string;
}

interface MetricsSummaryResponse {
  success: boolean;
  metrics: {
    s3: {
      buckets: number;
      status: 'ok' | 'warning' | 'error';
    };
  };
  timestamp: string;
}

/**
 * Fetch S3 Bucket Metrics
 */
export async function fetchS3Metrics(): Promise<S3MetricsResponse> {
  const response = await fetch(`${API_BASE_URL}/api/metrics/s3`);
  if (!response.ok) {
    throw new Error(`Failed to fetch S3 metrics: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch Metrics Summary
 */
export async function fetchMetricsSummary(): Promise<MetricsSummaryResponse> {
  const response = await fetch(`${API_BASE_URL}/api/metrics/summary`);
  if (!response.ok) {
    throw new Error(`Failed to fetch metrics summary: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Health Check
 */
export async function healthCheck(): Promise<{ status: string; timestamp: string }> {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`);
  }
  return response.json();
}

