import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { chatHistory, users } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const role = searchParams.get('role');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    // Single record fetch
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const record = await db.select()
        .from(chatHistory)
        .where(and(eq(chatHistory.id, parseInt(id)), eq(chatHistory.userId, user.id)))
        .limit(1);

      if (record.length === 0) {
        return NextResponse.json({ error: 'Chat message not found' }, { status: 404 });
      }

      return NextResponse.json(record[0]);
    }

    // List with filtering and pagination
    let query = db.select().from(chatHistory).where(eq(chatHistory.userId, user.id));

    // Build conditions array
    const conditions = [eq(chatHistory.userId, user.id)];

    if (search) {
      conditions.push(like(chatHistory.message, `%${search}%`));
    }

    if (role && (role === 'user' || role === 'assistant')) {
      conditions.push(eq(chatHistory.role, role));
    }

    if (conditions.length > 1) {
      query = db.select().from(chatHistory).where(and(...conditions));
    }

    // Apply sorting
    const orderBy = order === 'asc' ? asc : desc;
    if (sort === 'createdAt') {
      query = query.orderBy(orderBy(chatHistory.createdAt));
    } else if (sort === 'role') {
      query = query.orderBy(orderBy(chatHistory.role));
    } else {
      query = query.orderBy(orderBy(chatHistory.createdAt));
    }

    const results = await query.limit(limit).offset(offset);

    return NextResponse.json(results);

  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const requestBody = await request.json();

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    const { message, role } = requestBody;

    // Validate required fields
    if (!message || typeof message !== 'string' || message.trim() === '') {
      return NextResponse.json({ 
        error: "Message is required and must be a non-empty string",
        code: "MISSING_MESSAGE" 
      }, { status: 400 });
    }

    if (!role) {
      return NextResponse.json({ 
        error: "Role is required",
        code: "MISSING_ROLE" 
      }, { status: 400 });
    }

    // Validate role field
    if (role !== 'user' && role !== 'assistant') {
      return NextResponse.json({ 
        error: "Role must be either 'user' or 'assistant'",
        code: "INVALID_ROLE" 
      }, { status: 400 });
    }

    // Validate userId exists in users table
    const userExists = await db.select({ id: users.id })
      .from(users)
      .where(eq(users.id, user.id))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json({ 
        error: "Invalid user reference",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    const insertData = {
      userId: user.id,
      message: message.trim(),
      role,
      createdAt: new Date().toISOString()
    };

    const newRecord = await db.insert(chatHistory)
      .values(insertData)
      .returning();

    return NextResponse.json(newRecord[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    // Check if record exists and belongs to user
    const existingRecord = await db.select()
      .from(chatHistory)
      .where(and(eq(chatHistory.id, parseInt(id)), eq(chatHistory.userId, user.id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ error: 'Chat message not found' }, { status: 404 });
    }

    const updates: any = {};

    if (requestBody.message !== undefined) {
      if (typeof requestBody.message !== 'string' || requestBody.message.trim() === '') {
        return NextResponse.json({ 
          error: "Message must be a non-empty string",
          code: "INVALID_MESSAGE" 
        }, { status: 400 });
      }
      updates.message = requestBody.message.trim();
    }

    if (requestBody.role !== undefined) {
      if (requestBody.role !== 'user' && requestBody.role !== 'assistant') {
        return NextResponse.json({ 
          error: "Role must be either 'user' or 'assistant'",
          code: "INVALID_ROLE" 
        }, { status: 400 });
      }
      updates.role = requestBody.role;
    }

    const updated = await db.update(chatHistory)
      .set(updates)
      .where(and(eq(chatHistory.id, parseInt(id)), eq(chatHistory.userId, user.id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: 'Chat message not found' }, { status: 404 });
    }

    return NextResponse.json(updated[0]);

  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    // Check if record exists and belongs to user before deleting
    const existingRecord = await db.select()
      .from(chatHistory)
      .where(and(eq(chatHistory.id, parseInt(id)), eq(chatHistory.userId, user.id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ error: 'Chat message not found' }, { status: 404 });
    }

    const deleted = await db.delete(chatHistory)
      .where(and(eq(chatHistory.id, parseInt(id)), eq(chatHistory.userId, user.id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ error: 'Chat message not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Chat message deleted successfully',
      deleted: deleted[0]
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}