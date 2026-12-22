// Use existing local project photographs; original external photographs are links only.
const photoIndex={
  "greenwich-heat-network": {"url": "/images/greenwich-centre.webp", "credit": "Matt From London", "source": "https://commons.wikimedia.org/wiki/File:Lenticular_Dazzle_Camouflage_Greenwich_Peninsula_Low_Carbon_Energy_Centre_2025-04-09.jpg", "alt": "Greenwich Peninsula energy centre and patterned flue tower, 2025", "cc": true},
  "queen-elizabeth-olympic-park-energy-centre": {"url": "/images/olympic-centre.webp", "credit": "John Lord", "source": "https://commons.wikimedia.org/wiki/File:Olympic_Park_Energy_Centre_(6867617070).jpg", "alt": "Olympic Park energy centre and chimney beside the stadium, 2012", "cc": true},
  "queens-quay-heat-network": {
    "url": "/images/queens-quay-heat-network.jpg",
    "credit": "Photo credit not recorded"
  },
  "bunhill-2-energy-centre": {
    "url": "/images/bunhill-2-energy-centre.jpg",
    "credit": "Photo credit not recorded"
  },
  "bath-road-energy-centre": {
    "url": "/images/bath-road-energy-centre.jpg",
    "credit": "Photo credit not recorded"
  },
  "seaham-garden-village-mine-water-scheme": {
    "url": "/images/seaham-garden-village-mine-water-scheme.jpg",
    "credit": "Photo credit not recorded"
  },
  "gateshead-mine-water-scheme": {
    "url": "/images/gateshead-mine-water-scheme.jpg",
    "credit": "Photo credit not recorded"
  },
  "bradford-energy-network": {
    "url": "/images/bradford-energy-network.jpg",
    "credit": "Photo credit not recorded"
  },
  "stirling-district-heat-network": {
    "url": "/images/stirling-district-heat-network.jpg",
    "credit": "Photo credit not recorded"
  },
  "brent-cross-town": {
    "url": "/images/brent-cross-town.jpg",
    "credit": "Photo credit not recorded"
  },
  "castle-park-energy-centre": {
    "url": "/images/castle-park-energy-centre.jpg",
    "credit": "Photo credit not recorded"
  },
  "clapham-park-heat-network": {
    "url": "/images/clapham-park-heat-network.jpg",
    "credit": "Photo credit not recorded"
  },
  "mersey-heat-network": {
    "url": "/images/mersey-heat-network.jpg",
    "credit": "Photo credit not recorded"
  },
  "southwark-consort": {
    "url": "/images/southwark-consort.jpg",
    "credit": "Photo credit not recorded"
  },
  "southwark-newington-estate": {
    "url": "/images/southwark-consort.jpg",
    "credit": "Photo credit not recorded"
  },
  "southwark-windham-estate": {
    "url": "/images/southwark-consort.jpg",
    "credit": "Photo credit not recorded"
  },
  "lancaster-university": {
    "url": "/images/lancaster-university.jpg",
    "credit": "Photo credit not recorded"
  },
  "queens-medical-centre-nottingham": {
    "url": "/images/queens-medical-centre-nottingham.jpg",
    "credit": "Photo credit not recorded"
  },
  "smartparc-derby": {
    "url": "/images/smartparc-derby.jpg",
    "credit": "Photo credit not recorded"
  },
  "britvic-london": {
    "url": "/images/britvic-london.jpg",
    "credit": "Photo credit not recorded"
  },
  "nestle-halifax": {
    "url": "/images/nestle-halifax.jpg",
    "credit": "Photo credit not recorded"
  },
  "hebburn-renewable-energy-centre": {
    "url": "/images/hebburn-renewable-energy-centre.jpg",
    "credit": "Photo credit not recorded"
  },
  "fenland-glasshouse": {
    "url": "/images/fenland-glasshouse.jpg",
    "credit": "Photo credit not recorded"
  },
  "hillingdon-civic-centre": {
    "url": "/images/hillingdon-civic-centre.jpg",
    "credit": "Photo credit not recorded"
  },
  "clock-house-farm": {
    "url": "/images/clock-house-farm.jpg",
    "credit": "Photo credit not recorded"
  },
  "esb-east-anglia-greenhouse-project": {
    "url": "/images/esb-east-anglia-greenhouse-project.jpg",
    "credit": "Photo credit not recorded"
  }
};
const externalPhotoLinks={
  "e-on-citigen-london": {
    "url": "https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/8505/production/_123735043_img_0707.jpg.webp",
    "credit": "View externally hosted project photograph"
  },
  "worthing-heat-network": {
    "url": "https://ichef.bbci.co.uk/ace/standard/3840/cpsprodpb/5edc/live/ed607b30-0838-11f1-a418-9d2f92813770.jpg",
    "credit": "View externally hosted project photograph"
  },
  "heineken-manchester": {
    "url": "https://www.driscollinsulation.co.uk/wp-content/uploads/2025/04/Heineken5.jpg",
    "credit": "View externally hosted project photograph"
  }
};
function projectPhoto(p){
 const item=photoIndex[p.slug],external=externalPhotoLinks[p.slug];
 if(item){
  const credit=escapePhoto(item.credit||"");
  const caption=item.cc?'<figcaption>'+escapePhoto(item.alt)+' · <a href="'+escapePhoto(item.source)+'" target="_blank" rel="noopener">'+credit+'</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a> · resized, WebP</figcaption>':credit?'<figcaption>'+(item.source?'<a href="'+escapePhoto(item.source)+'" target="_blank" rel="noopener">'+credit+'</a>':credit)+'</figcaption>':'';
  return '<figure class="project-photo"><img src="'+escapePhoto(item.url)+'" alt="'+escapePhoto(item.alt||p.name+' — project photograph')+'" loading="eager" referrerpolicy="no-referrer">'+caption+'</figure>';
 }
 if(external)return '<p class="photo-unavailable"><a target="_blank" rel="noopener" href="'+escapePhoto(external.url)+'">'+escapePhoto(external.credit)+'</a> · external link.</p>';
 return '<p class="photo-unavailable">No project photograph available.</p>';
}
function escapePhoto(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function photoFallback(container){container.querySelectorAll(".project-photo img").forEach(img=>{const fail=()=>{const fig=img.closest("figure");if(fig){const url=img.src;fig.innerHTML='<figcaption>Image unavailable. <a target="_blank" rel="noopener" href="'+url+'">Open photograph</a></figcaption>'}};img.addEventListener("error",fail,{once:true});if(img.complete&&!img.naturalWidth)fail()})}
