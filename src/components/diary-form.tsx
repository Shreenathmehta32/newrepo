
'use client';

import { useRef, useActionState, useState, useEffect } from 'react';
import { useTranslation } from '@/hooks/use-translation';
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
import { cn } from '@/lib/utils';
import { saveDiaryEntry } from '@/app/(main)/diary/actions';
import { Smile, Frown, Meh, SmilePlus, Angry } from 'lucide-react';

const moods = [
  { name: 'Happy', icon: SmilePlus },
  { name: 'Good', icon: Smile },
  { name: 'Okay', icon: Meh },
  { name: 'Sad', icon: Frown },
  { name: 'Angry', icon: Angry },
];

interface DiaryFormProps {
    onEntrySaved: (newBadges?: string[]) => void;
}

export function DiaryForm({ onEntrySaved }: DiaryFormProps) {
    const { t } = useTranslation();
    const formRef = useRef<HTMLFormElement>(null);
    const [selectedMood, setSelectedMood] = useState<string | null>(null);

    const [formState, formAction, isPending] = useActionState(saveDiaryEntry, { error: null, success: false });

    useEffect(() => {
        if (formState.success) {
            formRef.current?.reset();
            setSelectedMood(null);
            onEntrySaved(formState.newBadges);
        }
    }, [formState, onEntrySaved]);


    return (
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
            <Button type="submit" disabled={!selectedMood || isPending}>{isPending ? t('Saving...') : t('Save Entry')}</Button>
          </CardFooter>
        </form>
      </Card>
    )
}
