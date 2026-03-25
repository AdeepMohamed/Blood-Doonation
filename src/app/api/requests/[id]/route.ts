import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// PATCH: Update the status of a blood request (Pending, Approved, Rejected)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> } // In Next 15, params is a Promise
) {
  try {
    const id = (await params).id;
    const body = await request.json();
    const { status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
    }

    if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('blood_requests')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (data.length === 0) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    return NextResponse.json({ request: data[0] });
  } catch (error: any) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
