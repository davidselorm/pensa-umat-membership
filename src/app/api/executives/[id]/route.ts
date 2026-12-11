import { NextResponse } from 'next/server';
import { get, run } from '@/lib/db';
import { getCurrentExecutive } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    if (id === executive.id) {
      return NextResponse.json(
        { error: 'You cannot delete the currently signed-in executive account.' },
        { status: 400 }
      );
    }

    const target = await get<{ id: string }>('SELECT id FROM executives WHERE id = ?', [id]);
    if (!target) {
      return NextResponse.json({ error: 'Executive not found.' }, { status: 404 });
    }

    await run('DELETE FROM executives WHERE id = ?', [id]);
    return NextResponse.json({ success: true, message: 'Executive account removed.' });
  } catch (error) {
    console.error('Error deleting executive:', error);
    return NextResponse.json({ error: 'Failed to delete executive account' }, { status: 500 });
  }
}
