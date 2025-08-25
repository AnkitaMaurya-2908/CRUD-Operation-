import connectDB from "../config/database";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();
    const { username, email } = await req.json();

    if (!username || !email) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    const newUser = await User.create({ username, email });
    return Response.json({ message: "User saved", user: newUser }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}


// GET   http://localhost:3000/api/users

export async function GET(req) {
  try {
    await connectDB(); 

    const users = await User.find(); 
    return new Response(JSON.stringify(users), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Something went wrong" }), { status: 500 });
  }
}