import { ArrowLeft, Code, Key, Server, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const APIReference = () => {
  const endpoints = [
    {
      method: 'POST',
      path: '/api/predict',
      description: 'Generate weather prediction for a location',
      body: '{ "location_id": "delhi", "date": "2024-01-15" }',
    },
    {
      method: 'GET',
      path: '/api/weather/{location_id}',
      description: 'Get current weather data for a location',
      body: null,
    },
    {
      method: 'GET',
      path: '/api/locations',
      description: 'List all available locations',
      body: null,
    },
    {
      method: 'POST',
      path: '/api/validate',
      description: 'Validate a generated weather image',
      body: '{ "image_base64": "...", "location_id": "delhi" }',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
              <Code className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">API Reference</h1>
              <p className="text-muted-foreground">Integrate AgroGan into your applications</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Base URL */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Server className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl font-semibold">Base URL</h2>
              </div>
              <code className="bg-muted/50 px-4 py-2 rounded-lg text-sm block">
                https://api.agrogan.example.com/v1
              </code>
            </div>

            {/* Authentication */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Key className="w-5 h-5 text-secondary" />
                <h2 className="font-display text-xl font-semibold">Authentication</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                All API requests require an API key passed in the header:
              </p>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`curl -X GET "https://api.agrogan.example.com/v1/weather/delhi" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
              </pre>
            </div>

            {/* Endpoints */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-accent" />
                <h2 className="font-display text-xl font-semibold">Endpoints</h2>
              </div>
              <div className="space-y-4">
                {endpoints.map((endpoint, index) => (
                  <div key={index} className="p-4 bg-muted/30 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                        endpoint.method === 'GET' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'
                      }`}>
                        {endpoint.method}
                      </span>
                      <code className="text-sm font-mono">{endpoint.path}</code>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{endpoint.description}</p>
                    {endpoint.body && (
                      <pre className="bg-foreground/5 p-2 rounded text-xs overflow-x-auto">
                        {endpoint.body}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Response Example */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-xl font-semibold mb-4">Response Example</h2>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`{
  "success": true,
  "data": {
    "location": {
      "id": "delhi",
      "name": "New Delhi",
      "coordinates": [28.6139, 77.209]
    },
    "prediction": {
      "temperature": 32,
      "humidity": 65,
      "condition": "sunny",
      "confidence": 0.94,
      "image_url": "https://cdn.agrogan.example.com/predictions/xyz123.png"
    },
    "discriminator": {
      "verified": true,
      "iterations": 1,
      "score": 0.97
    }
  },
  "timestamp": "2024-01-15T10:30:00Z"
}`}
              </pre>
            </div>

            {/* Rate Limits */}
            <div className="bg-gradient-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-xl font-semibold mb-4">Rate Limits</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-background/50 rounded-xl">
                  <p className="text-2xl font-bold text-primary">100</p>
                  <p className="text-sm text-muted-foreground">Requests/minute</p>
                </div>
                <div className="text-center p-4 bg-background/50 rounded-xl">
                  <p className="text-2xl font-bold text-secondary">10,000</p>
                  <p className="text-sm text-muted-foreground">Requests/day</p>
                </div>
                <div className="text-center p-4 bg-background/50 rounded-xl">
                  <p className="text-2xl font-bold text-accent">50</p>
                  <p className="text-sm text-muted-foreground">Predictions/hour</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIReference;
