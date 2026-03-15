import Link from "next/link"
import { Play } from "lucide-react"

const footerLinks = [
  {
    title: "Điều hướng",
    links: [
      { label: "Trang chủ", href: "#home" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Về tôi", href: "#about" },
      { label: "Liên hệ", href: "#contact" },
    ],
  },
  {
    title: "Dịch vụ",
    links: [
      { label: "Quảng cáo", href: "#" },
      { label: "MV Ca nhạc", href: "#" },
      { label: "Phim tài liệu", href: "#" },
      { label: "Social Media", href: "#" },
    ],
  },
  {
    title: "Mạng xã hội",
    links: [
      { label: "YouTube", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "Behance", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="py-12 md:py-16 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Play className="w-5 h-5 text-primary-foreground fill-current" />
              </div>
              <span className="text-lg font-semibold text-foreground">VideoEditor</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs mb-4">
              Video editor chuyên nghiệp với đam mê sáng tạo. Biến ý tưởng của bạn thành những câu chuyện hình ảnh ấn
              tượng.
            </p>
            <p className="text-sm text-muted-foreground">contact@videoeditor.com</p>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold text-foreground mb-4">{group.title}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 VideoEditor. Tất cả quyền được bảo lưu.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
