import { useEffect, useState } from 'react';
import { fetchS3Metrics } from './services/api';

interface S3Bucket {
  name: string;
  creationDate: string;
}

export function S3BucketList() {
  const [buckets, setBuckets] = useState<S3Bucket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBuckets();
  }, []);

  const loadBuckets = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchS3Metrics();
      setBuckets(data.metrics.buckets);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load S3 buckets');
      console.error('Error loading S3 buckets:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-800 font-medium">⚠️ {error}</p>
        <button
          onClick={loadBuckets}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  if (buckets.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-12 text-center">
        <p className="text-gray-600 text-lg">📦 No S3 Buckets found</p>
        <p className="text-gray-500 text-sm mt-2">Create your first bucket in AWS Console</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Total: <span className="font-semibold text-gray-900">{buckets.length}</span> bucket{buckets.length !== 1 ? 's' : ''}
        </p>
        <button
          onClick={loadBuckets}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
        >
          🔄 Refresh
        </button>
      </div>

      <div className="overflow-hidden border border-gray-200 rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {buckets.map((bucket) => (
              <tr key={bucket.name} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-8 h-8" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M40 8L8 20V60L40 72L72 60V20L40 8Z" fill="#E05243"/>
                        <path d="M40 8L8 20V28L40 40L72 28V20L40 8Z" fill="#8C3123"/>
                        <path d="M40 40L8 28V60L40 72V40Z" fill="#E05243"/>
                        <path d="M40 40V72L72 60V28L40 40Z" fill="#5E1F18"/>
                      </svg>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{bucket.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {new Date(bucket.creationDate).toLocaleDateString('de-DE', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

