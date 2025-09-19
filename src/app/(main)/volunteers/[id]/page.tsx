
'use client';

import { useState, useEffect, useRef } from 'react';
import { notFound, useParams } from 'next/navigation';
import { volunteers } from '@/lib/data';
import { Volunteer } from '@/lib/definitions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    ChevronLeft,
    Mic,
    MicOff,
    PhoneOff,
    Video,
    VideoOff,
} from 'lucide-react';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function VolunteerCallPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const params = useParams<{ id: string }>();
  const volunteer = volunteers.find((v) => v.id === params.id);

  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [callTime, setCallTime] = useState(0);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: t('Camera and Mic Access Denied'),
          description: t('Please enable camera and microphone permissions in your browser settings to use video call.'),
        });
      }
    };

    getCameraPermission();
    
    // Cleanup function to stop media tracks when component unmounts
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast, t]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCallTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!volunteer) {
    return notFound();
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <Link
            href="/volunteers"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
            <ChevronLeft size={16} />
            {t('Back to Volunteers')}
      </Link>
      <Card className="overflow-hidden">
        <CardHeader className="text-center">
            <CardTitle className="font-headline text-2xl">{t('In a call with {volunteerName}', { volunteerName: volunteer.name })}</CardTitle>
            <CardDescription>{formatTime(callTime)}</CardDescription>
        </CardHeader>
        <CardContent className="relative aspect-video bg-black rounded-lg m-6 mt-0 flex items-center justify-center">
            <div className="absolute top-4 right-4 z-10">
                <Avatar className="w-24 h-24 border-4 border-background">
                    <AvatarImage src={volunteer.avatarUrl} />
                    <AvatarFallback>{volunteer.name.charAt(0)}</AvatarFallback>
                </Avatar>
            </div>
            
            <video ref={videoRef} className="w-full h-full object-cover rounded-md" autoPlay muted playsInline />

            {hasCameraPermission === false && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white p-4">
                     <VideoOff className="w-16 h-16 mb-4" />
                     <h3 className="text-xl font-bold">{t('Camera Disabled')}</h3>
                     <p className="text-center">{t('Please grant camera and microphone access to start the video call.')}</p>
                </div>
            )}
             {hasCameraPermission === null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white">
                    <p>{t('Requesting camera access...')}</p>
                </div>
            )}
        </CardContent>
        <CardFooter className="flex justify-center gap-4">
            <Button variant={isMicOn ? "secondary" : "destructive"} size="icon" onClick={() => setIsMicOn(!isMicOn)}>
                {isMicOn ? <Mic /> : <MicOff />}
            </Button>
             <Button variant={isCameraOn ? "secondary" : "destructive"} size="icon" onClick={() => setIsCameraOn(!isCameraOn)}>
                {isCameraOn ? <Video /> : <VideoOff />}
            </Button>
             <Button variant="destructive" size="lg" asChild>
                <Link href="/volunteers">
                    <PhoneOff className="mr-2" /> {t('End Call')}
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
