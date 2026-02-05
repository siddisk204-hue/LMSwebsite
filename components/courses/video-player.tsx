"use client"

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward } from "lucide-react"

interface VideoPlayerProps {
  videoUrl: string
  title: string
  onCompleted?: () => void
}

declare global {
  interface Window {
    YT: any
    onYouTubeIframeAPIReady: () => void
  }
}

export function VideoPlayer({ videoUrl, title, onCompleted }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<any>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const nativeVideoRef = useRef<HTMLVideoElement>(null)

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      if (containerRef.current) {
        containerRef.current.requestFullscreen().catch((err) => {
          console.error("Error attempting to enable fullscreen:", err)
        })
      }
    } else {
      document.exitFullscreen()
    }
  }

  // Extract YouTube video ID
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const getParams = (url: string) => {
    const startMatch = url.match(/[?&]start=(\d+)/)
    const endMatch = url.match(/[?&]end=(\d+)/)
    return {
      start: startMatch ? Number.parseInt(startMatch[1]) : 0,
      end: endMatch ? Number.parseInt(endMatch[1]) : null,
    }
  }

  const videoId = getYouTubeVideoId(videoUrl)
  const { start, end } = getParams(videoUrl)
  const isYouTube = !!videoId

  // Construct embed URL with API enabled
  const embedSrc = videoId
    ? `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1&loop=0&playlist=${videoId}${start ? `&start=${start}` : ""}`
    : videoUrl

  // Initialize YouTube API
  useEffect(() => {
    if (!videoId) return

    const loadAPI = () => {
      if (!window.YT) {
        const tag = document.createElement("script")
        tag.src = "https://www.youtube.com/iframe_api"
        const firstScriptTag = document.getElementsByTagName("script")[0]
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)
      }
    }

    const initPlayer = () => {
      // Small timeout to ensure iframe is ready
      setTimeout(() => {
        if (window.YT && window.YT.Player) {
          playerRef.current = new window.YT.Player(`youtube-player-${videoId}`, {
            events: {
              onReady: onPlayerReady,
              onStateChange: onPlayerStateChange,
            },
          })
        }
      }, 500)
    }

    if (!window.YT) {
      loadAPI()
      window.onYouTubeIframeAPIReady = initPlayer
    } else {
      initPlayer()
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy()
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [videoId])

  // Reset state when video changes
  useEffect(() => {
    setIsPlaying(true) // Auto-play when video changes
  }, [videoUrl])

  const onPlayerReady = (event: any) => {
    if (isMuted) event.target.mute()
    event.target.playVideo()
  }

  const onPlayerStateChange = (event: any) => {
    // Sync React state with player state
    setIsPlaying(event.data === window.YT.PlayerState.PLAYING)

    if (event.data === window.YT.PlayerState.ENDED) {
      if (onCompleted) onCompleted()
    }

    // User requested logic for end time enforcement
    if (event.data === window.YT.PlayerState.PLAYING && end) {
      if (intervalRef.current) clearInterval(intervalRef.current)

      intervalRef.current = setInterval(() => {
        const currentTime = event.target.getCurrentTime()
        if (currentTime >= end) {
          event.target.pauseVideo()
          if (intervalRef.current) clearInterval(intervalRef.current)
          if (onCompleted) onCompleted()
        }
      }, 200)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }

  // Native Video Handlers
  const handleNativeTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget
    if (end && video.currentTime >= end) {
      video.pause()
      if (onCompleted) onCompleted()
    }
  }

  const handleNativeEnded = () => {
    setIsPlaying(false)
    if (onCompleted) onCompleted()
  }

  // Custom Controls Handlers
  const handlePlayPause = () => {
    if (isYouTube) {
      if (playerRef.current && playerRef.current.getPlayerState) {
        if (isPlaying) {
          playerRef.current.pauseVideo()
        } else {
          playerRef.current.playVideo()
        }
      }
    } else {
      if (nativeVideoRef.current) {
        if (isPlaying) {
          nativeVideoRef.current.pause()
        } else {
          nativeVideoRef.current.play()
        }
      }
    }
    setIsPlaying(!isPlaying)
  }

  const handleMuteToggle = () => {
    if (isYouTube) {
      if (playerRef.current && playerRef.current.mute) {
        if (isMuted) {
          playerRef.current.unMute()
        } else {
          playerRef.current.mute()
        }
      }
    } else {
      if (nativeVideoRef.current) {
        nativeVideoRef.current.muted = !isMuted
      }
    }
    setIsMuted(!isMuted)
  }

  return (
    <div ref={containerRef} className="w-full rounded-xl overflow-hidden fullscreen-video bg-black">
      <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm rounded-none border-0 h-full flex flex-col">
        {/* Video Container */}
        <div className="relative aspect-video bg-black flex-1">
          {isYouTube ? (
            <iframe
              id={`youtube-player-${videoId}`}
              src={embedSrc}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          ) : (
            <video
              ref={nativeVideoRef}
              src={videoUrl}
              className="absolute inset-0 w-full h-full object-contain"
              autoPlay
              onTimeUpdate={handleNativeTimeUpdate}
              onEnded={handleNativeEnded}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />
          )}

          {/* Gradient overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-card to-transparent pointer-events-none" />
        </div>

        {/* Custom Controls Bar */}
        <div className="p-4 bg-card/80 backdrop-blur-sm border-t border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 rounded-full hover:bg-primary/20"
                onClick={handlePlayPause}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/20">
                <SkipBack className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/20">
                <SkipForward className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-primary/20"
                onClick={handleMuteToggle}
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-primary/20"
                onClick={toggleFullScreen}
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
