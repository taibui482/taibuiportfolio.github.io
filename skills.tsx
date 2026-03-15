const skills = [
  {
    category: "Phần mềm chỉnh sửa",
    items: [
      { name: "Adobe Premiere Pro", level: 95 },
      { name: "DaVinci Resolve", level: 90 },
      { name: "Final Cut Pro", level: 85 },
      { name: "CapCut Pro", level: 88 },
    ],
  },
  {
    category: "Motion Graphics",
    items: [
      { name: "After Effects", level: 90 },
      { name: "Cinema 4D", level: 75 },
      { name: "Blender", level: 70 },
    ],
  },
  {
    category: "Âm thanh & Màu sắc",
    items: [
      { name: "Color Grading", level: 92 },
      { name: "Sound Design", level: 85 },
      { name: "Adobe Audition", level: 80 },
    ],
  },
]

const software = [
  { name: "Premiere Pro", logo: "/premiere-pro-logo-icon.jpg" },
  { name: "After Effects", logo: "/after-effects-logo-icon.jpg" },
  { name: "DaVinci Resolve", logo: "/davinci-resolve-logo-icon.jpg" },
  { name: "Final Cut Pro", logo: "/final-cut-pro-logo-icon.jpg" },
  { name: "Photoshop", logo: "/photoshop-logo-icon.jpg" },
  { name: "Illustrator", logo: "/illustrator-logo-icon.jpg" },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm text-primary font-medium mb-2">Kỹ năng</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Công cụ & Chuyên môn</h2>
          <p className="text-muted-foreground">
            Tôi sử dụng các công cụ chuyên nghiệp hàng đầu trong ngành để mang đến sản phẩm chất lượng cao nhất.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="p-6 rounded-xl bg-card border border-border">
              <h3 className="font-semibold text-foreground mb-6">{skillGroup.category}</h3>
              <div className="space-y-4">
                {skillGroup.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{skill.name}</span>
                      <span className="text-sm font-medium text-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Software Logos */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-6">Phần mềm tôi sử dụng hàng ngày</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {software.map((item) => (
              <div key={item.name} className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <img src={item.logo || "/placeholder.svg"} alt={item.name} className="w-8 h-8 object-contain" />
                </div>
                <span className="text-xs text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
