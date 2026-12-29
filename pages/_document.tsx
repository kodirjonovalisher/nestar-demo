import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="title" content="Nestar Demo" />
        <meta name="robots" content="index, follow" />
        <link rel="icon" type="image/png" href="/img/logo/favicon.svg" />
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