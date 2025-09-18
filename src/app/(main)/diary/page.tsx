
'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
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
import { AlertCircle, BookUser, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function DiaryPage() {
  const { t } = useTranslation();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [formState, formAction] = useFormState(saveDiaryEntry, { error: '' });
  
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
      // Refresh entries after successful submission
      async function loadEntries() {
        const fetchedEntries = await getDiaryEntries();
        setEntries(fetchedEntries);
      }
      loadEntries();
      // Reset the textarea if needed, assuming the form action clears it on success
    }
  }, [formState.success]);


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
        <form action={formAction}>
          <CardHeader>
            <CardTitle>{t('New Entry')}</CardTitle>
            <CardDescription>{t("What's on your mind today?")}</CardDescription>
          </CardHeader>
          <CardContent>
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
            <Button type="submit">{t('Save Entry')}</Button>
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
                    <CardTitle className="text-lg">{new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</CardTitle>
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
