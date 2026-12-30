import { useState } from "react";
import type { Video } from "../content";
import { ArrowOut } from "./icons";

/** The play button goes away on click, so keyboard focus moves to the player. */
function focusPlayer(player: HTMLIFrameElement | null) {
    player?.focus({ preventScroll: true });
}

/** A still until it is clicked. Nothing loads from YouTube before then. */
export function VideoPreview({ id, title, source, length, still, text }: Video) {
    const [playing, setPlaying] = useState(false);
    return (
        <li className="md:scroll-mt-40" id={`demo-${id}`}>
            {/* YouTube needs a player at least 200px tall; the rest is the border. */}
            <div className="relative aspect-video min-h-[12.75rem] w-full border border-line bg-ink">
                {playing ? (
                    <iframe
                        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 size-full"
                        ref={focusPlayer}
                        referrerPolicy="strict-origin-when-cross-origin"
                        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                        title={title}
                    />
                ) : (
                    <button
                        aria-label={`Play video: ${title}`}
                        className="group absolute inset-0 size-full cursor-pointer"
                        onClick={() => setPlaying(true)}
                        type="button"
                    >
                        <img
                            alt=""
                            className="size-full object-cover"
                            height={405}
                            loading="lazy"
                            src={still}
                            width={720}
                        />
                        <span className="absolute bottom-3 left-3 flex size-11 items-center justify-center rounded-full bg-white transition-colors motion-reduce:transition-none group-hover:bg-wash">
                            <svg
                                aria-hidden="true"
                                className="ml-0.5 size-4 fill-ink"
                                viewBox="0 0 16 16"
                            >
                                <path d="M3 1.5v13l11-6.5z" />
                            </svg>
                        </span>
                    </button>
                )}
            </div>
            <h3 className="mt-4">{title}</h3>
            <p className="text-muted text-sm">
                {source}, {length}
            </p>
            <p className="mt-3 text-muted text-sm">{text}</p>
            <a
                aria-label={`Watch on YouTube: ${title}`}
                className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm underline decoration-line underline-offset-4"
                href={`https://www.youtube.com/watch?v=${id}`}
                rel="noopener"
            >
                Watch on YouTube
                <ArrowOut />
            </a>
        </li>
    );
}
