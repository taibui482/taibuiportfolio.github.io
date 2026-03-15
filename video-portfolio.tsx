"use client"

import { useState } from "react"
import { Play, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "Tất cả" },
  { id: "commercial", label: "Quảng cáo" },
  { id: "music-video", label: "MV Ca nhạc" },
  { id: "documentary", label: "Phim tài liệu" },
  { id: "event", label: "Sự kiện" },
  { id: "social", label: "Social Media" },
]

const videos = [
  {
    id: 1,
    title: "Quảng cáo Thương hiệu X",
    category: "commercial",
    thumbnail: "/luxury-brand-commercial-cinematic.jpg",
    duration: "0:45",
    client: "Brand X",
    year: "2024",
  },
  {
    id: 2,
    title: "MV 'Ánh Sáng' - Ca sĩ Y",
    category: "music-video",
    thumbnail: "/music-video-neon-lights-aesthetic.jpg",
    duration: "4:30",
    client: "Universal Music",
    year: "2024",
  },
  {
    id: 3,
    title: "Hành Trình Khám Phá",
    category: "documentary",
    thumbnail: "/documentary-nature-landscape-cinematic.jpg",
    duration: "25:00",
    client: "Discovery Channel",
    year: "2023",
  },
  {
    id: 4,
    title: "Sự kiện Ra mắt Sản phẩm",
    category: "event",
    thumbnail: "/product-launch-event-corporate.jpg",
    duration: "3:00",
    client: "Tech Company",
    year: "2024",
  },
  {
    id: 5,
    title: "Social Reel - Fashion",
    category: "social",
    thumbnail: "/placeholder-2g5wz.png",
    duration: "0:30",
    client: "Fashion Brand",
    year: "2024",
  },
  {
    id: 6,
    title: "Quảng cáo Ẩm thực",
    category: "commercial",
    thumbnail: "/food-commercial-cinematic-cooking.jpg",
    duration: "0:60",
    client: "Restaurant Z",
    year: "2023",
  },
  {
    id: 7,
    title: "MV 'Đêm Nay' - Band ABC",
    category: "music-video",
    thumbnail: "/rock-band-music-video-dark-aesthetic.jpg",
    duration: "5:15",
    client: "Independent",
    year: "2023",
  },
  {
    id: 8,
    title: "Startup Story",
    category: "documentary",
    thumbnail: "/startup-documentary-office-modern.jpg",
    duration: "15:00",
    client: "VTV",
    year: "2024",
  },
]

export function VideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null)

  const filteredVideos = activeCategory === "all" ? videos : videos.filter((video) => video.category === activeCategory)

  return (
    <section id="portfolio" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm text-primary font-medium mb-2">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Các dự án tiêu biểu</h2>
          <p className="text-muted-foreground">
            Khám phá bộ sưu tập các dự án video mà tôi đã thực hiện cho nhiều khách hàng trong các lĩnh vực khác nhau.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="group relative overflow-hidden rounded-lg bg-card border border-border cursor-pointer"
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className={cn(
                    "absolute inset-0 bg-background/80 flex items-center justify-center transition-opacity duration-300",
                    hoveredVideo === video.id ? "opacity-100" : "opacity-0",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <button className="w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:scale-110 transition-transform">
                      <ExternalLink className="w-4 h-4 text-foreground" />
                    </button>
                  </div>
                </div>

                {/* Duration Badge */}
                <span className="absolute bottom-2 right-2 px-2 py-1 bg-background/90 text-xs text-foreground rounded">
                  {video.duration}
                </span>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{video.title}</h3>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{video.client}</span>
                  <span>{video.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
