import { NextResponse } from 'next/server';
import { get, isUsingTurso } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const memberCount = await get<{ count: number }>('SELECT COUNT(*) as count FROM members');
    const usingTurso = isUsingTurso();
    const isVercel = Boolean(process.env.VERCEL);

    return NextResponse.json({
      ok: true,
      database: usingTurso ? 'turso' : 'sqlite-local',
      persistent: usingTurso || !isVercel,
      memberCount: memberCount?.count ?? 0,
    });
  } catch (error) {
    console.error('Database health check failed:', error);
    return NextResponse.json(
      {
        ok: false,
        database: isUsingTurso() ? 'turso' : 'sqlite-local',
        persistent: false,
        error: 'Database connection failed',
      },
      { status: 500 }
    );
  }
}
