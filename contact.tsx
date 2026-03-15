"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@videoeditor.com",
    href: "mailto:contact@videoeditor.com",
  },
  {
    icon: Phone,
    label: "Điện thoại",
    value: "+84 123 456 789",
    href: "tel:+84123456789",
  },
  {
    icon: MapPin,
    label: "Địa chỉ",
    value: "TP. Hồ Chí Minh, Việt Nam",
    href: "#",
  },
]

const socialLinks = [
  { name: "YouTube", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "Behance", href: "#" },
]

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    alert("Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.")
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column */}
          <div>
            <p className="text-sm text-primary font-medium mb-2">Liên hệ</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Bắt đầu dự án của bạn</h2>
            <p className="text-muted-foreground mb-8">
              Bạn có dự án cần thực hiện? Hãy liên hệ với tôi để thảo luận về ý tưởng và cách tôi có thể giúp bạn biến
              nó thành hiện thực.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border hover:border-primary/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-muted-foreground mb-3">Theo dõi tôi trên</p>
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-background p-6 md:p-8 rounded-2xl border border-border">
            <h3 className="text-xl font-semibold text-foreground mb-6">Gửi tin nhắn</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Họ và tên</label>
                  <Input type="text" placeholder="Nhập họ tên..." required className="bg-secondary border-border" />
                </div>
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <Input type="email" placeholder="email@example.com" required className="bg-secondary border-border" />
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Loại dự án</label>
                <Input
                  type="text"
                  placeholder="VD: Quảng cáo, MV, Phim tài liệu..."
                  className="bg-secondary border-border"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Nội dung tin nhắn</label>
                <Textarea
                  placeholder="Mô tả dự án của bạn..."
                  rows={5}
                  required
                  className="bg-secondary border-border resize-none"
                />
              </div>
              <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang gửi...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Gửi tin nhắn
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
