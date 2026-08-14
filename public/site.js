(function(){
  const attributionKeys=["gclid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"];
  const params=new URLSearchParams(window.location.search);
  attributionKeys.forEach((key)=>{const value=params.get(key);if(value){sessionStorage.setItem(`bss_${key}`,value);}});

  const form=document.getElementById("corporate-lead-form");
  if(!form)return;
  const status=document.getElementById("form-status");

  form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const endpoint=form.dataset.apiEndpoint||"";
    if(!endpoint){
      status.textContent="Quote submission is not yet connected. Please use the Big Sky contact page while this page is being commissioned.";
      return;
    }

    const fd=new FormData(form);
    const businessData={
      year:fd.get("year"),make:fd.get("make"),model:fd.get("model"),part_type:fd.get("part_type"),vin:fd.get("vin")||null
    };
    const payload={
      tenant_id:null,
      sales_team_id:null,
      site_url:window.location.origin,
      source:fd.get("source"),
      form_name:fd.get("form_name"),
      form_type:fd.get("form_type"),
      landing_page:window.location.pathname,
      contact_name:fd.get("contact_name"),
      contact_email:fd.get("contact_email")||null,
      contact_phone:fd.get("contact_phone"),
      gclid:sessionStorage.getItem("bss_gclid"),
      utm_source:sessionStorage.getItem("bss_utm_source"),
      utm_medium:sessionStorage.getItem("bss_utm_medium"),
      utm_campaign:sessionStorage.getItem("bss_utm_campaign"),
      utm_term:sessionStorage.getItem("bss_utm_term"),
      utm_content:sessionStorage.getItem("bss_utm_content"),
      business_data:businessData
    };

    const button=form.querySelector("button[type=submit]");
    button.disabled=true;button.textContent="Sending...";status.textContent="";
    try{
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),keepalive:true});
      if(!response.ok)throw new Error("submission_failed");
      form.reset();status.textContent="Thank you. Big Sky Salvage received your request.";
    }catch(error){
      status.textContent="We could not submit the request. Please try again or contact Big Sky Salvage.";
    }finally{
      button.disabled=false;button.textContent="Get My Quote";
    }
  });
})();
