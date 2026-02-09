"use client"

import { Button } from "./ui/button";

export default function Reset({ onReset }) {
    const handleReset = () => {
        if (onReset) {
            onReset();
        } else {
            location.reload();
        }
    };

    return(
        <Button onClick={handleReset} variant="outline" size="lg" className="rounded-full h-12 px-8 border-neutral-200 dark:border-neutral-800">
            Reset
        </Button>
    )
};