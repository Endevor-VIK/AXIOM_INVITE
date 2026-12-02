var D=Object.defineProperty;var r=(e,t)=>D(e,"name",{value:t,configurable:!0});var G=new Set([502,503,504,520,521,522,523,524,525,526,530]),V=[{marker:"error 1033",reason:"cloudflare_1033"},{marker:"cloudflare tunnel error",reason:"cloudflare_1033"},{marker:"cloudflared",reason:"cloudflare_1033"},{marker:"unable to reach the origin service",reason:"cloudflare_origin_failure"},{marker:"origin dns error",reason:"cloudflare_origin_failure"}];async function v(e){if(G.has(e.status))return{shouldServeMaintenance:!0,reason:`upstream_${e.status}`,statusCode:e.status};let t=e.headers.get("content-type")||"";if(!B(t))return{shouldServeMaintenance:!1,reason:null};let a=(await e.clone().text()).toLowerCase();for(let o of V)if(a.includes(o.marker))return{shouldServeMaintenance:!0,reason:o.reason,statusCode:e.status,marker:o.marker};return{shouldServeMaintenance:!1,reason:null}}r(v,"detectUpstreamFailure");function B(e){let t=e.toLowerCase();return t.includes("text/html")||t.includes("text/plain")||t.includes("application/json")}r(B,"looksTextual");var Y="https://endevor-vik.github.io/AXIOM_INVITE",F="/reconstruction/",H=new Set(["02.02.00.v_VISUAL/02.02.00.v.01_omega_0_v0.0.png","02.02.00.v_VISUAL/02.02.00.v.02.01_omega_0_v0.1.png","02.02.00.v_VISUAL/02.02.00.v.02_omega_0_v0.0.png","02.02.00.v_VISUAL/02.02.00.v.03_omega_0_v0.0.png","02.02.00.v_VISUAL/02.02.00.v.04_omega_0_v0.0.png","02.02.00.v_VISUAL/02.02.00.v.05_omega_0_v0.0.png","02.05.00.r_README.html","03.00.v_VISUAL/03.00.v.01_VIKTOR_KNOX.png","03.00.v_VISUAL/03.00.v.02_AXS.png","03.00.v_VISUAL/03.00.v.03_LIZA.png","03.00.v_VISUAL/03.00.v.04_TOMMY.png","03.00.v_VISUAL/03.00.v.05_eva_dream_entity.png","03.00.v_VISUAL/03.00.v.06_eva_dream_entity.png","03.00.v_VISUAL/03.00.v.07_VIKTOR_KNOX.png","03.01_VIKTOR.html","05.00.v_VISUAL/05.00.v.01_NIGHTMARE_BENCHMARK_v3.7.png","05.00.v_VISUAL/05.00.v.02_SPECTR_GT_V0.png","05.00.v_VISUAL/05.00.v.03_SPECTR_GT_V1.7.png","05.00.v_VISUAL/05.00.v.04_CREATOR_FORM_V1.9.png","05.00.v_VISUAL/05.00.v.05CATALYST_V.0.png","05.999_\u03A9_CATALYST.html","07.00.d.03_AXIOM_RELINK_PROTOCOL.html","17.09_ANALYSIS_03.07.25.html","17.12_ANALYSIS_05.09.25.html","Enter.html","LEVEL_01_INIT_BOOT.html","LEVEL_02_TRANSMISSION_GATEWAY.html","LEVEL_03_ACCESS_LOGIC.html","LEVEL_04_MEMORY_ECHO.html","LEVEL_05_TRACE_OUTPUT.html","LEVEL_06_CORE_GATEWAY.html","LEVEL_07_CORE_STRUCTURE.html","LEVEL_08_INVITE_WRAP_MODULE.html","NIGHTMARE.html","README.md","bg.png","index.html"]);function f(e){try{let t=new URL(e.AX_INVITE_MODERN_URL||"");return t.protocol!=="https:"||t.port!==""||t.pathname!==F||t.search||t.hash||t.username||t.password?null:z(e)?.includes(t.origin)?t.toString():null}catch{return null}}r(f,"readModernInviteUrl");function z(e){let t=(e.AX_INVITE_ORIGIN_MODE||"production").trim();if(t==="production"){let o=y(e.AX_INVITE_PRODUCTION_ORIGIN||"");return o?[o]:null}if(t!=="staging")return null;let n=(e.AX_INVITE_STAGING_ORIGINS||"").split(",").map(o=>o.trim());if(n.length<1||n.length>2||n.some(o=>!o))return null;let a=n.map(y);return a.some(o=>!o)||new Set(a).size!==a.length?null:a}r(z,"allowedModernOrigins");function y(e){try{let t=new URL(e);return t.protocol!=="https:"||t.port!==""||t.pathname!=="/"||t.search||t.hash||t.username||t.password||!(t.hostname==="invite.axiomgates.com"||t.hostname.endsWith(".pages.dev"))?null:t.origin}catch{return null}}r(y,"parsePinnedOrigin");function A(e){return new URL("generation-2026.json",`${new URL(e).origin}/`).toString()}r(A,"modernMarkerUrl");function E(e){return JSON.stringify({entry:e,marker:A(e)}).replaceAll("<","\\u003c").replaceAll(">","\\u003e").replaceAll("&","\\u0026")}r(E,"inviteClientConfig");function w(e,t){let n=e.method.toUpperCase(),a=new URL(e.url).pathname.split("/");if(a[1]!=="invite")return null;let o;try{o=a.map(l=>j(l))}catch{return u(400,"Malformed invite path",n)}if(n!=="GET"&&n!=="HEAD")return u(405,"Method not allowed",n,{allow:"GET, HEAD"});let i=o.slice(2).join("/");if(i===""||i==="reconstruction"||i==="reconstruction/"||i==="reconstruction/index.html"||i==="generation-2026.json"){let l=f(t);return l?x(i==="generation-2026.json"?A(l):l,n):u(503,"Generation II origin is not configured",n)}if(i==="legacy"||i==="legacy/"||i==="legacy/index.html")return x(_("legacy/"),n);if(i==="legacy/fallback.html")return x(_("legacy/fallback.html"),n);if(i==="legacy/2025"||i==="legacy/2025/")return x(_(""),n);let p=i.startsWith("legacy/2025/")?i.slice(12):i;return H.has(p)?x(_(p),n):u(404,"Unknown invite path",n)}r(w,"handleInviteRequest");function j(e){let t=decodeURIComponent(e);if(t==="."||t===".."||t.includes("/")||t.includes("\\")||t.includes("\0"))throw new Error("Unsafe path segment");return t}r(j,"decodeSegment");function _(e){let t=e.split("/").map(encodeURIComponent).join("/");return`${Y}/${t}`}r(_,"archiveUrl");function x(e,t){return new Response(t==="HEAD"?null:`Temporary redirect: ${e}`,{status:307,headers:{location:e,"content-type":"text/plain; charset=utf-8","cache-control":"no-store","referrer-policy":"no-referrer","x-robots-tag":"noindex, nofollow"}})}r(x,"redirect");function u(e,t,n,a={}){return new Response(n==="HEAD"?null:t,{status:e,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store","x-robots-tag":"noindex, nofollow",...a}})}r(u,"textResponse");var h="/og/axiom-red-protocol-official-node.png",R="image/png";function I(e){try{return new URL(e).pathname===h}catch{return!1}}r(I,"isSocialImageRequest");function S(e){try{let t=new URL(e);return new URL(h,`${t.origin}/`).toString()}catch{return`https://axiomgates.com${h}`}}r(S,"socialImageUrlForRequest");var W={title:"AXIOM RED PROTOCOL | Plug Into the Core Network",description:"Plug into AXIOM RED PROTOCOL \u2014 the official node for sealed dossiers, red-tier access, live control channels, and after-dark intel running deep inside the Core Network.",siteName:"AXIOM CORE NETWORK",imageAlt:"AXIOM RED PROTOCOL social card with the AXIOM mark, official node caption, and a red eclipse-lily motif.",imageType:"image/png",imageWidth:"1731",imageHeight:"909"},K=["telegrambot","twitterbot","slackbot","discordbot","facebookexternalhit","linkedinbot","whatsapp","skypeuripreview"];function T(e,t,n){let a="01\u2591\u2592\u2593\u2588\u2580\u2584\u25A0\u25A1\u25AA\u25AB\xB7:.-=+*/\\<>[]{}|",o=n>>>0,i=[];for(let p=0;p<e;p+=1){let l="";for(let d=0;d<t;d+=1)o=Math.imul(o,1103515245)+12345&2147483647,l+=a[o%a.length];i.push(l)}return i.join(`
`)}r(T,"buildBootAscii");function q(e){let t=e>>>0,n=r(o=>{let i="";for(let p=0;p<o;p+=1)t=Math.imul(t,1103515245)+12345&2147483647,i+="0123456789ABCDEF"[t%16];return i},"hex"),a=[];for(let o=0;o<16;o+=1)a.push(n(2));return`0x${n(6)}  ${a.join(" ")}  // ${n(8)}`}r(q,"buildBootHexLine");var J=T(160,18,2046588),Q=T(160,18,7848357),Z=q(2459837),ee="051.250.045.147";function te(e=new Date){let t=e.getUTCHours().toString().padStart(2,"0"),n=e.getUTCMinutes().toString().padStart(2,"0"),a=e.getUTCSeconds().toString().padStart(2,"0");return`${t}:${n}:${a}`}r(te,"formatBootClock");function L(e,t,n){let a=(e.AX_MAINTENANCE_TITLE||"AXIOM GATE UNAVAILABLE").trim(),o=(e.AX_MAINTENANCE_MESSAGE||ae(t.reason)).trim(),i=(e.AX_STATUS_LABEL||ne(t.reason)).trim(),p=(e.AX_HOME_URL||"/").trim(),l=te(),d=oe(t.requestUrl),m=se(t.userAgent),$=ie(t.requestUrl,m),P=f(e),X=n.toUpperCase()==="HEAD"?null:pe({title:a,message:o,socialMeta:$,statusLabel:i,retryUrl:p,clock:l,path:d,modernUrl:P});return new Response(X,{status:m?200:503,headers:{"content-type":"text/html; charset=UTF-8","cache-control":m?"public, max-age=300, s-maxage=300":"no-store, no-cache, must-revalidate",...m?{}:{"retry-after":"30","x-robots-tag":"noindex, nofollow"}}})}r(L,"renderMaintenanceResponse");function ae(e){switch(e){case"forced":return"Maintenance mode is active on the public edge. Retry after CREATOR closes the hold window.";case"cloudflare_1033":return"Cloudflare could not find a healthy tunnel endpoint. Public traffic is temporarily parked on the edge fallback screen.";case"cloudflare_origin_failure":return"The edge reached Cloudflare, but the upstream origin path is unavailable. Retry after origin recovery.";default:return"The public gateway is temporarily unavailable. Retry after tunnel recovery or maintenance closeout."}}r(ae,"defaultMessage");function ne(e){switch(e){case"forced":return"MAINTENANCE MODE / EDGE HOLD";case"cloudflare_1033":return"ERROR 1033 / TUNNEL OFFLINE";case"cloudflare_origin_failure":return"ORIGIN FAILURE / EDGE FALLBACK";case"fetch_error":return"UPSTREAM UNREACHABLE / FETCH FAILED";default:return"UPSTREAM OFFLINE / RETRY LATER"}}r(ne,"defaultStatusLabel");function oe(e){try{let t=new URL(e);return`${t.pathname}${t.search}`||"/"}catch{return"/"}}r(oe,"safePath");function re(e){try{let t=new URL(e);return t.hash="",t.toString()}catch{return"https://axiomgates.com/"}}r(re,"safeAbsoluteUrl");function ie(e,t){let n=re(e),a={...W,imageUrl:S(e)},o=t?"":`
  <meta name="robots" content="noindex, nofollow">`;return`
  <link rel="canonical" href="${s(n)}">
  <meta name="description" content="${s(a.description)}">
${o}
  <meta property="og:locale" content="en_US">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${s(a.siteName)}">
  <meta property="og:title" content="${s(a.title)}">
  <meta property="og:description" content="${s(a.description)}">
  <meta property="og:url" content="${s(n)}">
  <meta property="og:image" content="${s(a.imageUrl)}">
  <meta property="og:image:url" content="${s(a.imageUrl)}">
  <meta property="og:image:secure_url" content="${s(a.imageUrl)}">
  <meta property="og:image:type" content="${s(a.imageType)}">
  <meta property="og:image:width" content="${s(a.imageWidth)}">
  <meta property="og:image:height" content="${s(a.imageHeight)}">
  <meta property="og:image:alt" content="${s(a.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${s(a.title)}">
  <meta name="twitter:description" content="${s(a.description)}">
  <meta name="twitter:image" content="${s(a.imageUrl)}">
  <meta name="twitter:image:src" content="${s(a.imageUrl)}">
  <meta name="twitter:image:alt" content="${s(a.imageAlt)}">`}r(ie,"buildSocialMeta");function se(e){let t=e.toLowerCase();return K.some(n=>t.includes(n))}r(se,"isSocialPreviewBot");function le(e){switch(e){case"ok":return"OK";case"down":return"DOWN";case"hold":return"HOLD";case"wait":return"WAIT"}}r(le,"bootStateTag");function pe(e){let t=e.modernUrl?E(e.modernUrl):"",a=[{tag:"SYS",text:"edge relay preflight",state:"ok"},{tag:"NET",text:e.title,state:"down"},{tag:"OPS",text:e.statusLabel,state:"hold"},{tag:"UI",text:"axs engine render sync",state:"wait"},{tag:"BIF",text:"bif autonomous shield mesh",state:"ok"}].map((o,i)=>`
          <div class="ax-boot-line" data-state="${o.state}" style="--delay:${(.2+i*.12).toFixed(2)}s">
            <span class="ax-boot-pfx" aria-hidden="true">&gt;</span>
            <span class="ax-boot-tag">[${c(o.tag)}]</span>
            <span class="ax-boot-text">${c(o.text)}</span>
            <span class="ax-boot-ok" data-state="${o.state}">[${le(o.state)}]</span>
          </div>`).join("");return`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
${e.socialMeta}
  <meta http-equiv="refresh" content="30">
  <title>${c(e.title)}</title>
  <style>
    :root{
      --ax-red:#ff2034;
      --ax-font-mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace;
      --ax-panel-scale:1;
      --ax-safe-top:max(12px, env(safe-area-inset-top));
      --ax-safe-right:max(12px, env(safe-area-inset-right));
      --ax-safe-bottom:max(12px, env(safe-area-inset-bottom));
      --ax-safe-left:max(12px, env(safe-area-inset-left));
    }
    *{box-sizing:border-box}
    html,body{
      margin:0;width:100%;height:100%;
      overflow:hidden;overflow:clip;overscroll-behavior:none;background:#090608;
    }
    body.ax-boot{
      position:fixed;
      inset:0;
      min-height:100vh;
      min-height:100dvh;
      padding:var(--ax-safe-top) var(--ax-safe-right) var(--ax-safe-bottom) var(--ax-safe-left);
      background:
        radial-gradient(900px 420px at 65% 110%, rgba(255,32,52,.10), transparent 60%),
        radial-gradient(1100px 520px at 20% -10%, rgba(255,255,255,.06), transparent 60%),
        linear-gradient(145deg, #0b070a 0%, #130a0e 56%, #090608 100%);
      color:#ffe9ec;
      font:500 12px/1.6 var(--ax-font-mono);
      letter-spacing:.12em;
      text-transform:uppercase;
      overflow:hidden;
      overflow:clip;
      isolation:isolate;
      -webkit-text-size-adjust:100%;
      touch-action:manipulation;
    }

    .ax-boot__ascii{
      position:absolute;top:0;bottom:0;width:148px;margin:0;z-index:1;
      font:400 10px/1.5 var(--ax-font-mono);
      letter-spacing:.06em;color:rgba(255,140,150,.16);
      white-space:pre;overflow:hidden;pointer-events:none;user-select:none;-webkit-user-select:none;
      mask-image:linear-gradient(180deg, transparent 0, #000 16%, #000 84%, transparent 100%);
      -webkit-mask-image:linear-gradient(180deg, transparent 0, #000 16%, #000 84%, transparent 100%);
      opacity:0;
      animation: ax-boot-ascii-in .9s 1s ease forwards, ax-boot-ascii-drift 26s linear infinite;
    }
    .ax-boot__ascii--left{ left:clamp(20px, 5vw, 72px); }
    .ax-boot__ascii--right{ right:clamp(20px, 5vw, 72px); text-align:right; animation-delay:1.12s, 0s; animation-direction:normal, reverse; }
    @keyframes ax-boot-ascii-in{ to{ opacity:1; } }
    @keyframes ax-boot-ascii-drift{ from{ transform:translateY(0); } to{ transform:translateY(-26px); } }

    .ax-boot__hud{
      position:absolute;inset:0;z-index:3;pointer-events:none;
      font:500 10px/1 var(--ax-font-mono);letter-spacing:.26em;text-transform:uppercase;
    }
    .ax-boot__hud-item{position:absolute;color:rgba(170,138,142,.7);opacity:0;animation:ax-boot-hud-in .6s .85s cubic-bezier(.2,.8,.2,1) forwards;}
    .ax-boot__hud--tl{ top:clamp(24px,4vh,42px); left:clamp(64px,6vw,100px); }
    .ax-boot__hud--tr{ top:clamp(24px,4vh,42px); right:clamp(64px,6vw,100px); color:rgba(255,85,99,.78); }
    .ax-boot__hud--bl{ bottom:clamp(24px,4vh,42px); left:clamp(64px,6vw,100px); color:rgba(190,150,156,.6); }
    .ax-boot__hud--br{ bottom:clamp(24px,4vh,42px); right:clamp(64px,6vw,100px); color:rgba(190,150,156,.6); font-variant-numeric:tabular-nums; }
    .ax-boot__hud--bc{
      bottom:clamp(24px,4vh,42px);left:50%;transform:translateX(-50%);
      max-width:min(56vw, 720px);white-space:nowrap;overflow:hidden;
      color:rgba(150,120,126,.46);letter-spacing:.16em;animation-name: ax-boot-hud-fade;
      mask-image:linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%);
      -webkit-mask-image:linear-gradient(90deg, transparent 0, #000 12%, #000 88%, transparent 100%);
    }
    .ax-boot__hud-hex{ font-size:9px; letter-spacing:.14em; }
    @keyframes ax-boot-hud-in{ from{opacity:0;transform:translateY(-3px)} to{opacity:1;transform:none} }
    @keyframes ax-boot-hud-fade{ to{opacity:1} }

    .ax-boot__grid{
      position:absolute;inset:0;z-index:0;pointer-events:none;
      background:
        linear-gradient(rgba(255,32,52,.075) 1px, transparent 1px) 0 0/100% 60px,
        linear-gradient(90deg, rgba(255,32,52,.06) 1px, transparent 1px) 0 0/60px 100%;
      mask-image:radial-gradient(88% 82% at 50% 44%, #000 0, #000 30%, transparent 96%);
      -webkit-mask-image:radial-gradient(88% 82% at 50% 44%, #000 0, #000 30%, transparent 96%);
      opacity:0;animation: ax-boot-grid-in 1.1s .3s cubic-bezier(.2,.8,.2,1) forwards;
    }
    @keyframes ax-boot-grid-in{ to{ opacity:1; } }

    .ax-boot__sweep{
      position:absolute;left:0;right:0;top:0;height:42%;z-index:1;pointer-events:none;
      background:linear-gradient(180deg, transparent 0%, rgba(255,40,60,.045) 45%, rgba(255,120,130,.06) 50%, rgba(255,40,60,.045) 55%, transparent 100%);
      mix-blend-mode:screen;opacity:0;animation: ax-boot-sweep 9.5s 1s linear infinite;
    }
    @keyframes ax-boot-sweep{
      0%{ transform:translateY(-120%); opacity:0; }
      14%{ opacity:.7; } 86%{ opacity:.7; }
      100%{ transform:translateY(240%); opacity:0; }
    }

    .ax-boot__ambient{
      position:absolute;inset:-12%;z-index:0;pointer-events:none;
      background: radial-gradient(44% 38% at 50% 52%, rgba(255,32,52,.11), transparent 70%);
      filter: blur(10px);animation: ax-boot-ambient 17s ease-in-out infinite;
    }
    @keyframes ax-boot-ambient{ 0%,100%{ transform:scale(1); opacity:.8; } 50%{ transform:scale(1.05); opacity:1; } }

    .ax-boot__vignette{
      position:absolute;inset:0;z-index:1;pointer-events:none;
      background: radial-gradient(122% 96% at 50% 50%, transparent 50%, rgba(4,2,4,.74) 100%);
    }

    .ax-boot__vcorner{
      position:absolute;width:36px;height:36px;z-index:3;pointer-events:none;
      border:2px solid rgba(255,32,52,.5);filter:drop-shadow(0 0 7px rgba(255,32,52,.3));
      opacity:0;animation: ax-boot-vcorner-in .6s cubic-bezier(.2,.8,.2,1) forwards;
    }
    .ax-boot__vcorner--tl{ top:22px; left:22px; border-right:none; border-bottom:none; animation-delay:.3s; }
    .ax-boot__vcorner--tr{ top:22px; right:22px; border-left:none; border-bottom:none; animation-delay:.4s; }
    .ax-boot__vcorner--bl{ bottom:22px; left:22px; border-right:none; border-top:none; animation-delay:.5s; }
    .ax-boot__vcorner--br{ bottom:22px; right:22px; border-left:none; border-top:none; animation-delay:.6s; }
    @keyframes ax-boot-vcorner-in{ from{opacity:0; transform:scale(.6)} to{opacity:.9; transform:none} }

    .ax-boot__panel{
      position:absolute;left:50%;top:50%;z-index:2;inline-size:100%;max-inline-size:720px;
      display:grid;place-items:center;will-change:transform;
      transform:translate(-50%, -50%) scale(var(--ax-panel-scale));transform-origin:center center;
    }
    .ax-boot__ring{
      position:absolute;inset:-14px;z-index:-1;border:1px solid rgba(255,32,52,.16);border-radius:6px;
      pointer-events:none;opacity:0;animation: ax-boot-ring-in .7s .2s ease forwards;
    }
    .ax-boot__ring::before,.ax-boot__ring::after{content:"";position:absolute;width:14px;height:14px;border:1.5px solid rgba(255,32,52,.46);}
    .ax-boot__ring::before{ top:-1px; left:-1px; border-right:none; border-bottom:none; }
    .ax-boot__ring::after{ bottom:-1px; right:-1px; border-left:none; border-top:none; }
    @keyframes ax-boot-ring-in{ to{ opacity:1; } }

    .ax-boot__frame{
      width:min(100%, 720px);padding:28px 28px 22px;border-radius:3px;position:relative;z-index:2;
      background:
        linear-gradient(180deg, rgba(20,12,14,.90), rgba(11,9,12,.96)),
        radial-gradient(120% 80% at 50% 0%, rgba(255,32,52,.08), transparent 60%);
      border:1px solid rgba(255,32,52,.22);
      box-shadow:0 0 0 1px rgba(255,32,52,.06) inset, 0 18px 52px rgba(0,0,0,.5);
    }
    .ax-boot__corner{
      position:absolute;width:18px;height:18px;border:1.5px solid var(--ax-red);
      filter:drop-shadow(0 0 6px rgba(255,32,52,.4));opacity:0;
      animation:ax-boot-corner .5s cubic-bezier(.2,.8,.2,1) forwards;pointer-events:none;z-index:4;
    }
    .ax-boot__corner--tl{top:-1px;left:-1px;border-right:none;border-bottom:none;animation-delay:.18s}
    .ax-boot__corner--tr{top:-1px;right:-1px;border-left:none;border-bottom:none;animation-delay:.26s}
    .ax-boot__corner--bl{bottom:-1px;left:-1px;border-right:none;border-top:none;animation-delay:.34s}
    .ax-boot__corner--br{bottom:-1px;right:-1px;border-left:none;border-top:none;animation-delay:.42s}
    @keyframes ax-boot-corner{from{opacity:0;transform:scale(.62)}to{opacity:.92;transform:none}}
    .ax-boot__frame::after{
      content:"";position:absolute;inset:6px;border-radius:2px;opacity:0;mix-blend-mode:screen;pointer-events:none;
      background:
        repeating-linear-gradient(0deg, rgba(255,255,255,.08) 0 1px, transparent 1px 4px),
        linear-gradient(90deg, rgba(255,32,52,.22), transparent 55%);
      animation: ax-boot-glitch 9s steps(1) infinite;
    }
    @keyframes ax-boot-glitch{ 0%, 93%, 100%{ opacity:0; } 95%{ opacity:.1; } 97%{ opacity:0; } }

    .ax-boot__title{ display:flex; flex-direction:column; gap:6px; margin-bottom:12px; }
    .ax-boot__brand{ font:700 22px/1 var(--ax-font-mono); letter-spacing:.28em; color:#fff1f2; }
    .ax-boot__state{ font:600 11px/1.6 var(--ax-font-mono); color:#ffb0b8; opacity:.9; }

    .ax-boot__meta{ display:flex; flex-wrap:wrap; gap:12px 18px; margin-bottom:16px; font-size:11px; color:#ffd6db; opacity:.78; }

    .ax-boot__terminal{ position:relative; margin-bottom:16px; border:1px solid rgba(255,32,52,.16); background:rgba(13,14,18,.5); }
    .ax-boot__terminal::before,.ax-boot__terminal::after{content:"";position:absolute;width:11px;height:11px;border:1.5px solid rgba(255,32,52,.7);pointer-events:none;}
    .ax-boot__terminal::before{top:-1px;left:-1px;border-right:none;border-bottom:none}
    .ax-boot__terminal::after{bottom:-1px;right:-1px;border-left:none;border-top:none}
    .ax-boot__term-head{
      display:flex;justify-content:space-between;align-items:center;padding:7px 12px;
      border-bottom:1px solid rgba(255,32,52,.14);font-size:10px;letter-spacing:.26em;text-transform:uppercase;color:#9a8a8e;
    }
    .ax-boot__term-id{ color:#ff5563; display:inline-flex; align-items:center; gap:8px; }
    .ax-boot__term-id::before{ content:""; width:7px; height:7px; background:var(--ax-red); box-shadow:0 0 8px rgba(255,32,52,.8); }
    .ax-boot__term-pid{ color:#7c6a70; }
    .ax-boot__lines{ display:grid; gap:7px; padding:13px 14px 14px; }

    .ax-boot-line{
      display:flex;align-items:center;gap:10px;white-space:nowrap;min-width:0;opacity:0;transform:translateY(6px);
      animation: ax-boot-line .7s ease forwards;animation-delay: var(--delay, 0s);
    }
    .ax-boot-line[data-state="down"] .ax-boot-text,
    .ax-boot-line[data-state="hold"] .ax-boot-text{ color:#ffd2d8; opacity:.96; }
    .ax-boot-pfx{ color:var(--ax-red); flex:none; opacity:.82; }
    .ax-boot-tag{ color:#ff8a96; font-weight:700; flex:none; letter-spacing:.06em; }
    .ax-boot-text{ color:#e9dfe2; opacity:.88; flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; }
    .ax-boot-ok{ font-weight:700; letter-spacing:.16em; flex:none; }
    .ax-boot-ok[data-state="ok"]{ color:#7be08a; text-shadow:0 0 6px rgba(123,224,138,.4); }
    .ax-boot-ok[data-state="down"]{ color:#ff5563; text-shadow:0 0 8px rgba(255,32,52,.42); }
    .ax-boot-ok[data-state="hold"]{ color:#ffae6b; }
    .ax-boot-ok[data-state="wait"]{ color:#ffd58e; }

    .ax-boot__msg{
      margin:0 0 16px;font:500 11px/1.7 var(--ax-font-mono);letter-spacing:.06em;text-transform:none;
      color:#ffd6db;opacity:.84;max-width:64ch;
    }

    .ax-boot__progress{ display:grid; gap:9px; margin-bottom:16px; }
    .ax-boot__progress-meta{ display:flex; align-items:baseline; justify-content:space-between; gap:14px; }
    .ax-boot__progress-label{ font-size:10px; letter-spacing:.24em; text-transform:uppercase; color:#b89097; opacity:.88; }
    .ax-boot__progress-pct{ font:600 17px/1 var(--ax-font-mono); letter-spacing:.04em; color:#ff5563; text-shadow:0 0 12px rgba(255,32,52,.28); font-variant-numeric:tabular-nums; }
    .ax-boot__progress-pct small{ font-size:11px; color:#7c6a70; margin-left:3px; letter-spacing:0; }
    .ax-boot__progress-bar{ height:10px; background: rgba(255,32,52,.05); border:1px solid rgba(255,32,52,.28); border-radius:2px; position:relative; overflow:hidden; }
    .ax-boot__progress-fill{
      position:absolute;left:0;top:0;bottom:0;right:0;transform-origin:left;transform:scaleX(.86);
      background: linear-gradient(90deg, rgba(177,15,30,.9), var(--ax-red));box-shadow: 0 0 14px rgba(255,32,52,.22);
      animation: ax-boot-held-pulse 3.2s ease-in-out infinite;
    }
    @keyframes ax-boot-held-pulse{ 0%,100%{ opacity:.86; } 50%{ opacity:1; } }

    /* ---- buggy progress: fault / glitch state (JS-driven, see boot script) ---- */
    .ax-boot__progress[data-phase="error"] .ax-boot__progress-fill{
      background: linear-gradient(90deg, rgba(255,90,104,.95), var(--ax-red) 58%, rgba(255,206,92,.9));
      animation: ax-boot-fill-fault .16s steps(2) infinite;
    }
    @keyframes ax-boot-fill-fault{
      0%{ filter:brightness(1.5) saturate(1.25); opacity:1; }
      50%{ filter:brightness(.55) saturate(.7); opacity:.7; }
    }
    .ax-boot__progress[data-phase="error"] .ax-boot__progress-bar{
      border-color: rgba(255,32,52,.72);
      box-shadow: 0 0 16px rgba(255,32,52,.4), inset 0 0 0 1px rgba(255,32,52,.34);
      animation: ax-boot-bar-shake .12s steps(2) infinite;
    }
    @keyframes ax-boot-bar-shake{ 50%{ transform: translateX(1px); } }
    .ax-boot__progress[data-phase="error"] .ax-boot__progress-pct{
      color: var(--ax-red);
      text-shadow: 0 0 12px rgba(255,32,52,.6), 2px 0 rgba(255,206,92,.45), -2px 0 rgba(90,150,255,.4);
      animation: ax-boot-pct-fault .1s steps(2) infinite;
    }
    .ax-boot__progress[data-phase="error"] .ax-boot__progress-pct small{ display:none; }
    @keyframes ax-boot-pct-fault{ 50%{ transform: translateX(-1px) skewX(-5deg); opacity:.82; } }
    .ax-boot__progress[data-phase="error"] .ax-boot__progress-label{ color:#ff6470; opacity:1; }

    .ax-boot__actions{ display:flex; flex-wrap:wrap; align-items:center; gap:14px; margin-bottom:16px; }
    .ax-boot__btn{
      display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 18px;text-decoration:none;
      font:700 11px/1 var(--ax-font-mono);letter-spacing:.22em;text-transform:uppercase;color:#ffe9ec;
      border:1px solid rgba(255,32,52,.55);border-radius:2px;
      background:linear-gradient(180deg, rgba(255,32,52,.20), rgba(255,32,52,.06));
      box-shadow:0 0 0 1px rgba(255,32,52,.08) inset, 0 0 18px rgba(255,32,52,.16);
      transition:background .2s ease, box-shadow .2s ease;
    }
    .ax-boot__btn:hover{ background:linear-gradient(180deg, rgba(255,32,52,.30), rgba(255,32,52,.10)); box-shadow:0 0 0 1px rgba(255,32,52,.14) inset, 0 0 26px rgba(255,32,52,.26); }
    .ax-boot__btn[hidden]{ display:none; }
    .ax-boot__hint{ font-size:10px; letter-spacing:.18em; color:#b89097; opacity:.72; }
    .ax-boot__invite-status{ margin:0 0 16px;font-size:10px;line-height:1.6;letter-spacing:.12em;color:#ffb0b8; }

    .ax-boot__footer{ display:flex; align-items:center; gap:12px; font-size:10px; color:#ffd1d7; opacity:.78; }
    .ax-boot__cursor{ width:10px; height:12px; background: linear-gradient(180deg, #ffe9ec, #ff8591); box-shadow: 0 0 10px rgba(255,32,52,.45); animation: ax-boot-caret .8s steps(1) infinite; }
    @keyframes ax-boot-caret{ 50%{ opacity:.1; } }

    .ax-boot__noise{
      position:absolute;inset:0;opacity:.18;mix-blend-mode:soft-light;animation: ax-boot-noise 2.4s steps(2) infinite;
      background-image:
        repeating-linear-gradient(90deg, rgba(255,255,255,.02) 0 1px, transparent 1px 3px),
        repeating-linear-gradient(180deg, rgba(255,255,255,.018) 0 1px, transparent 1px 2px);
    }
    @keyframes ax-boot-noise{ 50%{ opacity:.26; } }
    .ax-boot__scanlines{
      position:absolute;inset:0;opacity:.12;mix-blend-mode:soft-light;animation: ax-boot-scan 7s linear infinite;
      background: repeating-linear-gradient(180deg, rgba(255,255,255,.08) 0 1px, transparent 1px 4px);
    }
    @keyframes ax-boot-scan{ to{ background-position-y: 100%; } }
    @keyframes ax-boot-line{ to{ opacity:.95; transform: translateY(0); } }

    @media (max-width: 720px){ .ax-boot__ascii{ display:none; } }
    @media (max-height: 760px){
      .ax-boot__frame{ padding:24px 22px 18px; }
      .ax-boot__title{ gap:5px; margin-bottom:10px; }
      .ax-boot__meta{ gap:10px 14px; margin-bottom:12px; font-size:10px; }
      .ax-boot__terminal,.ax-boot__msg,.ax-boot__progress,.ax-boot__actions{ margin-bottom:12px; }
      .ax-boot__hud--bl,.ax-boot__hud--bc,.ax-boot__hud--br{ display:none; }
      .ax-boot__vcorner{ display:none; }
    }
    @media (max-height: 680px){
      .ax-boot__brand{ font-size:18px; letter-spacing:.22em; }
      .ax-boot__state{ font-size:10px; }
      .ax-boot__term-head{ flex-wrap:wrap; gap:6px 12px; }
      .ax-boot__term-pid{ flex:1 1 100%; }
      .ax-boot__lines{ gap:6px; padding:11px 12px 12px; }
      .ax-boot-line{ gap:8px; }
      .ax-boot__msg{ font-size:10px; line-height:1.65; }
    }
    @media (max-width: 560px){
      .ax-boot__frame{ padding:22px 18px 18px; }
      .ax-boot__brand{ font-size: 18px; letter-spacing:.22em; }
      .ax-boot__hud{ font-size:9px; letter-spacing:.18em; }
      .ax-boot__hud--tl,.ax-boot__hud--tr{ top:18px; }
      .ax-boot__hud--tl{ left:18px; } .ax-boot__hud--tr{ right:18px; }
      .ax-boot__hud--bl{ left:18px; bottom:18px; } .ax-boot__hud--br{ right:18px; bottom:18px; }
      .ax-boot__hud--bc,.ax-boot__vcorner{ display:none; }
      .ax-boot__meta{ display:grid; gap:8px; }
      .ax-boot__term-head{ flex-wrap:wrap; gap:6px 12px; }
      .ax-boot__term-pid{ flex:1 1 100%; }
      .ax-boot__progress-meta{ gap:10px; }
      .ax-boot__actions{ align-items:stretch; gap:10px; }
      .ax-boot__btn{ justify-content:center; width:100%; }
      .ax-boot__hint{ width:100%; line-height:1.6; }
      .ax-boot__footer{ flex-wrap:wrap; gap:8px; }
    }
    @media (prefers-reduced-motion: reduce){
      .ax-boot *{ animation: none !important; transition: none !important; }
      .ax-boot__ascii,.ax-boot__grid,.ax-boot__ambient,.ax-boot__ring,.ax-boot__hud-item,.ax-boot__corner,.ax-boot__vcorner,.ax-boot-line{ opacity:1 !important; transform:none !important; }
    }
  </style>
</head>
<body class="ax-boot">
  <div class="ax-boot__grid" aria-hidden="true"></div>
  <div class="ax-boot__ambient" aria-hidden="true"></div>
  <div class="ax-boot__sweep" aria-hidden="true"></div>
  <div class="ax-boot__noise" aria-hidden="true"></div>
  <pre class="ax-boot__ascii ax-boot__ascii--left" aria-hidden="true">${c(J)}</pre>
  <pre class="ax-boot__ascii ax-boot__ascii--right" aria-hidden="true">${c(Q)}</pre>
  <div class="ax-boot__vignette" aria-hidden="true"></div>
  <span class="ax-boot__vcorner ax-boot__vcorner--tl" aria-hidden="true"></span>
  <span class="ax-boot__vcorner ax-boot__vcorner--tr" aria-hidden="true"></span>
  <span class="ax-boot__vcorner ax-boot__vcorner--bl" aria-hidden="true"></span>
  <span class="ax-boot__vcorner ax-boot__vcorner--br" aria-hidden="true"></span>
  <div class="ax-boot__hud" aria-hidden="true">
    <span class="ax-boot__hud-item ax-boot__hud--tl">axiom // edge fallback</span>
    <span class="ax-boot__hud-item ax-boot__hud--tr">public domain :: secure hold</span>
    <span class="ax-boot__hud-item ax-boot__hud--bl">uplink :: ${c(ee)}</span>
    <span class="ax-boot__hud-item ax-boot__hud--bc ax-boot__hud-hex">${c(Z)}</span>
    <span class="ax-boot__hud-item ax-boot__hud--br" id="ax-ts">ts :: ${c(e.clock)} utc</span>
  </div>
  <main class="ax-boot__panel">
    <span class="ax-boot__ring" aria-hidden="true"></span>
    <section class="ax-boot__frame">
      <span class="ax-boot__corner ax-boot__corner--tl" aria-hidden="true"></span>
      <span class="ax-boot__corner ax-boot__corner--tr" aria-hidden="true"></span>
      <span class="ax-boot__corner ax-boot__corner--bl" aria-hidden="true"></span>
      <span class="ax-boot__corner ax-boot__corner--br" aria-hidden="true"></span>
      <header class="ax-boot__title">
        <span class="ax-boot__brand">AXIOM.EXE</span>
        <span class="ax-boot__state">public gateway maintenance relay</span>
      </header>
      <div class="ax-boot__meta">
        <span>build: cloudflare-worker</span>
        <span>node: edge-fallback</span>
        <span>mode: red protocol</span>
        <span>path: ${c(e.path)}</span>
      </div>
      <div class="ax-boot__terminal">
        <div class="ax-boot__term-head">
          <span class="ax-boot__term-id">core.handshake</span>
          <span class="ax-boot__term-pid">pid 0x1033 :: edge intercept</span>
        </div>
        <div class="ax-boot__lines">${a}
        </div>
      </div>
      <p class="ax-boot__msg">${c(e.message)}</p>
      <div class="ax-boot__progress" id="ax-prog">
        <div class="ax-boot__progress-meta">
          <span class="ax-boot__progress-label" id="ax-prog-label">sync / public gateway</span>
          <span class="ax-boot__progress-pct"><span id="ax-prog-num">86</span><small>%</small></span>
        </div>
        <span class="ax-boot__progress-bar"><span class="ax-boot__progress-fill" id="ax-prog-fill"></span></span>
      </div>
      <div class="ax-boot__actions">
        <a class="ax-boot__btn" href="${s(e.retryUrl)}">retry / reload</a>
        ${e.modernUrl?`<a class="ax-boot__btn" id="ax-invite-direct" href="${s(e.modernUrl)}" rel="noopener noreferrer" referrerpolicy="no-referrer">generation ii / direct</a>
        <a class="ax-boot__btn" id="ax-invite-verified" href="${s(e.modernUrl)}" rel="noopener noreferrer" referrerpolicy="no-referrer" hidden>generation ii / verified</a>`:""}
        <span class="ax-boot__hint">wait for tunnel recovery or maintenance closeout</span>
      </div>
      ${e.modernUrl?'<p class="ax-boot__invite-status" id="ax-invite-status" role="status">Generation II node: manual link available; marker verification pending.</p>':""}
      <footer class="ax-boot__footer">
        <span>access gate parked on edge fallback</span>
        <span class="ax-boot__cursor" aria-hidden="true"></span>
      </footer>
    </section>
  </main>
  <div class="ax-boot__scanlines" aria-hidden="true"></div>
  <script>
    (function(){
      var root=document.documentElement;
      var panel=document.querySelector(".ax-boot__panel");
      if(!panel)return;
      function viewport(){
        var vv=window.visualViewport;
        return {
          width:(vv&&vv.width)||window.innerWidth||root.clientWidth||0,
          height:(vv&&vv.height)||window.innerHeight||root.clientHeight||0
        };
      }
      function bounds(){
        var scale=parseFloat(getComputedStyle(root).getPropertyValue("--ax-panel-scale"))||1;
        var panelRect=panel.getBoundingClientRect();
        var ring=panel.querySelector(".ax-boot__ring");
        var ringRect=ring?ring.getBoundingClientRect():panelRect;
        var left=Math.min(panelRect.left, ringRect.left);
        var top=Math.min(panelRect.top, ringRect.top);
        var right=Math.max(panelRect.right, ringRect.right);
        var bottom=Math.max(panelRect.bottom, ringRect.bottom);
        return { width:(right-left)/scale, height:(bottom-top)/scale };
      }
      function fit(){
        var vp=viewport();
        var base=bounds();
        var gutterX=vp.width<=480?10:18;
        var gutterY=vp.height<=760?8:18;
        var next=Math.min(1, (vp.width-gutterX*2)/base.width, (vp.height-gutterY*2)/base.height);
        if(!isFinite(next)||next<=0)next=1;
        root.style.setProperty("--ax-panel-scale", next.toFixed(4));
      }
      fit();
      window.addEventListener("resize", fit, { passive:true });
      window.addEventListener("orientationchange", fit, { passive:true });
      if(window.visualViewport){ window.visualViewport.addEventListener("resize", fit, { passive:true }); }
    })();
    (function(){
      var el=document.getElementById("ax-ts");
      if(!el)return;
      function pad(n){return (n<10?"0":"")+n}
      function tick(){var d=new Date();el.textContent="ts :: "+pad(d.getUTCHours())+":"+pad(d.getUTCMinutes())+":"+pad(d.getUTCSeconds())+" utc"}
      tick();setInterval(tick,1000);
    })();
    (function(){
      // Buggy sync meter: climbs the scale like the original boot screen, glitches
      // at the ceiling, faults, then resets and loops \u2014 the handshake never lands.
      var prog=document.getElementById("ax-prog");
      var fill=document.getElementById("ax-prog-fill");
      var num=document.getElementById("ax-prog-num");
      var label=document.getElementById("ax-prog-label");
      if(!prog||!fill||!num||!("requestAnimationFrame" in window))return;
      if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;

      var CLIMB=3400,STALL=720,ERR=840,COLLAPSE=380,GAP=280;
      var CYCLE=CLIMB+STALL+ERR+COLLAPSE+GAP;
      var labelOk=label?label.textContent:"";
      var labelErr="fault :: handshake reset";
      var glitch=["ERR","ER%","--","#x","FF","E33","BUS","//"];
      var start=4,peak=88,phase="";

      function easeOut(t){return 1-Math.pow(1-t,2.4)}
      function easeIn(t){return t*t}
      function setBar(p){var v=p<0?0:(p>100?100:p);fill.style.transform="scaleX("+(v/100).toFixed(4)+")"}
      function setPhase(p){
        if(p===phase)return;phase=p;
        if(p==="error"){prog.setAttribute("data-phase","error");if(label)label.textContent=labelErr;}
        else{prog.removeAttribute("data-phase");if(label)label.textContent=labelOk;}
      }
      function reseed(){start=3+((Math.random()*4)|0);peak=84+((Math.random()*9)|0);}

      var t0=performance.now();reseed();
      function frame(now){
        var t=now-t0;
        if(t>=CYCLE){t0=now;t=0;reseed();}
        if(t<CLIMB){
          setPhase("climb");
          var p=start+(peak-start)*easeOut(t/CLIMB);
          setBar(p);num.textContent=Math.round(p);
        }else if(t<CLIMB+STALL){
          setPhase("stall");
          var j=Math.sin(t*0.045)*0.9;
          setBar(peak+j*0.25);num.textContent=Math.round(peak+j);
        }else if(t<CLIMB+STALL+ERR){
          setPhase("error");
          num.textContent=(((now/80)|0)%2===0)?glitch[((now/150)|0)%glitch.length]:Math.round(peak);
        }else if(t<CLIMB+STALL+ERR+COLLAPSE){
          setPhase("collapse");
          var c=easeIn((t-CLIMB-STALL-ERR)/COLLAPSE);
          var p2=peak+(start-peak)*c;
          setBar(p2);num.textContent=Math.round(p2);
        }else{
          setPhase("gap");setBar(start);num.textContent=start;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    })();
    (function(){
      var config=${t||"null"};
      if(!config)return;
      var direct=document.getElementById("ax-invite-direct");
      var verifiedLink=document.getElementById("ax-invite-verified");
      var status=document.getElementById("ax-invite-status");
      if(!direct||!verifiedLink||!status)return;
      var media=window.matchMedia("(prefers-reduced-motion: reduce)");
      var verified=false;
      var delayComplete=media.matches;
      var timer;
      function render(){
        if(!verified||!delayComplete)return;
        verifiedLink.hidden=false;
        status.textContent="Generation II marker verified. Open the node when ready.";
      }
      function fail(){
        verified=false;
        if(timer)clearTimeout(timer);
        verifiedLink.hidden=true;
        status.textContent="Generation II node could not be verified. The direct link remains available.";
      }
      if(!delayComplete){
        timer=window.setTimeout(function(){delayComplete=true;render()},6000);
      }
      media.addEventListener("change",function(event){
        if(!event.matches)return;
        if(timer)clearTimeout(timer);
        delayComplete=true;
        render();
      });
      fetch(config.marker,{
        cache:"no-store",credentials:"omit",redirect:"error",mode:"cors",
        signal:AbortSignal.timeout(4500)
      }).then(function(response){
        if(!response.ok)throw new Error("Marker unavailable");
        return response.json();
      }).then(function(marker){
        if(!marker||marker.schema!==1||marker.generation!=="2026"||marker.edition!=="RECONSTRUCTION"||marker.entry!=="reconstruction/")throw new Error("Unexpected marker");
        verified=true;
        render();
      }).catch(fail);
    })();
  <\/script>
</body>
</html>`}r(pe,"buildHtml");function c(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}r(c,"escapeHtml");function s(e){return c(e)}r(s,"escapeAttribute");var C="/.well-known/security.txt",ce="mailto:security@axiomgates.com",de=`https://axiomgates.com${C}`,ge="en, ru",xe=365,me=1440*60*1e3;function U(e){try{return new URL(e).pathname===C}catch{return!1}}r(U,"isSecurityTxtRequest");function k(e){return{contact:e.AX_SECURITY_CONTACT,canonical:e.AX_SECURITY_CANONICAL,policyUrl:e.AX_SECURITY_POLICY_URL,preferredLanguages:e.AX_SECURITY_PREFERRED_LANGUAGES}}r(k,"buildSecurityTxtConfig");function _e(e={},t=new Date){let n=b(e.contact)||ce,a=b(e.canonical)||de,o=b(e.preferredLanguages)||ge,i=e.expiresDays&&e.expiresDays>0?e.expiresDays:xe,p=new Date(t.getTime()+i*me).toISOString(),l=["# AXIOM RED PROTOCOL \u2014 responsible disclosure","# https://axiomgates.com",`Contact: ${n}`,`Expires: ${p}`,`Preferred-Languages: ${o}`,`Canonical: ${a}`],d=b(e.policyUrl);return d&&l.push(`Policy: ${d}`),`${l.join(`
`)}
`}r(_e,"renderSecurityTxt");function O(e,t,n=new Date){let a=t.toUpperCase()==="HEAD"?null:_e(e,n);return new Response(a,{status:200,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"public, max-age=3600, s-maxage=3600"}})}r(O,"renderSecurityTxtResponse");function b(e){return(e||"").replace(/[\r\n]+/g," ").trim()}r(b,"cleanField");function M(e,t){if(t.AX_INVITE_ORIGIN_MODE!=="staging"||t.AX_SYNTHETIC_UPSTREAM!=="on"||t.AX_UPSTREAM_ORIGIN!=="https://synthetic.invalid")return{kind:"misconfigured"};let n=new URL(e.url),a=e.method.toUpperCase();if(a!=="GET"&&a!=="HEAD")return g(405,"Synthetic method not allowed",a);if(n.pathname==="/__synthetic/forced")return{kind:"maintenance",reason:"forced"};if(n.pathname==="/__synthetic/timeout")return{kind:"maintenance",reason:"fetch_error"};if(n.pathname==="/__synthetic/1033")return g(200,"<html>Error 1033 Cloudflare Tunnel error \u2014 synthetic</html>",a,"text/html");if(["502","503","504","530"].includes(n.pathname.split("/").pop()||"")){let i=Number(n.pathname.split("/").pop());return g(i,`Synthetic upstream ${i}`,a)}let o=/^\/__synthetic\/status\/(401|403|404)$/.exec(n.pathname);return o?g(Number(o[1]),`Synthetic status ${o[1]}`,a):["/__synthetic/healthy","/login","/api/health"].includes(n.pathname)?g(200,"Synthetic healthy upstream",a):g(404,"Synthetic staging upstream: no live route",a)}r(M,"syntheticUpstream");function g(e,t,n,a="text/plain"){return{kind:"response",response:new Response(n==="HEAD"?null:t,{status:e,headers:{"content-type":`${a}; charset=utf-8`,"cache-control":"no-store","x-axiom-synthetic-upstream":"true"}})}}r(g,"response");var ue="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScL9WQAAAABJRU5ErkJggg==",be={async fetch(e,t){if(I(e.url))return fe(e.method);if(U(e.url))return O(k(t),e.method);let n=w(e,t);if(n)return n;let a=M(e,t);if(a.kind==="misconfigured")return new Response("Synthetic staging is misconfigured; upstream access is disabled",{status:503,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});if(a.kind==="maintenance")return N(t,e,a.reason);let o=await v(a.response);return o.shouldServeMaintenance&&o.reason?N(t,e,o.reason):a.response}},Ge=be;function N(e,t,n){return L(e,{reason:n,requestUrl:t.url,userAgent:t.headers.get("user-agent")||""},t.method)}r(N,"maintenance");function fe(e){let t=atob(ue),n=new Uint8Array(t.length);for(let o=0;o<t.length;o+=1)n[o]=t.charCodeAt(o);let a=new ArrayBuffer(n.byteLength);return new Uint8Array(a).set(n),new Response(e.toUpperCase()==="HEAD"?null:new Blob([a],{type:"image/png"}),{status:200,headers:{"content-type":R,"cache-control":"public, max-age=300","content-disposition":'inline; filename="axiom-invite-staging.png"',"x-axiom-synthetic-upstream":"true"}})}r(fe,"stagingSocialImage");export{Ge as default};
//# sourceMappingURL=staging-index.js.map
