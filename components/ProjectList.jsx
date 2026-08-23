import Image from "next/image";
import Project from "@/models/Project.js";
import connectDB from "@/lib/db";

const ProjectList = async () => {
    await connectDB();
    const projects = await Project.find().select("image name createdAt -_id").sort({ createdAt: -1 }).lean();

    return (
        <div className="overflow-auto h-[calc(100vh-85px)]">
            <div className="px-2 sm:px-4 md:px-6 lg:px-10 py-5">
                <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-ink mb-5">Projects List</h1>

                <table className="w-full">
                    <thead className="bg-accent/10">
                        <tr>
                            <th className="w-10 border border-accent px-2 py-1 text-start">S.No</th>
                            <th className="min-w-100 border border-accent px-2 py-1 text-start">Project</th>
                            <th className="min-w-40 border border-accent px-2 py-1">Date</th>
                        </tr>
                    </thead>

                    <tbody className="bg-accent/5 text-muted">
                        {projects.map((project, i) => (
                            <tr key={i}>
                                <td className="border border-accent/50 px-2 py-1 text-center">{(i + 1).toString().padStart(2, "0")}</td>
                                <td className="border border-accent/50 px-2 py-1">
                                    <div className="flex items-center gap-x-2">
                                        <Image src={project.image} width={120} height={60} alt="Project" className="w-20 sm:w-30 h-auto rounded-sm " />
                                        <p className="text-xs sm:text-base">{project.name}</p>
                                    </div>
                                </td>
                                <td className="border border-accent/50 px-2 py-1 text-center">
                                    <div className="">
                                        <p>{project.createdAt.toLocaleDateString("en-GB")}</p>
                                        <p>{`${project.createdAt.toLocaleDateString('en-US', { weekday: 'short' })} ${project.createdAt.toLocaleTimeString()}`}</p>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    );
};

export default ProjectList;