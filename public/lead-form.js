(function(){
  const CACHE_KEY="bss_lead_form_bootstrap_v1";
  const attributionKeys=["gclid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"];
  const money=(v)=>Number.isFinite(Number(v))?new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(Number(v)):"Call for price";
  const norm=(v)=>String(v||"").trim().toLowerCase();
  const rand=(min,max)=>Math.floor(Math.random()*(max-min+1))+min;

  function readCache(){
    try{
      const raw=sessionStorage.getItem(CACHE_KEY);if(!raw)return null;
      const cached=JSON.parse(raw);if(cached.expires_at&&Date.parse(cached.expires_at)<=Date.now())return null;
      return cached;
    }catch(_){return null;}
  }
  function writeCache(data){try{sessionStorage.setItem(CACHE_KEY,JSON.stringify(data));}catch(_){}}
  function option(select,value,label){const o=document.createElement("option");o.value=value;o.textContent=label||value;select.appendChild(o);}
  function resetSelect(select,label){select.innerHTML="";option(select,"",label);select.value="";}
  function buildYears(select){
    resetSelect(select,"Select Year");
    const max=new Date().getFullYear();for(let y=max;y>=1900;y--)option(select,String(y));
  }
  function profileFor(data,make,model,part){
    const profiles=data.price_profiles||data.market_profiles||[];
    return profiles.find(p=>norm(p.make)===norm(make)&&norm(p.model)===norm(model)&&norm(p.part_key||p.part_name||p.part)===norm(part));
  }
  function vehiclesMap(data){
    const map=new Map();
    (data.vehicles||data.make_models||[]).forEach(item=>{
      const make=String(item.make||"").trim();if(!make)return;
      if(!map.has(make))map.set(make,new Set());
      const models=Array.isArray(item.models)?item.models:[item.model||item.make_model].filter(Boolean);
      models.forEach(m=>map.get(make).add(String(m).replace(new RegExp("^"+make+"\\s+","i"),"").trim()));
    });
    return map;
  }

  document.querySelectorAll("[data-bss-lead-form]").forEach((form)=>{
    const root=form.closest("[data-bss-lead-form-root]")||form;
    const year=form.querySelector("[data-vehicle-year]");const make=form.querySelector("[data-make-select]");const model=form.querySelector("[data-model-select]");const part=form.querySelector("[data-part-select]");
    const step1=form.querySelector('[data-step="1"]');const step2=form.querySelector('[data-step="2"]');const cont=form.querySelector("[data-lead-continue]");const back=form.querySelector("[data-lead-back]");
    const market=form.querySelector("[data-market-panel]");const subject=form.querySelector("[data-market-subject]");const low=form.querySelector("[data-low-price]");const range=form.querySelector("[data-price-range]");const loc=form.querySelector("[data-location-count]");const qty=form.querySelector("[data-estimated-availability]");const refresh=form.querySelector("[data-refresh-availability]");const summary=form.querySelector("[data-selection-summary]");const status=form.querySelector("[data-form-status]");
    let bootstrap=null;let vmap=new Map();let loading=null;
    buildYears(year);

    async function loadBootstrap(){
      if(bootstrap)return bootstrap;
      const cached=readCache();if(cached){bootstrap=cached;hydrate();return bootstrap;}
      if(loading)return loading;
      const endpoint=form.dataset.bootstrapEndpoint||"";
      if(!endpoint){if(status)status.textContent="Lead-form catalog endpoint is not configured yet.";return null;}
      loading=fetch(endpoint,{headers:{"Accept":"application/json"}}).then(r=>{if(!r.ok)throw new Error("bootstrap_failed");return r.json();}).then(data=>{bootstrap=data;writeCache(data);hydrate();return data;}).catch(()=>{if(status)status.textContent="We could not load vehicle and pricing data. Please try again.";return null;}).finally(()=>{loading=null;});
      return loading;
    }
    function hydrate(){
      if(!bootstrap)return;vmap=vehiclesMap(bootstrap);
      const preselected=part.value;
      resetSelect(part,"Select Part");
      (bootstrap.parts||bootstrap.catalog||[]).forEach(p=>{const value=typeof p==="string"?p:(p.part_key||p.part_name||p.name);if(value)option(part,value,typeof p==="string"?p:(p.part_name||p.name||value));});
      if(preselected&&[...part.options].some(o=>o.value===preselected))part.value=preselected;
      resetSelect(make,"Select Make");[...vmap.keys()].sort().forEach(m=>option(make,m));make.disabled=false;
    }
    function populateModels(){resetSelect(model,"Select Model");const models=[...(vmap.get(make.value)||[])].sort();models.forEach(m=>option(model,m));model.disabled=models.length===0;}
    function renderMarket(){
      if(!bootstrap||!make.value||!model.value||!part.value){market.hidden=true;return;}
      const p=profileFor(bootstrap,make.value,model.value,part.value);
      const min=Number(p?.display_min_price??p?.seed_min_price??0);const max=Number(p?.display_max_price??p?.seed_max_price??0);
      const safeMax=Math.max(min,max);const lowMax=Math.max(min,Math.floor(safeMax/3));const estimate=min>0?rand(Math.round(min),Math.round(lowMax||min)):0;
      subject.textContent=`${year.value||""} ${make.value} ${model.value} ${part.value}`.trim();
      low.textContent=estimate?money(estimate):"Call for price";range.textContent=min&&max?`${money(Math.min(min,max))} – ${money(Math.max(min,max))}`:"Price confirmation required";
      loc.textContent=String(rand(2,10));qty.textContent=String(rand(1,5));market.hidden=false;
    }
    function step1Valid(){for(const el of [year,part,make,model]){if(!el.value){el.reportValidity();return false;}}return true;}

    [year,part,make,model].forEach(el=>{el.addEventListener("focus",loadBootstrap,{once:true});});
    root.addEventListener("pointerdown",loadBootstrap,{once:true});
    make.addEventListener("change",()=>{populateModels();renderMarket();});model.addEventListener("change",renderMarket);part.addEventListener("change",renderMarket);year.addEventListener("change",renderMarket);refresh.addEventListener("click",renderMarket);
    cont.addEventListener("click",async()=>{await loadBootstrap();if(!step1Valid())return;renderMarket();summary.textContent=`${year.value} ${make.value} ${model.value} — ${part.value}`;step1.hidden=true;step2.hidden=false;const first=form.querySelector('[name="first_name"]');if(first)first.focus();});
    back.addEventListener("click",()=>{step2.hidden=true;step1.hidden=false;});

    form.addEventListener("submit",async(e)=>{
      e.preventDefault();if(!form.reportValidity())return;
      const endpoint=form.dataset.apiEndpoint||"";if(!endpoint){if(status)status.textContent="Lead submission endpoint is not configured yet.";return;}
      const fd=new FormData(form);const button=form.querySelector('button[type="submit"]');const old=button.textContent;
      const payload={tenant_id:null,sales_team_id:fd.get("sales_team_id")||null,site_url:window.location.origin,source:fd.get("source"),form_name:fd.get("form_name"),form_type:fd.get("form_type"),landing_page:window.location.pathname+window.location.search,referrer:window.location.href,contact_name:`${fd.get("first_name")||""} ${fd.get("last_name")||""}`.trim(),first_name:fd.get("first_name"),last_name:fd.get("last_name"),contact_phone:fd.get("contact_phone"),contact_email:fd.get("contact_email"),zip:fd.get("zip"),gclid:sessionStorage.getItem("bss_gclid"),utm_source:sessionStorage.getItem("bss_utm_source"),utm_medium:sessionStorage.getItem("bss_utm_medium"),utm_campaign:sessionStorage.getItem("bss_utm_campaign"),utm_term:sessionStorage.getItem("bss_utm_term"),utm_content:sessionStorage.getItem("bss_utm_content"),business_data:{year:fd.get("year"),make:fd.get("make"),model:fd.get("model"),part_type:fd.get("part_type"),vin:fd.get("vin")||null,notes:fd.get("notes")||null},honeypot:fd.get("company")||"",submitted_at:new Date().toISOString()};
      button.disabled=true;button.textContent="Creating your request...";if(status)status.textContent="";
      try{
        const res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),keepalive:true});if(!res.ok)throw new Error("lead_failed");
        const data=await res.json().catch(()=>({}));const ref=data.lead_ref||data.lead_id||data.session_ref||data.checkout_session_ref;let destination=data.checkout_url||data.redirect_url||"";
        if(!destination&&ref&&(form.dataset.checkoutBase||"")){const u=new URL(form.dataset.checkoutBase,window.location.origin);u.searchParams.set("lead_ref",String(ref));destination=u.toString();}
        if(destination){window.location.assign(destination);return;}
        if(status)status.textContent="Request received. A Big Sky sales representative will follow up shortly.";
      }catch(_){if(status)status.textContent="We could not submit your request. Please try again.";}finally{button.disabled=false;button.textContent=old;}
    });
  });
})();