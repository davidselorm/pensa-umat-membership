import { NextResponse } from 'next/server';
import { query, get, run } from '@/lib/db';
import { getCurrentExecutive, hashPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const executives = await query(
      'SELECT id, name, email, role, created_at FROM executives ORDER BY created_at ASC'
    );

    return NextResponse.json({ executives });
  } catch (error) {
    console.error('Error fetching executives:', error);
    return NextResponse.json({ error: 'Failed to fetch executives' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { name, email, role, password } = await req.json();

    if (!name?.trim() || !email?.trim() || !role?.trim() || !password) {
      return NextResponse.json(
        { error: 'Name, email, role, and password are required.' },
        { status: 400 }
      );
    }

    if (String(password).length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await get<{ id: string }>(
      'SELECT id FROM executives WHERE LOWER(email) = LOWER(?)',
      [normalizedEmail]
    );

    if (existing) {
      return NextResponse.json(
        { error: 'An executive account with this email already exists.' },
        { status: 409 }
      );
    }

    const id = `exec_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const hashed = hashPassword(password);
    const now = new Date().toISOString();

    await run(
      'INSERT INTO executives (id, name, email, password, role, created_at) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name.trim(), normalizedEmail, hashed, role.trim(), now]
    );

    return NextResponse.json(
      { success: true, executiveId: id, message: 'Executive account created.' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating executive:', error);
    return NextResponse.json({ error: 'Failed to create executive account' }, { status: 500 });
  }
}
