import { Link } from "react-router-dom";
import buttonImage from "../src/assets/aeroxiq.png";
import { Zap, Clipboard, Plane, ClipboardList, FileText } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="w-full max-w-5xl px-6 text-center">

                {/* Logo */}
                <div className="flex justify-center mb-8">
                    <img src={buttonImage} alt="Logo" className="h-28 w-auto" />
                </div>

                <h1 className="text-3xl font-bold mb-2">
                    AeroXIQ
                </h1>

                <p className="text-slate-400 mb-24">
                    Select a system to continue
                </p>
                <div className="flex flex-col md:flex-row gap-10">
                    {/* AOG */}
                    <Link
                        to="/aog"
                        className="group relative rounded-3xl border border-white/10 
               bg-white/5 backdrop-blur-xl p-10 text-center
               transition-all duration-300
               hover:-translate-y-2 hover:border-indigo-400/50
               hover:shadow-xl hover:shadow-indigo-500/20 md:w-1/2 flex flex-col items-center"
                    >
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br 
                    from-sky-500/10 to-transparent opacity-0 
                    group-hover:opacity-100 transition" />

                        <div className="relative z-10 flex flex-col items-center">
                             <Plane className="text-indigo-400 w-14 h-14 mb-6" />
                            {/* <div className="text-5xl mb-6">🛩️</div> */}
                            <h3 className="text-2xl font-semibold text-white mb-2">
                                AOG System
                            </h3>
                            <p className="text-slate-400 mb-6">
                                Manage Aircraft on Ground events with real-time tracking and fast response.
                            </p>

                            <span className="inline-flex items-center text-indigo-400 font-medium">
                                Enter system →
                            </span>
                        </div>
                    </Link>

                    {/* RFQS */}
                    <Link
                        to="/rfqs"
                        className="group relative rounded-3xl border border-white/10 
               bg-white/5 backdrop-blur-xl p-10 text-center
               transition-all duration-300
               hover:-translate-y-2 hover:border-indigo-400/50
               hover:shadow-xl hover:shadow-indigo-500/20 md:w-1/2 flex flex-col items-center"
                    >
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br 
                    from-indigo-500/10 to-transparent opacity-0 
                    group-hover:opacity-100 transition" />

                        <div className="relative z-10 flex flex-col items-center">
                             <FileText className="text-indigo-400 w-14 h-14 mb-6" />
                            {/* <div className="text-5xl mb-6">📄</div> */}
                            <h3 className="text-2xl font-semibold text-white mb-2">
                                RFQS System
                            </h3>
                            <p className="text-slate-400 mb-6">
                                Streamline quotation requests, vendors, and approvals efficiently.
                            </p>

                            <span className="inline-flex items-center text-indigo-400 font-medium">
                                Enter system →
                            </span>
                        </div>
                    </Link>

                </div>

            </div>
        </div>
    );
}
