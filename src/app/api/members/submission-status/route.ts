import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { get } from '@/lib/db';
import {
  getCurrentExecutive,
  parseSubmissionToken,
  SUBMISSION_COOKIE_NAME,
} from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Authenticated executives are never device-locked
    const executive = await getCurrentExecutive();
    if (executive) {
      return NextResponse.json({ submitted: false, isExecutive: true });
    }

    const token = cookies().get(SUBMISSION_COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.json({ submitted: false });
    }

    const parsed = parseSubmissionToken(token);
    if (!parsed?.memberId) {
      const res = NextResponse.json({ submitted: false });
      res.cookies.delete(SUBMISSION_COOKIE_NAME);
      return res;
    }

    const member = await get<{ id: string }>(
      'SELECT id FROM members WHERE id = ? LIMIT 1',
      [parsed.memberId]
    );

    if (!member) {
      // Member record was removed by an executive — clear stale lock cookie
      const res = NextResponse.json({ submitted: false });
      res.cookies.delete(SUBMISSION_COOKIE_NAME);
      return res;
    }

    return NextResponse.json({
      submitted: true,
      memberId: member.id,
    });
  } catch (error) {
    console.error('Error checking submission status:', error);
    return NextResponse.json({ submitted: false });
  }
}
