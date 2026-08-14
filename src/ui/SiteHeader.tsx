import React from "react";

export type HeaderNavItem = { label:string; href:string };

const defaultNav:HeaderNavItem[] = [
  {label:"Used Engines",href:"/used-engines/"},
  {label:"Used Transmissions",href:"/used-transmissions/"},
  {label:"Used ABS Modules",href:"/used-abs-modules/"},
  {label:"Used Parts",href:"/used-parts/"},
  {label:"Find Your Sales Team",href:"/sales/"}
];

export function SiteHeader({nav=defaultNav,primaryCta,secondaryCta}:{nav?:HeaderNavItem[];primaryCta?:HeaderNavItem;secondaryCta?:HeaderNavItem}){
  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href="/" aria-label="Big Sky Salvage home"><img className="brand-logo" src="/assets/logo.webp" alt="Big Sky Salvage LLC" /></a>
    <nav className="desktop-nav" aria-label="Primary navigation">{nav.map(item=><a key={item.href+item.label} href={item.href}>{item.label}</a>)}</nav>
    {(primaryCta||secondaryCta)&&<div className="header-actions">{secondaryCta&&<a className="btn btn-secondary" href={secondaryCta.href}>{secondaryCta.label}</a>}{primaryCta&&<a className="btn btn-primary" href={primaryCta.href}>{primaryCta.label}</a>}</div>}
  </div></header>;
}
