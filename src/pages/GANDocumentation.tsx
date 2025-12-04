import { ArrowLeft, Brain, Cpu, GitBranch, Layers, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const GANDocumentation = () => {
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
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">GAN Documentation</h1>
              <p className="text-muted-foreground">Generative Adversarial Networks for Weather Prediction</p>
            </div>
          </div>

          <div className="space-y-8">
            {/* Introduction */}
            <section className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">What is a GAN?</h2>
              <p className="text-muted-foreground mb-4">
                A Generative Adversarial Network (GAN) is a class of machine learning frameworks where two neural networks 
                compete against each other in a game-theoretic framework. The system consists of a Generator and a Discriminator.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="w-5 h-5 text-secondary" />
                    <h3 className="font-semibold">Generator</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Creates synthetic data (weather images) that attempts to mimic real weather patterns and conditions.
                  </p>
                </div>
                <div className="p-4 bg-primary/10 rounded-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Discriminator</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Evaluates generated images and determines whether they are realistic or need regeneration.
                  </p>
                </div>
              </div>
            </section>

            {/* Architecture */}
            <section className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">Architecture Overview</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="w-8 h-8 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-secondary">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Input Layer</h3>
                    <p className="text-sm text-muted-foreground">
                      Takes historical weather data, satellite imagery, and location coordinates as input features.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-primary">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Convolutional Layers</h3>
                    <p className="text-sm text-muted-foreground">
                      Multiple Conv2D layers extract spatial features from weather patterns and atmospheric conditions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl">
                  <div className="w-8 h-8 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="font-bold text-accent">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Adversarial Training</h3>
                    <p className="text-sm text-muted-foreground">
                      Generator and Discriminator train together, improving each other's performance iteratively.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Training Process */}
            <section className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">Training Process</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center mx-auto mb-3">
                    <GitBranch className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Data Collection</h3>
                  <p className="text-sm text-muted-foreground">Gather historical weather data from multiple sources</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-3">
                    <Layers className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Model Training</h3>
                  <p className="text-sm text-muted-foreground">Train GAN on labeled weather image datasets</p>
                </div>
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">Inference</h3>
                  <p className="text-sm text-muted-foreground">Generate predictions for new locations in real-time</p>
                </div>
              </div>
            </section>

            {/* Code Example */}
            <section className="bg-card rounded-2xl p-6 border border-border/50">
              <h2 className="font-display text-2xl font-semibold mb-4">Code Example</h2>
              <pre className="bg-foreground text-background p-4 rounded-xl overflow-x-auto text-sm">
{`# Generator Model
class Generator(nn.Module):
    def __init__(self, latent_dim=100):
        super(Generator, self).__init__()
        self.model = nn.Sequential(
            nn.Linear(latent_dim, 256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, 512),
            nn.LeakyReLU(0.2),
            nn.Linear(512, 1024),
            nn.LeakyReLU(0.2),
            nn.Linear(1024, 3 * 64 * 64),
            nn.Tanh()
        )
    
    def forward(self, z):
        img = self.model(z)
        return img.view(-1, 3, 64, 64)

# Discriminator Model
class Discriminator(nn.Module):
    def __init__(self):
        super(Discriminator, self).__init__()
        self.model = nn.Sequential(
            nn.Flatten(),
            nn.Linear(3 * 64 * 64, 512),
            nn.LeakyReLU(0.2),
            nn.Linear(512, 256),
            nn.LeakyReLU(0.2),
            nn.Linear(256, 1),
            nn.Sigmoid()
        )
    
    def forward(self, img):
        return self.model(img)`}
              </pre>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GANDocumentation;
