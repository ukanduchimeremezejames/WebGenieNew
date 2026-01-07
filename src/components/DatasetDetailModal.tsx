import { X, Download, ExternalLink, Database, Calendar, Tag, Activity, FileText } from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface DatasetDetailModalProps {
  dataset: {
    id: string;
    name: string;
    organism: string;
    type: string;
    genes: number;
    cells: number;
    samples: number;
    edges: number;
    source: 'synthetic' | 'real' | 'curated';
    version: string;
    lastUpdated: string;
    description: string;
    sparklineData: number[];
    dockerImage: string;
    downloadUrl: string;
  };
  onClose: () => void;
}

export function DatasetDetailModal({ dataset, onClose }: DatasetDetailModalProps) {
  const handleDownload = () => {
    // In production, this would trigger the actual download from FastAPI
    console.log(`Downloading dataset from: ${dataset.downloadUrl}`);
    // window.location.href = dataset.downloadUrl;
  };

  const sourceConfig = {
    synthetic: { color: 'blue', label: 'Synthetic' },
    real: { color: 'green', label: 'Real Data' },
    curated: { color: 'purple', label: 'Curated' }
  };

  const config = sourceConfig[dataset.source];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-start justify-between">
          <div>
            <h2 className="text-gray-900 mb-2">{dataset.name}</h2>
            <div className="flex items-center gap-2">
              <Badge variant={config.color as any}>{config.label}</Badge>
              <Badge variant="default">{dataset.version}</Badge>
              <Badge variant="default">{dataset.organism}</Badge>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600">{dataset.description}</p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-purple-600" />
                <span className="text-xs text-purple-600">Genes</span>
              </div>
              <p className="text-2xl text-gray-900">{dataset.genes.toLocaleString()}</p>
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-blue-600" />
                <span className="text-xs text-blue-600">Cells/Samples</span>
              </div>
              <p className="text-2xl text-gray-900">{dataset.cells || dataset.samples.toLocaleString()}</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-green-600" />
                <span className="text-xs text-green-600">Edges</span>
              </div>
              <p className="text-2xl text-gray-900">{dataset.edges.toLocaleString()}</p>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Tag className="w-4 h-4 text-orange-600" />
                <span className="text-xs text-orange-600">Type</span>
              </div>
              <p className="text-sm text-gray-900">{dataset.type}</p>
            </div>
          </div>

          {/* Expression Trend */}
          <div>
            <h3 className="text-gray-900 mb-3">Expression Trend</h3>
            <div className="h-32 bg-gray-50 rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dataset.sparklineData.map((value, index) => ({ value, index }))}>
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#5B2C6F" 
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Last Updated</span>
              </div>
              <p className="text-gray-900">{dataset.lastUpdated}</p>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Version</span>
              </div>
              <p className="text-gray-900">{dataset.version}</p>
            </div>
          </div>

          {/* Docker Image */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-700">Docker Image</span>
            </div>
            <code className="text-sm text-purple-600 break-all">{dataset.dockerImage}</code>
            <p className="text-xs text-gray-500 mt-2">
              Pull this image from Docker Hub to run BEELINE algorithms locally
            </p>
          </div>

          {/* Download Info */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-start gap-3">
              <Download className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-blue-900 mb-1">Download Dataset</h4>
                <p className="text-sm text-blue-700 mb-3">
                  Download the complete dataset including expression matrix, cell metadata, and ground truth network (if available)
                </p>
                <code className="text-xs text-blue-800 bg-blue-100 px-2 py-1 rounded">
                  GET {dataset.downloadUrl}
                </code>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
            <Button 
              variant="primary" 
              icon={<Download className="w-4 h-4" />}
              onClick={handleDownload}
              className="flex-1"
            >
              Download Dataset
            </Button>
            <Button 
              variant="secondary" 
              icon={<ExternalLink className="w-4 h-4" />}
              className="flex-1"
            >
              View on GitHub
            </Button>
          </div>

          {/* API Integration Note */}
          <div className="p-3 bg-gray-50 rounded text-xs text-gray-600">
            <strong>Backend Integration:</strong> This modal fetches data from{' '}
            <code className="text-purple-600">GET /api/datasets/{'{id}'}</code> and triggers downloads via{' '}
            <code className="text-purple-600">GET /api/datasets/{'{id}'}/download</code>
          </div>
        </div>
      </div>
    </div>
  );
}
