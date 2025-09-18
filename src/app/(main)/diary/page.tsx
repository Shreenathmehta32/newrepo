
'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { DiaryEntry } from '@/lib/definitions';
import { AlertCircle, BookUser, Loader2, Smile, Frown, Meh, SmilePlus, Angry } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DiaryForm } from '@/components/diary-form';
import { useToast } from '@/hooks/use-toast';

const moods = [
  { name: 'Happy', icon: SmilePlus },
  { name: 'Good', icon: Smile },
  { name: 'Okay', icon: Meh },
  { name: 'Sad', icon: Frown },
  { name: 'Angry', icon: Angry },
];

export default function DiaryPage() {
  const { t } = useTranslation();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastFetch, setLastFetch] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    async function loadEntries() {
        setIsLoading(true);
        try {
            const response = await fetch('/api/diary');
            if (response.ok) {
                const fetchedEntries = await response.json();
                setEntries(fetchedEntries);
            }
        } catch (error) {
            console.error("Failed to fetch diary entries:", error);
        } finally {
            setIsLoading(false);
        }
    }
    loadEntries();
  }, [lastFetch]);
  
  const handleEntrySaved = (newBadges?: string[]) => {
      setLastFetch(Date.now());
      toast({
        title: t("Entry Saved!"),
        description: t("Great job checking in with yourself today."),
      });
      if (newBadges && newBadges.length > 0) {
        setTimeout(() => {
          newBadges?.forEach(badgeName => {
            toast({
              title: t("New Badge Unlocked!"),
              description: `${t("You've earned the")} ${t(badgeName)} ${t("badge")}.`,
              className: "bg-amber-100 border-amber-300",
            });
          });
        }, 500);
      }
  }

  const getMoodIcon = (mood?: string) => {
    const moodData = moods.find(m => m.name === mood);
    return moodData ? <moodData.icon className="w-5 h-5 mr-2" /> : null;
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <BookUser className="w-8 h-8 text-primary" />
            {t('Private Diary')}
        </h1>
        <p className="text-muted-foreground">
          {t('A secure and private space for your thoughts. Only you can see these entries.')}
        </p>
      </div>

      <DiaryForm onEntrySaved={handleEntrySaved} />
      
      <div className="space-y-6">
        <h2 className="text-2xl font-headline font-bold">{t('Your Past Entries')}</h2>
        {isLoading ? (
            <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">{t('Loading your diary...')}</p>
            </div>
        ) : entries.length === 0 ? (
            <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>{t('No entries yet')}</AlertTitle>
                <AlertDescription>
                {t('Your diary is empty. Write your first entry above to get started!')}
                </AlertDescription>
            </Alert>
        ) : (
            entries.map((entry) => (
            <Card key={entry.id}>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                        {entry.mood && getMoodIcon(entry.mood)}
                        {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </CardTitle>
                    <CardDescription>{entry.time}</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="whitespace-pre-wrap">{entry.content}</p>
                </CardContent>
            </Card>
            ))
        )}
        </div>
    </div>
  );
}
