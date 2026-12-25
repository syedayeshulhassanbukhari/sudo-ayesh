import { useState } from 'react';
import { Play } from 'lucide-react';
import type { ProjectVideo as Video } from '@/data/portfolio';
import { asset } from '@/lib/asset';

// Poster first; YouTube is contacted only after the click.
export function ProjectVideo({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="block h-full w-full border-0"
        src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
        title={video.title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`} className="group relative block h-full w-full">
      <img src={asset(video.poster)} alt="" decoding="async" className="h-full w-full object-cover" />
      {/* Label in the corner on phones, round button in the middle on larger screens */}
      <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-black/80 px-4 py-2 font-tech text-base font-bold text-white transition-colors group-hover:bg-toon-blue md:bottom-auto md:right-auto md:left-1/2 md:top-1/2 md:h-20 md:w-20 md:-translate-x-1/2 md:-translate-y-1/2 md:justify-center md:rounded-full md:p-0">
        <Play className="h-5 w-5 md:h-9 md:w-9" fill="currentColor" aria-hidden="true" />
        <span className="md:hidden">Play video</span>
      </span>
    </button>
  );
}
