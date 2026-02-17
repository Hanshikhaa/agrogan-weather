import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, Loader2, Leaf, AlertTriangle, Shield, Bug, Sprout } from 'lucide-react';
import { Button } from './ui/button';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Diagnosis {
  disease_name: string;
  confidence: string;
  severity: string;
  affected_crop: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
  organic_remedy: string;
  chemical_remedy: string;
  urgency: string;
  error?: string;
}

const CropDoctor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const diagnose = async () => {
    if (!image && !description.trim()) {
      toast.error('Please upload an image or describe the issue');
      return;
    }
    setLoading(true);
    setDiagnosis(null);
    try {
      const { data, error } = await supabase.functions.invoke('crop-doctor', {
        body: { imageBase64: image, description: description.trim() || undefined },
      });
      if (error) throw error;
      if (data.error) {
        toast.error(data.error);
      } else {
        setDiagnosis(data);
      }
    } catch (err: any) {
      toast.error(err.message || 'Diagnosis failed');
    } finally {
      setLoading(false);
    }
  };

  const severityColor = (s: string) => {
    if (s === 'Severe') return 'text-destructive';
    if (s === 'Moderate') return 'text-secondary';
    return 'text-primary';
  };

  const urgencyColor = (u: string) => {
    if (u === 'Immediate') return 'bg-destructive/10 text-destructive border-destructive/30';
    if (u === 'Within a week') return 'bg-secondary/10 text-secondary border-secondary/30';
    return 'bg-primary/10 text-primary border-primary/30';
  };

  return (
    <section id="crop-doctor" className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Bug className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">AI-Powered Diagnosis</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            AI Crop Doctor
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload a photo of your crop leaf and get instant AI-powered disease diagnosis with treatment recommendations.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 border border-border shadow-card"
          >
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Upload Leaf Image
            </h3>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors mb-4 relative overflow-hidden"
            >
              {image ? (
                <img src={image} alt="Uploaded crop" className="max-h-48 mx-auto rounded-lg object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <Upload className="w-10 h-10" />
                  <p className="text-sm">Click to upload a leaf photo</p>
                  <p className="text-xs">JPG, PNG up to 5MB</p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optionally describe symptoms (yellowing leaves, spots, wilting...)"
              className="w-full bg-background border border-border rounded-xl p-3 text-sm text-foreground placeholder:text-muted-foreground resize-none h-20 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />

            <Button
              onClick={diagnose}
              disabled={loading || (!image && !description.trim())}
              className="w-full mt-4"
              variant="default"
              size="lg"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Analyzing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Leaf className="w-4 h-4" /> Diagnose Crop
                </span>
              )}
            </Button>

            {image && (
              <button
                onClick={() => { setImage(null); setDiagnosis(null); }}
                className="w-full mt-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear image
              </button>
            )}
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-6 border border-border shadow-card"
          >
            <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Diagnosis Report
            </h3>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-64 text-muted-foreground"
                >
                  <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
                  <p className="text-sm">AI is analyzing your crop...</p>
                </motion.div>
              ) : diagnosis ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 overflow-y-auto max-h-[500px] pr-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-lg font-bold text-foreground">{diagnosis.disease_name}</p>
                      <p className="text-sm text-muted-foreground">{diagnosis.affected_crop}</p>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${urgencyColor(diagnosis.urgency)}`}>
                      {diagnosis.urgency}
                    </span>
                  </div>

                  <div className="flex gap-4 text-sm">
                    <span>Confidence: <strong>{diagnosis.confidence}</strong></span>
                    <span>Severity: <strong className={severityColor(diagnosis.severity)}>{diagnosis.severity}</strong></span>
                  </div>

                  {diagnosis.symptoms?.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-secondary" /> Symptoms
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {diagnosis.symptoms.map((s, i) => <li key={i}>• {s}</li>)}
                      </ul>
                    </div>
                  )}

                  {diagnosis.treatment?.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1 flex items-center gap-1">
                        <Sprout className="w-3.5 h-3.5 text-primary" /> Treatment
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {diagnosis.treatment.map((t, i) => <li key={i}>{i + 1}. {t}</li>)}
                      </ul>
                    </div>
                  )}

                  {diagnosis.organic_remedy && (
                    <div className="bg-primary/5 rounded-lg p-3 border border-primary/20">
                      <p className="text-sm font-semibold text-primary mb-1">🌿 Organic Remedy</p>
                      <p className="text-sm text-muted-foreground">{diagnosis.organic_remedy}</p>
                    </div>
                  )}

                  {diagnosis.chemical_remedy && (
                    <div className="bg-accent/5 rounded-lg p-3 border border-accent/20">
                      <p className="text-sm font-semibold text-accent mb-1">💊 Chemical Treatment</p>
                      <p className="text-sm text-muted-foreground">{diagnosis.chemical_remedy}</p>
                    </div>
                  )}

                  {diagnosis.prevention?.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">🛡️ Prevention</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {diagnosis.prevention.map((p, i) => <li key={i}>• {p}</li>)}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-64 text-muted-foreground"
                >
                  <Leaf className="w-12 h-12 mb-4 opacity-30" />
                  <p className="text-sm">Upload an image to get started</p>
                  <p className="text-xs mt-1">AI will analyze and diagnose crop diseases</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CropDoctor;
