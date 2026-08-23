"use client";
import OwnerFooter from "@/components/OwnerFooter";
import OwnerNavbar from "@/components/OwnerNavbar";
import AdminLoginForm from "@/components/AdminLoginForm.jsx";
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {
    const [isAdmin, setIsAdmin] = useState(null);

    useEffect(() => {
        setIsAdmin(window.sessionStorage.getItem(process.env.NEXT_PUBLIC_ADMIN_SESSION_KEY) === "true");
    }, []);

    if (isAdmin === null) return null;

    if (!isAdmin) return <AdminLoginForm setIsAdmin={setIsAdmin} />;

    return (
        <>
            <OwnerNavbar />
            {children}
            <OwnerFooter />
        </>
    );
}
