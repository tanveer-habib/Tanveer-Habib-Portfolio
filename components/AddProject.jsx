"use client";
import { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";

const AddProject = () => {
    const [form, setForm] = useState({
        name: "",
        version: "",
        image: "",
        description: "",
        highlights: "",
        tech: "",
        liveUrl: "",
        githubUrl: "",
    });
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            if (!form.image) return toast.error("Please upload a project image.");

            const formData = new FormData();
            formData.append("name", form.name);
            formData.append("version", form.version);
            formData.append("image", form.image);
            formData.append("description", form.description);
            formData.append("highlights", form.highlights);
            formData.append("tech", form.tech);
            formData.append("liveUrl", form.liveUrl);
            formData.append("githubUrl", form.githubUrl);

            const sendingReq = async () => {
                const res = await fetch("/api/project", {
                    method: "POST",
                    body: formData,
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || "Something went wrong!");
                };
                return res.json();
            };

            toast.promise(sendingReq(), {
                loading: "Adding Project...",
                success: (data) => {
                    setSending(false);
                    setForm({ name: "", version: "", image: "", description: "", highlights: "", tech: "", liveUrl: "", githubUrl: "" });
                    return data.message
                },
                error: err => {
                    setSending(false);
                    return err.message
                }
            });
        } catch (err) {
            setSending(false);
            toast.error(err.message)
        };
    };

    return (
        <div className="px-2 sm:px-4 md:px-6 lg:px-10 py-5">
            <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-ink mb-5">Add Project</h1>

            <form className="md:px-10 lg:px-30 flex flex-col items-center" onSubmit={handleSubmit}>
                <label className="mb-4 w-full max-w-100">
                    <p className="mb-1">Project Image</p>
                    <input type="file" hidden onChange={e => setForm(f => ({ ...f, "image": e.target.files[0] }))} />
                    {form.image ? (
                        <Image src={URL.createObjectURL(form.image)} alt="Project Image" width={400} height={190} className="w-full aspect-400/190 rounded-md object-cover" />
                    ) : (
                        <div className="w-full aspect-400/190 rounded-md bg-bg border border-border flex items-center justify-center cursor-pointer">Upload project thumbnail image here.</div>
                    )}
                </label>

                <div className="w-full flex max-sm:flex-col sm:gap-5 sm:justify-between">
                    <div className="w-full sm:w-1/2">
                        <label>
                            <p className="mb-1">Name</p>
                            <input type="text" placeholder="Project Name" name="name" value={form.name} onChange={handleChange} className="w-full border border-border focus:border-border-high px-2 py-1 rounded-md focus:outline-none" required />
                        </label>

                        <label className="block mt-4">
                            <p className="mb-1">Version</p>
                            <input type="text" placeholder="Project Version" name="version" value={form.version} onChange={handleChange} className="w-full border border-border focus:border-border-high px-2 py-1 rounded-md focus:outline-none" required />
                        </label>
                    </div>

                    <div className="w-full sm:w-1/2">
                        <label className="max-sm:block max-sm:mt-4">
                            <p className="mb-1">Live Url</p>
                            <input type="text" placeholder="Project Live Url" name="liveUrl" value={form.liveUrl} onChange={handleChange} className="w-full border border-border focus:border-border-high px-2 py-1 rounded-md focus:outline-none" required />
                        </label>

                        <label className="block my-4">
                            <p className="mb-1">GitHub Url</p>
                            <input type="text" placeholder="Project GitHub Url" name="githubUrl" value={form.githubUrl} onChange={handleChange} className="w-full border border-border focus:border-border-high px-2 py-1 rounded-md focus:outline-none" required />
                        </label>

                    </div>
                </div>

                <label className="w-full">
                    <p className="mb-1">Highlights</p>
                    <textarea type="text" placeholder="Project Highlights" name="highlights" value={form.highlights} onChange={handleChange} className="w-full h-20 border border-border focus:border-border-high resize-none px-2 py-1 rounded-md focus:outline-none" required />
                </label>

                <label className="w-full my-4">
                    <p className="mb-1">Description</p>
                    <textarea type="text" placeholder="Project Description" name="description" value={form.description} onChange={handleChange} className="w-full h-20 border border-border focus:border-border-high resize-none px-2 py-1 rounded-md focus:outline-none" required />
                </label>

                <label className="w-full">
                    <p className="mb-1">Tech Used</p>
                    <textarea type="text" placeholder="Project Tech" name="tech" value={form.tech} onChange={handleChange} className="w-full h-20 border border-border focus:border-border-high resize-none px-2 py-1 rounded-md focus:outline-none" required />
                </label>

                <button type="submit" disabled={sending} className="px-6 py-1 my-2 rounded-md bg-accent hover:bg-accent-dim disabled:opacity-50 disabled:cursor-wait border border-border hover:border-border-high cursor-pointer transition-color duration-200">
                    Submit
                </button>
            </form>
        </div>
    )
};

export default AddProject;