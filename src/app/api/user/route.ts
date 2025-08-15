import { prisma } from "@/utils";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest): Promise<NextResponse> {
    try {
        const searchParams = req.nextUrl.searchParams;
        const aiRes = JSON.parse(searchParams.get("aiRes") || '')
        console.log("aires",aiRes)
        const { modelName, functionName, conditionObject } = aiRes;

        console.log(conditionObject)

        const data = await (prisma as any)[modelName][functionName](conditionObject);


        return NextResponse.json({
            message: "success",
            data: data
        })
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch" }
        );
    }
}

// create user
export async function POST(req: NextRequest): Promise<NextResponse> {
    try {
        const data = await req.json();
        const { password, ...createdUser } = await prisma.user.create({ data });

        return NextResponse.json({
            message: "New user created",
            data: createdUser
        });
    } catch (error: any) {

        return NextResponse.json(
            { error: "Failed to create user" }
        );
    }
}

