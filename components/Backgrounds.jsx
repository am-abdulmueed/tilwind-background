import Card from "./Card";

export const prevBg = [
    // Light Themes
    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>,
    <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-white bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>,
    <div className="absolute inset-0 top-0 -z-10 h-full w-full bg-white"><div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(173,109,244,0.5)] opacity-50 blur-[80px]"></div></div>,
    <div className="absolute top-0 z-[-2] h-screen w-screen bg-white bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#00f_100%)]"></div>,
    
    // Colorful / Gradient Themes
    <div className="absolute inset-0 -z-10 bg-white h-full w-full bg-gradient-to-r from-rose-100 to-teal-100"></div>,
    <div className="absolute inset-0 -z-10 bg-white h-full w-full bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-cyan-100 via-violet-200 to-emerald-400"></div>,
    <div className="absolute inset-0 -z-10 bg-white h-full w-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-300 via-emerald-300 to-indigo-300"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div></div>,
    <div className="absolute top-0 -z-10 h-full w-full bg-white"><div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(255,0,182,0.15)] opacity-50 blur-[80px]"></div></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-tr from-pink-200 via-purple-200 to-indigo-200"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[repeating-linear-gradient(45deg,#facc15,#facc15_10px,transparent_10px,transparent_20px)] bg-white"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-600 bg-[url('https://www.transparenttextures.com/patterns/noise.png')] opacity-90"></div>,

    // Dark Themes
    <div className="relative h-full w-full bg-slate-950"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>,
    <div className="absolute top-0 z-[-2] h-screen w-screen bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>,
    <div className="relative h-full w-full bg-neutral-900"><div className="absolute inset-0 bg-fuchsia-400 bg-[size:20px_20px] opacity-20 blur-[100px]"></div></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-slate-950 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]"></div></div>,
    <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>,
    <div className="relative h-full w-full bg-black"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div><div className="absolute left-0 right-0 top-[-10%] h-[1000px] w-[1000px] rounded-full bg-[radial-gradient(circle_400px_at_50%_300px,#fbfbfb36,#000)]"></div></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.3),transparent_70%)] bg-black"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#22d3ee_1px,transparent_1px),linear-gradient(to_bottom,#22d3ee_1px,transparent_1px)] bg-[size:4rem_4rem] bg-gray-900"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top_left,_#34d399,_transparent),radial-gradient(ellipse_at_bottom_right,_#3b82f6,_transparent)] bg-black"></div>,

    // Advanced / New Arrivals
    <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-t from-orange-500 via-pink-500 to-purple-700"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[conic-gradient(at_top_left,_#06b6d4,_#3b82f6,_#9333ea,_#06b6d4)]"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#d1d5db_1px,transparent_1px)] bg-[size:1rem_1rem] bg-white"></div>,
    <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-[linear-gradient(to_right,rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>,
];

export default function Backgrounds({ setPreviewTheme }) {
    return (
        <div className="py-20 -mt-2 grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 px-8 md:px-10 lg:px-20">
            {prevBg.map((bg, i) => <Card bg={bg} key={i} setPreviewTheme={setPreviewTheme} />)}
        </div>
    )
}