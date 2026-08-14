import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, cp, writeFile } from "node:fs/promises";
import { HomePage } from "../src/pages/HomePage.js";
import { SalesDirectoryPage } from "../src/pages/SalesDirectoryPage.js";
import { Team001Page } from "../src/pages/Team001Page.js";
import { Team001AbsModulePage } from "../src/pages/Team001AbsModulePage.js";
import { Team002Page } from "../src/pages/Team002Page.js";
import { Team003Page } from "../src/pages/Team003Page.js";
import { siteConfig } from "../src/config/site.js";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  robots?: string;
  extraCss?: string[];
};

function documentTemplate(body:string, meta:PageMeta){
  const url = `${siteConfig.domain}${meta.path}`;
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
      {"@type":"WebPage","name":meta.title,"url":url,"isPartOf":{"@type":"WebSite","name":siteConfig.brand,"url":siteConfig.domain+"/"}}
    ]
  };
  const extraCss=(meta.extraCss??[]).map((href)=>`<link rel="stylesheet" href="${href}">`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="${meta.robots ?? "index,follow"}">
<title>${meta.title}</title>
<meta name="description" content="${meta.description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${meta.title}">
<meta property="og:description" content="${meta.description}">
<meta property="og:url" content="${url}">
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/team-search.css">
${extraCss}
<script type="application/ld+json">${JSON.stringify(structuredData)}</script>
</head>
<body>${body}<script src="/site.js" defer></script></body>
</html>`;
}

async function writePage(path:string, body:string, meta:PageMeta){
  const outputDir = path === "/" ? "dist" : `dist${path}`;
  await mkdir(outputDir,{recursive:true});
  await writeFile(`${outputDir}/index.html`,documentTemplate(body,meta),"utf8");
}

async function build(){
  await mkdir("dist",{recursive:true});

  await writePage("/",renderToStaticMarkup(<HomePage/>),{title:"Big Sky Salvage LLC | Used Auto Parts Nationwide",description:"Request used engines, transmissions, ABS modules and other OEM used auto parts from Big Sky Salvage with fitment support and nationwide shipping options.",path:"/"});
  await writePage("/sales/",renderToStaticMarkup(<SalesDirectoryPage/>),{title:"Find Your Big Sky Salvage Sales Team",description:"Search Big Sky Salvage sales teams and representatives by team number, name, extension, toll-free number, or direct local number.",path:"/sales/"});
  await writePage("/sales/team-001/",renderToStaticMarkup(<Team001Page/>),{title:"Big Sky Salvage Sales Team 001 | Used Auto Parts",description:"Contact Big Sky Salvage Sales Team 001 for used auto parts, fitment support, quotes, and order assistance.",path:"/sales/team-001/",robots:"noindex,follow",extraCss:["/team-page.css"]});
  await writePage("/sales/team-001/abs-module/",renderToStaticMarkup(<Team001AbsModulePage/>),{title:"Used ABS Module Quote | Big Sky Salvage Sales Team 001",description:"Request a used OEM ABS module, ABS pump, or ABS assembly quote from Big Sky Salvage Sales Team 001 with VIN and fitment review available.",path:"/sales/team-001/abs-module/",robots:"noindex,follow"});
  await writePage("/sales/team-002/",renderToStaticMarkup(<Team002Page/>),{title:"Used Auto Parts Quote | Big Sky Salvage Sales Team 002",description:"Request a used auto parts quote from Big Sky Salvage Sales Team 002. Submit year, make, model, part, and VIN when available.",path:"/sales/team-002/",robots:"noindex,follow",extraCss:["/team-page.css"]});
  await writePage("/sales/team-003/",renderToStaticMarkup(<Team003Page/>),{title:"Contact Big Sky Salvage Sales Team 003",description:"Contact Big Sky Salvage Sales Team 003 or locate your representative by extension and direct local number.",path:"/sales/team-003/",robots:"noindex,follow",extraCss:["/team-page.css"]});

  await cp("public/styles.css","dist/styles.css");
  await cp("public/team-search.css","dist/team-search.css");
  await cp("public/team-page.css","dist/team-page.css");
  await cp("public/site.js","dist/site.js");
  console.log("Built Page 1: /");
  console.log("Built Page 2: /sales/");
  console.log("Built Page 3: /sales/team-001/");
  console.log("Built Page 4: /sales/team-001/abs-module/");
  console.log("Built Page 5: /sales/team-002/");
  console.log("Built Page 6: /sales/team-003/");
}

build().catch((error)=>{console.error(error);process.exit(1);});
