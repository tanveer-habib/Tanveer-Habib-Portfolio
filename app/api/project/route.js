import { NextResponse as res } from "next/server";
import connectDB from "@/lib/db.js";
import Project from "@/models/Project.js";
import connectCloudinary from "@/lib/cloudinary.js";
import { v2 as cloudinary } from "cloudinary";

export const POST = async (req) => {
    try {
        const formData = await req.formData();
        const name = formData.get("name");
        const version = formData.get("version");
        const image = formData.get("image");
        const description = formData.get("description");
        const liveUrl = formData.get("liveUrl");
        const githubUrl = formData.get("githubUrl");
        const highlights = formData.get("highlights");
        const tech = formData.get("tech");

        const highlightsArray = highlights.split(",").map((item) => item.trim());
        const techArray = tech.split(",").map((item) => item.trim());

        await connectCloudinary();

        const buffer = Buffer.from(await image.arrayBuffer());

        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({ resource_type: "image", folder: "Tanveer Portfolio" }, (error, result) => {
                if (error) {
                    reject(error)
                } else {
                    resolve(result)
                }
            }).end(buffer);
        });

        await connectDB();
        await Project.create({
            name,
            version,
            image: result.secure_url,
            description,
            liveUrl,
            githubUrl,
            highlights: highlightsArray,
            tech: techArray,
        });

        return res.json({ message: "Project Uploaded" }, { status: 200 });
    } catch (err) {
        return res.json({ message: err.message }, { status: 500 });
    };
};

export const GET = async () => {
    try {
        await connectDB();
        const projects = await Project.find();

        return res.json({ projects }, { status: 200 });
    } catch (err) {
        return res.json({ message: err.message }, { status: 500 });
    };
};