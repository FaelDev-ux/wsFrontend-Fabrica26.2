import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
<main>
  <section className="relative isolate -mt-24 min-h-screen overflow-hidden pt-24">
    <video
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster="/images/background.jpeg"
      aria-hidden="true"
      className="absolute inset-0 -z-20 h-full w-full object-cover"
    >
      <source src="/videos/trailler.mp4" type="video/mp4" />
    </video>

    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/35" />

    <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-6 text-center text-white lg:text-left">
        <Badge
          variant="outline"
          className="border-white/30 bg-black/20 text-white"
        >
          Bem-vindo ao OminiPedia
        </Badge>

        <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
          Explore o universo de{" "}
          <span className="text-primary">Overwatch</span>
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
          Conheça os heróis, suas funções, histórias e habilidades em um só
          lugar.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
          <Button
            asChild
            size="lg"
            className="font-bold text-white shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:border-primary/40"
          >
            <Link href="https://overwatch.blizzard.com/pt-br/" target="_blank">Jogar agora</Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/30 bg-white/10 font-bold text-white backdrop-blur-sm hover:bg-white/20 hover:text-white hover:shadow-lg hover:shadow-primary/20 hover:border-primary/40 text-sm p-4"
          >
            <Link href="/heroes">Ver heróis</Link>
          </Button>
        </div>
      </div>
    </div>
  </section>
</main>
  )
}
