import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata = {
  title: "Casinha Rosa · Chá e Café",
  description:
    "Casa de chá e café em Capim Macio, Natal/RN. Chá da tarde sob reserva, cafés, cupcakes e quitutes do dia. Segunda a sábado, das 14h às 20h.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Antes da primeira pintura: marca a página como "com movimento" (a abertura é toda em CSS),
// abre sempre no topo e encurta a abertura se a página for recarregada na mesma sessão.
const motionFlag = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("js-motion");try{history.scrollRestoration="manual";if(sessionStorage.getItem("cr-intro"))d.classList.add("intro-fast");sessionStorage.setItem("cr-intro","1")}catch(e){}}`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
