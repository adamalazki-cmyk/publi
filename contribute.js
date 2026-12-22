"use strict";
const form=document.querySelector("#contributeForm"), entries=document.querySelector("#projectEntries"),feedback=document.querySelector("#formFeedback"),draft=document.querySelector("#draftText");
const fields=[
 {key:"name",label:"Project name",placeholder:"e.g. Queens Quay",required:true,wide:true},
 {key:"location",label:"Site address / location",placeholder:"Town or site address"},
 {key:"status",label:"Status",options:["Planned","Under construction","Operational"]},
 {key:"operator",label:"Operator / developer",placeholder:"Organisation"},
 {key:"source",label:"Heat source / type",placeholder:"e.g. River water"},
 {key:"application",label:"Application",options:["District heating / heat network","Industrial / process heat","Campus / mixed-use","Other"]},
 {key:"capacity",label:"Capacity (kW)",type:"number",placeholder:"e.g. 2500",min:0,step:"any"},
 {key:"basis",label:"Capacity basis",options:["Thermal output","Electrical input","Other / not known"]},
 {key:"temp",label:"Flow temperature (°C)",type:"number",placeholder:"e.g. 75",step:"any"},
 {key:"refrigerant",label:"Refrigerant",placeholder:"e.g. Ammonia (R717)"},
 {key:"manufacturer",label:"Manufacturer",placeholder:"Manufacturer name"},
 {key:"year",label:"Commissioned / planned year",type:"number",placeholder:"e.g. 2027",min:1900,max:2200,step:1},
 {key:"photo",label:"Image / photo link",placeholder:"Photo URL or attachment description",wide:true},
 {key:"reference",label:"Project source link / reference",placeholder:"Published case study, planning reference or other evidence",wide:true}
];
let nextID=1;
function invalidateDraft(){if(!document.querySelector("#draftSection").hidden){document.querySelector("#draftSection").hidden=true;draft.value="";feedback.textContent="Details updated. Prepare or copy the contribution again."}}
form.addEventListener("input",e=>{if(e.target!==draft)invalidateDraft()});form.addEventListener("change",invalidateDraft);
function updateEntries(){const cards=[...entries.querySelectorAll(".project-entry")];cards.forEach((card,i)=>{card.querySelector("h3").textContent="Project "+(i+1);const b=card.querySelector(".remove-project");b.disabled=cards.length===1;b.setAttribute("aria-label","Remove project "+(i+1))});}
function field(f,id){
 const label=document.createElement("label");label.className="field"+(f.wide?" field-wide":"");label.textContent=f.label+(f.required?" *":"");
 const input=document.createElement(f.options?"select":"input");input.name=f.key;input.id="project-"+id+"-"+f.key;if(f.required)input.required=true;
 if(f.options){const option=document.createElement("option");option.value="";option.textContent="Not specified";input.append(option);for(const v of f.options){const o=document.createElement("option");o.value=v;o.textContent=v;input.append(o)}}
 else{input.type=f.type||"text";input.placeholder=f.placeholder||"";if(f.min!=null)input.min=f.min;if(f.max!=null)input.max=f.max;if(f.step!=null)input.step=f.step}
 label.append(input);return label;
}
function addEntry(focus=false){const id=nextID++,card=document.createElement("section");card.className="project-entry";card.setAttribute("aria-labelledby","project-title-"+id);
 const head=document.createElement("div");head.className="entry-header";const title=document.createElement("h3");title.id="project-title-"+id;const remove=document.createElement("button");remove.className="remove-project";remove.type="button";remove.textContent="Remove";remove.addEventListener("click",()=>{card.remove();updateEntries();invalidateDraft();document.querySelector("#addProject").focus()});head.append(title,remove);
 const grid=document.createElement("div");grid.className="field-grid";for(const f of fields)grid.append(field(f,id));card.append(head,grid);entries.append(card);updateEntries();if(focus)invalidateDraft();if(focus)card.querySelector("input").focus()
}
addEntry();document.querySelector("#addProject").onclick=()=>addEntry(true);
function generate(){
 if(!form.reportValidity())return null;
 const lines=["UK Heat Pump Map — project contribution","",...Array.from(entries.querySelectorAll(".project-entry")).flatMap((card,i)=>["PROJECT "+(i+1),...fields.map(f=>f.label+": "+(card.querySelector("[name='"+f.key+"']").value.trim()||"Not supplied")),""]),"SOURCES & CONSENT",form.querySelector("[name=consent]:checked").value,"Sources / evidence: "+(form.elements.sources.value.trim()||"To be provided"),"","CONTRIBUTOR","Name: "+(form.elements.contactName.value.trim()||"Not supplied"),"Email: "+(form.elements.contactEmail.value.trim()||"Not supplied"),"Organisation: "+(form.elements.organisation.value.trim()||"Not supplied"),"","Please review this contribution before publication."];
 const body=lines.join("\r\n");draft.value=body;document.querySelector("#draftSection").hidden=false;return body;
}
form.addEventListener("submit",e=>{e.preventDefault();const body=generate();if(!body)return;const url="mailto:info@ukheatpumpmap.com?subject="+encodeURIComponent("UK Heat Pump Map — project contribution")+"&body="+encodeURIComponent(body);feedback.textContent="Email draft prepared. Review and send from your email app. If it does not open or truncates your message, use Copy contribution instead.";if(url.length>5000){feedback.textContent="Your contribution is long. Use Copy contribution to avoid email-client length limits; the full draft is available below.";document.querySelector("#copyProject").focus();return}window.location.href=url;});
document.querySelector("#copyProject").addEventListener("click",async()=>{const body=generate();if(!body)return;try{await navigator.clipboard.writeText(body);feedback.textContent="Contribution copied. Paste it into an email to info@ukheatpumpmap.com."}catch{draft.focus();draft.select();feedback.textContent="Clipboard access unavailable. Select and copy the complete email draft below."}});
