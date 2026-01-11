import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Loader2, Languages, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WeatherData } from '@/data/locations';
import { toast } from 'sonner';

interface VoiceAssistantProps {
  weather: WeatherData;
  locationName: string;
}

type Language = 'english' | 'tamil';

const VoiceAssistant = ({ weather, locationName }: VoiceAssistantProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('english');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [hasTamilVoice, setHasTamilVoice] = useState(false);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      
      // Check if Tamil voice is available
      const tamilVoiceAvailable = availableVoices.some(v => 
        v.lang.startsWith('ta') || 
        v.lang.includes('ta-') ||
        v.name.toLowerCase().includes('tamil')
      );
      setHasTamilVoice(tamilVoiceAvailable);
      
      console.log('Available voices:', availableVoices.map(v => `${v.name} (${v.lang})`));
    };

    loadVoices();
    
    // Voices may load asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    // Some browsers need a small delay
    setTimeout(loadVoices, 100);

    return () => {
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  // Generate text in the transliterated/phonetic form for Tamil when native voice isn't available
  const generateWeatherTextPhonetic = (): string => {
    const conditionPhonetic: Record<string, string> = {
      'Sunny': 'veyil',
      'Partly Cloudy': 'oralavu megamoodam',
      'Cloudy': 'megamoodam',
      'Rainy': 'mazhai',
      'Stormy': 'puyal',
      'Foggy': 'moodupani',
    };
    
    const condition = conditionPhonetic[weather.condition] || weather.condition;
    
    return `${locationName} il tharpothaya vaanilai nilavaram. Thatpaveppanilai ${weather.temperature} degree Celsius. Vaanilai ${condition}. Eerpadam ${weather.humidity} sathaveedam. Kaatrin vegam manikku ${weather.windSpeed} kilometre. Mazhaiyalavu ${weather.rainfall} millimetre.`;
  };

  const generateWeatherText = (lang: Language): string => {
    if (lang === 'tamil') {
      // If no Tamil voice available, use phonetic version that English voice can pronounce
      if (!hasTamilVoice) {
        return generateWeatherTextPhonetic();
      }
      return `${locationName} இல் தற்போதைய வானிலை நிலவரம். தட்பவெப்பநிலை ${weather.temperature} டிகிரி செல்சியஸ். வானிலை ${getConditionInTamil(weather.condition)}. ஈரப்பதம் ${weather.humidity} சதவீதம். காற்றின் வேகம் மணிக்கு ${weather.windSpeed} கிலோமீட்டர். மழையளவு ${weather.rainfall} மில்லிமீட்டர். இன்றைய முன்னறிவிப்பு: ${getForecastInTamil(weather.forecast)}. விவசாயிகளுக்கான ஆலோசனை: ${getAdvisoryInTamil(weather.condition)}.`;
    }
    
    return `Current weather report for ${locationName}. Temperature is ${weather.temperature} degrees Celsius. The weather condition is ${weather.condition}. Humidity is at ${weather.humidity} percent. Wind speed is ${weather.windSpeed} kilometers per hour. Rainfall is ${weather.rainfall} millimeters. Today's forecast: ${weather.forecast}. Advisory for farmers: ${getAdvisoryInEnglish(weather.condition)}.`;
  };

  const getConditionInTamil = (condition: string): string => {
    const conditions: Record<string, string> = {
      'Sunny': 'வெயில்',
      'Partly Cloudy': 'ஓரளவு மேகமூட்டம்',
      'Cloudy': 'மேகமூட்டம்',
      'Rainy': 'மழை',
      'Stormy': 'புயல்',
      'Foggy': 'மூடுபனி',
    };
    return conditions[condition] || condition;
  };

  const getForecastInTamil = (forecast: string): string => {
    if (forecast.toLowerCase().includes('rain')) {
      return 'இன்று மழை பெய்ய வாய்ப்புள்ளது. குடை எடுத்துச் செல்லுங்கள்.';
    }
    if (forecast.toLowerCase().includes('sunny') || forecast.toLowerCase().includes('clear')) {
      return 'இன்று வெயில் அதிகமாக இருக்கும். நீர் அருந்துங்கள்.';
    }
    return 'சாதாரண வானிலை எதிர்பார்க்கப்படுகிறது.';
  };

  const getAdvisoryInTamil = (condition: string): string => {
    const advisories: Record<string, string> = {
      'Sunny': 'பயிர்களுக்கு நீர் பாய்ச்சுங்கள். வெயிலில் அதிக நேரம் இருக்க வேண்டாம்.',
      'Rainy': 'வயலில் தண்ணீர் தேங்காமல் பார்த்துக் கொள்ளுங்கள். பூச்சி மருந்து தெளிக்க வேண்டாம்.',
      'Stormy': 'வெளியே செல்ல வேண்டாம். கால்நடைகளை பாதுகாப்பான இடத்தில் வைக்கவும்.',
      'Cloudy': 'விதைப்புக்கு நல்ல நேரம். மழை வரும் வாய்ப்பு உள்ளது.',
      'Foggy': 'காலை நேர பணிகளை தள்ளி வையுங்கள். பார்வை குறைவாக இருக்கும்.',
    };
    return advisories[condition] || 'வானிலையை கவனித்து பணிகளை திட்டமிடுங்கள்.';
  };

  const getAdvisoryInEnglish = (condition: string): string => {
    const advisories: Record<string, string> = {
      'Sunny': 'Ensure proper irrigation for crops. Avoid prolonged exposure to direct sunlight.',
      'Rainy': 'Check for proper drainage in fields. Avoid pesticide application today.',
      'Stormy': 'Stay indoors and secure livestock in safe shelters.',
      'Cloudy': 'Good conditions for sowing. Rain is possible later.',
      'Foggy': 'Delay morning field activities. Visibility is reduced.',
    };
    return advisories[condition] || 'Plan activities according to weather conditions.';
  };

  const getVoiceForLanguage = (lang: Language): SpeechSynthesisVoice | null => {
    if (voices.length === 0) return null;
    
    if (lang === 'tamil' && hasTamilVoice) {
      // Try to find a Tamil voice
      const tamilVoice = voices.find(v => 
        v.lang.startsWith('ta') || 
        v.lang.includes('ta-') ||
        v.name.toLowerCase().includes('tamil')
      );
      if (tamilVoice) return tamilVoice;
    }
    
    // For Tamil without native voice, or for English, use Indian English voice
    const indianEnglishVoice = voices.find(v => 
      v.lang === 'en-IN' || 
      v.name.toLowerCase().includes('india')
    );
    if (indianEnglishVoice) return indianEnglishVoice;
    
    // Fallback to any English voice
    const englishVoice = voices.find(v => 
      v.lang.startsWith('en-')
    );
    if (englishVoice) return englishVoice;
    
    return voices[0] || null;
  };

  const playWeatherReport = async () => {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      toast.error(language === 'tamil' 
        ? 'உங்கள் உலாவி குரல் வசதியை ஆதரிக்கவில்லை' 
        : 'Your browser does not support speech synthesis'
      );
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    
    try {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const text = generateWeatherText(language);
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Set voice based on language
      const voice = getVoiceForLanguage(language);
      if (voice) {
        utterance.voice = voice;
        console.log('Using voice:', voice.name, voice.lang);
      }
      
      // Configure speech parameters
      // Use English lang code when using phonetic Tamil (so it pronounces correctly)
      if (language === 'tamil' && !hasTamilVoice) {
        utterance.lang = 'en-IN';
        toast.info('Using phonetic Tamil (native Tamil voice not available)', {
          duration: 3000
        });
      } else {
        utterance.lang = language === 'tamil' ? 'ta-IN' : 'en-US';
      }
      
      utterance.rate = 0.85; // Slightly slower for clarity
      utterance.pitch = 1;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsLoading(false);
        setIsPlaying(true);
      };

      utterance.onend = () => {
        setIsPlaying(false);
      };

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event.error);
        setIsPlaying(false);
        setIsLoading(false);
        
        if (event.error !== 'interrupted') {
          toast.error(language === 'tamil' 
            ? 'ஒலி உருவாக்கத்தில் பிழை' 
            : 'Error generating speech'
          );
        }
      };

      utteranceRef.current = utterance;
      
      // Small delay to ensure voice is loaded
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, 50);
      
    } catch (error) {
      console.error('TTS error:', error);
      setIsLoading(false);
      toast.error(language === 'tamil' 
        ? 'ஒலி உருவாக்கத்தில் பிழை' 
        : 'Error generating speech'
      );
    }
  };

  const toggleLanguage = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
    const newLang = language === 'english' ? 'tamil' : 'english';
    setLanguage(newLang);
    
    if (newLang === 'tamil' && !hasTamilVoice) {
      toast.success('தமிழ் (ஒலிபெயர்ப்பு முறை)', { duration: 2000 });
    } else {
      toast.success(language === 'english' ? 'மொழி தமிழுக்கு மாற்றப்பட்டது' : 'Language changed to English');
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-border/50 p-6">
        {/* Background decoration */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Volume2 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">
                {language === 'tamil' ? 'குரல் உதவியாளர்' : 'Voice Assistant'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {language === 'tamil' 
                  ? 'வானிலை அறிக்கையை கேளுங்கள்' 
                  : 'Listen to weather report'}
              </p>
            </div>
          </div>

          {/* Tamil voice notice */}
          {language === 'tamil' && !hasTamilVoice && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-600 dark:text-amber-400">
                Tamil voice not available on your device. Using phonetic pronunciation (sounds like Tamil in English).
              </p>
            </motion.div>
          )}

          <div className="flex flex-wrap gap-3">
            {/* Language Toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2"
            >
              <Languages className="w-4 h-4" />
              {language === 'english' ? 'தமிழ்' : 'English'}
            </Button>

            {/* Play/Stop Button */}
            <Button
              onClick={playWeatherReport}
              disabled={isLoading}
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </motion.div>
                ) : isPlaying ? (
                  <motion.div
                    key="stop"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <VolumeX className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="play"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <Volume2 className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>
              {isLoading 
                ? (language === 'tamil' ? 'ஏற்றுகிறது...' : 'Loading...') 
                : isPlaying 
                  ? (language === 'tamil' ? 'நிறுத்து' : 'Stop') 
                  : (language === 'tamil' ? 'கேளுங்கள்' : 'Listen')}
            </Button>
          </div>

          {/* Audio visualization when playing */}
          <AnimatePresence>
            {isPlaying && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 flex items-center gap-1 justify-center"
              >
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-primary rounded-full"
                    animate={{
                      height: [8, 24, 8],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

export default VoiceAssistant;
