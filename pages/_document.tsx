import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="title" content="Nestar Demo" />
        <meta name="robots" content="index, follow" />
        <link rel="icon" type="image/svg+xml" href="/img/logo/favicon.svg" />
        {/*  FONT  */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" />
        {/*  SEO  */}
        <meta name="keywords" content={"nestar, nestar demo, agentic fullstack"} />
        <meta name="description" content={
          "Buy and sell your property anytime, anywhere in South Korea. |" +
          " Купить и продать недвижимость в Южной Корее — в любое время и в любом месте. |" +
          "대한민국 어디서나, 언제든지 부동산을 사고팔 수 있습니다."} />

      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}


// SSR: Server Side Rendering ===> document.tsx
//  qolganlari _document.tsx dan tashqari CSR: Client Side Rendering 