import { Server, Database, Cloud, Code, GitBranch, Settings, ExternalLink } from 'lucide-react';
import { Badge } from './Badge';

export function BackendIntegrationMap() {
  const apiEndpoints = [
    {
      category: 'Datasets',
      endpoints: [
        { method: 'GET', path: '/api/datasets', description: 'List all datasets with pagination' },
        { method: 'GET', path: '/api/datasets/{id}', description: 'Get dataset details' },
        { method: 'GET', path: '/api/datasets/{id}/download', description: 'Download dataset file' },
        { method: 'POST', path: '/api/datasets/upload', description: 'Upload new dataset' },
        { method: 'GET', path: '/api/datasets/stats', description: 'Get dataset statistics' }
      ]
    },
    {
      category: 'Algorithms',
      endpoints: [
        { method: 'GET', path: '/api/algorithms', description: 'List all available algorithms' },
        { method: 'GET', path: '/api/algorithms/{id}', description: 'Get algorithm details' },
        { method: 'GET', path: '/api/algorithms/{id}/parameters', description: 'Get algorithm parameters schema' },
        { method: 'POST', path: '/api/algorithms/{id}/run', description: 'Execute algorithm on dataset' }
      ]
    },
    {
      category: 'Runs',
      endpoints: [
        { method: 'GET', path: '/api/runs', description: 'List all runs with filters' },
        { method: 'GET', path: '/api/runs/{id}', description: 'Get run details and provenance' },
        { method: 'GET', path: '/api/runs/{id}/metrics', description: 'Get performance metrics' },
        { method: 'GET', path: '/api/runs/{id}/network', description: 'Get inferred network graph' },
        { method: 'DELETE', path: '/api/runs/{id}', description: 'Delete run (admin only)' }
      ]
    },
    {
      category: 'Metrics',
      endpoints: [
        { method: 'GET', path: '/api/metrics/compare', description: 'Compare multiple runs' },
        { method: 'GET', path: '/api/metrics/distribution', description: 'Get AUPRC/AUROC distributions' },
        { method: 'POST', path: '/api/metrics/calculate', description: 'Calculate metrics for uploaded predictions' }
      ]
    },
    {
      category: 'Job Queue',
      endpoints: [
        { method: 'POST', path: '/api/jobs/submit', description: 'Submit new job to queue' },
        { method: 'GET', path: '/api/jobs/{id}/status', description: 'Get job status and progress' },
        { method: 'GET', path: '/api/jobs/{id}/logs', description: 'Stream job execution logs' },
        { method: 'POST', path: '/api/jobs/{id}/cancel', description: 'Cancel running job' }
      ]
    }
  ];

  const databaseSchema = [
    { table: 'datasets', description: 'Dataset metadata and file paths', keyFields: 'id, name, organism, type, version' },
    { table: 'algorithms', description: 'Algorithm metadata and Docker images', keyFields: 'id, name, version, docker_image' },
    { table: 'runs', description: 'Benchmark run history', keyFields: 'id, dataset_id, algorithm_id, status, timestamp' },
    { table: 'metrics', description: 'Performance metrics per run', keyFields: 'run_id, auprc, auroc, precision_k, f1_score' },
    { table: 'networks', description: 'Inferred gene regulatory networks', keyFields: 'run_id, source_gene, target_gene, confidence' },
    { table: 'jobs', description: 'Job queue and execution tracking', keyFields: 'id, run_id, status, progress, logs' },
    { table: 'users', description: 'User accounts and permissions', keyFields: 'id, email, role (admin/contributor/viewer)' }
  ];

  const cloudOptions = [
    { name: 'Google Cloud Platform', service: 'Cloud SQL + Cloud Run', badge: 'Recommended' },
    { name: 'Supabase', service: 'PostgreSQL + Auth + Storage', badge: 'Easy Setup' },
    { name: 'Railway', service: 'PostgreSQL + Deployment', badge: 'Developer Friendly' },
    { name: 'Neon', service: 'Serverless PostgreSQL', badge: 'Cost Effective' }
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Backend Integration Map</h1>
        <p className="text-gray-600">
          Complete FastAPI backend specification for BEELINE platform integration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* API Endpoints */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Server className="w-6 h-6 text-purple-600" />
                <h2 className="text-gray-900">FastAPI Endpoints</h2>
              </div>
              <p className="text-sm text-gray-600">RESTful API specification for all platform features</p>
            </div>

            <div className="divide-y divide-gray-200">
              {apiEndpoints.map((category) => (
                <div key={category.category} className="p-6">
                  <h3 className="text-gray-900 mb-4">{category.category}</h3>
                  <div className="space-y-3">
                    {category.endpoints.map((endpoint, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Badge 
                          variant={
                            endpoint.method === 'GET' ? 'info' :
                            endpoint.method === 'POST' ? 'success' :
                            endpoint.method === 'DELETE' ? 'error' :
                            'default'
                          }
                          size="sm"
                          className="flex-shrink-0"
                        >
                          {endpoint.method}
                        </Badge>
                        <div className="flex-1 min-w-0">
                          <code className="text-sm text-purple-600 break-all">{endpoint.path}</code>
                          <p className="text-xs text-gray-600 mt-1">{endpoint.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Database Schema */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Database className="w-6 h-6 text-purple-600" />
                <h2 className="text-gray-900">PostgreSQL Schema</h2>
              </div>
              <p className="text-sm text-gray-600">Relational database structure for BEELINE data</p>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {databaseSchema.map((table) => (
                  <div key={table.table} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-purple-600">{table.table}</code>
                      <Badge variant="default" size="sm">Table</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{table.description}</p>
                    <div className="text-xs text-gray-500">
                      <span className="font-medium">Key fields: </span>
                      {table.keyFields}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Integration Instructions */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <Code className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-purple-900 mb-3">Setting Up Local Development</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-purple-900 mb-2">1. Clone BEELINE Repository</h4>
                    <code className="block bg-purple-900 text-green-400 p-3 rounded text-xs">
                      git clone https://github.com/Murali-group/Beeline.git
                    </code>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-900 mb-2">2. Start PostgreSQL</h4>
                    <code className="block bg-purple-900 text-green-400 p-3 rounded text-xs">
                      docker run -p 5432:5432 -e POSTGRES_PASSWORD=beeline postgres:15
                    </code>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-900 mb-2">3. Initialize FastAPI Backend</h4>
                    <code className="block bg-purple-900 text-green-400 p-3 rounded text-xs">
                      pip install fastapi uvicorn sqlalchemy psycopg2<br/>
                      uvicorn main:app --reload --port 8000
                    </code>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-purple-900 mb-2">4. Connect pgAdmin</h4>
                    <p className="text-sm text-purple-800 mb-2">
                      Host: localhost | Port: 5432 | Database: beeline | User: postgres
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Cloud Hosting Options */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Cloud className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Cloud Hosting</h3>
            </div>
            <div className="space-y-3">
              {cloudOptions.map((option) => (
                <div key={option.name} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-sm text-gray-900">{option.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{option.service}</p>
                    </div>
                    {option.badge && (
                      <Badge variant="success" size="sm">{option.badge}</Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BEELINE Resources */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <GitBranch className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">BEELINE Resources</h3>
            </div>
            <div className="space-y-3">
              <a 
                href="https://github.com/Murali-group/Beeline" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm text-gray-900">GitHub Repository</p>
                  <p className="text-xs text-gray-600 mt-1">Source code & datasets</p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>

              <a 
                href="https://hub.docker.com/u/grnbeeline" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm text-gray-900">Docker Hub</p>
                  <p className="text-xs text-gray-600 mt-1">Algorithm containers</p>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Environment Variables */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Environment Config</h3>
            </div>
            <div className="bg-gray-900 rounded-lg p-3">
              <pre className="text-green-400 text-xs font-mono whitespace-pre-wrap">
{`DATABASE_URL=postgresql://...
API_SECRET_KEY=your-secret
BEELINE_DATA_PATH=/data
DOCKER_ENABLED=true
MAX_WORKERS=4
JOB_TIMEOUT=3600`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
