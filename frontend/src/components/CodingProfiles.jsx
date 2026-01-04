import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Trophy, TrendingUp, Award, ExternalLink } from 'lucide-react';

// Custom LeetCode Icon Component
const LeetCodeIcon = ({ className, size = 28 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
    >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
);

// Custom Codeforces Icon Component
const CodeforcesIcon = ({ className, size = 28 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
    >
        <path d="M4.5 7.5C5.328 7.5 6 8.172 6 9v10.5c0 .828-.672 1.5-1.5 1.5h-3C.672 21 0 20.328 0 19.5V9c0-.828.672-1.5 1.5-1.5h3zm9-4.5c.828 0 1.5.672 1.5 1.5v15c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5v-15c0-.828.672-1.5 1.5-1.5h3zm9 7.5c.828 0 1.5.672 1.5 1.5v7.5c0 .828-.672 1.5-1.5 1.5h-3c-.828 0-1.5-.672-1.5-1.5V12c0-.828.672-1.5 1.5-1.5h3z" />
    </svg>
);

// Custom CodeChef Icon Component
const CodeChefIcon = ({ className, size = 28 }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={className}
        fill="currentColor"
    >
        <path d="M18.5 9.5c0-3.59-2.91-6.5-6.5-6.5S5.5 5.91 5.5 9.5c0 .5.06.99.17 1.46C3.61 11.57 2 13.4 2 15.5c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5 0-2.1-1.61-3.93-3.67-4.54.11-.47.17-.96.17-1.46zM12 4.5c2.76 0 5 2.24 5 5 0 .36-.04.71-.11 1.05-.23-.03-.46-.05-.7-.05H7.81c-.24 0-.47.02-.7.05-.07-.34-.11-.69-.11-1.05 0-2.76 2.24-5 5-5zM17 19H7c-1.93 0-3.5-1.57-3.5-3.5S5.07 12 7 12h10c1.93 0 3.5 1.57 3.5 3.5S18.93 19 17 19z" />
        <circle cx="9" cy="15.5" r="1" />
        <circle cx="12" cy="15.5" r="1" />
        <circle cx="15" cy="15.5" r="1" />
    </svg>
);

const CodingProfiles = () => {
    const [leetCodeStats, setLeetCodeStats] = React.useState({
        rating: "Loading...",
        globalRank: "Loading...",
        solved: "Loading..."
    });

    const [codeforcesStats, setCodeforcesStats] = React.useState({
        rating: "Loading...",
        rank: "Loading...",
        solved: "Loading..."
    });

    const [codeChefStats, setCodeChefStats] = React.useState({
        stars: "Loading...",
        rating: "Loading...",
        division: "Loading...",
        solved: "Loading..."
    });

    React.useEffect(() => {
        const fetchLeetCodeStats = async () => {
            try {
                const [solvedRes, contestRes] = await Promise.all([
                    fetch('https://alfa-leetcode-api.onrender.com/rakeshkale/solved'),
                    fetch('https://alfa-leetcode-api.onrender.com/rakeshkale/contest')
                ]);

                const solvedData = await solvedRes.json();
                const contestData = await contestRes.json();

                setLeetCodeStats({
                    rating: contestData.contestRating ? Math.round(contestData.contestRating).toString() : "N/A",
                    globalRank: contestData.contestTopPercentage ? `Top ${contestData.contestTopPercentage}%` : "N/A",
                    solved: solvedData.solvedProblem ? solvedData.solvedProblem.toString() : "0"
                });
            } catch (error) {
                console.error("Failed to fetch LeetCode stats:", error);
                setLeetCodeStats({
                    rating: "N/A",
                    globalRank: "N/A",
                    solved: "N/A"
                });
            }
        };

        const fetchCodeforcesStats = async () => {
            try {
                const [infoRes, statusRes] = await Promise.all([
                    fetch('https://codeforces.com/api/user.info?handles=rakesh4030'),
                    fetch('https://codeforces.com/api/user.status?handle=rakesh4030')
                ]);

                const infoData = await infoRes.json();
                const statusData = await statusRes.json();

                if (infoData.status === "OK" && statusData.status === "OK") {
                    const user = infoData.result[0];
                    const solvedProblems = new Set();

                    statusData.result.forEach(submission => {
                        if (submission.verdict === "OK") {
                            // Unique problem identifier: contestId + index (e.g., 1234A)
                            solvedProblems.add(`${submission.problem.contestId}-${submission.problem.index}`);
                        }
                    });

                    setCodeforcesStats({
                        rating: user.rating ? user.rating.toString() : "Unrated",
                        rank: user.rank ? user.rank : "Unrated",
                        solved: solvedProblems.size.toString()
                    });
                }
            } catch (error) {
                console.error("Failed to fetch Codeforces stats:", error);
                setCodeforcesStats({
                    rating: "N/A",
                    rank: "N/A",
                    solved: "N/A"
                });
            }
        };

        const fetchCodeChefStats = async () => {
            // Updated to use baseline stats as backend scraper is removed
            setCodeChefStats({
                stars: "3 ★",
                rating: "1600+",
                division: "Div 2",
                solved: "100+"
            });
        };

        fetchLeetCodeStats();
        fetchCodeforcesStats();
        fetchCodeChefStats();
    }, []);

    const getRankColor = (rank) => {
        const r = rank.toLowerCase();
        if (r === "newbie") return { text: "text-gray-400", border: "border-gray-400/50 hover:bg-gray-400/10" };
        if (r === "pupil") return { text: "text-green-500", border: "border-green-500/50 hover:bg-green-500/10" };
        if (r === "specialist") return { text: "text-cyan-500", border: "border-cyan-500/50 hover:bg-cyan-500/10" };
        if (r === "expert") return { text: "text-blue-500", border: "border-blue-500/50 hover:bg-blue-500/10" };
        if (r.includes("candidate master")) return { text: "text-violet-500", border: "border-violet-500/50 hover:bg-violet-500/10" };
        if (r.includes("master")) return { text: "text-orange-500", border: "border-orange-500/50 hover:bg-orange-500/10" };
        if (r.includes("grandmaster")) return { text: "text-red-500", border: "border-red-500/50 hover:bg-red-500/10" };
        return { text: "text-red-500", border: "border-red-500/50 hover:bg-red-500/10" }; // Default fallback
    };

    const cfColor = getRankColor(codeforcesStats.rank);

    const profiles = [
        {
            name: "LeetCode",
            icon: <LeetCodeIcon className="text-yellow-500" size={28} />,
            color: "border-yellow-500/50 hover:bg-yellow-500/10",
            stats: [
                { label: "Rating", value: leetCodeStats.rating },
                { label: "Global Rank", value: leetCodeStats.globalRank },
                { label: "Solved", value: leetCodeStats.solved }
            ],
            link: "https://leetcode.com/u/rakeshkale/"
        },
        {
            name: "Codeforces",
            icon: <CodeforcesIcon className={cfColor.text} size={28} />,
            color: cfColor.border,
            stats: [
                { label: "Rating", value: codeforcesStats.rating },
                { label: "Rank", value: codeforcesStats.rank },
                { label: "Solved", value: codeforcesStats.solved }
            ],
            link: "https://codeforces.com/profile/rakesh4030"
        },
        {
            name: "CodeChef",
            icon: <img src="/codechef-logo.png" alt="CodeChef" className="w-7 h-7 object-contain" />,
            color: "border-orange-500/50 hover:bg-orange-500/10",
            stats: [
                { label: "Rating", value: codeChefStats.rating },
                { label: "Division", value: codeChefStats.division },
                { label: "Solved", value: codeChefStats.solved }
            ],
            link: "https://www.codechef.com/users/rakeshkale09"
        }
    ];

    return (
        <section id="profiles" className="py-20 relative overflow-hidden">
            {/* Background decorations similar to Skills */}
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -translate-y-1/2 -z-10"></div>
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-gray-500 font-medium tracking-wider uppercase text-sm">Problem Solving</span>
                    <h2 className="text-4xl font-bold mt-2 mb-4 text-gray-900">Coding Profiles</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {profiles.map((profile, idx) => (
                        <motion.a
                            href={profile.link}
                            key={profile.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`p-8 rounded-2xl bg-gray-100/80 border ${profile.color} backdrop-blur-sm transition-all group hover:bg-white hover:shadow-2xl shadow-sm`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 rounded-xl bg-gray-50 border border-gray-100 shadow-sm group-hover:scale-110 transition-transform">
                                    {profile.icon}
                                </div>
                                <ExternalLink size={20} className="text-blue-600 group-hover:text-blue-500 transition-colors" />
                            </div>

                            <h3 className="text-2xl font-bold mb-6 text-gray-900 group-hover:text-accent transition-colors">{profile.name}</h3>

                            <div className="space-y-4">
                                {profile.stats.map((stat, i) => (
                                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                                        <span className="text-gray-500 font-medium">{stat.label}</span>
                                        <span className="text-gray-900 font-bold">{stat.value}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CodingProfiles;
