import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET: Fetch all blood requests (for admin dashboard)
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('blood_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ requests: data });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// POST: Register a new blood request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { patient_name, blood_group, units_required, hospital_name, contact_number } = body;

    if (!patient_name || !blood_group || !units_required || !hospital_name || !contact_number) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('blood_requests')
      .insert([{ patient_name, blood_group, units_required, hospital_name, contact_number }])
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ request: data[0] }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
