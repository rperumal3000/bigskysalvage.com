import React from "react";

export function PageHero({eyebrow,title,description,actions}:{eyebrow?:string;title:string;description?:string;actions?:React.ReactNode}){
  return <section className="directory-hero"><div className="container directory-hero-inner">
    {eyebrow&&<span className="eyebrow">{eyebrow}</span>}
    <h1>{title}</h1>
    {description&&<p>{description}</p>}
    {actions&&<div className="hero-actions">{actions}</div>}
  </div></section>;
}
