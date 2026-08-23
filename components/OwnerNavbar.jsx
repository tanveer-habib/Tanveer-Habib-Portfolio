import Link from "next/link";
import { Home } from "lucide-react";

const OwnerNavbar = () => {
    return (
        <header className="flex justify-between items-center px-2 sm:px-4 md:px-6 lg:px-10 py-2 border-b border-border">
            <Link href="/manageProjects" className="group font-display font-semibold tracking-tight text-base sm:text-lg text-ink hover:text-accent-dim transition-colors">
                <span className="text-accent group-hover:text-accent-dim">&lt;</span>
                Tanveer
                <span className="text-accent group-hover:text-accent-dim"> /&gt;</span>
            </Link>


            <div className="flex items-center">
                <Link href="/manageProjects" className="mr-2 sm:mr-5 text-sm sm:text-base hover:text-accent transition-color duration-200">
                    Add Project
                </Link>
                <Link href="manageProjects/list" className="mr-4 sm:mr-10 text-sm sm:text-base hover:text-accent transition-color duration-200">
                    Projects List
                </Link>

                <Link href="/" className="border border-border hover:border-accent bg-surface hover:bg-surface2 px-2 sm:px-4 py-1 rounded-full hidden sm:inline hover:text-accent corsor-pointer transition-color duration-200">
                    Home
                </Link>

                <Link href="/" className="border border-border bg-surface p-1 rounded-full sm:hidden">
                    <Home size={18} />
                </Link>
            </div>
        </header>
    );
};

export default OwnerNavbar;