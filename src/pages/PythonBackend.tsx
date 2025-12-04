import { ArrowLeft, Code, Download, FileCode, Package, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const PythonBackend = () => {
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
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
              <FileCode className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Python Backend</h1>
              <p className="text-muted-foreground">GAN Model Implementation Guide</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Requirements */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-secondary" />
                <h2 className="font-display text-xl font-semibold">Requirements</h2>
              </div>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`# requirements.txt
torch>=2.0.0
torchvision>=0.15.0
numpy>=1.24.0
pandas>=2.0.0
pillow>=9.5.0
flask>=2.3.0
flask-cors>=4.0.0
opencv-python>=4.7.0
scikit-learn>=1.2.0
matplotlib>=3.7.0`}
              </pre>
            </div>

            {/* Installation */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-5 h-5 text-primary" />
                <h2 className="font-display text-xl font-semibold">Installation</h2>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-muted/30 rounded-lg">
                  <code className="text-sm">1. Clone the repository</code>
                  <pre className="bg-foreground text-background p-2 rounded mt-2 text-xs">
                    git clone https://github.com/agrogan/weather-gan.git
                  </pre>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <code className="text-sm">2. Create virtual environment</code>
                  <pre className="bg-foreground text-background p-2 rounded mt-2 text-xs">
                    python -m venv venv && source venv/bin/activate
                  </pre>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <code className="text-sm">3. Install dependencies</code>
                  <pre className="bg-foreground text-background p-2 rounded mt-2 text-xs">
                    pip install -r requirements.txt
                  </pre>
                </div>
                <div className="p-3 bg-muted/30 rounded-lg">
                  <code className="text-sm">4. Run the server</code>
                  <pre className="bg-foreground text-background p-2 rounded mt-2 text-xs">
                    python app.py
                  </pre>
                </div>
              </div>
            </div>

            {/* Main Code */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <Code className="w-5 h-5 text-accent" />
                <h2 className="font-display text-xl font-semibold">Main Application (app.py)</h2>
              </div>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`import torch
import torch.nn as nn
from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from PIL import Image
import base64
import io

app = Flask(__name__)
CORS(app)

# Generator Network
class Generator(nn.Module):
    def __init__(self, latent_dim=100, num_classes=5):
        super(Generator, self).__init__()
        self.label_embedding = nn.Embedding(num_classes, num_classes)
        
        self.model = nn.Sequential(
            nn.Linear(latent_dim + num_classes, 256 * 4 * 4),
            nn.ReLU(),
            nn.Unflatten(1, (256, 4, 4)),
            nn.ConvTranspose2d(256, 128, 4, 2, 1),
            nn.BatchNorm2d(128),
            nn.ReLU(),
            nn.ConvTranspose2d(128, 64, 4, 2, 1),
            nn.BatchNorm2d(64),
            nn.ReLU(),
            nn.ConvTranspose2d(64, 32, 4, 2, 1),
            nn.BatchNorm2d(32),
            nn.ReLU(),
            nn.ConvTranspose2d(32, 3, 4, 2, 1),
            nn.Tanh()
        )
    
    def forward(self, z, labels):
        label_embedding = self.label_embedding(labels)
        x = torch.cat([z, label_embedding], dim=1)
        return self.model(x)

# Discriminator Network
class Discriminator(nn.Module):
    def __init__(self, num_classes=5):
        super(Discriminator, self).__init__()
        self.label_embedding = nn.Embedding(num_classes, 64 * 64)
        
        self.model = nn.Sequential(
            nn.Conv2d(4, 64, 4, 2, 1),
            nn.LeakyReLU(0.2),
            nn.Conv2d(64, 128, 4, 2, 1),
            nn.BatchNorm2d(128),
            nn.LeakyReLU(0.2),
            nn.Conv2d(128, 256, 4, 2, 1),
            nn.BatchNorm2d(256),
            nn.LeakyReLU(0.2),
            nn.Flatten(),
            nn.Linear(256 * 8 * 8, 1),
            nn.Sigmoid()
        )
    
    def forward(self, img, labels):
        label_map = self.label_embedding(labels).view(-1, 1, 64, 64)
        x = torch.cat([img, label_map], dim=1)
        return self.model(x)

# Load models
generator = Generator()
discriminator = Discriminator()
generator.load_state_dict(torch.load('models/generator.pth'))
discriminator.load_state_dict(torch.load('models/discriminator.pth'))
generator.eval()
discriminator.eval()

# Weather conditions mapping
WEATHER_CONDITIONS = {0: 'sunny', 1: 'cloudy', 2: 'rainy', 3: 'stormy', 4: 'foggy'}

@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.json
    location_id = data.get('location_id')
    weather_type = data.get('weather_type', 0)
    
    # Generate weather image
    z = torch.randn(1, 100)
    labels = torch.tensor([weather_type])
    
    with torch.no_grad():
        generated_img = generator(z, labels)
        validity = discriminator(generated_img, labels).item()
    
    # Convert to base64
    img_array = (generated_img[0].permute(1, 2, 0).numpy() + 1) / 2 * 255
    img = Image.fromarray(img_array.astype(np.uint8))
    buffer = io.BytesIO()
    img.save(buffer, format='PNG')
    img_base64 = base64.b64encode(buffer.getvalue()).decode()
    
    return jsonify({
        'success': True,
        'image': f'data:image/png;base64,{img_base64}',
        'verified': validity > 0.5,
        'confidence': validity,
        'weather_type': WEATHER_CONDITIONS[weather_type]
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)`}
              </pre>
            </div>

            {/* Download */}
            <div className="bg-gradient-card rounded-2xl p-6 border border-border/50">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-semibold mb-2">Download Complete Backend</h2>
                  <p className="text-muted-foreground">Get the full Python backend with pre-trained models</p>
                </div>
                <Button variant="golden">
                  <Download className="w-4 h-4 mr-2" />
                  Download ZIP
                </Button>
              </div>
            </div>

            {/* Project Structure */}
            <div className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-xl font-semibold mb-4">Project Structure</h2>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`weather-gan/
├── app.py              # Flask server
├── requirements.txt    # Dependencies
├── models/
│   ├── generator.pth   # Trained generator
│   └── discriminator.pth  # Trained discriminator
├── data/
│   ├── train/          # Training images
│   └── test/           # Test images
├── utils/
│   ├── preprocess.py   # Data preprocessing
│   └── augment.py      # Data augmentation
└── train.py            # Training script`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PythonBackend;
