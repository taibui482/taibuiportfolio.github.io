import { Award, Film, Clock, Users } from "lucide-react"

const highlights = [
  {
    icon: Film,
    title: "200+ Dự án",
    description: "Đã hoàn thành cho nhiều khách hàng",
  },
  {
    icon: Award,
    title: "Giải thưởng",
    description: "Best Editor - Video Awards 2023",
  },
  {
    icon: Clock,
    title: "Đúng deadline",
    description: "Cam kết giao đúng thời hạn",
  },
  {
    icon: Users,
    title: "50+ Khách hàng",
    description: "Tin tưởng và hợp tác lâu dài",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img src="/professional-video-editor-working-at-desk-with-mul.jpg" alt="Video Editor at work" className="w-full h-full object-cover" />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 md:right-6 bg-background p-4 rounded-xl border border-border shadow-xl">
              <p className="text-3xl font-bold text-primary">5+</p>
              <p className="text-sm text-muted-foreground">Năm kinh nghiệm</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm text-primary font-medium mb-2">Về tôi</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Xin chào, tôi là Video Editor</h2>

            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Tôi là một video editor đam mê với hơn 5 năm kinh nghiệm trong ngành sáng tạo nội dung. Chuyên môn của
                tôi bao gồm quảng cáo thương hiệu, MV ca nhạc, phim tài liệu và nội dung cho mạng xã hội.
              </p>
              <p>
                Với sự am hiểu sâu về storytelling và kỹ thuật hậu kỳ, tôi luôn cố gắng mang đến những sản phẩm chất
                lượng cao, sáng tạo và đúng với tầm nhìn của khách hàng.
              </p>
              <p>
                Tôi thành thạo các phần mềm như Adobe Premiere Pro, DaVinci Resolve, After Effects và Final Cut Pro.
                Luôn cập nhật xu hướng mới nhất trong ngành để mang đến những sản phẩm hiện đại và ấn tượng.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div key={item.title} className="p-4 rounded-lg bg-background border border-border">
                  <item.icon className="w-6 h-6 text-primary mb-2" />
                  <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
