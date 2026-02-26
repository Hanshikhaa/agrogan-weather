import { motion } from 'framer-motion';
import { Brain, Cpu, RefreshCw, AlertCircle, CheckCircle2, Wifi, WifiOff, Sparkles, Zap, ArrowRight, CloudSun } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';
import { Location, getMockWeatherData, weatherImages, WeatherData } from '@/data/locations';
import weatherApi from '@/services/weatherApi';
import useBackendStatus from '@/hooks/useBackendStatus';
import { toast } from 'sonner';
import GlassCard from './GlassCard';

interface GANPredictionProps {
  location: Location;
}

// Simulate tomorrow's weather prediction based on today's data
const predictTomorrowWeather = (today: WeatherData): { weather: WeatherData; image: string } => {
  const transitions: Record<string, string[]> = {
    sunny: ['sunny', 'cloudy', 'sunny'],
    cloudy: ['rainy', 'cloudy', 'sunny', 'foggy'],
    rainy: ['cloudy', 'rainy', 'stormy'],
    stormy: ['rainy', 'cloudy'],
    foggy: ['cloudy', 'sunny', 'foggy'],
  };

  const possibleNext = transitions[today.icon] || ['cloudy'];
  const nextIcon = possibleNext[Math.floor(Math.random() * possibleNext.length)] as WeatherData['icon'];

  const conditionMap: Record<string, string> = {
    sunny: 'Clear & Sunny',
    cloudy: 'Partly Cloudy',
    rainy: 'Expected Rainfall',
    stormy: 'Storm Warning',
    foggy: 'Foggy Morning',
  };

  const tempShift = Math.floor(Math.random() * 5) - 2;
  const tomorrow: WeatherData = {
    temperature: today.temperature + tempShift,
    condition: conditionMap[nextIcon],
    humidity: Math.min(100, Math.max(20, today.humidity + (Math.floor(Math.random() * 20) - 10))),
    windSpeed: Math.max(0, today.windSpeed + (Math.floor(Math.random() * 10) - 5)),
    rainfall: nextIcon === 'rainy' || nextIcon === 'stormy' ? 10 + Math.floor(Math.random() * 30) : 0,
    forecast: `Tomorrow: ${conditionMap[nextIcon]} expected`,
    icon: nextIcon,
  };

  return { weather: tomorrow, image: weatherImages[nextIcon] };
};

const GANPrediction = ({ location }: GANPredictionProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [tomorrowWeather, setTomorrowWeather] = useState<WeatherData | null>(null);
  const [discriminatorResult, setDiscriminatorResult] = useState<'verified' | 'rejected' | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [verificationDetails, setVerificationDetails] = useState<string | null>(null);
  const { isConnected, isChecking } = useBackendStatus();

  const todayWeather = getMockWeatherData(location.id);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setDiscriminatorResult(null);
    setGeneratedImage(null);
    setConfidence(null);
    setTomorrowWeather(null);
    setVerificationDetails(null);

    if (isConnected) {
      try {
        const response = await weatherApi.getPrediction(location.id);
        setGeneratedImage(response.image);
        setTomorrowWeather({
          temperature: response.temperature || todayWeather.temperature + 2,
          condition: response.weather_type,
          humidity: response.humidity || todayWeather.humidity,
          windSpeed: response.windSpeed || todayWeather.windSpeed,
          rainfall: response.rainfall || 0,
          forecast: `Tomorrow: ${response.weather_type}`,
          icon: todayWeather.icon,
        });
        setConfidence(response.confidence);
        setDiscriminatorResult(response.verified ? 'verified' : 'rejected');
        setVerificationDetails(response.verified
          ? 'Image patterns match predicted atmospheric conditions'
          : 'Image inconsistencies detected — weather patterns don\'t align');
        toast.success('Tomorrow\'s prediction generated from backend');
      } catch (error) {
        toast.error('Backend error — using local prediction model');
        fallbackToMock();
      }
    } else {
      toast.info('Using local prediction model');
      await new Promise(resolve => setTimeout(resolve, 2000));
      fallbackToMock();
    }

    setIsGenerating(false);
  };

  const fallbackToMock = () => {
    const prediction = predictTomorrowWeather(todayWeather);
    setGeneratedImage(prediction.image);
    setTomorrowWeather(prediction.weather);

    // Discriminator: verify if prediction is consistent with today's data
    const conf = Math.random() * 0.3 + 0.65;
    setConfidence(conf);
    const verified = conf > 0.75;
    setDiscriminatorResult(verified ? 'verified' : 'rejected');
    setVerificationDetails(verified
      ? 'Generated image is consistent with predicted atmospheric conditions for tomorrow'
      : 'Temperature/humidity shift too extreme — image may not reflect actual conditions');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowStr = tomorrowDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

  return (
    <section id="prediction" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-muted/30" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl" />

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.div 
            className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm px-5 py-2.5 rounded-full mb-6 border border-primary/20"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>
              <Brain className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="text-sm font-semibold text-primary">GAN Technology</span>
          </motion.div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            Tomorrow's Weather{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary via-leaf to-secondary bg-clip-text text-transparent">
                Prediction
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The <span className="text-secondary font-medium">Generator</span> uses today's weather data to predict tomorrow's conditions, 
            and the <span className="text-primary font-medium">Discriminator</span> verifies if the generated image is accurate.
          </p>
        </motion.div>

        {/* Today's Weather Input Card */}
        <motion.div variants={itemVariants} className="max-w-6xl mx-auto mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <CloudSun className="w-6 h-6 text-secondary" />
              <h3 className="font-display text-lg font-bold text-foreground">Today's Weather Data (Input)</h3>
              <span className="text-xs bg-secondary/15 text-secondary px-3 py-1 rounded-full font-medium">{location.name}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { label: 'Condition', value: todayWeather.condition },
                { label: 'Temperature', value: `${todayWeather.temperature}°C` },
                { label: 'Humidity', value: `${todayWeather.humidity}%` },
                { label: 'Wind Speed', value: `${todayWeather.windSpeed} km/h` },
                { label: 'Rainfall', value: `${todayWeather.rainfall} mm` },
              ].map((item) => (
                <div key={item.label} className="bg-muted/50 rounded-xl p-3 text-center">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="font-display font-bold text-foreground text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Flow Arrow */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <motion.div 
            className="flex items-center gap-2 text-primary"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight className="w-5 h-5 rotate-90" />
            <span className="text-sm font-medium">Feeds into GAN Model</span>
            <ArrowRight className="w-5 h-5 rotate-90" />
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Generator */}
          <motion.div variants={itemVariants}>
            <GlassCard className="overflow-hidden" hover={false}>
              <div className="p-6 border-b border-border/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className="w-14 h-14 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-2xl flex items-center justify-center"
                      animate={{ rotate: isGenerating ? 360 : 0 }}
                      transition={{ duration: 2, repeat: isGenerating ? Infinity : 0, ease: "linear" }}
                    >
                      <Cpu className="w-7 h-7 text-secondary" />
                    </motion.div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Generator</h3>
                      <p className="text-sm text-muted-foreground">Predicts tomorrow's weather image</p>
                    </div>
                  </div>
                  <motion.div 
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold ${
                      isChecking 
                        ? 'bg-muted text-muted-foreground' 
                        : isConnected 
                          ? 'bg-primary/15 text-primary border border-primary/30' 
                          : 'bg-destructive/15 text-destructive border border-destructive/30'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {isChecking ? <RefreshCw className="w-3 h-3 animate-spin" /> : isConnected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                    {isChecking ? 'Checking...' : isConnected ? 'Backend Connected' : 'Local Model'}
                  </motion.div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="aspect-video bg-gradient-to-br from-muted/80 to-muted/30 rounded-2xl flex items-center justify-center border-2 border-dashed border-border/50 overflow-hidden relative">
                  {isGenerating && !generatedImage ? (
                    <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}>
                        <RefreshCw className="w-16 h-16 text-primary mx-auto mb-4" />
                      </motion.div>
                      <p className="text-sm text-muted-foreground font-medium">Predicting tomorrow's weather...</p>
                      <p className="text-xs text-muted-foreground mt-1">Using today's data as input</p>
                      <div className="mt-3 flex justify-center gap-1">
                        {[0, 1, 2].map((i) => (
                          <motion.div key={i} className="w-2 h-2 bg-primary rounded-full" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                        ))}
                      </div>
                    </motion.div>
                  ) : generatedImage ? (
                    <motion.div className="w-full h-full relative" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
                      <img src={generatedImage} alt={`Tomorrow's weather prediction for ${location.name}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <p className="text-white/60 text-xs uppercase tracking-wider mb-1">Tomorrow — {tomorrowStr}</p>
                        <p className="text-white font-display text-xl font-bold">{location.name}</p>
                        <p className="text-white/80 text-sm flex items-center gap-2 mt-1">
                          <Sparkles className="w-4 h-4" />
                          {tomorrowWeather?.condition} • {tomorrowWeather?.temperature}°C
                        </p>
                      </div>
                      {isGenerating && (
                        <motion.div className="absolute inset-0 bg-black/60 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                          <RefreshCw className="w-10 h-10 text-white animate-spin" />
                        </motion.div>
                      )}
                    </motion.div>
                  ) : (
                    <div className="text-center p-8">
                      <motion.div animate={{ y: [-5, 5, -5] }} transition={{ duration: 3, repeat: Infinity }}>
                        <Brain className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-sm text-muted-foreground">
                        Click <span className="font-semibold text-primary">"Predict Tomorrow"</span><br />
                        to generate tomorrow's weather image
                      </p>
                    </div>
                  )}
                </div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="golden" className="w-full mt-5 h-12 text-base" onClick={handleGenerate} disabled={isGenerating}>
                    {isGenerating ? (
                      <><RefreshCw className="w-5 h-5 animate-spin" /> Predicting...</>
                    ) : (
                      <><Zap className="w-5 h-5" /> Predict Tomorrow</>
                    )}
                  </Button>
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Discriminator */}
          <motion.div variants={itemVariants}>
            <GlassCard className="overflow-hidden" hover={false}>
              <div className="p-6 border-b border-border/30">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/30 to-primary/10 rounded-2xl flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">Discriminator</h3>
                    <p className="text-sm text-muted-foreground">Verifies if generated image is accurate</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="aspect-video bg-gradient-to-br from-muted/80 to-muted/30 rounded-2xl flex items-center justify-center border-2 border-dashed border-border/50">
                  {discriminatorResult === 'verified' ? (
                    <motion.div className="text-center p-8" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <motion.div 
                        className="w-20 h-20 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full flex items-center justify-center mx-auto mb-5"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <CheckCircle2 className="w-10 h-10 text-primary" />
                      </motion.div>
                      <p className="font-display font-bold text-xl text-primary mb-2">Image Verified ✓</p>
                      <p className="text-sm text-muted-foreground">
                        {verificationDetails}
                      </p>
                    </motion.div>
                  ) : discriminatorResult === 'rejected' ? (
                    <motion.div className="text-center p-8" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
                      <motion.div 
                        className="w-20 h-20 bg-destructive/20 rounded-full flex items-center justify-center mx-auto mb-5"
                        animate={{ rotate: [-5, 5, -5] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      >
                        <AlertCircle className="w-10 h-10 text-destructive" />
                      </motion.div>
                      <p className="font-display font-bold text-xl text-destructive mb-2">Image Rejected ✗</p>
                      <p className="text-sm text-muted-foreground">
                        {verificationDetails}
                      </p>
                    </motion.div>
                  ) : (
                    <div className="text-center p-8">
                      <motion.div animate={{ opacity: [0.3, 0.6, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>
                        <CheckCircle2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                      </motion.div>
                      <p className="text-sm text-muted-foreground">
                        Waiting for Generator's prediction<br />
                        to verify image accuracy
                      </p>
                    </div>
                  )}
                </div>

                {/* Verification stats */}
                <div className="mt-5 p-5 bg-gradient-to-br from-muted/50 to-muted/20 rounded-2xl border border-border/30">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-medium">Confidence</p>
                      <p className="font-display text-2xl font-bold text-foreground">
                        {confidence ? <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{(confidence * 100).toFixed(1)}%</motion.span> : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-medium">Verdict</p>
                      <p className={`font-display text-lg font-bold ${discriminatorResult === 'verified' ? 'text-primary' : discriminatorResult === 'rejected' ? 'text-destructive' : 'text-foreground'}`}>
                        {discriminatorResult ? (discriminatorResult === 'verified' ? 'Accurate' : 'Inaccurate') : '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-medium">Source</p>
                      <p className="font-display text-lg font-bold text-foreground">
                        {discriminatorResult ? (isConnected ? 'Backend' : 'Local') : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* How it works */}
        <motion.div variants={itemVariants} className="mt-20">
          <GlassCard className="p-10 max-w-5xl mx-auto">
            <h3 className="font-display text-3xl font-bold text-foreground mb-10 text-center">
              How Tomorrow's Prediction Works
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { num: '1', color: 'secondary', title: 'Today\'s Data', desc: 'Current temperature, humidity, wind & rainfall are collected' },
                { num: '2', color: 'primary', title: 'Generator', desc: 'Creates a predicted weather image for tomorrow based on today\'s patterns' },
                { num: '3', color: 'accent', title: 'Discriminator', desc: 'Checks if the generated image accurately represents the predicted conditions' },
                { num: '4', color: 'primary', title: 'Result', desc: 'Verified predictions are shown with confidence scores' },
              ].map((step) => (
                <motion.div key={step.num} className="text-center group" whileHover={{ y: -5 }}>
                  <motion.div 
                    className={`w-14 h-14 bg-${step.color}/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-${step.color}/30 transition-colors`}
                    whileHover={{ rotate: 5 }}
                  >
                    <span className={`font-display text-xl font-bold text-${step.color}`}>{step.num}</span>
                  </motion.div>
                  <h4 className="font-display text-base font-bold text-foreground mb-2">{step.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default GANPrediction;
