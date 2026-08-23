"use client";
import { useState } from "react";
import toast from "react-hot-toast";

const AdminLoginForm = ({ setIsAdmin }) => {
    const [form, setForm] = useState({ username: "", email: "", password: "", });
    const [sending, setSending] = useState(false);

    const handleChange = (e) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSending(true);
        try {
            const sendReq = async () => {
                const res = await fetch("/api/isAdmin", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(form),
                });
                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || "Something went wrong!");
                };
                return res.json();
            };

            toast.promise(sendReq(), {
                loading: "Checking credentials...",
                success: (data) => {
                    window.sessionStorage.setItem(process.env.NEXT_PUBLIC_ADMIN_SESSION_KEY, "true");
                    setIsAdmin(true);
                    setSending(false);
                    setForm({ username: "", email: "", password: "", });
                    return data.message
                },
                error: (err) => {
                    setIsAdmin(false);
                    setSending(false);
                    return err.message
                }
            })
        } catch (err) {
            setIsAdmin(false);
            setSending(false);
            toast.error(err.message);
        };
    };

    return (
        <div className="flex justify-center pt-15">

            <form onSubmit={handleSubmit} className="p-5 border border-accent rounded-lg">
                <h1 className="mb-5 text-center text-2xl"><span className="text-accent">Admin</span> Login</h1>

                <label>
                    <p>Username</p>
                    <input type="text" placeholder="Username" name="username" value={form.username} onChange={handleChange} className="px-2 py-1 rounded-md border border-border focus:border-border-high focus:outline-none" required />
                </label>

                <label className="block my-4">
                    <p>Email</p>
                    <input type="email" placeholder="Email" name="email" value={form.email} onChange={handleChange} className="px-2 py-1 rounded-md border border-border focus:border-border-high focus:outline-none" required />
                </label>

                <label>
                    <p>Password</p>
                    <input type="password" placeholder="Password" name="password" value={form.password} onChange={handleChange} className="px-2 py-1 rounded-md border border-border focus:border-border-high focus:outline-none" required />
                </label>

                <button disabled={sending} className="block mx-auto mt-5 px-5 py-1 rounded-md bg-accent/50 hover:bg-accent-dim font-bold disabled:opacity-30 disabled:cursor-wait cursor-pointer transition-colors duration-200" type="submit">Login</button>
            </form>
        </div>
    );
}

export default AdminLoginForm;