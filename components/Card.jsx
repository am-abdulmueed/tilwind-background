"use client"
import { Button } from "./ui/button";
import { useToast } from "@/components/ui/use-toast"
import { X } from "lucide-react";
import { useRef, useState } from "react";

export default function Card(props) {
    const { toast } = useToast();
    const { bg, setPreviewTheme } = props;
    const bgRef = useRef(null);

    const copy = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (bgRef.current) {
            // Get the HTML content
            let code = bgRef.current.innerHTML;
            // Convert class to className for React friendliness
            code = code.replace(/class="/g, 'className="').replace(/class='/g, "className='");
            
            navigator.clipboard.writeText(code)
                .then(() => {
                    toast({ title: 'Copied to clipboard' });
                })
                .catch((err) => {
                    console.error('Failed to copy:', err);
                    toast({ title: 'Failed to copy', variant: "destructive" });
                });
        }
    };

    const prev = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (setPreviewTheme) {
            setPreviewTheme(bg);
            toast({ title: 'Theme applied to background' });
        }
    };

    return (
        <div className="group relative min-h-[300px] w-full overflow-hidden rounded-xl border shadow-sm transition-all hover:shadow-md hover:ring-2 hover:ring-indigo-500/20 isolate bg-white dark:bg-slate-950">
            <div className="absolute z-50 flex items-center justify-end w-full gap-2 top-0 p-4 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none">
                <Button className="h-8 text-xs font-medium shadow-sm backdrop-blur-md bg-white/90 hover:bg-white text-slate-900 border-white/20 pointer-events-auto" size="sm" onClick={prev}>Preview</Button>
                <Button className="h-8 text-xs font-medium shadow-sm backdrop-blur-md bg-black/80 hover:bg-black text-white border-transparent pointer-events-auto" variant="secondary" size="sm" onClick={copy}>Copy</Button>
            </div>
            <div ref={bgRef} className="contents">
                {bg}
            </div>
        </div>
    )
}
