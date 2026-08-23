import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    version: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    highlights: { type: Array, required: true },
    tech: { type: Array, required: true },
    liveUrl: { type: String, required: true },
    githubUrl: { type: String, required: true },
}, { timestamps: true });

const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
export default Project;