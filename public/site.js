(function(){
  const attributionKeys=["gclid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"];
  const params=new URLSearchParams(window.location.search);
  attributionKeys.forEach((key)=>{const value=params.get(key);if(value){sessionStorage.setItem(`bss_${key}`,value);}});

  const normalize=(value)=>(value||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const searchInput=document.querySelector("[data-team-search-input]");
  const clearButton=document.querySelector("[data-team-search-clear]");
  const teamCards=[...document.querySelectorAll("[data-team-card]")];
  const emptyState=document.querySelector("[data-team-search-empty]");

  function applyTeamSearch(){
    if(!searchInput)return;
    const query=normalize(searchInput.value);
    let visibleMembers=0;

    teamCards.forEach((card)=>{
      const teamIndex=normalize(card.dataset.teamIndex);
      const members=[...card.querySelectorAll("[data-team-member]")];
      const teamMatches=!query||teamIndex.includes(query);
      let cardMatches=0;

      members.forEach((member)=>{
        const memberMatches=teamMatches||normalize(member.dataset.searchIndex).includes(query);
        member.hidden=!memberMatches;
        if(memberMatches)cardMatches+=1;
      });

      card.hidden=cardMatches===0;
      visibleMembers+=cardMatches;
    });

    if(emptyState)emptyState.hidden=visibleMembers!==0;
  }

  if(searchInput){
    searchInput.addEventListener("input",applyTeamSearch);
    searchInput.addEventListener("search",applyTeamSearch);
  }
  if(clearButton){
    clearButton.addEventListener("click",()=>{
      searchInput.value="";
      applyTeamSearch();
      searchInput.focus();
    });
  }

  const forms=[...document.querySelectorAll("#corporate-lead-form,[data-lead-form]")];
  forms.forEach((form)=>{
    const status=form.querySelector("[data-form-status]")||document.getElementById("form-status");
    form.addEventListener("submit",async(event)=>{
      event.preventDefault();
      const endpoint=form.dataset.apiEndpoint||"";
      if(!endpoint){
        if(status)status.textContent="Quote submission is not yet connected. Please call your Big Sky sales team for assistance.";
        return;
      }

      const fd=new FormData(form);
      const businessData={
        year:fd.get("year"),make:fd.get("make"),model:fd.get("model"),part_type:fd.get("part_type"),vin:fd.get("vin")||null
      };
      const payload={
        tenant_id:null,
        sales_team_id:fd.get("sales_team_id")||null,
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
      const originalText=button?button.textContent:"Submit";
      if(button){button.disabled=true;button.textContent="Sending...";}
      if(status)status.textContent="";
      try{
        const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),keepalive:true});
        if(!response.ok)throw new Error("submission_failed");
        form.reset();
        if(status)status.textContent="Thank you. Big Sky Salvage received your request.";
      }catch(error){
        if(status)status.textContent="We could not submit the request. Please try again.";
      }finally{
        if(button){button.disabled=false;button.textContent=originalText;}
      }
    });
  });
})();
