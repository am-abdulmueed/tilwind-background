export default function Footer() {
    return (
        <footer className="py-10 flex items-center justify-center relative z-10 pointer-events-none">
             <div className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border border-white/20 dark:border-slate-800 rounded-full px-8 py-4 shadow-2xl mx-4 pointer-events-auto transition-all hover:scale-105 hover:bg-white/90 dark:hover:bg-slate-950/90">
                <div className="text-center">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        Built by <a href="https://am-abdulmueed.vercel.app" className="underline decoration-indigo-500/50 hover:decoration-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all" target="_blank">a·b·d·u·l·m·u·e·e·d</a>
                    </p>
                    <p className="text-[10px] uppercase tracking-widest text-slate-800 dark:text-slate-200 font-bold mt-1">No Copyright!</p>
                </div>
            </div>
        </footer>
    )
}