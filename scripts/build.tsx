import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, cp, writeFile } from "node:fs/promises";
import { HomePage } from "../src/pages/HomePage.js";
import { siteConfig } from "../src/config/site.js";

function documentTemplate(body:string){
  const structuredData={
    "@context":"https://schema.org",
    "@graph":[
      {
        "@type":"AutoPartsStore",
        "name":siteConfig.brand,
        "url":siteConfig.domain+"/",
        "address":{
          "@type":"PostalAddress",
          "streetAddress":siteConfig.registeredAddress.street,
          "addressLocality":siteConfig.registeredAddress.city,
          "addressRegion":siteConfig.registeredAddress.state,
          "postalCode":siteConfig.registeredAddress.postalCode,
          "addressCountry":siteConfig.registeredAddress.country
        },
        "areaServed":{"@type":"Country","name":"United States"}
      },
      {"@type":"WebSite","name":siteConfig.brand,"url":siteConfig.domain+"/"},
      {"@type":"WebPage","name":"Big Sky Salvage LLC | Used Auto Parts Nationwide","url":siteConfig.domain+"/","isPartOf":{"@type":"WebSite","name":siteConfig.brand,"url":siteConfig.domain+"/"}}
    ]
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="index,follow">
<title>Big Sky Salvage LLC | Used Auto Parts Nationwide</title>
<meta name="description" content="Request used engines, transmissions, ABS modules and other OEM used auto parts from Big Sky Salvage with fitment support and nationwide shipping options.">
<link rel="canonical" href="${siteConfig.domain}/">
<meta property="og:type" content="website">
<meta property="og:title" content="Big Sky Salvage LLC | Used Auto Parts Nationwide">
<meta property="og:description" content="Used auto parts sourcing with fitment support and nationwide shipping options.">
<meta property="og:url" content="${siteConfig.domain}/">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/team-search.css">
<script type="application/ld+json">${JSON.stringify(structuredData)}</script>
</head>
<body>${body}<script src="/site.js" defer></script></body>
</html>`;
}

async function build(){
  await mkdir("dist",{recursive:true});
  const body=renderToStaticMarkup(<HomePage/>);
  await writeFile("dist/index.html",documentTemplate(body),"utf8");
  await cp("public/styles.css","dist/styles.css");
  await cp("public/team-search.css","dist/team-search.css");
  await cp("public/site.js","dist/site.js");
  console.log("Built Page 1: /");
}

build().catch((error)=>{console.error(error);process.exit(1);});
