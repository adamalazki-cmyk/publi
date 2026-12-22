"use strict";
const address=document.querySelector("#contactAddress"),copy=document.querySelector("#copyAddress"),status=document.querySelector("#copyStatus");
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(address.value);status.textContent="Email address copied."}catch{address.focus();address.select();status.textContent="Select and copy the address manually."}});
