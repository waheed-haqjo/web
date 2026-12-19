import{c as n,d as o,o as s,a as r,n as m,e as p,r as d,p as t,h as i,t as b}from"./index-DLjqIuka.js";import{C as u}from"./clock-BBYRS45N.js";/**
 * @license lucide-vue-next v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=n("BanIcon",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.9 4.9 14.2 14.2",key:"1m5liu"}]]),C=o({__name:"StatusBadge",props:{status:{}},setup(c){const e=c,a={pending:{label:"در انتظار",cls:"bg-amber-50 text-amber-600"},confirmed:{label:"تأیید شده",cls:"bg-sky-50 text-sky-600"},completed:{label:"انجام شده",cls:"bg-emerald-50 text-emerald-600"},cancelled:{label:"لغو شده",cls:"bg-red-50 text-red-500"}},l={pending:u,confirmed:t,completed:t,cancelled:x};return(g,f)=>(s(),r("span",{class:m(["inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",a[e.status].cls])},[(s(),p(d(l[e.status]),{class:"h-3.5 w-3.5"})),i(" "+b(a[e.status].label),1)],2))}});export{C as _};
