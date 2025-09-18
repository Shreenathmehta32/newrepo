
'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, orderBy, where, Timestamp, doc, getDoc, setDoc, runTransaction } from 'firebase/firestore';
import { DiaryEntrySchema, DiaryEntry, UserProfile } from '@/lib/definitions';
import { revalidatePath } from 'next/cache';
import { allBadges } from '@/lib/data';

const STUDENT_ID = "anonymous-student-123"; // Dummy ID for now

type State = {
  error?: string | null;
  success?: boolean;
  newBadges?: string[];
};

export async function getUserProfile(): Promise<UserProfile | null> {
    const userDocRef = doc(db, 'userProfiles', STUDENT_ID);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
        const data = userDoc.data();
        return {
            id: userDoc.id,
            streak: data.streak || 0,
            points: data.points || 0,
            badges: data.badges || [],
            lastCheckIn: data.lastCheckIn?.toDate() || null,
        };
    }
    return null;
}

const isSameDay = (date1: Date, date2: Date) => {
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

    try {
        const userDocRef = doc(db, 'userProfiles', STUDENT_ID);

        const newBadges: string[] = [];

        await runTransaction(db, async (transaction) => {
            const userDoc = await transaction.get(userDocRef);
            
            let streak = 0;
            let points = 0;
            let currentBadges: string[] = [];
            
            const now = new Date();

            if (userDoc.exists()) {
                const userData = userDoc.data();
                streak = userData.streak || 0;
                points = userData.points || 0;
                currentBadges = userData.badges || [];
                const lastCheckIn = userData.lastCheckIn?.toDate();

                if (lastCheckIn) {
                    if (isSameDay(now, lastCheckIn)) {
                        // Already checked in today, don't update streak or points
                        return;
                    }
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

            // Check for new badges
            allBadges.forEach(badge => {
                if (!currentBadges.includes(badge.id) && badge.condition({ streak, points, entryCount: (userDoc.data()?.entryCount || 0) + 1 })) {
                    newBadges.push(badge.name);
                    currentBadges.push(badge.id);
                }
            });

            // Save the diary entry
            await addDoc(collection(db, 'diaryEntries'), {
                studentId: validatedFields.data.studentId,
                content: validatedFields.data.content,
                mood: validatedFields.data.mood,
                timestamp: Timestamp.fromDate(now),
            });

            // Update the user profile
            const entryCount = (userDoc.data()?.entryCount || 0) + 1;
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
        return { success: true, error: null, newBadges: newBadges };

    } catch (e) {
        console.error('Firestore save error:', e);
        return { error: 'Failed to save your entry. Please try again.' };
    }
}

export async function getDiaryEntries(): Promise<DiaryEntry[]> {
    try {
        const q = query(
            collection(db, 'diaryEntries'),
            where('studentId', '==', STUDENT_ID),
            orderBy('timestamp', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const entries: DiaryEntry[] = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            const timestamp = (data.timestamp as Timestamp).toDate();
            entries.push({
                id: doc.id,
                studentId: data.studentId,
                date: timestamp.toISOString().split('T')[0],
                time: timestamp.toLocaleTimeString(),
                content: data.content,
                mood: data.mood,
            });
        });
        return entries;
    } catch (e) {
        console.error('Firestore fetch error:', e);
        return [];
    }
}
