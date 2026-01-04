import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, MapPin, ExternalLink, Printer, ArrowLeft } from 'lucide-react';

const Resume = () => {
    React.useEffect(() => {
        const originalTitle = document.title;
        document.title = "KALE RAKESH - RESUME";
        return () => {
            document.title = originalTitle;
        };
    }, []);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-white min-h-screen py-12 px-4 sm:px-8 font-sans text-slate-800 print:py-0 print:px-0">
            {/* Action Bar (Hidden when printing) */}
            <div className="max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row justify-between items-center print:hidden bg-slate-50 p-4 rounded-xl border border-slate-100 gap-4">
                <div className="flex items-center gap-4">
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold transition-colors"
                    >
                        <ArrowLeft size={18} /> Back to Portfolio
                    </Link>
                    <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
                    <span className="text-sm text-slate-500 italic hidden md:block">Clean PDF (No Header/Footer). Tap Print to save.</span>
                </div>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shadow-lg w-full sm:w-auto justify-center"
                >
                    <Printer size={18} /> Print to PDF
                </button>
            </div>

            {/* Resume Content */}
            <div className="max-w-4xl mx-auto bg-white p-2 print:p-0">
                {/* Header */}
                <header className="border-b-2 border-slate-200 pb-6 mb-6 print:pb-4 print:mb-4 text-center sm:text-left">
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2 uppercase print:text-3xl text-center">Kale Rakesh</h1>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-y-1 gap-x-6 text-sm text-slate-600 print:justify-center">
                        <span className="flex items-center gap-1.5"><MapPin size={14} /> Hyderabad, Telangana</span>
                        <span className="flex items-center gap-1.5 text-blue-600"><Mail size={14} /> kalerakesh4030@gmail.com</span>
                        <a href="https://www.linkedin.com/in/kale-rakesh-68431b355" className="flex items-center gap-1.5 text-blue-600 hover:underline"><Linkedin size={14} /> linkedin.com/in/kale-rakesh-68431b355</a>
                        <a href="https://github.com/rakesh4030" className="flex items-center gap-1.5 text-blue-600 hover:underline"><Github size={14} /> github.com/rakesh4030</a>
                    </div>
                </header>

                {/* Education */}
                <section className="mb-8 print:mb-5">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-1 mb-3 uppercase tracking-wider print:text-lg">Education</h2>
                    <div className="flex justify-between items-baseline mb-1">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 print:text-base">Gokaraju Rangaraju Institute of Engineering and Technology</h3>
                            <p className="text-slate-700 italic text-sm">Bachelor of Technology (B.Tech) — Computer Science and Engineering</p>
                        </div>
                        <div className="text-right text-slate-600 text-xs font-medium">Sep 2023 – July 2027</div>
                    </div>
                    <p className="text-sm text-slate-700">CGPA: <span className="font-bold text-slate-900">8.81 / 10.00</span></p>
                </section>

                {/* Coursework */}
                <section className="mb-8 print:mb-5">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-1 mb-3 uppercase tracking-wider print:text-lg">Key Coursework</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-1 gap-x-4 text-slate-700 text-xs text-center border p-2 rounded-lg bg-slate-50 border-slate-100 print:border-none print:bg-transparent print:p-0 print:text-left print:grid-cols-3">
                        <div>• Data Structures & Algorithms</div>
                        <div>• Operating Systems</div>
                        <div>• Database Management (DBMS)</div>
                        <div>• Artificial Intelligence</div>
                        <div>• OOPS Concepts</div>
                        <div>• Web Development</div>
                    </div>
                </section>

                {/* Projects */}
                <section className="mb-8 print:mb-5">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-1 mb-3 uppercase tracking-wider print:text-lg">Technical Projects</h2>

                    <div className="mb-5 print:mb-4">
                        <div className="flex justify-between items-baseline mb-1">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-slate-800 print:text-base">Donation Bridge</h3>
                                <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200 text-slate-600">MERN Stack</span>
                            </div>
                            <div className="text-right text-slate-600 text-xs font-medium">Apr 2024</div>
                        </div>
                        <ul className="list-disc ml-5 space-y-1 text-slate-700 text-[13px]">
                            <li><span className="font-bold text-slate-800">Engineered</span> a comprehensive donation marketplace for listing and managing items.</li>
                            <li><span className="font-bold text-slate-800">Architected</span> an intelligent matching system connecting donors with organizations based on geolocation and item categories.</li>
                            <li><span className="font-bold text-slate-800">Implemented</span> a robust scheduling system for pickup/drop-off with secure Node.js/Express backend validation.</li>
                            <li><span className="font-bold text-slate-800">Optimized</span> data flow between React frontend and MongoDB, resulting in a responsive user experience.</li>
                        </ul>
                    </div>

                    <div className="mb-2">
                        <div className="flex justify-between items-baseline mb-1">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-slate-800 print:text-base">Phone Book Application</h3>
                                <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 rounded border border-slate-200 text-slate-600">Java</span>
                            </div>
                            <div className="text-right text-slate-600 text-xs font-medium">May 2024</div>
                        </div>
                        <ul className="list-disc ml-5 space-y-1 text-slate-700 text-[13px]">
                            <li><span className="font-bold text-slate-800">Developed</span> a performance-oriented phone book system utilizing <span className="font-semibold text-slate-800">Linked Lists and Queues</span>.</li>
                            <li><span className="font-bold text-slate-800">Enabled</span> efficient contact management (Add, Update, Search, Delete) for name, phone, and email records.</li>
                            <li><span className="font-bold text-slate-800">Improved</span> data retrieval latency through optimized search algorithms and dynamic data structures.</li>
                        </ul>
                    </div>
                </section>

                {/* Skills */}
                <section className="mb-8 print:mb-5">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-1 mb-3 uppercase tracking-wider print:text-lg">Technical Skills</h2>
                    <div className="space-y-1 text-[13px]">
                        <p><span className="font-bold text-slate-800">Languages:</span> Java, Python, C, JavaScript, SQL (PostgreSQL/MySQL)</p>
                        <p><span className="font-bold text-slate-800">Web Technologies:</span> React.js, Node.js, Express.js, MongoDB, RESTful APIs, HTML5, CSS3, Tailwind CSS</p>
                        <p><span className="font-bold text-slate-800">Developer Tools:</span> Git, GitHub, VS Code, Postman, Vercel</p>
                        <p><span className="font-bold text-slate-800">Soft Skills:</span> Leadership, Strategic Communication, Team Management, Time Management</p>
                    </div>
                </section>

                {/* Profiles */}
                <section className="mb-4">
                    <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-1 mb-3 uppercase tracking-wider print:text-lg">Coding Profiles</h2>
                    <div className="flex flex-wrap gap-x-8 gap-y-1 text-xs text-blue-600">
                        <a href="https://leetcode.com/u/rakeshkale" className="flex items-center gap-1 hover:underline">LeetCode: leetcode.com/u/rakeshkale <ExternalLink size={10} /></a>
                        <a href="https://codeforces.com/profile/rakesh4030" className="flex items-center gap-1 hover:underline">Codeforces: codeforces.com/profile/rakesh4030 <ExternalLink size={10} /></a>
                        <a href="https://codechef.com/users/rakeshkale09" className="flex items-center gap-1 hover:underline">CodeChef: codechef.com/users/rakeshkale09 <ExternalLink size={10} /></a>
                    </div>
                </section>
            </div>

            {/* Print styles */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media print {
                    @page { 
                        margin: 0 !important;
                    }
                    body { 
                        margin: 1.6cm !important;
                        font-family: sans-serif !important;
                        -webkit-print-color-adjust: exact !important;
                        print-color-adjust: exact !important;
                    }
                    .print\\:hidden { display: none !important; }
                    a { text-decoration: none !important; color: #2563eb !important; }
                    section, header { page-break-inside: avoid !important; }
                }
            `}} />
        </div>
    );
};

export default Resume;
