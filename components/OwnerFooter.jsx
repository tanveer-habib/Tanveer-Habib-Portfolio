const OwnerFooter = () => {
    return (
        <footer className="bg-accent/3 py-2 border-t border-border">
            <p className="text-center text-sm text-faint">
                &copy; {new Date().getFullYear()} Tanveer | All rights reserved.
            </p>
        </footer>
    );
};

export default OwnerFooter;