import { Button } from "@/components/ui/button";
import { GraduationCap, LogOut, User as UserIcon } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ProfileModal } from "@/components/ProfileModal";

interface UserData {
    username: string;
    role: string;
    email: string;
    section?: string | null;
    studentYear?: number | null;
}

export const Navbar = () => {
    const [user, setUser] = useState<UserData | null>(null);
    const [showDropdown, setShowDropdown] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("/api/auth/me")
            .then(response => {
                if (response.data.authenticated) {
                    setUser({
                        username: response.data.username,
                        role: response.data.role,
                        email: response.data.email,
                        section: response.data.section,
                        studentYear: response.data.studentYear
                    });
                }
            })
            .catch(() => setUser(null));
    }, []);

    const handleLogout = async () => {
        try {
            await axios.post("/logout");
            setUser(null);
            navigate("/login");
        } catch (error) {
            console.error("Logout failed", error);
        }
    };

    return (
        <>
            <div className="w-full h-20 fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/50 border-b border-white/10">
                <div className="container mx-auto h-full flex items-center justify-between px-4">
                    <div
                        className={`flex items-center gap-2 ${!user ? "cursor-pointer" : "cursor-default"}`}
                        onClick={() => !user && navigate("/")}
                    >
                        <div className="flex items-center gap-2">
                            <GraduationCap className="w-6 h-6 text-foreground" />
                            <span className="font-bold text-lg tracking-tight text-foreground">GradeAI</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {!user ? (
                            <>
                                <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                                    Features
                                </Button>

                                <Button
                                    onClick={() => navigate("/login")}
                                    className="bg-primary hover:bg-primary/90 text-black shadow-lg shadow-primary/20"
                                >
                                    Login
                                </Button>
                            </>
                        ) : (
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-3 focus:outline-none"
                                >
                                    {/* Removed text display of username and role */}
                                    <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary/20 hover:border-primary transition-colors">
                                        <img
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                                            alt="Profile"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                </button>

                                {showDropdown && (
                                    <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-card border border-border py-1 ring-1 ring-black ring-opacity-5 animate-in fade-in zoom-in-95 duration-200">
                                        <button
                                            onClick={() => {
                                                setShowProfileModal(true);
                                                setShowDropdown(false);
                                            }}
                                            className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-accent flex items-center gap-2"
                                        >
                                            <UserIcon className="w-4 h-4" />
                                            Profile
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/10 flex items-center gap-2"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <ProfileModal
                isOpen={showProfileModal}
                onClose={() => setShowProfileModal(false)}
                user={user}
            />
        </>
    );
};
