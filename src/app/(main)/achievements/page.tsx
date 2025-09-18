
// src/app/(main)/achievements/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserProfile, Badge as BadgeType } from '@/lib/definitions';
import { allBadges } from '@/lib/data';
import { Award, Lock, Trophy } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

function BadgeCard({ badge, isUnlocked }: { badge: BadgeType; isUnlocked: boolean }) {
  const { t } = useTranslation();
  return (
    <Card className={cn('flex flex-col items-center text-center p-4', isUnlocked ? 'bg-amber-50' : 'bg-secondary/50')}>
      <div className={cn('p-4 rounded-full mb-3', isUnlocked ? 'bg-amber-200' : 'bg-muted')}>
        {isUnlocked ? <Award className="w-8 h-8 text-amber-600" /> : <Lock className="w-8 h-8 text-muted-foreground" />}
      </div>
      <h3 className="font-headline font-semibold">{t(badge.name)}</h3>
      <p className="text-xs text-muted-foreground">{t(badge.description)}</p>
    </Card>
  );
}


export default function AchievementsPage() {
  const { t } = useTranslation();
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/user/profile');
        if (response.ok) {
          const profile = await response.json();
          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }
      } catch (error) {
        console.error("Failed to fetch user profile:", error);
        setUserProfile(null);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Trophy className="w-8 h-8 text-amber-500" />
            {t('My Achievements')}
        </h1>
        <p className="text-muted-foreground">
          {t('Track your progress and celebrate your self-care journey.')}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('Badges')}</CardTitle>
          <CardDescription>{t('Unlock badges by checking in and maintaining your streak.')}</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center text-center p-4 border rounded-lg">
                        <Skeleton className="w-16 h-16 rounded-full mb-3" />
                        <Skeleton className="h-5 w-2/3 mb-2" />
                        <Skeleton className="h-3 w-full" />
                    </div>
                ))}
             </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {allBadges.map((badge) => (
                <BadgeCard key={badge.id} badge={badge} isUnlocked={userProfile?.badges?.includes(badge.id) ?? false} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
