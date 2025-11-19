import { NextRequest, NextResponse } from "next/server";
import { userSchema } from '@/db/validate-schema';
export function GET(request: NextRequest) {
    const query = request.nextUrl.searchParams
    const result = userSchema.partial().safeParse({ email: query.get('email')!, name: query.get('name')!, id: query.get('id')! })
    if (!result.success) {
        console.log(result.error);

        return NextResponse.json({ error: result.error.message }, { status: 400 })
    } else {
        return NextResponse.json({ data: result.data, message: 'success' }, { status: 200 })
    }
}