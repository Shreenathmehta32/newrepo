
'use client';

import { useEffect, useState, useActionState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from '@/hooks/use-translation';
import { DiaryEntry } from '@/lib/definitions';
import { saveDiaryEntry, getDiaryEntries } from './actions';
import { AlertCircle, BookUser, Loader2, Smile, Frown, Meh, SmilePlus, Angry } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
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
  const { toast } = useToast();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formState, formAction] = useActionState(saveDiaryEntry, { error: null, success: false });
  
  useEffect(() => {
    async function loadEntries() {
        setIsLoading(true);
        const fetchedEntries = await getDiaryEntries();
        setEntries(fetchedEntries);
        setIsLoading(false);
    }
    loadEntries();
  }, []);

  useEffect(() => {
    if (formState.success) {
      async function loadEntries() {
        const fetchedEntries = await getDiaryEntries();
        setEntries(fetchedEntries);
      }
      loadEntries();
      formRef.current?.reset();
      setSelectedMood(null);

      toast({
        title: t("Entry Saved!"),
        description: t("Great job checking in with yourself today."),
      });
      
      if (formState.newBadges && formState.newBadges.length > 0) {
        setTimeout(() => {
          formState.newBadges?.forEach(badgeName => {
            toast({
              title: t("New Badge Unlocked!"),
              description: `${t("You've earned the")} ${t(badgeName)} ${t("badge")}.`,
              className: "bg-amber-100 border-amber-300",
            });
          });
        }, 500);
      }
    }
  }, [formState.success, formState.newBadges, t, toast]);
  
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

      <Card>
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <CardTitle>{t('New Entry')}</CardTitle>
            <CardDescription>{t("What's on your mind today? First, how are you feeling?")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <input type="hidden" name="mood" value={selectedMood ?? ''} />
              <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
                {moods.map(mood => (
                  <Button
                    key={mood.name}
                    type="button"
                    variant={selectedMood === mood.name ? 'default' : 'outline'}
                    onClick={() => setSelectedMood(mood.name)}
                    className={cn("flex-col h-auto p-3 transition-transform duration-200 hover:scale-105", selectedMood === mood.name ? "bg-primary text-primary-foreground" : "")}
                  >
                    <mood.icon className="w-8 h-8 mb-1" />
                    <span className="text-xs">{t(mood.name)}</span>
                  </Button>
                ))}
              </div>
            </div>
            <Textarea
              name="content"
              placeholder={t('Write your thoughts here...')}
              rows={6}
              required
            />
            {formState?.error && (
              <p className="text-sm font-medium text-destructive mt-2">{formState.error}</p>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={!selectedMood}>{t('Save Entry')}</Button>
          </CardFooter>
        </form>
      </Card>
      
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
