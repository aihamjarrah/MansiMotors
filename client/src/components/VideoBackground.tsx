import { useState, useRef, useEffect } from "react";
import { ObjectUploader } from "./ObjectUploader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Upload, Play, Pause, VolumeX, Volume2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { UploadResult } from "@uppy/core";

interface VideoBackgroundProps {
  children: React.ReactNode;
}

export function VideoBackground({ children }: VideoBackgroundProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const queryClient = useQueryClient();

  // Fetch current hero video
  const { data: heroVideo } = useQuery<{ videoPath: string | null }>({
    queryKey: ["/api/videos/hero"],
  });

  // Update hero video mutation
  const updateVideoMutation = useMutation({
    mutationFn: async (videoURL: string) => {
      const response = await apiRequest("PUT", "/api/videos/hero", { videoURL });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/videos/hero"] });
      setShowUploadModal(false);
    },
  });

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const getUploadParameters = async () => {
    const response = await apiRequest("POST", "/api/videos/upload");
    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.uploadURL,
    };
  };

  const handleUploadComplete = (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful[0]) {
      const uploadURL = result.successful[0].uploadURL as string;
      updateVideoMutation.mutate(uploadURL);
    }
  };

  const videoSrc = heroVideo?.videoPath 
    ? `${heroVideo.videoPath}`
    : "/videos/hero-video.mp4";

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted={isMuted}
        loop
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => console.log("Video failed to load, using fallback")}
      >
        <source src={videoSrc} type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-700" />
      </video>
      
      {/* Fallback background image if video fails */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 opacity-90" />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-40" />

      {/* Content */}
      <div className="relative z-10">{children}</div>

      {/* Video Upload Button */}
      <Dialog open={showUploadModal} onOpenChange={setShowUploadModal}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="absolute top-4 right-4 bg-black/50 text-white border-white/30 hover:bg-black/70"
          >
            <Upload className="w-4 h-4 mr-2" />
            تحديث الفيديو
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>تحديث فيديو الخلفية</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              قم برفع فيديو جديد ليتم عرضه كخلفية للصفحة الرئيسية
            </p>
            <ObjectUploader
              maxNumberOfFiles={1}
              maxFileSize={52428800} // 50MB
              onGetUploadParameters={getUploadParameters}
              onComplete={handleUploadComplete}
              buttonClassName="w-full"
            >
              <div className="flex items-center justify-center gap-2">
                <Upload className="w-4 h-4" />
                <span>اختر ملف فيديو</span>
              </div>
            </ObjectUploader>
            <p className="text-xs text-gray-500 text-center">
              يدعم: MP4, WebM, MOV (حد أقصى 50MB)
            </p>
            {updateVideoMutation.isPending && (
              <p className="text-sm text-blue-600 text-center">جاري التحديث...</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Video Controls */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="bg-black/50 text-white border-white/30 hover:bg-black/70 p-2"
          onClick={togglePlayPause}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="bg-black/50 text-white border-white/30 hover:bg-black/70 p-2"
          onClick={toggleMute}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </Button>
      </div>
    </section>
  );
}
