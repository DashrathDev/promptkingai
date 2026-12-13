import Script from "next/script";

export const adsenseClient = "ca-pub-8067826014307236";

export default function AdScript() {
  return (
    <Script
      src={
        "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
        adsenseClient
      }
      strategy="lazyOnload"
      crossOrigin="anonymous"
    />
  );
}
