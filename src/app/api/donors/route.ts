import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET: Fetch donors, optionally filter by blood group (e.g. ?bloodGroup=A%2B)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const bloodGroupSearch = searchParams.get('bloodGroup');

    let query = supabase.from('donors').select('*').order('created_at', { ascending: false });

    if (bloodGroupSearch) {
      query = query.eq('blood_group', bloodGroupSearch);
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ donors: data });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// POST: Register a new donor
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, age, blood_group, phone_number, location } = body;

    if (!name || !age || !blood_group || !phone_number || !location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('donors')
      .insert([{ name, age, blood_group, phone_number, location }])
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ donor: data[0] }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
