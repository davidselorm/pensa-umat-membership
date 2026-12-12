import { NextResponse } from 'next/server';
import { get, run, normalizePhone, normalizeName } from '@/lib/db';
import { getCurrentExecutive } from '@/lib/auth';

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const member = await get(
      `SELECT 
        m.*, f.name AS family_unit_name 
      FROM members m
      LEFT JOIN family_units f ON m.family_unit_id = f.id
      WHERE m.id = ?`,
      [id]
    );

    if (!member) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    return NextResponse.json({ member });
  } catch (error) {
    console.error('Error fetching member:', error);
    return NextResponse.json({ error: 'Failed to fetch member' }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await req.json();

    const existing = await get('SELECT id FROM members WHERE id = ?', [id]);
    if (!existing) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    const updateFields: string[] = [];
    const values: any[] = [];

    const allowed = [
      'full_name',
      'phone',
      'email',
      'dob',
      'programme',
      'year_level',
      'hostel',
      'room_number',
      'is_cop_minister_child',
      'membership_status',
      'officership_status',
      'home_location',
      'department',
      'family_unit_id',
    ];

    for (const key of allowed) {
      if (body[key] !== undefined) {
        updateFields.push(`${key} = ?`);
        values.push(key === 'family_unit_id' && body[key] === '' ? null : body[key]);
      }
    }

    if (body.phone !== undefined) {
      updateFields.push('phone_normalized = ?');
      values.push(normalizePhone(String(body.phone || '')));
    }

    if (body.full_name !== undefined) {
      updateFields.push('name_normalized = ?');
      values.push(normalizeName(String(body.full_name || '')));
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    updateFields.push('updated_at = ?');
    values.push(new Date().toISOString());
    values.push(id);

    await run(
      `UPDATE members 
       SET ${updateFields.join(', ')}
       WHERE id = ?`,
      values
    );

    return NextResponse.json({ success: true, message: 'Member updated successfully' });
  } catch (error: any) {
    if (String(error?.message || '').toLowerCase().includes('unique')) {
      return NextResponse.json(
        { error: 'Another member already uses this contact number.' },
        { status: 409 }
      );
    }
    console.error('Error updating member:', error);
    return NextResponse.json({ error: 'Failed to update member' }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    await run('DELETE FROM members WHERE id = ?', [id]);

    return NextResponse.json({ success: true, message: 'Member deleted' });
  } catch (error) {
    console.error('Error deleting member:', error);
    return NextResponse.json({ error: 'Failed to delete member' }, { status: 500 });
  }
}
