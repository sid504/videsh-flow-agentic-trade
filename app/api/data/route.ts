import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/**
 * VideshFlow - API Route: /api/data
 * Purpose: Aggregates dashboard data for the authenticated user, 
 * including compliance case status, document counts, and profile info.
 */

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          cookieStore.delete({ name, ...options });
        },
      },
    }
  );

  try {
    // 1. Authenticate user session
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized access' },
        { status: 401 }
      );
    }

    // 2. Fetch aggregate data in parallel for production performance
    const [userProfile, casesSummary, recentLogs] = await Promise.all([
      supabase
        .from('users')
        .select('email, company_name, iec_code, created_at')
        .eq('id', user.id)
        .single(),

      supabase
        .from('compliance_cases')
        .select('id, status, case_type, risk_score, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),

      supabase
        .from('agent_logs')
        .select('id, user_prompt, final_response, created_at')
        .order('created_at', { ascending: false })
        .limit(3)
    ]);

    if (userProfile.error && userProfile.error.code !== 'PGRST116') {
      throw userProfile.error;
    }

    // 3. Process status metrics for the dashboard
    const cases = casesSummary.data || [];
    const metrics = {
      totalCases: cases.length,
      pendingVerification: cases.filter((c) => c.status === 'Analyzing').length,
      verified: cases.filter((c) => c.status === 'Verified').length,
      highRisk: cases.filter((c) => c.risk_score && c.risk_score > 70).length,
    };

    // 4. Return unified dashboard state
    return NextResponse.json({
      user: userProfile.data || { email: user.email },
      metrics,
      recentCases: cases.slice(0, 5),
      agentActivity: recentLogs.data || [],
      serverTime: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('[API_DATA_GET_ERROR]:', error.message);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * POST handler to update user profile or sync transaction metadata
 */
export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) { return cookieStore.get(name)?.value; },
        set(name: string, value: string, options: any) { cookieStore.set({ name, value, ...options }); },
        remove(name: string, options: any) { cookieStore.delete({ name, ...options }); },
      },
    }
  );

  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { company_name, iec_code } = body;

    const { data, error } = await supabase
      .from('users')
      .upsert({
        id: user.id,
        email: user.email,
        company_name,
        iec_code,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ message: 'Profile updated successfully', data });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Update failed', details: error.message },
      { status: 400 }
    );
  }
}