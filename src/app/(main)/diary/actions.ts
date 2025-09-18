
'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, query, orderBy, where, Timestamp } from 'firebase/firestore';
import { DiaryEntrySchema, DiaryEntry } from '@/lib/definitions';
import { revalidatePath } from 'next/cache';

const STUDENT_ID = "anonymous-student-123"; // Dummy ID for now

type State = {
  error?: string | null;
  success?: boolean;
};

export async function saveDiaryEntry(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = DiaryEntrySchema.safeParse({
    studentId: STUDENT_ID,
    content: formData.get('content'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.content?.[0] ?? 'Invalid input.',
    };
  }

  try {
    const now = new Date();
    await addDoc(collection(db, 'diaryEntries'), {
      studentId: validatedFields.data.studentId,
      content: validatedFields.data.content,
      timestamp: Timestamp.fromDate(now)
    });
    
    revalidatePath('/diary');
    return { success: true, error: null };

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
            });
        });
        return entries;
    } catch (e) {
        console.error('Firestore fetch error:', e);
        return [];
    }
}
