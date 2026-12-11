import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ivanvasquez.dev"),
  title: {
    default: "Iván Vásquez — Jr. Software Developer | Desarrollador de Software Junior",
    template: "%s | Iván Vásquez — Jr. Software Developer",
  },
  description:
    "Portafolio profesional de Iván Vásquez (@IVasquezRui), Jr. Software Developer (Desarrollador de Software Junior). Proyectos en Next.js, TypeScript, Python (FastAPI), PostgreSQL y sistemas con IA aplicada.",
  keywords: [
    "Iván Vásquez",
    "Jr. Software Developer",
    "Desarrollador de Software Junior",
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "UNETI",
  ],
  authors: [{ name: "Iván Vásquez", url: "https://github.com/IVasquezRui" }],
  creator: "Iván Vásquez",
  openGraph: {
    title: "Iván Vásquez — Jr. Software Developer",
    description:
      "Desarrollador de Software Junior enfocado en arquitectura web limpia con Next.js, TypeScript, APIs en FastAPI y seguridad defensiva.",
    siteName: "Iván Vásquez — Jr. Software Developer",
    images: [
      {
        url: "/images/ivan-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Iván Vásquez — Jr. Software Developer",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iván Vásquez — Jr. Software Developer",
    description:
      "Desarrollador de Software Junior: Next.js, TypeScript, Python (FastAPI), PostgreSQL y Docker.",
    images: ["/images/ivan-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('myspa-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = (stored === 'dark' || stored === 'light') ? stored : (prefersDark ? 'dark' : 'light');
    var root = document.documentElement;
    root.setAttribute('data-theme', resolved);
    if (resolved === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-primary text-ink-primary font-sans antialiased selection:bg-accent selection:text-accent-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-button focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground focus:shadow-lg"
        >
          Saltar al contenido principal
        </a>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
