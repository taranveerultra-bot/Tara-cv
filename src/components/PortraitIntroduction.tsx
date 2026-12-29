"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function PortraitIntroduction() {
    const warrior = useRef<HTMLAudioElement>(null);
    const howl = useRef<HTMLAudioElement>(null);
    const audio = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState(false);

    function pauseOtherSounds(active: HTMLAudioElement) {
        for (const player of [audio.current, howl.current, warrior.current]) {
            if (player && player !== active && !player.paused) player.pause();
        }
    }

    async function playSound(player: HTMLAudioElement | null, restart = false) {
        if (!player) return;

        if (!restart && !player.paused) {
            player.pause();
            return;
        }

        pauseOtherSounds(player);
        if (restart) player.currentTime = 0;
        setError(false);
        try {
            await player.play();
        } catch (failure) {
            if (!(failure instanceof DOMException && failure.name === "AbortError")) setError(true);
        }
    }

    function handlePlay(player: HTMLAudioElement) {
        if (player.paused) return;
        pauseOtherSounds(player);
        if (player === audio.current) setPlaying(true);
    }
    return (
        <div className="relative mx-auto mt-10 w-full max-w-[min(39.6rem,max(16.5rem,calc(82.5svh_-_8.25rem)))]">
            <div className="relative">
                <button
                    type="button"
                    aria-label={playing ? "Pause audio introduction" : "Play audio introduction"}
                    onClick={() => playSound(audio.current)}
                    className="block w-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                    <Image
                        src="/taran-throne-portrait.jpeg"
                        alt="Fantasy portrait of Taran on a throne beside a wolf, with a fallen warrior in the foreground"
                        width={864}
                        height={1152}
                        sizes="(max-width: 640px) 90vw, 634px"
                        className="h-auto w-full rounded-2xl"
                    />
                </button>
                <button
                    type="button"
                    aria-label="Make the wolf howl"
                    title="Make the wolf howl"
                    onClick={() => playSound(howl.current, true)}
                    className="absolute left-[74%] top-[42%] h-[34%] w-[25%] rounded-xl hover:ring-2 hover:ring-inset hover:ring-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/75 text-xs text-white ring-1 ring-white/80">
                        ▶
                    </span>
                </button>
                <button
                    type="button"
                    aria-label="Play or pause the fallen warrior sound"
                    title="Play or pause the fallen warrior sound"
                    onClick={() => playSound(warrior.current)}
                    className="absolute bottom-[1%] left-0 h-[25%] w-[53%] rounded-xl hover:ring-2 hover:ring-inset hover:ring-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/75 text-xs text-white ring-1 ring-white/80">
                        ▶
                    </span>
                </button>
            </div>
            <button
                type="button"
                onClick={() => playSound(audio.current)}
                className="mt-3 block w-full text-center font-semibold text-secondary underline underline-offset-4"
            >
                {playing ? "Pause audio introduction" : "Play audio introduction"}
            </button>
            <audio ref={warrior} src="/fallen-warrior.mp3" preload="none" onPlay={(event) => handlePlay(event.currentTarget)} onError={() => setError(true)} />
            <audio ref={howl} src="/wolf-howl.wav" preload="none" onPlay={(event) => handlePlay(event.currentTarget)} />
            <audio
                ref={audio}
                src="/taran-audio-introduction.mp3"
                aria-label="Taran’s audio introduction"
                controls
                preload="none"
                className="mt-3 w-full"
                onPlay={(event) => handlePlay(event.currentTarget)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onError={() => setError(true)}
            />
            {error && <p role="status" className="mt-2 text-sm">The audio couldn’t play. Please try again.</p>}
        </div>
    );
}
