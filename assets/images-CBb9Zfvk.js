import{v as g}from"./index-BGDgm6x5.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],f=g("Camera",l);async function u(o,{size:s=1600,square:r=!1,quality:m=.8}={}){const e=await createImageBitmap(o,{imageOrientation:"from-image"}),c=Math.min(e.width,e.height),[a,i]=r?[c,c]:[e.width,e.height],n=Math.min(1,s/Math.max(a,i)),t=document.createElement("canvas");t.width=Math.round(a*n),t.height=Math.round(i*n);const h=t.getContext("2d");return h.fillStyle="#fff",h.fillRect(0,0,t.width,t.height),h.drawImage(e,(e.width-a)/2,(e.height-i)/2,a,i,0,0,t.width,t.height),new Promise(d=>{t.toBlob(d,"image/jpeg",m)})}export{f as C,u as s};
