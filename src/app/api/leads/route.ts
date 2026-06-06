import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { fullName, email, phone, serviceNeeded, address, smsConsent } = await request.json();

    // Basic server-side validation
    if (!fullName || !email || !phone || !serviceNeeded || !address) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('Database connection credentials are missing in env configuration.');
      return NextResponse.json({ error: 'Database configuration error' }, { status: 500 });
    }

    // Insert lead into Supabase using the service_role key to bypass RLS securely
    const response = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': supabaseServiceKey,
        'Authorization': `Bearer ${supabaseServiceKey}`,
        'Prefer': 'return=representation',
      },
      body: JSON.stringify({
        name: fullName,
        phone: phone,
        email: email,
        address: address,
        stage: 'Estimate Done',
        additional_notes: `Requested Service: ${serviceNeeded}\nSMS Consent: ${smsConsent ? 'Agreed' : 'Not Agreed'}\nSubmitted via website estimate form.`,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Supabase lead insertion failure:', errorText);
      return NextResponse.json({ error: 'Failed to insert lead into CRM' }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json({ success: true, lead: data[0] });
  } catch (error: unknown) {
    console.error('CRM Lead integration API Error:', error);
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
