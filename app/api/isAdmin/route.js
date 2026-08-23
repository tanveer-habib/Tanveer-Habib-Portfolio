import { NextResponse as res } from "next/server";

export const POST = async (req) => {
    try {
        const form = await req.json();
        if (!form.username || !form.email || !form.password) return res.json({ message: "All fields are required" }, { status: 400 });

        if (form.username != process.env.ADMIN_USERNAME || form.email != process.env.ADMIN_EMAIL || form.password != process.env.ADMIN_PASSWORD) return res.json({ message: "Invalid credentials" }, { status: 401 });

        return res.json({ message: "Welcome Admin!" }, { status: 200 });
    } catch (err) {
        return res.json({ message: err.message }, { status: 500 });
    };
};