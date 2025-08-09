import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  Users,
  Sparkles,
  ArrowRight,
  Instagram,
  Youtube,
  Mail,
  CalendarCheck2,
  MapPin,
  HeartHandshake,
  Megaphone,
  Library,
} from "lucide-react";

/**
 * EduSarwa Landing Page
 * - Single-file React component ready to drop into a Next.js or Vite app
 * - TailwindCSS + shadcn/ui + Framer Motion
 * - Clean, modern, and responsive
 */

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </section>
);

const GradientBlob = ({ className = "" }) => (
  <div className={`pointer-events-none absolute blur-3xl opacity-40 ${className}`} />
);

const Stat = ({ label, value }) => (
  <div className="text-center">
    <div className="text-3xl md:text-4xl font-extrabold tracking-tight">{value}</div>
    <div className="text-sm text-muted-foreground mt-1">{label}</div>
  </div>
);

const ProgramCard = ({ icon: Icon, title, desc, tag }) => (
  <Card className="h-full border-0 shadow-sm hover:shadow-md transition-shadow rounded-2xl bg-card/80 backdrop-blur">
    <CardHeader className="pb-2">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-primary/10">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
      </div>
      <Badge variant="secondary" className="w-fit mt-3">{tag}</Badge>
    </CardHeader>
    <CardContent className="text-sm text-muted-foreground leading-relaxed">{desc}</CardContent>
  </Card>
);

const Testimonial = () => (
  <Card className="border-0 shadow-sm rounded-2xl bg-card/80 backdrop-blur">
    <CardContent className="pt-6">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
        <Avatar className="h-12 w-12">
          <AvatarFallback>ES</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-base leading-relaxed">
            "EduSarwa menghadirkan ruang kolaborasi untuk guru, mahasiswa, dan
            komunitas lokal. Dampaknya terasa—kelas lebih hidup, akses belajar
            makin terbuka, dan kami merasa didengar."
          </p>
          <p className="mt-2 text-sm text-muted-foreground">— Relawan EdSa, Buton Selatan</p>
        </div>
      </div>
    </CardContent>
  </Card>
);

const IGPost = ({ src, alt }) => (
  <div className="rounded-xl overflow-hidden bg-muted aspect-square">
    <img src={src} alt={alt} className="h-full w-full object-cover" />
  </div>
);

export default function EduSarwaLanding() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-background to-muted/40">
      {/* decorative blobs */}
      <GradientBlob className="-top-10 -left-10 h-72 w-72 bg-primary/20" />
      <GradientBlob className="top-40 -right-16 h-80 w-80 bg-blue-400/20" />

      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b">
        <Section className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-primary text-primary-foreground font-semibold">
              ES
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm text-muted-foreground">Komunitas</span>
              <span className="font-semibold tracking-tight">EduSarwa (EdSa)</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#program" className="hover:opacity-80">Program</a>
            <a href="#agenda" className="hover:opacity-80">Agenda</a>
            <a href="#galeri" className="hover:opacity-80">Galeri</a>
            <a href="#dukungan" className="hover:opacity-80">Dukungan</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="outline" className="hidden sm:inline-flex rounded-xl">
              <a href="https://linktr.ee/edusarwa" target="_blank" rel="noreferrer">
                Link • EdSa
              </a>
            </Button>
            <Button asChild className="rounded-xl">
              <a href="#gabung">Gabung Komunitas</a>
            </Button>
          </div>
        </Section>
      </header>

      {/* Hero */}
      <Section className="relative py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Badge className="rounded-full px-3 py-1 mb-4 w-fit" variant="secondary">
              SDG 4 • Pendidikan Berkualitas 2045
            </Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Komunitas Pendidikan Lokal untuk Akses & Kualitas yang Lebih Baik
            </h1>
            <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-prose">
              EduSarwa (EdSa) adalah komunitas pendidikan lokal yang berkomitmen
              meningkatkan akses dan kualitas pendidikan. Mari berkolaborasi
              mendorong gerakan belajar berdampak di Sulawesi Tenggara dan
              Indonesia.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-2xl">
                <a href="#gabung" className="flex items-center gap-2">
                  Mulai Bergabung <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-2xl">
                <a href="#agenda" className="flex items-center gap-2">
                  Lihat Agenda <CalendarCheck2 className="h-4 w-4" />
                </a>
              </Button>
            </div>

            {/* Stats (can be synced later) */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              <Stat label="Posting" value="14" />
              <Stat label="Pengikut" value="33" />
              <Stat label="Mengikuti" value="24" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="border-0 shadow-lg rounded-3xl overflow-hidden bg-card/80 backdrop-blur">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1400&auto=format&fit=crop"
                  alt="EduSarwa Hero"
                  className="h-72 md:h-96 w-full object-cover"
                />
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    Komunitas kolaboratif lintas profesi
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    Kegiatan: Talkshow, Pelatihan, Mengajar, Riset
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Mission */}
      <Section className="py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <ProgramCard
            icon={Sparkles}
            title="Misi Kami"
            tag="Akses & Kualitas"
            desc="Mendekatkan akses belajar dan meningkatkan kualitas pembelajaran melalui kolaborasi komunitas, pelatihan pendidik, dan kegiatan mengajar di sekolah maupun belajar komunitas."
          />
          <ProgramCard
            icon={Library}
            title="Fokus Program"
            tag="EdSa Mengajar"
            desc="Program kunjungan belajar, literasi perpustakaan desa, mentoring karier, serta kelas keterampilan digital untuk remaja dan mahasiswa."
          />
          <ProgramCard
            icon={Megaphone}
            title="Advokasi & Dialog"
            tag="The Education Talkshow"
            desc="Ruang diskusi tematik dengan narasumber praktisi untuk merumuskan solusi nyata bagi ekosistem pendidikan daerah."
          />
        </div>
      </Section>

      {/* Agenda */}
      <Section id="agenda" className="py-12 md:py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Agenda Terdekat</h2>
          <Button variant="ghost" asChild className="rounded-xl">
            <a href="https://linktr.ee/edusarwa" target="_blank" rel="noreferrer" className="flex items-center gap-2">
              Semua Agenda <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <Card className="border-0 rounded-2xl shadow-sm">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">Talkshow</Badge>
              <CardTitle className="mt-2">Membangun Komitmen Pendidikan Busel 2024–2029</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CalendarCheck2 className="h-4 w-4" /> Sabtu, 9 Nov 2024</div>
              <div className="flex items-center gap-2 mt-2"><MapPin className="h-4 w-4" /> Zoom Meeting (Online)</div>
            </CardContent>
          </Card>

          <Card className="border-0 rounded-2xl shadow-sm">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">Pelatihan</Badge>
              <CardTitle className="mt-2">Training of Education: Kelas Mengajar Berdampak</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CalendarCheck2 className="h-4 w-4" /> Bulanan</div>
              <div className="flex items-center gap-2 mt-2"><MapPin className="h-4 w-4" /> Hybrid – Desa & Online</div>
            </CardContent>
          </Card>

          <Card className="border-0 rounded-2xl shadow-sm">
            <CardHeader>
              <Badge variant="secondary" className="w-fit">Komunitas</Badge>
              <CardTitle className="mt-2">EdSa Mengajar: Belajar Berdampak</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CalendarCheck2 className="h-4 w-4" /> Triwulanan</div>
              <div className="flex items-center gap-2 mt-2"><MapPin className="h-4 w-4" /> Sekolah & Ruang Belajar</div>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Testimonial */}
      <Section className="py-6 md:py-8">
        <Testimonial />
      </Section>

      {/* Galeri */}
      <Section id="galeri" className="py-12 md:py-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Galeri Kegiatan</h2>
          <div className="flex items-center gap-3">
            <Button asChild variant="outline" className="rounded-xl">
              <a href="https://www.instagram.com/edusarwa" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                <Instagram className="h-4 w-4" /> Ikuti Instagram
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-xl">
              <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                <Youtube className="h-4 w-4" /> Lihat Video
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1580584128409-44d1d8f0b77d?q=80&w=1200&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1558021212-51b6ecfa0db9?q=80&w=1200&auto=format&fit=crop",
          ].map((src, i) => (
            <IGPost key={i} src={src} alt={`Galeri EduSarwa ${i + 1}`} />
          ))}
        </div>
      </Section>

      {/* Dukungan / CTA */}
      <Section id="dukungan" className="py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Dukung Gerakan Belajar Berdampak</h2>
            <p className="mt-3 text-muted-foreground">
              Jadilah relawan, mentor, donatur, atau mitra program. Setiap dukungan
              berarti membuka akses, memperkaya pengalaman belajar, dan memperkuat
              masa depan pendidikan.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild className="rounded-xl">
                <a href="#gabung" className="flex items-center gap-2">
                  <HeartHandshake className="h-4 w-4" /> Saya Siap Dukung
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-xl">
                <a href="https://linktr.ee/edusarwa" target="_blank" rel="noreferrer" className="flex items-center gap-2">
                  <ArrowRight className="h-4 w-4" /> Proposal & Link Penting
                </a>
              </Button>
            </div>
          </div>

          <Card className="border-0 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle>Berlangganan Buletin</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Dapatkan update agenda, rekap kegiatan, dan peluang kolaborasi.
              </p>
              <div className="mt-4 flex gap-2">
                <Input type="email" placeholder="Alamat email" className="rounded-xl" />
                <Button className="rounded-xl">
                  <Mail className="h-4 w-4 mr-2" /> Berlangganan
                </Button>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">Kami tidak akan mengirim spam. Bisa berhenti kapan saja.</p>
            </CardContent>
          </Card>
        </div>
      </Section>

      {/* Footer */}
      <footer className="mt-8">
        <Separator />
        <Section className="py-8 grid md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-primary text-primary-foreground font-semibold">ES</div>
            <div className="leading-tight">
              <div className="font-semibold">EduSarwa</div>
              <div className="text-sm text-muted-foreground">Komunitas pendidikan lokal • SDG 4</div>
            </div>
          </div>

          <div className="md:justify-self-end flex items-center gap-3">
            <Button asChild variant="outline" size="icon" className="rounded-xl">
              <a href="https://www.instagram.com/edusarwa" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon" className="rounded-xl">
              <a href="https://linktr.ee/edusarwa" target="_blank" rel="noreferrer" aria-label="Linktr.ee">
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </Section>
        <div className="text-center text-xs text-muted-foreground pb-8">
          © {new Date().getFullYear()} EduSarwa. Dibangun bersama komunitas.
        </div>
      </footer>
    </div>
  );
}
