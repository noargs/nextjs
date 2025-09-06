import connect from "@/lib/db";
import User from "@/lib/models/user";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connect();
    const users = await User.find();
    return new NextResponse(JSON.stringify(users), {status: 200});
  } catch (err: any) {
    return new NextResponse("Error in fetching in users" + err.message, {status: 500});
  }
}

export const POST = async (request: Request) => {
  try {
    const body = await request.json();
    await connect();
    const user = new User(body);
    await user.save();

    return new NextResponse
  } catch (err: any) {

  }
}