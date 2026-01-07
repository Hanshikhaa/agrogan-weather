import { Brain, Cpu, RefreshCw, AlertCircle, CheckCircle2, Wifi, WifiOff } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { Location, getMockWeatherData, weatherImages } from '@/data/locations';
import weatherApi from '@/services/weatherApi';
import useBackendStatus from '@/hooks/useBackendStatus';
import { toast } from 'sonner';

interface GANPredictionProps {
  location: Location;
}

const GANPrediction = ({ location }: GANPredictionProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [weatherType, setWeatherType] = useState<string | null>(null);
  const [discriminatorResult, setDiscriminatorResult] = useState<'verified' | 'rejected' | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const { isConnected, isChecking } = useBackendStatus();

  const handleGenerate = async () => {
    setIsGenerating(true);
    setDiscriminatorResult(null);
    setGeneratedImage(null);
    setConfidence(null);

    if (isConnected) {
      // Use real Flask API
      try {
        const response = await weatherApi.getPrediction(location.id);
        setGeneratedImage(response.image);
        setWeatherType(response.weather_type);
        setConfidence(response.confidence);
        setDiscriminatorResult(response.verified ? 'verified' : 'rejected');
        toast.success('Prediction generated from Flask backend');
      } catch (error) {
        toast.error('Backend error - falling back to mock data');
        fallbackToMock();
      }
    } else {
      // Fallback to mock data
      toast.info('Using mock data - Flask backend not connected');
      await new Promise(resolve => setTimeout(resolve, 1500));
      fallbackToMock();
    }

    setIsGenerating(false);
  };

  const fallbackToMock = () => {
    const weather = getMockWeatherData(location.id);
    const imageUrl = weatherImages[weather.icon];
    setGeneratedImage(imageUrl);
    setWeatherType(weather.condition);
    setConfidence(Math.random() * 0.3 + 0.65);
    setDiscriminatorResult(Math.random() > 0.3 ? 'verified' : 'rejected');
  };

  return (
    <section id="prediction" className="py-20 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">GAN Technology</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            AI Weather Prediction
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our GAN model uses a Generator to create realistic weather images 
            and a Discriminator to verify their accuracy against real data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Generator */}
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
          <div className="p-6 border-b border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Generator</h3>
                    <p className="text-sm text-muted-foreground">Creates synthetic weather images</p>
                  </div>
                </div>
                {/* Backend status indicator */}
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                  isChecking 
                    ? 'bg-muted text-muted-foreground' 
                    : isConnected 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-destructive/10 text-destructive'
                }`}>
                  {isChecking ? (
                    <RefreshCw className="w-3 h-3 animate-spin" />
                  ) : isConnected ? (
                    <Wifi className="w-3 h-3" />
                  ) : (
                    <WifiOff className="w-3 h-3" />
                  )}
                  {isChecking ? 'Checking...' : isConnected ? 'Flask Connected' : 'Using Mock Data'}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="aspect-video bg-muted/50 rounded-xl flex items-center justify-center border-2 border-dashed border-border overflow-hidden relative">
                {isGenerating && !generatedImage ? (
                  <div className="text-center">
                    <RefreshCw className="w-12 h-12 text-primary animate-spin mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">Generating weather prediction...</p>
                  </div>
                ) : generatedImage ? (
                  <div className="w-full h-full relative">
                    <img 
                      src={generatedImage} 
                      alt={`Weather prediction for ${location.name}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <p className="text-white font-semibold">{location.name}</p>
                      <p className="text-white/80 text-sm">{weatherType}</p>
                    </div>
                    {isGenerating && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <RefreshCw className="w-8 h-8 text-white animate-spin" />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <Brain className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Click "Generate Prediction" to create<br />
                      a synthetic weather image
                    </p>
                  </div>
                )}
              </div>
              
              <Button 
                variant="golden" 
                className="w-full mt-4"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    Generate Prediction
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Discriminator */}
          <div className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden">
            <div className="p-6 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Discriminator</h3>
                  <p className="text-sm text-muted-foreground">Verifies image authenticity</p>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="aspect-video bg-muted/50 rounded-xl flex items-center justify-center border-2 border-dashed border-border">
                {discriminatorResult === 'verified' ? (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-semibold text-primary mb-1">Image Verified</p>
                    <p className="text-sm text-muted-foreground">
                      The generated image matches<br />
                      expected weather patterns
                    </p>
                  </div>
                ) : discriminatorResult === 'rejected' ? (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="w-8 h-8 text-destructive" />
                    </div>
                    <p className="font-semibold text-destructive mb-1">Image Rejected</p>
                    <p className="text-sm text-muted-foreground">
                      Discriminator flagged inconsistencies.<br />
                      Regenerating with corrections...
                    </p>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <CheckCircle2 className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground">
                      Waiting for generated image<br />
                      to verify authenticity
                    </p>
                  </div>
                )}
              </div>

              {/* Verification stats */}
              <div className="mt-4 p-4 bg-muted/30 rounded-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Confidence</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      {confidence ? `${(confidence * 100).toFixed(1)}%` : '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Source</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      {discriminatorResult ? (isConnected ? 'Flask API' : 'Mock') : '—'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-16 bg-card rounded-2xl shadow-card border border-border/50 p-8 max-w-4xl mx-auto">
          <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
            How GAN Weather Prediction Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-xl font-bold text-secondary">1</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Input Data</h4>
              <p className="text-sm text-muted-foreground">
                Historical weather data and satellite imagery are fed to the model
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-xl font-bold text-primary">2</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">GAN Processing</h4>
              <p className="text-sm text-muted-foreground">
                Generator creates predictions, Discriminator validates them
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-display text-xl font-bold text-accent">3</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Output</h4>
              <p className="text-sm text-muted-foreground">
                Verified predictions are displayed with confidence scores
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GANPrediction;
