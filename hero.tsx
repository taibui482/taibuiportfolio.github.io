import Link from "next/link"
import { ArrowDown, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video Overlay Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/cinematic-dark-video-editing-background.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-muted-foreground">Sẵn sàng nhận dự án mới</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 text-balance">
            Biến ý tưởng thành
            <span className="text-primary"> câu chuyện hình ảnh</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            Tôi là video editor chuyên nghiệp với hơn 5 năm kinh nghiệm trong lĩnh vực quảng cáo, MV ca nhạc, phim tài
            liệu và nội dung sáng tạo.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="gap-2">
              <Link href="#portfolio">
                <Play className="w-4 h-4" />
                Xem Portfolio
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#about">Tìm hiểu thêm</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-border max-w-xl mx-auto">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">5+</p>
              <p className="text-sm text-muted-foreground">Năm kinh nghiệm</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">200+</p>
              <p className="text-sm text-muted-foreground">Dự án hoàn thành</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-foreground">50+</p>
              <p className="text-sm text-muted-foreground">Khách hàng</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
