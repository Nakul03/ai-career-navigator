import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { careerRecommendations, users } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Single record fetch
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const record = await db.select()
        .from(careerRecommendations)
        .where(and(eq(careerRecommendations.id, parseInt(id)), eq(careerRecommendations.userId, user.id)))
        .limit(1);

      if (record.length === 0) {
        return NextResponse.json({ error: 'Career recommendation not found' }, { status: 404 });
      }

      return NextResponse.json(record[0]);
    }

    // List with pagination, search, and filtering
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';
    const careerPath = searchParams.get('careerPath');
    const demandLevel = searchParams.get('demandLevel');

    let query = db.select().from(careerRecommendations);
    let conditions = [eq(careerRecommendations.userId, user.id)];

    if (search) {
      conditions.push(
        or(
          like(careerRecommendations.careerPath, `%${search}%`),
          like(careerRecommendations.description, `%${search}%`)
        )
      );
    }

    if (careerPath) {
      conditions.push(like(careerRecommendations.careerPath, `%${careerPath}%`));
    }

    if (demandLevel) {
      conditions.push(eq(careerRecommendations.demandLevel, demandLevel));
    }

    query = query.where(and(...conditions));

    // Apply sorting
    const orderDirection = order === 'asc' ? asc : desc;
    if (sortBy === 'careerPath') {
      query = query.orderBy(orderDirection(careerRecommendations.careerPath));
    } else if (sortBy === 'demandLevel') {
      query = query.orderBy(orderDirection(careerRecommendations.demandLevel));
    } else {
      query = query.orderBy(orderDirection(careerRecommendations.createdAt));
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
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const requestBody = await request.json();
    
    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({ 
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED" 
      }, { status: 400 });
    }

    const { 
      careerPath, 
      description, 
      skillGaps, 
      salaryRange, 
      demandLevel, 
      resources 
    } = requestBody;

    // Validate required fields
    if (!careerPath) {
      return NextResponse.json({ 
        error: "Career path is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    // Sanitize inputs
    const sanitizedData = {
      userId: user.id,
      careerPath: careerPath.trim(),
      description: description ? description.trim() : null,
      skillGaps: skillGaps || null,
      salaryRange: salaryRange ? salaryRange.trim() : null,
      demandLevel: demandLevel ? demandLevel.trim() : null,
      resources: resources || null,
      createdAt: new Date().toISOString()
    };

    const newRecord = await db.insert(careerRecommendations)
      .values(sanitizedData)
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
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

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
      .from(careerRecommendations)
      .where(and(eq(careerRecommendations.id, parseInt(id)), eq(careerRecommendations.userId, user.id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ error: 'Career recommendation not found' }, { status: 404 });
    }

    const { 
      careerPath, 
      description, 
      skillGaps, 
      salaryRange, 
      demandLevel, 
      resources 
    } = requestBody;

    // Prepare update data (only include provided fields)
    const updateData: any = {};
    
    if (careerPath !== undefined) {
      if (!careerPath) {
        return NextResponse.json({ 
          error: "Career path cannot be empty",
          code: "INVALID_FIELD" 
        }, { status: 400 });
      }
      updateData.careerPath = careerPath.trim();
    }
    
    if (description !== undefined) {
      updateData.description = description ? description.trim() : null;
    }
    
    if (skillGaps !== undefined) {
      updateData.skillGaps = skillGaps;
    }
    
    if (salaryRange !== undefined) {
      updateData.salaryRange = salaryRange ? salaryRange.trim() : null;
    }
    
    if (demandLevel !== undefined) {
      updateData.demandLevel = demandLevel ? demandLevel.trim() : null;
    }
    
    if (resources !== undefined) {
      updateData.resources = resources;
    }

    const updated = await db.update(careerRecommendations)
      .set(updateData)
      .where(and(eq(careerRecommendations.id, parseInt(id)), eq(careerRecommendations.userId, user.id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json({ error: 'Career recommendation not found' }, { status: 404 });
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
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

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
      .from(careerRecommendations)
      .where(and(eq(careerRecommendations.id, parseInt(id)), eq(careerRecommendations.userId, user.id)))
      .limit(1);

    if (existingRecord.length === 0) {
      return NextResponse.json({ error: 'Career recommendation not found' }, { status: 404 });
    }

    const deleted = await db.delete(careerRecommendations)
      .where(and(eq(careerRecommendations.id, parseInt(id)), eq(careerRecommendations.userId, user.id)))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ error: 'Career recommendation not found' }, { status: 404 });
    }

    return NextResponse.json({
      message: 'Career recommendation deleted successfully',
      deleted: deleted[0]
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}