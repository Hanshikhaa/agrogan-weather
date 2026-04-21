import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Loader2, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { WeatherData } from '@/data/locations';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface VoiceAssistantProps {
  weather: WeatherData;
  locationName: string;
}

type Language = 'english' | 'tamil';

const VoiceAssistant = ({ weather, locationName }: VoiceAssistantProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<Language>('english');
  const audioRef = useRef<HTMLAudioElement | null>(null);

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

  const generateWeatherText = (lang: Language): string => {
    if (lang === 'tamil') {
      return `${locationName} இல் தற்போதைய வானிலை நிலவரம். தட்பவெப்பநிலை ${weather.temperature} டிகிரி செல்சியஸ். வானிலை ${getConditionInTamil(weather.condition)}. ஈரப்பதம் ${weather.humidity} சதவீதம். காற்றின் வேகம் மணிக்கு ${weather.windSpeed} கிலோமீட்டர். மழையளவு ${weather.rainfall} மில்லிமீட்டர். இன்றைய முன்னறிவிப்பு: ${getForecastInTamil(weather.forecast)}. விவசாயிகளுக்கான ஆலோசனை: ${getAdvisoryInTamil(weather.condition)}.`;
    }
    return `Current weather report for ${locationName}. Temperature is ${weather.temperature} degrees Celsius. The weather condition is ${weather.condition}. Humidity is at ${weather.humidity} percent. Wind speed is ${weather.windSpeed} kilometers per hour. Rainfall is ${weather.rainfall} millimeters. Today's forecast: ${weather.forecast}. Advisory for farmers: ${getAdvisoryInEnglish(weather.condition)}.`;
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const playWithElevenLabs = async (text: string) => {
    // Use direct fetch since supabase.functions.invoke mishandles binary responses
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/text-to-speech`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ text, language: 'tamil' }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`TTS failed: ${response.status} ${errText}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audioRef.current = audio;

    audio.onplay = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };
    audio.onended = () => {
      setIsPlaying(false);
      URL.revokeObjectURL(url);
    };
    audio.onerror = () => {
      setIsPlaying(false);
      setIsLoading(false);
      toast.error('ஒலி இயக்கத்தில் பிழை');
      URL.revokeObjectURL(url);
    };

    await audio.play();
  };

  const playWithBrowserTTS = (text: string) => {
    if (!('speechSynthesis' in window)) {
      toast.error('Your browser does not support speech synthesis');
      setIsLoading(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setIsLoading(false);
      setIsPlaying(true);
    };
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = (event) => {
      setIsPlaying(false);
      setIsLoading(false);
      if (event.error !== 'interrupted') {
        toast.error('Error generating speech');
      }
    };
    setTimeout(() => window.speechSynthesis.speak(utterance), 50);
  };

  const playWeatherReport = async () => {
    if (isPlaying || isLoading) {
      stopAudio();
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const text = generateWeatherText(language);

    try {
      if (language === 'tamil') {
        await playWithElevenLabs(text);
      } else {
        playWithBrowserTTS(text);
      }
    } catch (error) {
      console.error('TTS error:', error);
      setIsLoading(false);
      setIsPlaying(false);
      toast.error(
        language === 'tamil'
          ? 'தமிழ் ஒலி உருவாக்கத்தில் பிழை'
          : 'Error generating speech'
      );
    }
  };

  const toggleLanguage = () => {
    stopAudio();
    const newLang = language === 'english' ? 'tamil' : 'english';
    setLanguage(newLang);
    toast.success(newLang === 'tamil' ? 'மொழி தமிழுக்கு மாற்றப்பட்டது' : 'Language changed to English');
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-6"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-border/50 p-6">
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

          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" onClick={toggleLanguage} className="gap-2">
              <Languages className="w-4 h-4" />
              {language === 'english' ? 'தமிழ்' : 'English'}
            </Button>

            <Button
              onClick={playWeatherReport}
              disabled={false}
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <AnimatePresence mode="wait">
                {isLoading ? (
                  <motion.div key="loading" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </motion.div>
                ) : isPlaying ? (
                  <motion.div key="stop" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                    <VolumeX className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div key="play" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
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
                    animate={{ height: [8, 24, 8] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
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
