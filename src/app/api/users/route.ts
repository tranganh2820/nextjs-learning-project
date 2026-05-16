import { NextRequest, NextResponse } from 'next/server';

// ISSUE 1: No input validation
// ISSUE 2: No authentication check
// ISSUE 3: No rate limiting
export async function GET() {
  try {
    // ISSUE 4: Hardcoded data instead of database
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' },
    ];

    // ISSUE 5: No caching headers
    // ISSUE 6: No CORS headers
    return NextResponse.json(users);
  } catch (error) {
    // ISSUE 7: Generic error response
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// ISSUE 8: No POST validation schema
// ISSUE 9: No input sanitization
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // ISSUE 10: Minimal validation
    if (!body.email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // ISSUE 11: No duplicate check
    // ISSUE 12: No actual database insert
    const newUser = {
      id: Math.random(),
      ...body,
    };

    // ISSUE 13: No error logging
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    // ISSUE 14: Insufficient error details
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    );
  }
}
