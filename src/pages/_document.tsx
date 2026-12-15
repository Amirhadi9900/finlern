import React from 'react'
import { Html, Head, Main, NextScript } from 'next/document'
import Script from 'next/script'

export default function Document() {
  return (
    <Html lang="en" data-scroll-behavior="smooth">
      <Head>
        <meta charSet="utf-8" />
        <link rel="icon" type="image/png" sizes="512x512" href="/images/finlern-logo-512.png" />
        <link rel="shortcut icon" type="image/png" href="/images/finlern-logo-512.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-precomposed.png" />
        {/* Turnstile is fetched from here on every enrolment form; warming the
            connection removes a DNS and TLS round trip before the widget shows. */}
        <link rel="preconnect" href="https://challenges.cloudflare.com" />

        {/* iOS Safari compatibility script */}
        <Script
          id="ios-fixes"
          strategy="beforeInteractive"
          src="/ios-compatibility.js"
        />

        {/*
          Security headers (CSP, X-Frame-Options, Strict-Transport-Security,
          Permissions-Policy, etc.) are set via HTTP response headers in
          next.config.js. They are intentionally NOT duplicated as <meta> tags:
          frame-ancestors and X-Frame-Options are ignored in <meta>, and a second
          CSP would only intersect with the header CSP and cause divergence.
        */}
        <meta httpEquiv="X-DNS-Prefetch-Control" content="on" />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
