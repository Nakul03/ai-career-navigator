import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { learningPaths, users } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Single record fetch by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const record = await db.select()
        .from(learningPaths)
        .where(eq(learningPaths.id, parseInt(id)))
        .limit(1);

      if (record.length === 0) {
        return NextResponse.json({ 
          error: 'Learning path not found' 
        }, { status: 404 });
      }

      return NextResponse.json(record[0]);
    }

    // List with pagination and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const userId = searchParams.get('userId');
    const careerPath = searchParams.get('careerPath');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    let query = db.select().from(learningPaths);
    
    // Build where conditions
    let whereConditions: any[] = [];

    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: "Valid userId is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }
      whereConditions.push(eq(learningPaths.userId, parseInt(userId)));
    }

    if (careerPath) {
      whereConditions.push(eq(learningPaths.careerPath, careerPath));
    }

    if (search) {
      whereConditions.push(like(learningPaths.careerPath, `%${search}%`));
    }

    if (whereConditions.length > 0) {
      query = query.where(and(...whereConditions));
    }

    // Apply sorting
    if (sort === 'createdAt') {
      query = order === 'asc' 
        ? query.orderBy(asc(learningPaths.createdAt))
        : query.orderBy(desc(learningPaths.createdAt));
    } else if (sort === 'careerPath') {
      query = order === 'asc' 
        ? query.orderBy(asc(learningPaths.careerPath))
        : query.orderBy(desc(learningPaths.careerPath));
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
    const requestBody = await request.json();
    const { userId, careerPath, steps } = requestBody;

    // Validate required fields
    if (!userId) {
      return NextResponse.json({ 
        error: "userId is required",
        code: "MISSING_USER_ID" 
      }, { status: 400 });
    }

    if (!careerPath) {
      return NextResponse.json({ 
        error: "careerPath is required",
        code: "MISSING_CAREER_PATH" 
      }, { status: 400 });
    }

    if (!steps) {
      return NextResponse.json({ 
        error: "steps is required",
        code: "MISSING_STEPS" 
      }, { status: 400 });
    }

    // Validate userId is a valid integer
    if (isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid userId is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    // Validate steps is an array
    if (!Array.isArray(steps)) {
      return NextResponse.json({ 
        error: "steps must be an array",
        code: "INVALID_STEPS_FORMAT" 
      }, { status: 400 });
    }

    // Validate user exists (foreign key validation)
    const userExists = await db.select()
      .from(users)
      .where(eq(users.id, parseInt(userId)))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json({ 
        error: "User not found",
        code: "USER_NOT_FOUND" 
      }, { status: 400 });
    }

    // Prepare insert data
    const insertData = {
      userId: parseInt(userId),
      careerPath: careerPath.trim(),
      steps: JSON.stringify(steps),
      createdAt: new Date().toISOString()
    };

    const newRecord = await db.insert(learningPaths)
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
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    const { userId, careerPath, steps } = requestBody;

    // Check if record exists
    const existingRecord = await db.select()
      .from(learningPaths)
      .where(eq(learningPaths.id, parseInt(id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ 
        error: 'Learning path not found' 
      }, { status: 404 });
    }

    // Prepare update data
    let updates: any = {};

    if (userId !== undefined) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: "Valid userId is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }

      // Validate user exists (foreign key validation)
      const userExists = await db.select()
        .from(users)
        .where(eq(users.id, parseInt(userId)))
        .limit(1);

      if (userExists.length === 0) {
        return NextResponse.json({ 
          error: "User not found",
          code: "USER_NOT_FOUND" 
        }, { status: 400 });
      }

      updates.userId = parseInt(userId);
    }

    if (careerPath !== undefined) {
      if (!careerPath) {
        return NextResponse.json({ 
          error: "careerPath cannot be empty",
          code: "EMPTY_CAREER_PATH" 
        }, { status: 400 });
      }
      updates.careerPath = careerPath.trim();
    }

    if (steps !== undefined) {
      if (!Array.isArray(steps)) {
        return NextResponse.json({ 
          error: "steps must be an array",
          code: "INVALID_STEPS_FORMAT" 
        }, { status: 400 });
      }
      updates.steps = JSON.stringify(steps);
    }

    // If no fields to update
    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ 
        error: "No valid fields to update",
        code: "NO_UPDATE_FIELDS" 
      }, { status: 400 });
    }

    const updated = await db.update(learningPaths)
      .set(updates)
      .where(eq(learningPaths.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ 
        error: 'Learning path not found' 
      }, { status: 404 });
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
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    // Check if record exists before deleting
    const existingRecord = await db.select()
      .from(learningPaths)
      .where(eq(learningPaths.id, parseInt(id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ 
        error: 'Learning path not found' 
      }, { status: 404 });
    }

    const deleted = await db.delete(learningPaths)
      .where(eq(learningPaths.id, parseInt(id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ 
        error: 'Learning path not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      message: 'Learning path deleted successfully',
      deletedRecord: deleted[0]
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}