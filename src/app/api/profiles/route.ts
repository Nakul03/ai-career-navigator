import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { profiles, users } from '@/db/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const userId = searchParams.get('userId');
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');
    const sort = searchParams.get('sort') || 'createdAt';
    const order = searchParams.get('order') || 'desc';

    // Single profile by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          error: "Valid ID is required",
          code: "INVALID_ID" 
        }, { status: 400 });
      }

      const profile = await db.select()
        .from(profiles)
        .where(eq(profiles.id, parseInt(id)))
        .limit(1);

      if (profile.length === 0) {
        return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
      }

      return NextResponse.json(profile[0]);
    }

    // List profiles with filtering and search
    let query = db.select().from(profiles);
    const conditions = [];

    // Filter by userId if provided
    if (userId) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: "Valid User ID is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }
      conditions.push(eq(profiles.userId, parseInt(userId)));
    }

    // Search functionality
    if (search) {
      conditions.push(
        or(
          like(profiles.education, `%${search}%`),
          like(profiles.experience, `%${search}%`),
          like(profiles.resumeUrl, `%${search}%`)
        )
      );
    }

    // Apply conditions
    if (conditions.length > 0) {
      query = query.where(conditions.length === 1 ? conditions[0] : and(...conditions));
    }

    // Apply sorting
    const sortColumn = sort === 'userId' ? profiles.userId : 
                      sort === 'updatedAt' ? profiles.updatedAt : profiles.createdAt;
    query = query.orderBy(order === 'asc' ? asc(sortColumn) : desc(sortColumn));

    // Apply pagination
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
    const { userId, education, skills, interests, experience, resumeUrl } = requestBody;

    // Validate required fields
    if (!userId) {
      return NextResponse.json({ 
        error: "User ID is required",
        code: "MISSING_USER_ID" 
      }, { status: 400 });
    }

    if (isNaN(parseInt(userId))) {
      return NextResponse.json({ 
        error: "Valid User ID is required",
        code: "INVALID_USER_ID" 
      }, { status: 400 });
    }

    // Validate foreign key - check if user exists
    const userExists = await db.select()
      .from(users)
      .where(eq(users.id, parseInt(userId)))
      .limit(1);

    if (userExists.length === 0) {
      return NextResponse.json({ 
        error: "Referenced user does not exist",
        code: "INVALID_USER_REFERENCE" 
      }, { status: 400 });
    }

    // Check if profile already exists for this user (unique constraint)
    const existingProfile = await db.select()
      .from(profiles)
      .where(eq(profiles.userId, parseInt(userId)))
      .limit(1);

    if (existingProfile.length > 0) {
      return NextResponse.json({ 
        error: "Profile already exists for this user",
        code: "DUPLICATE_PROFILE" 
      }, { status: 400 });
    }

    // Prepare data for insertion
    const insertData = {
      userId: parseInt(userId),
      education: education || null,
      skills: skills || null,
      interests: interests || null,
      experience: experience || null,
      resumeUrl: resumeUrl || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const newProfile = await db.insert(profiles)
      .values(insertData)
      .returning();

    return NextResponse.json(newProfile[0], { status: 201 });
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
    const { userId, education, skills, interests, experience, resumeUrl } = requestBody;

    // Check if profile exists
    const existingProfile = await db.select()
      .from(profiles)
      .where(eq(profiles.id, parseInt(id)))
      .limit(1);

    if (existingProfile.length === 0) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    // If userId is being updated, validate it
    if (userId !== undefined) {
      if (isNaN(parseInt(userId))) {
        return NextResponse.json({ 
          error: "Valid User ID is required",
          code: "INVALID_USER_ID" 
        }, { status: 400 });
      }

      // Validate foreign key - check if user exists
      const userExists = await db.select()
        .from(users)
        .where(eq(users.id, parseInt(userId)))
        .limit(1);

      if (userExists.length === 0) {
        return NextResponse.json({ 
          error: "Referenced user does not exist",
          code: "INVALID_USER_REFERENCE" 
        }, { status: 400 });
      }

      // Check uniqueness if userId is changing
      if (parseInt(userId) !== existingProfile[0].userId) {
        const duplicateProfile = await db.select()
          .from(profiles)
          .where(eq(profiles.userId, parseInt(userId)))
          .limit(1);

        if (duplicateProfile.length > 0) {
          return NextResponse.json({ 
            error: "Profile already exists for this user",
            code: "DUPLICATE_PROFILE" 
          }, { status: 400 });
        }
      }
    }

    // Prepare update data
    const updateData = {
      updatedAt: new Date().toISOString()
    };

    if (userId !== undefined) updateData.userId = parseInt(userId);
    if (education !== undefined) updateData.education = education;
    if (skills !== undefined) updateData.skills = skills;
    if (interests !== undefined) updateData.interests = interests;
    if (experience !== undefined) updateData.experience = experience;
    if (resumeUrl !== undefined) updateData.resumeUrl = resumeUrl;

    const updated = await db.update(profiles)
      .set(updateData)
      .where(eq(profiles.id, parseInt(id)))
      .returning();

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

    // Check if profile exists
    const existingProfile = await db.select()
      .from(profiles)
      .where(eq(profiles.id, parseInt(id)))
      .limit(1);

    if (existingProfile.length === 0) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    const deleted = await db.delete(profiles)
      .where(eq(profiles.id, parseInt(id)))
      .returning();

    return NextResponse.json({
      message: 'Profile deleted successfully',
      profile: deleted[0]
    });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}