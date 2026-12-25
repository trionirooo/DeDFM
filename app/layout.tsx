import type { Metadata } from "next";
import "./globals.css";
import { PlayerProvider } from "@/components/PlayerContext";
import { SiteShell } from "@/components/SiteShell";
export const metadata: Metadata = { title: "DeDFM — радио на твоей волне", description: "DeDFM — музыка, новинки и авторские подкасты." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body><PlayerProvider><SiteShell>{children}</SiteShell></PlayerProvider></body></html>; }
