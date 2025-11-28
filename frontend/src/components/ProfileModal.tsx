import { X, Mail, Hash, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: {
        username: string;
        role: string;
        email: string;
        section?: string | null;
        studentYear?: number | null;
    } | null;
}

export const ProfileModal = ({ isOpen, onClose, user }: ProfileModalProps) => {
    if (!isOpen || !user) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-white/10"
                    >
                        {/* Header Background */}
                        <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Profile Image & Basic Info */}
                        <div className="px-6 pb-6 relative">
                            <div className="flex flex-col items-center -mt-16 mb-6">
                                <div className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 shadow-xl overflow-hidden bg-white">
                                    <img
                                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">{user.username}</h2>
                                <span className="px-3 py-1 mt-2 text-xs font-bold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full dark:bg-blue-900/30 dark:text-blue-300">
                                    {user.role.replace("ROLE_", "")}
                                </span>
                            </div>

                            {/* Details Grid */}
                            <div className="space-y-4">
                                <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400 mr-4">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Email</p>
                                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.email || "null"}</p>
                                    </div>
                                </div>

                                {user.role === "ROLE_STUDENT" && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                                            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400 mr-3">
                                                <Hash className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Section</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.section || "null"}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                                            <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg text-pink-600 dark:text-pink-400 mr-3">
                                                <Calendar className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Year</p>
                                                <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.studentYear || "null"}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
