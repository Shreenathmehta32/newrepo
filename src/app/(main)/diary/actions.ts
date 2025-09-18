
'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, Timestamp, doc, runTransaction } from 'firebase/firestore';
import { DiaryEntrySchema } from '@/lib/definitions';
import { revalidatePath } from 'next/cache';
import { allBadges } from '@/lib/data';

const STUDENT_ID = "anonymous-student-123"; // Dummy ID for now

type State = {
  error?: string | null;
  success?: boolean;
  newBadges?: string[];
};

const isSameDay = (date1: Date, date2: Date) => {
    if (!date1 || !date2) return false;
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

export async function saveDiaryEntry(prevState: State, formData: FormData): Promise<State> {
    const validatedFields = DiaryEntrySchema.safeParse({
        studentId: STUDENT_ID,
        content: formData.get('content'),
        mood: formData.get('mood'),
    });

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.content?.[0] ?? 'Invalid input.',
        };
    }
    
    const now = new Date();

    try {
        // Always add the diary entry first.
        await addDoc(collection(db, 'diaryEntries'), {
           ...validatedFields.data,
           timestamp: Timestamp.fromDate(now),
        });

        const userDocRef = doc(db, 'userProfiles', STUDENT_ID);
        const newBadges: string[] = [];

        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userDocRef);
            
            let streak = 0;
            let points = 0;
            let currentBadges: string[] = [];
            let entryCount = 0;
            
            if (userDoc.exists()) {
                const userData = userDoc.data();
                const lastCheckIn = userData.lastCheckIn ? userData.lastCheckIn.toDate() : null;

                // If user has already checked in today for points/streak, do not update gamification stats.
                if (lastCheckIn && isSameDay(now, lastCheckIn)) {
                    // We've already saved the entry, so we can just exit the transaction.
                    return;
                }

                streak = userData.streak || 0;
                points = userData.points || 0;
                currentBadges = userData.badges || [];
                entryCount = userData.entryCount || 0;

                if (lastCheckIn) {
                    const yesterday = new Date(now);
                    yesterday.setDate(now.getDate() - 1);

                    if (isSameDay(lastCheckIn, yesterday)) {
                        streak += 1; // It's a consecutive day
                    } else {
                        streak = 1; // Streak is broken, reset to 1
                    }
                } else {
                    streak = 1; // First check-in
                }
            } else {
                streak = 1; // First check-in for a new user
            }

            points += 10; // 10 points for every check-in
            entryCount += 1;

            // Check for new badges
            allBadges.forEach(badge => {
                if (!currentBadges.includes(badge.id) && badge.condition({ streak, points, entryCount })) {
                    newBadges.push(badge.name);
                    currentBadges.push(badge.id);
                }
            });

            // Update the user profile with new gamification stats
            transaction.set(userDocRef, { 
                streak, 
                points, 
                badges: currentBadges,
                lastCheckIn: Timestamp.fromDate(now),
                entryCount,
            }, { merge: true });
        });

        revalidatePath('/diary');
        revalidatePath('/achievements');
        revalidatePath('/');
        return { success: true, error: null, newBadges: newBadges.length > 0 ? newBadges : undefined };

    } catch (e) {
        console.error('Firestore save error:', e);
        return { error: 'Failed to save your entry. Please try again.' };
    }
}
