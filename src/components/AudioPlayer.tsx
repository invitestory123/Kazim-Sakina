import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX, Play, Pause, Music, ExternalLink } from "./Icons";
import { motion, AnimatePresence } from "framer-motion";
import { wedding } from "../config";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
    playWeddingMusic?: () => void;
  }
}

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export default function AudioPlayer({ autoPlayTrigger = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const playerRef = useRef<any>(null);
  const hasStartedRef = useRef(false);

  // Load YouTube Iframe API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (playerRef.current) return;
      playerRef.current = new window.YT.Player("youtube-audio-player", {
        height: "1",
        width: "1",
        videoId: wedding.music.youtubeId,
        playerVars: {
          autoplay: 0,
          start: wedding.music.startTime, // 45 seconds
          loop: 1,
          playlist: wedding.music.youtubeId,
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            setIsReady(true);
            event.target.seekTo(wedding.music.startTime, true);
            event.target.setVolume(85);
            if (autoPlayTrigger && !hasStartedRef.current) {
              startMusic();
            }
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              hasStartedRef.current = true;
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              // Loop back to 45s!
              event.target.seekTo(wedding.music.startTime, true);
              event.target.playVideo();
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    // Expose global trigger for IntroGate
    window.playWeddingMusic = () => {
      startMusic();
    };

    return () => {
      window.playWeddingMusic = undefined;
    };
  }, []);

  const startMusic = () => {
    if (playerRef.current && playerRef.current.playVideo) {
      try {
        playerRef.current.seekTo(wedding.music.startTime, true);
        playerRef.current.unMute();
        playerRef.current.playVideo();
        setIsPlaying(true);
        hasStartedRef.current = true;
      } catch (e) {
        console.error("Audio playback error:", e);
      }
    }
  };

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      if (!hasStartedRef.current) {
        playerRef.current.seekTo(wedding.music.startTime, true);
        hasStartedRef.current = true;
      }
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  useEffect(() => {
    if (autoPlayTrigger && isReady && !hasStartedRef.current) {
      startMusic();
    }
  }, [autoPlayTrigger, isReady]);

  return (
    <>
      {/* Hidden YouTube iframe container */}
      <div className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-1 w-1 opacity-0 overflow-hidden">
        <div id="youtube-audio-player" />
      </div>

      {/* Floating Audio Controller Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
      >
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 12 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 12 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-3 rounded-full border border-[#1a1814]/15 bg-[#fffaf4]/90 px-4 py-2 text-xs shadow-[0_12px_30px_rgba(40,30,20,0.18)] backdrop-blur-md"
            >
              <div className="flex flex-col">
                <span className="font-medium text-[#1a1814] truncate max-w-[190px]">
                  {wedding.music.title}
                </span>
                <span className="text-[10px] text-[#7a6d60]">
                  {wedding.music.artist} • from 0:45
                </span>
              </div>

              <div className="flex items-center gap-1.5 border-l border-[#1a1814]/10 pl-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-1 text-[#5c5146] hover:text-[#1a1814] transition-colors"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                <a
                  href={wedding.music.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1 text-[#8a7a68] hover:text-[#1a1814] transition-colors"
                  title="Open on YouTube"
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Circular Floating Trigger Button */}
        <motion.button
          type="button"
          onClick={() => {
            if (!hasStartedRef.current && !isPlaying) {
              startMusic();
              setIsExpanded(true);
            } else {
              togglePlay();
              setIsExpanded(!isExpanded);
            }
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className={`relative flex h-12 w-12 items-center justify-center rounded-full border shadow-[0_14px_35px_rgba(40,30,20,0.2)] backdrop-blur-md transition-all duration-300 ${
            isPlaying
              ? "border-[#c59d5f] bg-[#1a1814] text-[#f6f0e6]"
              : "border-[#1a1814]/20 bg-[#fffaf4]/90 text-[#1a1814]"
          }`}
          title={isPlaying ? "Pause background music" : "Play background music (from 0:45)"}
        >
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-4">
              <span className="w-1 bg-[#c59d5f] rounded-full animate-[soundwave_0.8s_ease-in-out_infinite] h-full" />
              <span className="w-1 bg-[#f6f0e6] rounded-full animate-[soundwave_1.1s_ease-in-out_infinite_0.2s] h-3" />
              <span className="w-1 bg-[#c59d5f] rounded-full animate-[soundwave_0.9s_ease-in-out_infinite_0.4s] h-4" />
            </div>
          ) : (
            <Play size={17} className="ml-0.5 text-[#1a1814]" />
          )}

          {/* Golden Pulse Ring when playing */}
          {isPlaying && (
            <span className="absolute -inset-1 rounded-full border border-[#c59d5f]/40 animate-ping opacity-30 pointer-events-none" />
          )}
        </motion.button>
      </motion.div>
    </>
  );
}
