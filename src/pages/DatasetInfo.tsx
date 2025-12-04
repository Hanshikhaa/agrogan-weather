import { ArrowLeft, Database, Download, FileText, Image, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const DatasetInfo = () => {
  const datasets = [
    {
      name: 'Indian Weather Images Dataset',
      description: 'High-resolution satellite imagery covering major Indian regions',
      size: '15 GB',
      samples: '50,000+',
      format: 'PNG/JPEG',
      icon: Image,
    },
    {
      name: 'Historical Weather Data',
      description: 'Temperature, humidity, rainfall data from 1990-2024',
      size: '2.5 GB',
      samples: '1M+ records',
      format: 'CSV/JSON',
      icon: FileText,
    },
    {
      name: 'Satellite Imagery',
      description: 'INSAT-3D and NOAA satellite weather images',
      size: '25 GB',
      samples: '100,000+',
      format: 'NetCDF/GeoTIFF',
      icon: Map,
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
            <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
              <Database className="w-6 h-6 text-secondary" />
            </div>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Dataset Information</h1>
              <p className="text-muted-foreground">Training data for weather prediction models</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Dataset Cards */}
            {datasets.map((dataset, index) => (
              <div key={index} className="bg-card rounded-2xl p-6 border border-border/50">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <dataset.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-display text-xl font-semibold mb-2">{dataset.name}</h2>
                    <p className="text-muted-foreground mb-4">{dataset.description}</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3 bg-muted/30 rounded-lg text-center">
                        <p className="text-xs text-muted-foreground uppercase">Size</p>
                        <p className="font-semibold">{dataset.size}</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded-lg text-center">
                        <p className="text-xs text-muted-foreground uppercase">Samples</p>
                        <p className="font-semibold">{dataset.samples}</p>
                      </div>
                      <div className="p-3 bg-muted/30 rounded-lg text-center">
                        <p className="text-xs text-muted-foreground uppercase">Format</p>
                        <p className="font-semibold">{dataset.format}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Data Sources */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">Data Sources</h2>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">India Meteorological Department (IMD)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                  <span className="text-muted-foreground">ISRO Satellite Data Center</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-muted-foreground">National Remote Sensing Centre (NRSC)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">OpenWeatherMap Historical Data</span>
                </li>
              </ul>
            </div>

            {/* Download Section */}
            <div className="bg-gradient-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold mb-2">Download Sample Dataset</h2>
                  <p className="text-muted-foreground">Get a sample dataset to test your GAN implementation</p>
                </div>
                <Button variant="golden">
                  <Download className="w-4 h-4 mr-2" />
                  Download (500 MB)
                </Button>
              </div>
            </div>

            {/* Data Format */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">Data Format</h2>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`{
  "location": {
    "id": "delhi",
    "name": "New Delhi",
    "lat": 28.6139,
    "lon": 77.209
  },
  "weather": {
    "temperature": 32,
    "humidity": 65,
    "condition": "sunny",
    "timestamp": "2024-01-15T10:30:00Z"
  },
  "image": {
    "path": "images/delhi_20240115_1030.png",
    "resolution": "256x256",
    "channels": 3
  }
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetInfo;
