export const featuredAiVideoId = "S-qZfGwx3rQ";

export default function AiVideoSample({ videoId, title }: { videoId: string; title: string }) {
    return (
        <div className="aspect-[9/16]">
            <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0`}
                title={title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            />
        </div>
    );
}
