import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import StickyContact from "./components/StickyContact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://webtechnality.com'),
  title: {
    default: "WebTechnality - Premium Web Design & Development Agency",
    template: "%s | Design & Development Agency"
  },
  description: "WebTechnality offers cutting-edge web design, development, and digital branding solutions to elevate your business. Transform your vision into digital reality.",
  keywords: ["Web Technality", "Web Design", "Web Development", "UI/UX Design", "Branding", "Digital Marketing", "SEO", "E-commerce", "Mobile Apps"],
  authors: [{ name: "WebTechnality" }],
  creator: "WebTechnality",
  publisher: "WebTechnality",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "WebTechnality - Premium Web Design & Development Agency",
    description: "Elevate your business with cutting-edge web solutions, stunning designs, and strategic digital experiences.",
    url: 'https://webtechnality.com',
    siteName: 'WebTechnality',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "WebTechnality - Premium Web Design & Development Agency",
    description: "Elevate your business with cutting-edge web solutions, stunning designs, and strategic digital experiences.",
    creator: '@webtechnality',
  },
  verification: {
    google: 'qk55IRP2K0VtzYYokA1gOJp4Runhmu50azQiohsFnmw',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScroll>
          {/* <CustomCursor /> */}
          <StickyContact />
          {children}
        </SmoothScroll>
        <Script id="tawk-to-script" strategy="afterInteractive">
          {`
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='https://embed.tawk.to/696016e11636e8197eee73d4/1jeflio8v';
            s1.charset='UTF-8';
            s1.setAttribute('crossorigin','*');
            s0.parentNode.insertBefore(s1,s0);
            })();

            Tawk_API.onLoad = function(){
              Tawk_API.maximize();
            };

            Tawk_API.onChatMessageAgent = function(){
              Tawk_API.maximize();
            };

            Tawk_API.onChatMessageSystem = function(){
              Tawk_API.maximize();
            };
          `}
        </Script>
        <Script id="clarity-script" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){ c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)}; t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i; y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y); })(window, document, "clarity", "script", "v0l95stydp");
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LFNNNMJJ3L"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-LFNNNMJJ3L');
          `}
        </Script>
      </body>
    </html>
  );
}
