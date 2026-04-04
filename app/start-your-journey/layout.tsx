import type { Metadata } from "next";
import Script from "next/script";
export const metadata: Metadata = {
  title: "Study Abroad, PR & Visa Services 2026 | WhatsApp VJC Overseas Now",
  description: "Looking to study abroad or settle overseas? Get expert help for Immigration/PR, Resume Marketing, Tourist & Job Seeker Visas, and Air Tickets. Fast processing, high success rate & free consultation on WhatsApp.",
  keywords: "study abroad consultants 2026,immigration consultants india,PR visa services,canada PR apply,australia visa consultants,germany opportunity card,job seeker visa germany,job seeker visa apply online,resume marketing services abroad,tourist visa consultants,visit visa services,air ticket booking international,overseas consultancy near me,whatsapp visa consultation,study abroad india consultants,best immigration consultants 2026,work visa without job offer germany,job search visa europe,VJC Overseas visa services"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="L_PNy3dgEzp57F2JsXfvTXBc7aedqUdzow1IyvEmCUE"
        />
        {/* ✅ Google Ads Global Site Tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-16767451796"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JPH0CGYTXT');
          `}
        </Script>
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16767451796');
          `}
        </Script>

        {/* ✅ Facebook Pixel */}
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2003555746606868');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="font-times antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
