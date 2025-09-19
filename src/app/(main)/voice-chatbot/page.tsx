
'use client';

import { useEffect, useState, useRef, useActionState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Mic, Square, Bot, Ear, EarOff } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { continueVoiceConversation } from './actions';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';

// Check for browser support
const isBrowserSupported = () =>
  typeof window !== 'undefined' &&
  ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) &&
  'speechSynthesis' in window;


export default function VoiceChatbotPage() {
  const { t } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'speaking' | 'error'>('idle');
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');

  const [formState, formAction, isPending] = useActionState(continueVoiceConversation, {});

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const startListening = () => {
    if (isListening || !recognitionRef.current) return;
    try {
      recognitionRef.current.start();
      setIsListening(true);
      setStatus('listening');
    } catch (e) {
      console.error('Recognition start error:', e);
      setError('Could not start listening. Please try again.');
      setStatus('error');
    }
  };

  const stopListening = () => {
    if (!isListening || !recognitionRef.current) return;
    recognitionRef.current.stop();
    setIsListening(false);
    setStatus('processing');
  };

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    // Prefer an Indian English voice if available
    utterance.voice = voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang === 'en-US') || voices[0];
    utterance.pitch = 1;
    utterance.rate = 1;
    utterance.onstart = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!isBrowserSupported()) {
      setError("This browser doesn't support the Web Speech API. Please use Chrome or another supported browser.");
      setStatus('error');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    const recognition = recognitionRef.current;
    
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const currentTranscript = Array.from(event.results)
        .map(result => result[0])
        .map(result => result.transcript)
        .join('');
      setTranscript(currentTranscript);
      
      if (event.results[0].isFinal) {
        stopListening();
        if (inputRef.current && formRef.current) {
          inputRef.current.value = currentTranscript;
          formRef.current.requestSubmit();
        }
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      setError(`Speech recognition error: ${event.error}. Please try again.`);
      setStatus('error');
      setIsListening(false);
    };

    recognition.onend = () => {
      if (isListening) {
        setIsListening(false);
        setStatus('idle');
      }
    };
    
    // Ensure voices are loaded for the speak function
    window.speechSynthesis.getVoices();

  }, [isListening]); // Rerunning on isListening is important to re-register onend

   useEffect(() => {
    if (formState.response) {
      setTranscript('');
      speak(formState.response);
    }
    if (formState.error) {
        setError(formState.error);
        setStatus('error');
    }
  }, [formState]);
  
  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const renderStatus = () => {
      switch(status) {
          case 'listening': return <><Ear className="w-5 h-5" />{t('Listening...')}</>;
          case 'processing': return <><Bot className="w-5 h-5 animate-pulse" />{t('Thinking...')}</>;
          case 'speaking': return <><EarOff className="w-5 h-5" />{t('Speaking...')}</>;
          case 'error': return <>{t('Error')}</>;
          default: return t('Tap the mic to start speaking');
      }
  }

  if (!isBrowserSupported()) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <Alert variant="destructive">
          <AlertTitle>{t('Browser Not Supported')}</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 items-center justify-center text-center h-full">
      <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
        <Mic className="w-8 h-8 text-primary" />
        {t('Voice Assistant')}
      </h1>
      
      <Card className="w-full max-w-2xl">
        <CardHeader>
            <CardTitle className="flex items-center justify-center gap-2 text-muted-foreground font-normal">
                {renderStatus()}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col items-center justify-center gap-6 p-8">
                <Button
                    size="lg"
                    className={cn(
                        "w-24 h-24 rounded-full transition-all duration-300",
                        isListening ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90",
                        isPending && "bg-muted-foreground"
                    )}
                    onClick={toggleListening}
                    disabled={isPending || status === 'speaking'}
                    aria-label={isListening ? "Stop listening" : "Start listening"}
                >
                    {isListening ? <Square className="w-10 h-10 fill-white" /> : <Mic className="w-10 h-10" />}
                </Button>
                <p className="min-h-12 text-lg text-foreground/80">{transcript || t('Your words will appear here...')}</p>
            </div>
             {error && (
                <Alert variant="destructive" className="mt-4">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
             <form ref={formRef} action={formAction} className="hidden">
                <Input name="message" ref={inputRef} />
             </form>
        </CardContent>
      </Card>
      
    </div>
  );
}
