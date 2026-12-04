
import { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router";

import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Settings2,
  Maximize,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

export default function PlayerLayout() {
  const navigate = useNavigate();

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState([25]);

  return (
    <div className="min-h-screen bg-background flex flex-col">

      {/* Player Header */}
      <header className="h-16 border-b px-5 md:px-8 flex items-center justify-between">

        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <Link to="/discover" className="font-semibold">
          StoryPlatform
        </Link>

        <Button variant="ghost" size="icon">
          <Settings2 className="h-5 w-5" />
        </Button>

      </header>

      {/* Story Viewing Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">

        <div className="w-full max-w-3xl">

          <Outlet />

        </div>

      </main>

      <Separator />

      {/* Audio Player Controls */}
      <footer className="w-full px-5 md:px-8 py-5">

        <div className="max-w-4xl mx-auto space-y-4">

          {/* Playback Progress */}
          <div className="space-y-2">

            <Slider
              value={progress}
              onValueChange={setProgress}
              max={100}
              step={1}
              aria-label="Story playback progress"
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>02:34</span>
              <span>08:45</span>
            </div>

          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">

            <div className="hidden sm:flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Audio
              </span>
            </div>

            <div className="flex items-center gap-3 mx-auto">

              <Button variant="ghost" size="icon">
                <SkipBack className="h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-12 w-12"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </Button>

              <Button variant="ghost" size="icon">
                <SkipForward className="h-5 w-5" />
              </Button>

            </div>

            <Button variant="ghost" size="icon">
              <Maximize className="h-5 w-5" />
            </Button>

          </div>

        </div>

      </footer>

    </div>
  );
}
