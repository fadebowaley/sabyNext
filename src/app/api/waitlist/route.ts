import { NextResponse } from 'next/server';

interface WaitlistRequestBody {
  email: string;
  name: string;
  industry: string;
  designation: string;
  needsDemo?: boolean;
  userType?: 'developer' | 'investor' | 'organization';
  referralSource?: string;
  metadata?: Record<string, any>;
}

interface WaitlistResponseData {
  success: boolean;
  message: string;
  data?: any;
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as WaitlistRequestBody;
    const { email, name, industry, designation, needsDemo, userType, referralSource, metadata } = body;

    // Validate required fields
    if (!email || !name || !industry || !designation) {
      return NextResponse.json(
        { success: false, message: 'Email, name, industry, and designation are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Call backend API
    const backendUrl = process.env.NEXT_PUBLIC_SERVER_URL_BASE || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const apiUrl = backendUrl.includes('/v1') ? `${backendUrl}/waitlist` : `${backendUrl}/v1/waitlist`;
    
    console.log('Waitlist API Route: Calling backend at:', apiUrl);
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        name,
        industry,
        designation,
        needsDemo: needsDemo || false,
        userType: userType || 'organization',
        referralSource: referralSource || '',
        metadata: metadata || {},
      }),
    });

    const data = await response.json() as WaitlistResponseData;

    if (!response.ok) {
      return NextResponse.json(
        { 
          success: false, 
          message: data?.message || 'Failed to join waitlist' 
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully joined the waitlist',
      data: data?.data,
    });
  } catch (error) {
    console.error('Error in waitlist API:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error. Please try again later.' 
      },
      { status: 500 }
    );
  }
}
