
import { db } from '@/lib/firebase';
import { UserProfile } from '@/lib/definitions';
import { doc, getDoc, Timestamp } from 'firebase/firestore';
import { NextResponse } from 'next/server';

const STUDENT_ID = "anonymous-student-123"; // Dummy ID for now

export async function GET(request: Request) {
    try {
        const userDocRef = doc(db, 'userProfiles', STUDENT_ID);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
            const data = userDoc.data();
            const profile: UserProfile = {
                id: userDoc.id,
                streak: data.streak || 0,
                points: data.points || 0,
                badges: data.badges || [],
                lastCheckIn: data.lastCheckIn?.toDate().toISOString() || null,
                entryCount: data.entryCount || 0,
            };
            return NextResponse.json(profile);
        } else {
            // Return a default profile if one doesn't exist
            const defaultProfile: UserProfile = {
                id: STUDENT_ID,
                streak: 0,
                points: 0,
                badges: [],
                lastCheckIn: null,
                entryCount: 0,
            }
            return NextResponse.json(defaultProfile);
        }
    } catch (e) {
        console.error('User profile fetch error:', e);
        return NextResponse.json({ error: 'Failed to fetch user profile' }, { status: 500 });
    }
}
