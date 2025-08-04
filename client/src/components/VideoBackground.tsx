import { useState, useRef } from "react";
import { ObjectUploader } from "./ObjectUploader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Upload } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { UploadResult } from "@uppy/core";

interface VideoBackgroundProps {
  children: React.ReactNode;
}

export function VideoBackground({ children }: VideoBackgroundProps) {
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
    <section className="relative h-screen flex items-start justify-center pt-20 overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover brightness-110 contrast-105"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => console.log("Video failed to load, using fallback")}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      
      {/* Fallback background if video fails */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 opacity-70" />

      {/* Light overlay for text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-20" />

      {/* Content */}
      <div className="relative z-10">{children}</div>

      


    </section>
  );
}
