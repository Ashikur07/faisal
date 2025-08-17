import { Outlet } from "react-router-dom";

const Root = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#111133] to-[#1a1a2e] relative overflow-hidden">
            {/* Optional: glowing circles for more depth */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600 opacity-20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>

            <div className="container mx-auto relative z-10">
                <Outlet />
            </div>
        </div>
    );
};

export default Root;
