"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function PortraitIntroduction() {
    const warrior = useRef<HTMLAudioElement>(null);
    const howl = useRef<HTMLAudioElement>(null);
    const audio = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState(false);

    async function toggleWarrior() {
        const player = warrior.current;
        if (!player) return;

        if (!player.paused) {
            player.pause();
            return;
        }

        setError(false);
        try {
            await player.play();
        } catch {
            setError(true);
        }
    }

    function playHowl() {
        const player = howl.current;
        if (!player) return;

        player.currentTime = 0;
        void player.play().catch(() => setError(true));
    }

    async function togglePlayback() {
        const player = audio.current;
        if (!player) return;

        if (!player.paused) {
            player.pause();
            return;
        }

        setError(false);
        try {
            await player.play();
        } catch {
            setError(true);
        }
    }

    return (
        <div className="relative mx-auto mt-10 w-full max-w-2xl">
            <div className="relative">
                <button
                    type="button"
                    onClick={togglePlayback}
                    className="block w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    <Image
                        src="/taran-throne-portrait.jpeg"
                        alt="Fantasy portrait of Taran on a throne beside a wolf, with a fallen warrior in the foreground"
                        width={864}
                        height={1152}
                        sizes="(max-width: 720px) 90vw, 672px"
                        className="h-auto w-full rounded-2xl"
                    />
                    <span className="mt-3 inline-block font-semibold text-secondary underline underline-offset-4">
                        {playing ? "Pause audio introduction" : "Play audio introduction"}
                    </span>
                </button>
                <button
                    type="button"
                    aria-label="Make the wolf howl"
                    title="Make the wolf howl"
                    onClick={playHowl}
                    className="absolute left-[74%] top-[39%] h-[32%] w-[25%] rounded-xl hover:ring-2 hover:ring-inset hover:ring-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                />
                <button
                    type="button"
                    aria-label="Play or pause the fallen warrior sound"
                    title="Play or pause the fallen warrior sound"
                    onClick={toggleWarrior}
                    className="absolute bottom-[3%] left-0 h-[24%] w-[53%] rounded-xl hover:ring-2 hover:ring-inset hover:ring-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                />
            </div>
            <audio ref={warrior} src="/fallen-warrior.mp3" preload="none" onError={() => setError(true)} />
            <audio ref={howl} src="/wolf-howl.wav" preload="none" />
            <audio
                ref={audio}
                src="/taran-audio-introduction.mp3"
                aria-label="Taran’s audio introduction"
                controls
                preload="none"
                className="mt-3 w-full"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onError={() => setError(true)}
            />
            {error && <p role="status" className="mt-2 text-sm">The audio couldn’t play. Please try again.</p>}
        </div>
    );
}
