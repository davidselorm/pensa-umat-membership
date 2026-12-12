import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { query, get, run, normalizePhone, normalizeName } from '@/lib/db';
import {
  getCurrentExecutive,
  createSubmissionToken,
  parseSubmissionToken,
  SUBMISSION_COOKIE_NAME,
} from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const executive = await getCurrentExecutive();
    if (!executive) {
      return NextResponse.json({ error: 'Unauthorized. Executive access required.' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q')?.trim() || '';
    const level = searchParams.get('level')?.trim() || '';
    const hostel = searchParams.get('hostel')?.trim() || '';
    const programme = searchParams.get('programme')?.trim() || '';
    const status = searchParams.get('status')?.trim() || '';
    const department = searchParams.get('department')?.trim() || '';
    const familyUnit = searchParams.get('familyUnit')?.trim() || '';

    let sql = `
      SELECT 
        m.id, m.full_name, m.phone, m.email, m.dob, m.programme,
        m.year_level, m.hostel, m.room_number, m.is_cop_minister_child,
        m.membership_status, m.officership_status, m.home_location,
        m.department, m.family_unit_id, m.created_at, m.updated_at,
        f.name AS family_unit_name
      FROM members m
      LEFT JOIN family_units f ON m.family_unit_id = f.id
      WHERE 1=1
    `;

    const params: any[] = [];

    if (q) {
      sql += ` AND (m.full_name LIKE ? OR m.phone LIKE ? OR m.email LIKE ? OR m.hostel LIKE ? OR m.room_number LIKE ?)`;
      params.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
    }

    if (level && level !== 'ALL') {
      sql += ` AND m.year_level = ?`;
      params.push(level);
    }

    if (hostel && hostel !== 'ALL') {
      sql += ` AND m.hostel LIKE ?`;
      params.push(`%${hostel}%`);
    }

    if (programme && programme !== 'ALL') {
      sql += ` AND m.programme LIKE ?`;
      params.push(`%${programme}%`);
    }

    if (status && status !== 'ALL') {
      sql += ` AND m.membership_status = ?`;
      params.push(status);
    }

    if (department && department !== 'ALL') {
      sql += ` AND m.department = ?`;
      params.push(department);
    }

    if (familyUnit && familyUnit !== 'ALL') {
      if (familyUnit === 'UNASSIGNED') {
        sql += ` AND (m.family_unit_id IS NULL OR m.family_unit_id = '')`;
      } else {
        sql += ` AND m.family_unit_id = ?`;
        params.push(familyUnit);
      }
    }

    sql += ` ORDER BY m.created_at DESC`;

    const members = await query(sql, params);

    return NextResponse.json({ members });
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const executive = await getCurrentExecutive();

    // Layer 1 (Device Lock for public users): prevent repeat submissions from the same browser
    if (!executive) {
      const existingToken = cookies().get(SUBMISSION_COOKIE_NAME)?.value;
      if (existingToken) {
        const parsed = parseSubmissionToken(existingToken);
        if (parsed?.memberId) {
          const stillExists = await get<{ id: string }>(
            'SELECT id FROM members WHERE id = ? LIMIT 1',
            [parsed.memberId]
          );
          if (stillExists) {
            return NextResponse.json(
              {
                error: `A census registration has already been submitted from this device (Ref: ${stillExists.id}). Each member may submit only once. Please contact a PENSA executive if you need to update your details.`,
                alreadySubmitted: true,
                memberId: stillExists.id,
              },
              { status: 409 }
            );
          }
        }
      }
    }

    const body = await req.json();
    const {
      full_name,
      phone,
      email,
      dob,
      programme,
      year_level,
      hostel,
      room_number,
      is_cop_minister_child,
      membership_status,
      officership_status,
      home_location,
      department,
      family_unit_id,
    } = body;

    // Validate required census fields
    if (
      !full_name?.trim() ||
      !phone?.trim() ||
      !hostel?.trim() ||
      !room_number?.trim() ||
      !programme?.trim() ||
      !year_level?.trim() ||
      !dob?.trim() ||
      !is_cop_minister_child?.trim() ||
      !membership_status?.trim() ||
      !officership_status?.trim() ||
      !department?.trim()
    ) {
      return NextResponse.json(
        { error: 'Please complete all required membership census fields.' },
        { status: 400 }
      );
    }

    const cleanedFullName = full_name.trim().replace(/\s+/g, ' ');
    const trimmedEmail = (email || '').trim().toLowerCase();
    const trimmedPhone = phone.trim();
    const phoneNormalized = normalizePhone(trimmedPhone);
    const nameNormalized = normalizeName(cleanedFullName);

    if (phoneNormalized.length < 9) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit Ghanaian contact number (e.g. 024 123 4567).' },
        { status: 400 }
      );
    }

    // Layer 2 (Phone Number Check): canonical last-9-digits match across all formatting variations
    const existingByPhone = await get<{ id: string; full_name: string }>(
      `SELECT id, full_name FROM members
       WHERE phone_normalized = ?
          OR REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(phone, ' ', ''), '-', ''), '+', ''), '(', ''), ')', '') LIKE ?
       LIMIT 1`,
      [phoneNormalized, `%${phoneNormalized}`]
    );

    if (existingByPhone) {
      return NextResponse.json(
        {
          error: executive
            ? `A member with this contact number is already registered (${existingByPhone.full_name}).`
            : 'This phone number has already been used to submit the PENSA UMaT census. Each member can register only once — please contact a PENSA executive to update your record.',
          alreadySubmitted: true,
        },
        { status: 409 }
      );
    }

    // Layer 3 (Normalized Full Name Check): blocks repeat submissions even with a second SIM card
    const existingByName = await get<{ id: string; full_name: string }>(
      `SELECT id, full_name FROM members
       WHERE name_normalized = ?
          OR LOWER(TRIM(full_name)) = ?
       LIMIT 1`,
      [nameNormalized, nameNormalized]
    );

    if (existingByName) {
      return NextResponse.json(
        {
          error: executive
            ? `A member with the full name "${existingByName.full_name}" is already registered.`
            : 'A registration under this full name already exists in the PENSA UMaT census. Each member may submit only once. If you share an exact full name with another member, include your middle name or contact a PENSA executive.',
          alreadySubmitted: true,
        },
        { status: 409 }
      );
    }

    // Optional Email check (only when email is non-empty)
    if (trimmedEmail) {
      const existingByEmail = await get<{ id: string; full_name: string }>(
        `SELECT id, full_name FROM members WHERE email != '' AND LOWER(email) = LOWER(?) LIMIT 1`,
        [trimmedEmail]
      );
      if (existingByEmail) {
        return NextResponse.json(
          {
            error: executive
              ? `A member with this email is already registered (${existingByEmail.full_name}).`
              : 'This email address has already been registered. Please contact a PENSA executive if you need to update your details.',
            alreadySubmitted: true,
          },
          { status: 409 }
        );
      }
    }

    const assignedFamilyUnitId = executive ? (family_unit_id || null) : null;
    const id = `mem_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const now = new Date().toISOString();

    await run(
      `INSERT INTO members (
        id, full_name, phone, email, dob, programme,
        year_level, hostel, room_number, is_cop_minister_child,
        membership_status, officership_status, home_location,
        department, phone_normalized, name_normalized, family_unit_id, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        cleanedFullName,
        trimmedPhone,
        trimmedEmail,
        dob.trim(),
        programme.trim(),
        year_level.trim(),
        hostel.trim(),
        room_number.trim(),
        is_cop_minister_child.trim(),
        membership_status.trim(),
        officership_status.trim(),
        (home_location || '').trim(),
        department.trim(),
        phoneNormalized,
        nameNormalized,
        assignedFamilyUnitId,
        now,
        now,
      ]
    );

    const response = NextResponse.json(
      {
        success: true,
        memberId: id,
        message: 'Registration successful! Welcome to PENSA UMaT.',
      },
      { status: 201 }
    );

    // Issue signed HttpOnly semester submission cookie for public registrants
    if (!executive) {
      response.cookies.set({
        name: SUBMISSION_COOKIE_NAME,
        value: createSubmissionToken(id),
        httpOnly: true,
        path: '/',
        maxAge: 60 * 60 * 24 * 180, // 180 days
        sameSite: 'lax',
        secure: req.headers.get('x-forwarded-proto') === 'https' || req.url.startsWith('https://'),
      });
    }

    return response;
  } catch (error: any) {
    // Atomic database-level UNIQUE index catch (handles rapid double-click race conditions)
    if (String(error?.message || '').toLowerCase().includes('unique')) {
      return NextResponse.json(
        {
          error:
            'This contact number is already registered in the PENSA UMaT census. Each member may submit only once.',
          alreadySubmitted: true,
        },
        { status: 409 }
      );
    }

    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing registration.' },
      { status: 500 }
    );
  }
}
