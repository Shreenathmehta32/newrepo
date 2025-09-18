
import { db } from '@/lib/firebase';
import { DiaryEntry } from '@/lib/definitions';
import { collection, getDocs, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { NextResponse } from 'next/server';

const STUDENT_ID = "anonymous-student-123"; // Dummy ID for now

export async function GET(request: Request) {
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
                date: timestamp.toISOString(), // Keep as ISO string for client
                time: timestamp.toLocaleTimeString(),
                content: data.content,
                mood: data.mood,
            });
        });
        return NextResponse.json(entries);
    } catch (e) {
        console.error('Firestore fetch error:', e);
        return NextResponse.json({ error: 'Failed to fetch diary entries' }, { status: 500 });
    }
}
