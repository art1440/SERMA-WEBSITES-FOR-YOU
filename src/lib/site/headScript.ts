import { BASE_PATH } from "@/lib/asset";
import { LANG_KEY } from "@/lib/langPref";

/**
 * Runs in <head> before first paint, on every page of the main site.
 *
 * 1. `?lang=es` on any page (old links, texts, the demo) opens the same page in that language.
 * 2. A stored language choice only steers the two home pages; every other URL is taken literally.
 * 3. Old builder links to the home page (`/?fee=1500#build`) go to /pricing/, where the builder lives.
 * 4. Adds `js` to <html> so scroll reveals may start hidden. If the page scripts never arrive,
 *    the class is removed again after four seconds and everything is simply visible.
 * 5. Adds `arriving` while a link to a section loads, so the page opens there instead of flying past
 *    everything above it. Clicks within a page still glide.
 *
 * Redirects always start with exactly one slash: `/es//other.site/` without its `/es` would otherwise
 * be an address on another site.
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement,l=location;try{var b=${JSON.stringify(
  BASE_PATH,
)},p=l.pathname.slice(b.length)||"/",es=/^\\/es(\\/|$)/.test(p),q=new URLSearchParams(l.search),h=q.get("lang"),home=/^\\/(es\\/?)?$/.test(p),go=function(t){q.delete("lang");var s=q.toString();l.replace(b+t.replace(/^\\/+/,"/")+(s?"?"+s:"")+l.hash)},other=es?(p.slice(3)||"/"):"/es"+p,w=null;if(h==="en"||h==="es"){w=h;try{localStorage.setItem("${LANG_KEY}",h)}catch(e){}}else if(home){try{w=localStorage.getItem("${LANG_KEY}")}catch(e){}}if((w==="en"||w==="es")&&(w==="es")!==es){go(other);return}if(home&&(q.has("fee")||l.hash==="#build")){go((es?"/es":"")+"/pricing/");return}}catch(e){}d.classList.add("js");if(l.hash){d.classList.add("arriving");addEventListener("load",function(){setTimeout(function(){d.classList.remove("arriving")},300)})}setTimeout(function(){if(!window.__serma)d.classList.remove("js")},4000)})();`;
