(()=>{
 const node=document.querySelector("#app");
 if(!node)return;
 const host=document.createElement("div");host.id='edition23';
 node.before(host);host.appendChild(node);
 const root=host.attachShadow({mode:'open'});
 root.innerHTML="<style>:host{--a:#710009;--b:#d11e09;--deep:#420309;--shiftY:0%;--code:\"CBW\"}\n*{box-sizing:border-box}:host{margin:0;background:#221508;color:#231508;font-family:\"Microsoft YaHei\",Arial,sans-serif}button,a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;text-decoration:none}button{border:0;padding:0;background:none}button:focus-visible,a:focus-visible{outline:3px solid #0090ff;outline-offset:-3px}\n#wealth{max-width:740px;margin:auto;background:#fff9ec;min-height:100vh;padding-bottom:calc(76px + env(safe-area-inset-bottom));container-type:inline-size}\n#mast{height:16cqw;background:repeating-linear-gradient(115deg,transparent 0 7px,#fff1 7px 8px),linear-gradient(110deg,#70300d,#b35814 55%,#76300a);display:flex;align-items:center;justify-content:space-between;padding:0 2cqw;border-bottom:3px solid #ffbd40}\n#mast>a{letter-spacing:-.075em;position:relative;color:#ff1e10;font-size:14cqw;font-weight:1000;line-height:1;-webkit-text-stroke:.35cqw white;paint-order:stroke fill;text-shadow:0 .6cqw #542200;transform:skew(-4deg)}\n#mast>a b{color:#243bbe}#mast>a i{font-size:7cqw;letter-spacing:-.05em;font-style:normal}#mast>a small{position:absolute;top:.3cqw;right:0;font:900 3.55cqw/1.45 sans-serif;color:white;background:#078144;letter-spacing:.2em;-webkit-text-stroke:0;text-shadow:none;border:1px solid #fff;padding-left:.65cqw;border-radius:1cqw}\n#seal{font-weight:1000;color:#127443;background:#fffef2;box-shadow:0 0 0 .5cqw #fff,0 2px 5px #381200;border:2px solid #b79c46;padding:1cqw 2cqw;font-size:6cqw;border-radius:2cqw}\n#pin{position:sticky;top:0;background:white;z-index:35;box-shadow:0 2px 4px #471c0822}#gamebar{display:flex;gap:.5cqw;padding:.7cqw .5cqw}\n#gamebar button{flex:1;display:flex;align-items:center;justify-content:center;gap:.6cqw;font-size:5.05cqw;font-weight:900;height:11.5cqw;background:linear-gradient(#fff,#e8e5df);border:1px solid #ddd6ca;border-radius:6cqw}\n#gamebar [aria-pressed=true]{color:white;background:linear-gradient(#b8631f,#85390d);border-color:#74310b}\n.crest{width:6.7cqw;fill:#e62a17}.crest.lotus{fill:#128257}\n#ticket{display:flex;align-items:center;gap:.65cqw;padding:0 .75cqw .7cqw}\n#ticket>a{font-size:3.8cqw;text-align:center;font-weight:bold;line-height:1.5}#ticket>a b{display:block;color:#b20000;background:#ffeb60;padding:0 .35cqw;border-radius:.5cqw}\n.line{display:flex;gap:.6cqw;flex:1;align-items:center}.line span{flex:1;text-align:center;font:bold 4cqw/1.06 sans-serif;border:1px solid var(--ink);border-radius:.7cqw;overflow:hidden;background:white;padding-bottom:.3cqw}\n.line span b{display:block;font:1000 5.9cqw/1.03 Arial;background:var(--ink);color:white;margin-bottom:.4cqw;letter-spacing:-.04em}\n.line button{font-weight:900;background:#ffe233;color:#cf140a;writing-mode:vertical-rl;letter-spacing:.2em;font-size:4cqw;height:11.5cqw;width:5cqw;display:grid;place-items:center}\n.line em{font:900 6cqw/1 Arial}.红{--ink:#e31d14}.蓝{--ink:#1177e1}.绿{--ink:#06993f}\n.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#101c60,#213caa 79%,#3071d9);color:white;border-radius:2cqw;margin:1cqw .65cqw;display:block;padding:2.6cqw 3cqw}\n.hero svg{height:100%;width:53%;position:absolute;bottom:0;right:-3%;z-index:-1}.hero b{display:block;color:#ffe598;font-size:6.6cqw;font-weight:1000;text-shadow:0 2px #542700;letter-spacing:.02em}\n.hero strong{display:block;font:900 9cqw/1.18 Arial;letter-spacing:.03em;font-variant-numeric:tabular-nums}\n.hero small{font-size:3.8cqw;color:#fff4ce}.hero i{font-style:normal;display:inline-block;padding:1cqw 3cqw;background:#ffda6a;color:#623108;font-size:3.35cqw;border-radius:5cqw;font-weight:bold;margin-left:1cqw}\n#doors{display:grid;grid-template-columns:repeat(4,1fr);gap:1.3cqw;padding:.5cqw 1cqw 1.5cqw}\n#doors a{display:grid;text-align:center;align-items:center;justify-items:center;border-radius:2.5cqw;padding:1.5cqw 0;font-size:4.4cqw;line-height:1.3;color:white;font-weight:900;background:linear-gradient(145deg,#ff5b27,#b00501);box-shadow:inset 0 1px 3px #fff9,0 2px 3px #35120436}\n#doors a:nth-child(2){background:linear-gradient(145deg,#058c64,#00523b)}#doors a:nth-child(3){background:linear-gradient(145deg,#284cb6,#071c69)}#doors a:nth-child(4){background:linear-gradient(145deg,#cc6d11,#843003)}\n#doors svg{width:11cqw;height:11cqw;stroke:#ffeb9d;fill:none;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 1px #5d2200)}\nh2{margin:0;color:#fff5c8;background:linear-gradient(95deg,#76300b,#bb631d,#813306);display:flex;justify-content:space-between;align-items:center;font-size:5.3cqw;padding:1.6cqw 2cqw;border-block:2px solid #f9bc47}h2 a{font-size:4.1cqw}\narticle{padding:1.4cqw 1.2cqw;background:#fff;border-bottom:1px dashed #a99371}\narticle>div:not(.line){display:flex;align-items:center;justify-content:space-between;font-size:4.2cqw;margin:.5cqw 0}\narticle strong{font-size:4.8cqw}article a{color:#b00}article time{font:bold 5cqw/1.3 Arial}article .line span b{font-size:7.3cqw}\narticle button{color:white;background:#a0480c;padding:.45cqw 2cqw;border-radius:1cqw}\n#atlas,#four,#analysis{scroll-margin-top:26cqw}\n#upcoming{display:flex;align-items:center;justify-content:space-between;gap:1cqw;padding:1.9cqw 2cqw;margin:1cqw .65cqw;background:linear-gradient(105deg,#fff1b4,#fffbea);border:1px solid #dea34b;color:#76440a;font-size:3.4cqw}\n#upcoming[hidden]{display:none}#stage{font-size:3.8cqw;color:#982309}#upcoming span{white-space:nowrap}\n#analysis,.folio{margin:1.35cqw .7cqw;border:.42cqw solid #d69b41;overflow:hidden;border-radius:2cqw;background:white}\n#analysis{color:#fff5cb;background:radial-gradient(ellipse at 20% 20%,#096585,transparent 56%),repeating-linear-gradient(120deg,#ffffff06 0 .6cqw,transparent .6cqw 2cqw),linear-gradient(110deg,#01254a,#05204a 50%,#153c74);text-align:center;font-size:3.6cqw}\n.coin{display:block;flex:none;border-radius:50%;width:11cqw;aspect-ratio:1;background:url('signs23.webp') no-repeat;background-size:400% 300%;clip-path:ellipse(47.7% 46.3% at 50% 50.5%)}\n.reveal{display:grid;align-items:center;grid-template-columns:23cqw 1fr 21cqw;padding:2.2cqw 3cqw;text-shadow:0 .3cqw .3cqw #071738}\n.reveal .coin{width:22cqw}.reveal strong{font-size:3.9cqw}.reveal>div>div{display:flex;align-items:center;justify-content:center;gap:2cqw;font-weight:bold;font-size:4.9cqw;color:white}\n.reveal b{color:#ffdc60;font:900 12cqw/1.16 Arial}\n.badge{transform:rotate(-3deg);padding:1.1cqw 0 1.6cqw;border-radius:1.8cqw;background:linear-gradient(#fffdd4,#ffdc6d 62%,#e89425);border:.55cqw double #ffe088;box-shadow:0 .4cqw .8cqw #0006;color:#772508;font-weight:900;font-size:3.55cqw;text-shadow:0 1px #fffbba}.badge strong{display:block;font-size:6cqw;color:#9c1304}\n.metrics{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid #efbf61;padding:2.35cqw 0;background:#001436b8;font-size:3.4cqw}\n.metrics div+div{border-left:1px solid #ffeaca55}.metrics b{display:block;font:900 5.6cqw/1.2 Arial;margin-top:.65cqw;color:#ffe178}\n#wealth #atlas>h2{justify-content:center;letter-spacing:.15em;background:linear-gradient(90deg,#051f44,#08638a,#051f44);color:#fff2bd;font-size:4.6cqw}\n.folio h3{margin:0;padding:2cqw 1cqw;text-align:center;font-size:4.9cqw;background:linear-gradient(#fffcef,#ffeabd);color:#562706;text-shadow:0 1px white}\n#chart{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#d2c7b3;border-block:1px solid #d2c7b3}\n#chart>div{background:#fff;padding:1.7cqw 0}.kin,.tiles,#elements>div{display:flex;align-items:center;justify-content:center}\n.kin{font-size:4cqw;margin-bottom:1.1cqw;gap:.4cqw}.kin span{font-size:3.45cqw;color:#443421}\n.tiles{gap:.55cqw}.tiles b{font:600 3.75cqw/5.15cqw Arial;min-width:5.4cqw;text-align:center;background:var(--ink);color:white}\n#elements>div{justify-content:start;gap:3cqw;border-top:1px solid #e6ded2;padding:2cqw}\n#elements strong{text-align:center;width:9cqw;font-size:4.5cqw;color:#a97000}\n#elements>div:nth-child(2) strong{color:#077b39}#elements>div:nth-child(3) strong{color:#065ebf}#elements>div:nth-child(4) strong{color:#d41c05}#elements>div:nth-child(5) strong{color:#854315}\n#atlas .folio h2{background:linear-gradient(#b23113,#88140a);font-size:4.7cqw;border:0;padding:1.65cqw 2cqw;color:white}#atlas h2 small{color:#ffe392;font-size:3.45cqw}\n#signs{display:grid;grid-template-columns:repeat(6,1fr);gap:.45cqw;background:#fff9e8;padding:1cqw .55cqw}\n#signs button{font-size:3.8cqw;color:#752706;font-weight:bold;border-radius:1.9cqw;padding:.55cqw 0 .95cqw}\n#signs .coin{width:14cqw;margin:auto}#signs b{color:#bd1c05}#signs [aria-pressed=true]{background:#ffdf83;box-shadow:inset 0 0 0 .42cqw #c42308}\n#hits{display:flex;flex-wrap:wrap;align-items:center;gap:1cqw 2cqw;padding:1.9cqw;border-top:1px solid #e9cb86;font-size:3.65cqw}\n#hits strong{background:#982514;color:#fff;padding:.65cqw 1.25cqw;border-radius:.95cqw}#hits b,#detail b{color:var(--ink)}\n#atlas .finder h2{background:linear-gradient(#106094,#073665)}.finder{border-color:#10518b}\n#detail{text-align:center;font-size:4cqw;font-weight:bold;padding:2.65cqw 0 1cqw}#detail small{display:block;color:#58686f;font-weight:400;margin-top:.95cqw}\n#numbers{display:grid;grid-template-columns:repeat(7,1fr);gap:1.4cqw;padding:1.8cqw 2cqw 2.2cqw}\n#numbers button{border:1px solid var(--ink);color:var(--ink);font:700 4.75cqw/9.1cqw Arial;border-radius:6cqw;background:linear-gradient(#fff,#f6f9ff)}\n#numbers [aria-pressed=true]{color:white;background:var(--ink)}\n#about{padding:2cqw 4cqw;font-size:max(14px,3.6cqw);line-height:1.7}#about summary{cursor:pointer;text-align:center;font-size:4.1cqw;font-weight:bold;color:#07476d}\n\n#dock{display:flex;position:fixed;bottom:0;width:min(100%,740px);z-index:300;background:#fff;border-top:2px solid #c98932;color:#442114;padding:5px 0 calc(5px + env(safe-area-inset-bottom))}\n#dock a{flex:1;font-size:clamp(12px,3.35vw,19px);font-weight:bold}#dock a.active{color:#b00}\n#msg,footer{font-size:14px;padding:8px;text-align:center;color:#845331}#msg:empty{display:none}\n#ticket:empty{min-height:10cqw}\n\n#wealth{max-width:720px;font-variant-numeric:tabular-nums;background:#fff}\n#mast{background:radial-gradient(ellipse at 65% 115%,#ee9f37,transparent 58%),linear-gradient(106deg,#541600,#a6490b 41%,#692408);border-image:linear-gradient(90deg,#a85105,#ffea81,#ac4702,#fff3ad,#b16308) 1}\n#mast>a{letter-spacing:-.055em;text-shadow:0 .52cqw #620e08,0 .85cqw .7cqw #2c070777}\n#mast>a b{color:#1137bd}\n#seal{position:relative;overflow:hidden;isolation:isolate;color:#075431;background:linear-gradient(#fffbe3,#ffd97a 50%,#f7b63f 52%,#ffe8a8);border:.52cqw solid #fff6ca;box-shadow:0 0 0 .38cqw #ad6003,0 0 0 .7cqw #ffe189,inset 0 0 0 .32cqw #b4802b,0 1cqw 1.3cqw #361303;text-shadow:0 .3cqw #fff6ae;padding:.65cqw 2.3cqw;line-height:1.42}\n#seal:after,.hero:after{content:\"\";position:absolute;inset:-35% -12%;background:linear-gradient(112deg,transparent 34%,#fff5 41%,#ffffffe6 49%,#fff2 54%,#fff8 57%,transparent 63%);transform:translateX(-110%);pointer-events:none;animation:luster 4.7s ease-in-out infinite}\n@keyframes luster{0%,55%{transform:translateX(-110%)}91%,100%{transform:translateX(110%)}}\n#gamebar{padding:1cqw;gap:.8cqw}\n#gamebar button{border-radius:1.6cqw;height:10cqw;font-size:4.68cqw}\n#ticket{padding:1px 4px 3px;gap:4px}\n#ticket>a{display:grid;text-align:center;font-size:clamp(12px,3.5vw,16px);min-width:62px;line-height:1.5}\n#ticket>a b{font-size:12px;color:#b90900;background:#ffed73;padding:0;margin:1px 0;border-radius:0}\n.红{--ink:#ed1711}.绿{--ink:#05a533}.蓝{--ink:#1578ec}\n#ticket .line{gap:3px}\n#ticket .line span{display:grid;background:#fff;border:1px solid #c8e8ce;border-radius:1px;padding:0;color:#111}\n#ticket .line span b{background:var(--ink);font:bold clamp(16px,5.2vw,22px)/1.08 Arial;letter-spacing:0;margin:0}\n#ticket .line span em{font:bold 16px/1.3 sans-serif}\n#ticket .line button{display:grid;place-content:center;letter-spacing:2px;background:#fff000;color:#cb0703;font:bold 12px/1 sans-serif;border:1px solid #ffc900;width:19px;height:auto;align-self:stretch;flex:none}\n@media(max-width:360px){#ticket .line{gap:1px}#ticket .line button{width:16px}}\n@media(min-width:600px){#ticket>a{min-width:92px;font-size:17px}}\n#all-draws article{padding:1.3cqw;border:0;border-top:1px dashed #ccc;color:#242424}\n#all-draws article>div:not(.line){font-size:4.25cqw;line-height:1.65;margin:0}\n#all-draws article time{font:bold 4.9cqw Arial}\n#all-draws article a,#all-draws article b{color:#cb2112}\n#all-draws article button{background:#f18b00;color:white;padding:0 1.3cqw;line-height:1.35;border-radius:4px}\n#all-draws .line{gap:1.25cqw;margin:.6cqw 0}\n#all-draws .line span{display:grid;background:var(--ink);border:none;border-radius:1.2cqw;padding-bottom:1.5cqw}\n#all-draws .line span b{font:900 7cqw/1.28 Arial;color:#fff;letter-spacing:0;margin:0}\n#all-draws .line span em{background:white;color:#222;font:bold 5.2cqw/1.16 sans-serif;margin:auto;border-radius:.8cqw;padding:0 1cqw}\n#all-draws .line strong{font:bold 8.5cqw Arial}\n#wealth .hero{display:flex;flex-direction:column;align-items:start;justify-content:center;height:32.8cqw;gap:.75cqw;padding:0 0 0 2.8cqw;margin:0 .6cqw .7cqw;box-shadow:inset 0 0 0 .38cqw #ffc553;border-radius:1.5cqw;background:linear-gradient(90deg,#03122e44,#0416394f 46%,transparent 70%),url('panels23.webp') center/100% 100% #03102a}\n.hero:after{opacity:.18;animation-duration:8s}\n#wealth .hero b{font-size:6cqw;line-height:1.32;letter-spacing:.025em;color:#ffde87;text-shadow:0 .38cqw #843400,0 0 1.6cqw #061027}\n@supports(background-clip:text){#wealth .hero b{background:linear-gradient(#fff8dd 20%,#ffdc66 51%,#ffa624 54%,#fff2a4 82%);background-clip:text;color:transparent;text-shadow:none;filter:drop-shadow(0 .42cqw #8a3900)}}\n#count{display:flex;align-items:center;gap:1.25cqw;font:900 7.8cqw/1.15 Arial;letter-spacing:0;color:#ffdf6d}\n#count span{display:block;min-width:13.7cqw;text-align:center;color:#fff6c1;background:linear-gradient(#fa4924,#b91700 49%,#900804 50%,#df2609);border-radius:1.45cqw;border:.36cqw solid #ffd764;box-shadow:inset 0 .38cqw #fff3,0 .45cqw 1cqw #0009;text-shadow:0 .4cqw #920500}\n#wealth #slot{color:#fffbeb;font-weight:bold;font-size:3.8cqw;line-height:1.6;text-shadow:0 1px 3px #000}\n.hero .spark{position:absolute;left:var(--x);top:var(--y);background:white;width:3.2cqw;aspect-ratio:1;clip-path:polygon(50% 0,59% 40%,100% 50%,59% 60%,50% 100%,41% 60%,0 50%,41% 40%);animation:sailshine 3.8s var(--t) ease infinite}\n@keyframes sailshine{0%,50%,100%{transform:scale(.15);opacity:.1}70%{transform:scale(1.25) rotate(90deg);opacity:1}}\n#wealth #doors{gap:.65cqw;padding:0 .6cqw .95cqw}\n#wealth #doors a{height:31.2cqw;position:relative;overflow:hidden;align-items:end;background:linear-gradient(transparent 67%,#0005),url('icons23.webp') var(--shift,0%) center/400% 100%;padding:0 0 1.25cqw;box-shadow:inset 0 0 0 .34cqw #fbb73e,inset 0 0 2cqw #ffb31d77;border-radius:1.6cqw;color:#fff6c2;text-shadow:0 .38cqw #491900,0 0 1cqw #000;font-size:4.68cqw}\n#doors a:active{filter:brightness(1.25)}\n#doors a:nth-child(2){--shift:33.333%}#doors a:nth-child(3){--shift:66.666%}#doors a:nth-child(4){--shift:100%}\n#wealth h2{background:linear-gradient(108deg,#6e1908,#b8430d 36%,#9b2509 63%,#590f05);border-block:.45cqw solid #ffc547;text-shadow:0 1px 2px #3d1003}\n@media(prefers-reduced-motion:reduce){#seal:after,.hero:after,.hero .spark{animation:none}}\n\n:host{display:block;color:#211728;background:white;width:min(100%,720px);margin:auto;font:16px/1.35 \"Microsoft YaHei\",Arial,sans-serif}#wealth{padding-bottom:78px}\n#mast{background:repeating-linear-gradient(115deg,#fff0 0 8px,#fff1 8px 9px),linear-gradient(115deg,var(--deep),var(--b) 65%,var(--a));padding:1cqw 2.4cqw;height:16.5cqw}\n#mast>a,#mast>a b{font:italic 1000 11.5cqw/1 Arial;letter-spacing:-.055em;color:#ffdf74;-webkit-text-stroke:.17cqw #ffffd2;text-shadow:0 .54cqw #6c3317,0 1cqw 1.4cqw #0009}\n#mast>a i{font-size:5.25cqw;letter-spacing:-.055em;color:#fff6db;-webkit-text-stroke:0}\n#seal{font-size:5.5cqw;color:var(--a);white-space:nowrap;padding:.75cqw 1.6cqw}\n#gamebar button{height:10.9cqw;font-size:5.1cqw;border-radius:5.6cqw}\n#gamebar [aria-pressed=true],#wealth h2,#wealth #atlas>h2,#analysis,#dock,article button{background:linear-gradient(110deg,var(--a),var(--b) 52%,var(--a));border-color:#efc468}\n#wealth .hero{background:linear-gradient(90deg,#0003,transparent 70%),url('panels23.webp') 50% var(--shiftY)/100% 304%;margin-top:.7cqw}\n#count span{background:linear-gradient(var(--b),var(--a) 50%,var(--deep) 51%,var(--a));box-shadow:0 .55cqw 1cqw #0007}\n#wealth #doors a{background:var(--deep);border:1px solid #f6cc72;display:flex;height:auto;gap:0;flex-direction:column;align-items:center;line-height:1.5;font-size:4.45cqw;padding:0;box-shadow:inset 0 -2cqw 6cqw var(--b)}\n#wealth #doors a:before{content:\"\";display:block;width:100%;aspect-ratio:1;background:url('icons23.webp') var(--shift,0%) var(--shiftY)/400% 301%;border-bottom:1px solid #f4cf89;animation:ember23 6s ease infinite}\n#wealth #doors a:nth-child(2):before{animation-delay:-1.5s}#wealth #doors a:nth-child(3):before{animation-delay:-3s}#wealth #doors a:nth-child(4):before{animation-delay:-4.5s}\n@keyframes ember23{0%,72%,100%{filter:none}83%{filter:brightness(1.3) saturate(1.14)}}\n#records,#atlas,#analysis,#four{scroll-margin-top:clamp(91px,24vw,176px)}\n#dock{left:50%;transform:translateX(-50%);width:min(720px,100%);transition:transform .3s;box-shadow:0 -1px 5px #0003}\n#dock a{display:grid;justify-items:center;color:#fff;gap:1px;align-content:center;font-size:clamp(12px,3.35vw,18px);text-align:center}\n#dock a:not(:first-child):before{content:var(--code);font:1000 italic min(5.4vw,30px)/1 Arial;color:#ffdf86}\n#dock svg{width:min(5.4vw,30px);fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round}\n#dock a.active{color:#ffde60}#dock.away{transform:translate(-50%,110%)}\n.float23{position:fixed;z-index:280;right:max(8px,(100vw - 700px)/2);bottom:calc(84px + env(safe-area-inset-bottom));display:grid;gap:8px;transition:bottom .3s}\n.float23>*{display:grid;place-items:center;background:#ffffffed;color:var(--a);box-shadow:0 4px 14px #0003;width:39px;height:39px;border-radius:50%;font:bold 25px/1 Arial}\n#dock.away+.float23{bottom:calc(14px + env(safe-area-inset-bottom))}\n\n#wealth article .line span em{color:#161312;background:#fff}\n#wealth .line strong{color:#211720}\n#wealth .folio h3{color:var(--a)}.folio{border-color:var(--a)}\n#records{background:#fff}#records h2 a{font-size:3.9cqw}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}\n.float23[hidden]{display:none!important}\n#dock.away:has(:focus-visible){transform:translate(-50%,0)}\n#dock:has(:focus-visible)+.float23{bottom:calc(84px + env(safe-area-inset-bottom))}\n\n#wealth:not(.portraits23) .coin:before{display:grid;place-items:center;width:100%;height:100%;content:attr(data-animal);background:radial-gradient(circle at 40% 20%,#fffce7,#ffda68 53%,#e7a536 60%,#ffef9b 66%,#b87510);color:var(--a);font:bold 5.5cqw/1 serif;text-shadow:0 .35cqw #fff}\n#wealth:not(.portraits23) .reveal .coin:before{font-size:11cqw}\n.s23{container-type:inline-size;display:block!important;position:relative;width:100%;max-width:760px;margin:0 auto;padding:0;border:0;font:normal 16px/1.1 \"Microsoft YaHei\",Arial,sans-serif;isolation:isolate;overflow:hidden;grid-column:1/-1}\n.s23>a{display:flex!important;align-items:center;justify-content:space-evenly;box-sizing:border-box;position:relative;isolation:isolate;overflow:hidden;width:100%;height:15cqw!important;min-height:0;margin:0;padding:0 0 0 21cqw;white-space:nowrap;text-decoration:none;color:#fff!important;background:linear-gradient(110deg,var(--bg),var(--hi) 58%,var(--lo));border:0;border-top:1px solid #ffd67c;text-align:center;text-shadow:0 .45cqw .5cqw #0009}\n.s23>a:before{content:\"\";position:absolute;inset:0 auto 0 0;width:28%;height:100%;background:linear-gradient(90deg,transparent 63%,var(--lo)),url(panels23.webp) 93% var(--art)/175% 300%;mask-image:linear-gradient(90deg,#000 67%,transparent);z-index:-1}\n.s23>a:after{content:\"\";position:absolute;inset:0;background:linear-gradient(116deg,transparent 38%,#ffeda455,transparent 62%);transform:translateX(-110%);animation:glint23 7s var(--wait) infinite;pointer-events:none}\n.s23>a.spot1,.s23>a.spot3{padding:0 21cqw 0 0}\n.s23>a.spot1:before,.s23>a.spot3:before{left:auto;right:0;transform:scaleX(-1)}\n.s23>a strong{font:bold 5.6cqw/1.15 \"Microsoft YaHei\",sans-serif;letter-spacing:.04em;color:#fff3b4}\n.s23>a b{display:block;color:#ffe076;font:1000 italic 7.1cqw/1.06 Arial;letter-spacing:-.035em}\n.s23>a small{color:white;font:900 4.2cqw/1 Arial;letter-spacing:-.02em}\n.s23>a span{display:grid;overflow:hidden;height:4.6cqw}\n.s23>a i{grid-area:1/1;font:700 3.65cqw/4.6cqw sans-serif;letter-spacing:.15em;color:#fff;animation:swap23 7s var(--wait) infinite}\n.s23>a i+i{animation-delay:calc(var(--wait) - 3.5s);opacity:0}\n.s23>a em{display:block;margin:.4cqw auto 0;border:1px solid #ffe49088;background:#0003;color:#ffed9c;font:700 3.3cqw/1.24 sans-serif;letter-spacing:.24em;border-radius:5cqw}\n@keyframes swap23{0%,42%{transform:none;opacity:1}50%,93%{transform:translateY(-104%);opacity:0}94%{transform:translateY(100%);opacity:0}100%{transform:none;opacity:1}}\n@keyframes glint23{0%,66%{transform:translateX(-110%)}100%{transform:translateX(110%)}}\n@media(prefers-reduced-motion:reduce){.s23>a i,.s23>a:after{animation:none}}\n\n#wealth #doors a:before,.hero:after,.hero .spark{animation:none!important}\n.hero .spark,.hero:after{display:none}\n.stage23{display:block;position:absolute;inset:0;pointer-events:none;width:100%;height:100%;z-index:0}\n.stage23[hidden]{display:none}\n#doors .stage23{height:auto;aspect-ratio:1;border-bottom:1px solid #ffda84}\n.hero .stage23{z-index:-1}\n#wealth .hero{outline:1px solid #facc60;outline-offset:-1px}\n#wealth .hero #label,#wealth .hero small{text-shadow:0 1px 3px #230013;position:relative;z-index:1}\n#wealth .hero #label{color:#ffedb3;filter:none}\n#wealth #count{z-index:1}\n#wealth #doors a:active{transform:scale(.97)}\n@media(prefers-reduced-motion:reduce){.stage23{display:none!important}}\n\n#wealth #mast>a i{display:inline-block;margin-left:.65cqw;letter-spacing:-.04em}\n#wealth #mast>a{white-space:nowrap}\n#wealth #mast>a i::first-letter{letter-spacing:0}\n\n\n:host{--a:#510227;--b:#c60010;--deep:#180012}\n#wealth #mast{background:repeating-linear-gradient(115deg,#fff0 0 11px,#ffffff21 11px 12px),linear-gradient(108deg,#ff196d 2%,#ff6623 21%,#ffcf14 34%,#1ade69 48%,#00ccf9 66%,#5951fe 83%,#ff39bb);border-bottom:2px solid #fff}\n#wealth #mast>a{order:2;text-transform:lowercase;font:italic 1000 8.6cqw/1 Arial;letter-spacing:-.045em;color:#fffdaf;text-shadow:0 .54cqw #871007,0 .85cqw 1.2cqw #35002a;-webkit-text-stroke:.6cqw #79000b}\n#wealth #mast>a i{margin-left:1.65cqw;font-size:5.25cqw;color:#fff;-webkit-text-stroke:.53cqw #21103f;paint-order:stroke fill}\n#wealth #seal{display:flex;align-items:center;gap:1.2cqw;background:linear-gradient(105deg,#a30028b8,#f0210080);box-shadow:0 .55cqw 0 #a00043aa;border:.45cqw solid white;border-radius:1.35cqw;color:white;font-size:7.5cqw;letter-spacing:.1em;text-shadow:.4cqw .4cqw #bb0000,.55cqw .76cqw #e99100;padding:1.2cqw 1.7cqw}\n#wealth #seal:before{content:\"开奖\";writing-mode:vertical-rl;font:bold 3.5cqw/1 serif;border:.27cqw solid #ffeec9;background:#d40000;color:#fff8bd;letter-spacing:.04em;padding:.52cqw}\n#wealth #gamebar{background:#15121b;gap:.5cqw;padding:.45cqw}\n#wealth #gamebar button{border-radius:1cqw;color:white;text-shadow:0 .38cqw #100019aa;background:linear-gradient(#10bf5a,#007439);border:1px solid #fff3}\n#wealth #gamebar button:nth-child(2){background:linear-gradient(#ff4721,#b40000)}\n#wealth #gamebar button:nth-child(3){background:linear-gradient(#348bff,#0036bf)}\n#wealth #gamebar button[aria-pressed=true]{box-shadow:inset 0 0 0 .64cqw #ffef00;border-color:#fff881;color:#fffc9e}\n#wealth #ticket{background:#fff6e2}\n#wealth #ticket>a{color:#a70000}\n#wealth .hero{background-color:#da3700;outline-color:#fa1d08}\n#wealth .hero #label{color:#fff9b3;text-shadow:0 .52cqw 0 #a61400,0 0 .9cqw #800}\n#wealth #count span{background:linear-gradient(#3e3032,#0e080b 49%,#000 50%,#2e1920);border-color:white;color:#ffe800;text-shadow:0 0 1cqw #ff8200}\n#wealth .hero small{font-weight:bold;color:white;padding:0 1cqw;background:#a21300cc;border-radius:.65cqw}\n#wealth #doors a{color:white;text-shadow:0 1px 2px #400;border-color:#ffcd74;background:linear-gradient(#f44318,#b2000b);box-shadow:none}\n#wealth #doors a:nth-child(2){background:linear-gradient(#1788ff,#003cba)}\n#wealth #doors a:nth-child(3){background:linear-gradient(#04ae42,#006d33)}\n#wealth #doors a:nth-child(4){background:linear-gradient(#c91c9d,#770175)}\n#wealth h2,#wealth #atlas>h2{color:#fff439;background:linear-gradient(98deg,#180014,#59002d 40%,#dc0000);border-bottom:2px solid #ec0013}\n#wealth #dock{background:linear-gradient(#1c1c1c,#060606);border-color:#ffdc26}\n#wealth #dock a.active,#wealth #dock a.active:before{color:#ffeb14}\n#wealth #dock a:not(.active):before{color:#fffae4}\n\n</style>\n<div id=\"wealth\"><header id=\"mast\"><a href=\"#mast\">cbw<i>.789012.com</i></a><strong id=\"seal\">彩霸王</strong></header>\n<div id=\"pin\"><nav id=\"gamebar\" aria-label=\"彩种\"></nav><div id=\"ticket\"></div></div>\n<a class=\"hero\" data-link=\"history\" aria-label=\"查看开奖记录\"><span aria-hidden=\"true\" class=\"spark\" style=\"--x:73%;--y:15%;--t:-2s\"></span><span aria-hidden=\"true\" class=\"spark\" style=\"--x:89%;--y:63%;--t:0s\"></span><span aria-hidden=\"true\" class=\"spark\" style=\"--x:59%;--y:78%;--t:-1s\"></span><b id=\"label\">新港开奖倒计时</b><strong id=\"count\" role=\"timer\">--:--:--</strong><small id=\"slot\"></small></a>\n<nav id=\"doors\"></nav><div id=\"msg\" role=\"status\"></div>\n<section id=\"four\"><h2>三彩开奖<a data-link=\"history\">往期查询 ›</a></h2><div id=\"all-draws\"></div></section>\n<aside class=\"s23\" aria-label=\"广告 · 站点推荐\"><a class=\"spot3\" style=\"--lo:#2c084d;--hi:#7f30a3;--bg:#1f093b;--art:50%;--wait:-2.8s\" href=\"https://95zz.789012.com/\" rel=\"sponsored noopener\" aria-label=\"广告 · 95至尊 95zz.789012.com\"><div><b>95zz<small>.789012.com</small></b><em>九大板块</em></div><strong>95至尊</strong></a><a class=\"spot0\" style=\"--lo:#032345;--hi:#017686;--bg:#061c34;--art:100%;--wait:-3.8s\" href=\"https://xxg.789012.com/\" rel=\"sponsored noopener\" aria-label=\"广告 · 新香港论坛 xxg.789012.com\"><strong>新香港论坛</strong><div><b>xxg<small>.789012.com</small></b><span><i>论坛图库</i><i>规律走势</i></span></div></a></aside><a id=\"upcoming\" href=\"#analysis\" hidden><b id=\"stage\"></b><span>资料延后 5 小时公布　›</span></a>\n<section id=\"analysis\" aria-label=\"已公布期次摘要\"></section>\n<section id=\"records\"><h2>资料大全<a href=\"data.html\">全部资料 ›</a></h2><slot></slot></section>\n<section id=\"atlas\"><h2>生肖与号码图鉴</h2>\n<div class=\"folio\"><h3>2026年（十二生肖号码对照）</h3><div id=\"chart\"></div><h3>五行对照</h3><div id=\"elements\"></div></div>\n<div class=\"folio\"><h2>十二生肖图鉴<small id=\"signCount\"></small></h2><div id=\"signs\"></div><div id=\"hits\" aria-live=\"polite\"></div></div>\n<div class=\"folio finder\"><h2>号码图鉴<small>01 – 49</small></h2><div id=\"detail\" aria-live=\"polite\"></div><div id=\"numbers\"></div></div>\n<details id=\"about\"><summary>资料说明</summary>开奖区展示已公开的完整号码。上方特码卡在当期开奖资料公布满 5 小时后更新，大小比和单双比按七码计算，合数为特码十位与个位之和。生肖图鉴统计最近最多 30 期有生肖记录的特码，号码图鉴统计当前彩种已有记录的全部七码。生肖与五行表按 2026 年对照。</details>\n</section>\n<footer>彩霸王 · cbw.789012.com　仅供参考</footer>\n <nav id=\"dock\" aria-label=\"页面导航\"><a href=\"#mast\" class=\"active\"><svg viewBox=\"0 0 24 24\"><path d=\"M2 11 12 2 22 11 M5 9V21H10V14H14V21H19V9\"/></svg>首页</a><a href=\"#records\">资料大全</a><a href=\"trends.html\">规律走势</a><a href=\"gallery.html\">图库</a><a href=\"#atlas\">号码图鉴</a></nav>\n <div class=\"float23\"><button data-reload aria-label=\"刷新开奖\">↻</button><a href=\"#mast\" aria-label=\"回到顶部\">↑</a></div></div>";
 document.documentElement.classList.add('edition-ready');
 function emblem(i){
 const petals=Array.from({length:5},(_,k)=>'<path transform="rotate('+k*72+' 16 16)" d="M16 16 C12 13 9 6 14 5 Q16 4 16 6 Q18 4 20 6 C22 9 18 14 16 16Z"/>').join('')
 const lotus='<path d="M16 21Q8 14 16 5Q24 14 16 21 M14 21Q5 20 5 11Q11 11 14 21 M18 21Q21 11 27 11Q27 20 18 21 M7 22Q16 24 25 22Q16 29 7 22"/>'
 return '<svg class="crest" aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15"/><circle cx="16" cy="16" r="13" fill="none" stroke="#ffe995" stroke-width="1"/><g fill="white">'+(i%2?lotus:petals+'<circle cx="16" cy="16" r="3" fill="#ffe033"/>')+'</g></svg>'
}
const games=[
 {name:'新港',url:'/data/manual-draw.json'},
 {name:'新澳',url:'/data/draw.json',rule:'Macau'},
 {name:'香港',url:'/data/draw.json',rule:'HongKong'},
 {name:'澳门彩',url:'./omlhc9.json'}
]
const animals='鼠牛虎兔龙蛇马羊猴鸡狗猪'
const pad=n=>String(n).padStart(2,'0')
const red=new Set([1,2,7,8,12,13,18,19,23,24,29,30,34,35,40,45,46])
const blue=new Set([3,4,9,10,14,15,20,25,26,31,36,37,41,42,47,48])
function attrs(n){
 const sum=Math.floor(n/10)+n%10
 return {c:pad(n),color:red.has(n)?'红':blue.has(n)?'蓝':'绿',size:n>=25?'大':'小',odd:n%2?'单':'双',tail:n%10,sum,head:Math.floor(n/10)}
}
function clean(x){
 const z=String(x||'').replace(/[龍馬雞豬]/g,a=>({龍:'龙',馬:'马',雞:'鸡',豬:'猪'})[a])
 return z.length===1&&animals.includes(z)?z:'—'
}
function date(v){
 if(!v)return 0
 const t=String(v).replace(' ','T')
 return Date.parse(t+(/Z$|[+-]\d\d:\d\d$/.test(t)?'':'+08:00'))
}
function parse(i,json,now=Date.now()){
 const list=i===0?json.history:i===3?json:json.games?.find(g=>g.rule===games[i].rule)?.history
 if(!Array.isArray(list))throw Error('数据格式错误')
 const out=new Map()
 for(const h of list){
  if(!h||i===3&&h.series!=='omlhc')continue
  const time=date(i===3?h.openTime:h.publishedAt),visible=date(h.visibleFrom)
  if(i===0&&(!time||!visible)||i===3&&!time||time>now||visible>now||Number.isNaN(time)||Number.isNaN(visible))continue
  const issue=String(i===3?h.expect:h.issue)
  if(!/^\d{1,10}$/.test(issue)||!Number(issue))continue
  const code=i===3?String(h.openCode).split(','):h.nums?.map?.(v=>v?.c)
  const signs=i===3?String(h.zodiac||'').split(','):h.nums?.map?.(v=>v?.z)
  if(!Array.isArray(code)||code.length!==7||code.some(c=>!/^\d{1,2}$/.test(c)||+c<1||+c>49)||new Set(code.map(Number)).size!==7)continue
  const nums=code.map((n,k)=>({...attrs(+n),z:clean(signs?.[k])}))
  if(!out.has(issue))out.set(issue,{issue,time,visibleFrom:visible?new Date(visible).toISOString():null,nums,s:nums[6]})
 }
 return [...out.values()].sort((a,b)=>b.time&&a.time?b.time-a.time:b.issue-a.issue)
}

games.pop()
const daily=[0,1,2,3,4,5,6],day=86400000,offset=28800000
const slots=[{time:'21:30',days:daily},{time:'21:30',days:daily},{time:'21:30',days:[2,4,6]},{time:'21:32',days:daily}]

function configure(settings){
 for(const [i,key] of ['newhk','newmo','hk'].entries()){
  const rule=settings?.drawTimes?.[key]
  if(rule&&typeof rule.time==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(rule.time)&&Array.isArray(rule.days)&&rule.days.length&&rule.days.every(n=>Number.isInteger(n)&&n>=0&&n<7))slots[i]=i===0?{...rule,time:settings.newhkCountdownTime||'21:30'}:rule
 }
}
function windowFor(i,now){
 const {time,days}=slots[i], [h,m]=time.split(':').map(Number)
 const today=Math.floor((now+offset)/day)*day-offset
 let prev,next
 for(let j=-7;j<=7;j++){
  const at=today+j*day+(h*60+m)*60000
  if(!days.includes(new Date(at+offset).getUTCDay()))continue
  if(at<=now)prev=at
  else {next=at;break}
 }
 return {prev,next,time,today}
}
const seen=slots.map(()=>({}))
function countdown(i,rows,now){
 const {prev,next,time,today}=windowFor(i,now)
 const last=rows[0],memo=seen[i]
 if(last){
  if(last.time>=prev&&last.time<next)memo.received=prev
  if(!last.time){
   if(memo.slot!==prev){
    memo.baseline=memo.issue
    memo.slot=prev
   }
   if(memo.baseline&&+last.issue>+memo.baseline)memo.received=prev
   memo.issue=last.issue
  }
 }
 const pending=now-prev<45*60000&&memo.received!==prev
 const t=pending?prev:next,d=new Date(t+offset)
 const label=(t>=today&&t<today+day?'今天':t>=today+day&&t<today+day*2?'明天':(d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日')+' '+time
 const seconds=Math.ceil((next-now)/1000)
 return {label,pending,parts:[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(pad),next,prev}
}

const $=s=>root.querySelector(s),keys=['xg','xa','hk'],rows=games.map(()=>[])
let tab=Math.max(0,keys.indexOf(new URLSearchParams(location.search).get('game'))),busy=false
const hub=(view,i=tab)=>'https://11666611.com/history/?from=cbw&game='+keys[i]+'&view='+view
$('#doors').innerHTML='<a data-link="history">历史开奖</a><a href="#records">资料大全</a><a data-link="trend">走势统计</a><a href="#atlas">号码图鉴</a>' 
$('#gamebar').innerHTML=games.map((g,i)=>`<button data-i="${i}">${emblem(i).replace('crest',i%2?'crest lotus':'crest')}${g.name}</button>`).join('')
const line=(r,mini=false)=>'<div class="line">'+(r?XG26.view(r.nums,r===rows[0][0]?XG26.count(r.issue,r.time):7).map((n,i)=>(i===6?(mini?'<button data-reload>刷新</button>':'<strong>+</strong>'):'')+`<span class="${n.color}"><b>${n.c}</b><em>${n.z}</em></span>`).join(''):busy?'正在读取开奖…':'暂无完整记录')+'</div>'
const issue=r=>r?'第'+r.issue.slice(-3)+'期':''
function update(){
 const t=Date.now();if(boundary&&t>=boundary)paintAnalysis()
 games.forEach((g,i)=>{
 const last=rows[i][0],c=countdown(i,last?[{...last,time:Periods.published(last,keys[i])}]:[],t),v=c.pending?'核对中':c.parts.join(':')
 if(i===tab){const timer=$('#count');if(timer.dataset.value!==v){timer.dataset.value=v;timer.innerHTML=c.pending?v:c.parts.map(n=>'<span>'+n+'</span>').join(':')};$('#slot').textContent=c.label+'（北京时间）'}
 $('#t'+i).textContent=v;const date=new Date((c.pending?c.prev:c.next)+28800000),r=rows[i][0]
 const year=r?.issue?.length===7?Number(r.issue.slice(0,4)):r?.time?new Date(r.time+28800000).getUTCFullYear():0
 const n=year&&date.getUTCFullYear()>year?1:r?Number(r.issue.slice(-3))+1:0
 $('#when'+i).textContent=(n?'第'+String(n).padStart(3,'0')+'期':'下期')+'：'+(date.getUTCMonth()+1)+'月'+date.getUTCDate()+'日 星期'+'日一二三四五六'[date.getUTCDay()]+' '+c.label.slice(-5)
 })
}
function render(){
 const g=games[tab],r=rows[tab][0]
 $('#label').textContent=g.name+'开奖倒计时'
 root.querySelectorAll('[data-link]').forEach(a=>a.href=hub(a.dataset.link))
 root.querySelectorAll('[data-i]').forEach((a,i)=>a.setAttribute('aria-pressed',i===tab))
 $('#ticket').innerHTML=`<a href="${hub('history')}">${issue(r)}<b>往期记录 ›</b></a>${line(r,true)}`
 $('#all-draws').innerHTML=games.map((game,i)=>`<article><div><span>${game.name}${rows[i][0]?'第<b>'+rows[i][0].issue.slice(-3)+'</b>期':''}</span><time id="t${i}"></time><a href="${hub('history',i)}">历史记录</a></div>${line(rows[i][0])}<div><span id="when${i}"></span><button data-reload>刷新</button></div></article>`).join('')
 paintAtlas()
 update()
}
async function refresh(){
 if(busy)return;busy=true
 $('#msg').textContent='正在刷新…'
 const fetchData=async url=>{const r=await fetch('https://789012.com'+url,{cache:'no-store',signal:AbortSignal.timeout(9000)});if(!r.ok)throw Error();return r.json()}
 const clockRead=Periods.sync()
 const cfgRead=XG26.read();const payload=await Promise.allSettled([games[0].url,games[1].url,'/data/site-config.json'].map(fetchData))
 clockRead.then(()=>{paintAnalysis();update()})
 configure(await cfgRead)
 const errors=[]
 games.forEach((g,i)=>{try{const a=parse(i,payload[[0,1,1,2][i]].value);if(!a.length)throw Error();rows[i]=a}catch{errors.push(g.name)}})
 busy=false;$('#msg').textContent=errors.length?errors.join('、')+' 暂未更新，请稍后刷新':''
 render()
}
$('#gamebar').onclick=e=>{let btn=e.target.closest('button');if(!btn)return;tab=Number(btn.dataset.i);history.replaceState(null,'','?game='+keys[tab]);selectOld();render();scrollTo(0,0)}
root.addEventListener('click',e=>{if(e.target.closest('[data-reload]'))refresh()})
addEventListener('scroll',()=>{const current=$('#atlas').getBoundingClientRect().top<210?'#atlas':$('#records').getBoundingClientRect().top<210?'#records':'#mast';root.querySelectorAll('#dock a').forEach(a=>a.classList.toggle('active',a.hash===current))},{passive:true})
/* 只控制资料公布时间。号码展示和历史查询独立读取。 */
const Periods=(function(){
 const delay=5*3600000,keys=['xg','xa','hk']
 let clock={},busy=null
 function sync(){
  if(busy)return busy
  busy=fetch('https://789012.com/data/tree-periods.json?t='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).then(d=>{
   if(!d||!d.xa||!d.hk)return
   clock=d
  }).catch(()=>{}).finally(()=>{busy=null})
  return busy
 }
 function published(q,key){
  if(key==='xa'||key==='hk')return Number(clock[key]?.[q.issue])||0
  const t=Number(q.time)||Date.parse(q.publishedAt||'')
  return Math.max(t||0,Date.parse(q.visibleFrom||'')||0)
 }
 function split(source,mode,now=Date.now()){
  const key=typeof mode==='number'?keys[mode]:mode
  const rows=source.filter(q=>q&&/^\d{1,10}$/.test(q.issue)&&q.nums?.length===7)
  const ready=[],held=[]
  for(const q of rows){
   const start=published(q,key)
   if(start>0&&now>=start+delay)ready.push(q)
   else held.push(q)
  }
  const last=rows[0],start=last&&published(last,key)
  const waiting=!!last&&(!start||now<start+delay)
  const next=last?(waiting?+last.issue:(/^(xg|xa|hk|mo)$/.test(key)&&new Date((last.time||start||0)+28800000+86400000).toISOString().slice(5,10)==='01-01'?1:+last.issue+1)):0
  const label=next?String(next).slice(-3).padStart(3,'0')+'期':'下期'
  const until=start?new Date(start+delay+28800000).toISOString():''
  const status=waiting?(until?until.slice(5,10)+' '+until.slice(11,16)+' 公布':'等待核对时间'):'待开'
  return {ready,waiting,next,label,status,when:start?start+delay:0}
 }
 function pending(p,caption){
  const el=document.createElement('div')
  el.className='period-next'
  el.innerHTML='<b>'+p.label+'</b><span>'+caption+'</span><strong>'+p.status+'</strong>'
  return el.outerHTML
 }
 return {sync,split,published}
})()

const zodiac2026='马蛇龙兔虎牛鼠猪狗鸡猴羊'
const fiveElements=[[4,5,12,13,26,27,34,35,42,43],[8,9,16,17,24,25,38,39,46,47],[1,14,15,22,23,30,31,44,45],[2,3,10,11,18,19,32,33,40,41,48,49],[6,7,20,21,28,29,36,37]]
const face=z=>{
 const i=animals.indexOf(z)
 return i<0?'':`<i class="coin" data-animal="${z}" aria-hidden="true" style="background-position:${i%4*100/3}% ${Math.floor(i/4)*50}%"></i>`
}
const blocks=list=>'<div class="tiles">'+list.map(n=>'<b class="'+attrs(n).color+'">'+attrs(n).c+'</b>').join('')+'</div>'
const table=[...zodiac2026].map((z,i)=>`<div><div class="kin">${z}${face(z)}<span>[冲${animals[(animals.indexOf(z)+6)%12]}]</span></div>${blocks([1,13,25,37,49].map(n=>n+i).filter(n=>n<=49))}</div>`).join('')
$('#chart').innerHTML=table
$('#elements').innerHTML=fiveElements.map((ns,i)=>`<div><strong>${'金木水火土'[i]}</strong>${blocks(ns)}</div>`).join('')
$('#signs').innerHTML=[...animals].map(z=>`<button type="button" data-sign="${z}">${face(z)}<span>${z} <b></b></span></button>`).join('')
$('#numbers').innerHTML=Array.from({length:49},(_,i)=>`<button type="button" class="${attrs(i+1).color}" data-num="${i+1}">${attrs(i+1).c}</button>`).join('')
const choices=games.map(()=>({z:null,n:1}))
let boundary=0
function paintAnalysis(){
 const p=Periods.split(rows[tab],tab),r=p.ready[0]
 boundary=p.waiting?p.when:0
 $('#upcoming').hidden=!rows[tab].length
 $('#stage').textContent='第'+p.label+' · '+p.status
 if(!r){$('#analysis').innerHTML='<p>'+(rows[tab].length?'等待首期资料公布':busy?'正在读取开奖…':'暂无完整记录')+'</p>';return}
 const ratio=(k,v)=>{const count=r.nums.filter(n=>n[k]===v).length;return count+' : '+(7-count)}
 const a=r.s, stats=[['七码和值',r.nums.reduce((t,n)=>t+Number(n.c),0)],['大小比',ratio('size','大')],['单双比',ratio('odd','单')],['特码合数',a.sum]]
 $('#analysis').innerHTML=`<div class="reveal">${face(a.z)}<div><strong>${games[tab].name} · ${issue(r)} 特码</strong><div><b>${a.c}</b> ${a.z} / ${a.color}波</div></div><div class="badge"><strong>${a.size}${a.odd}</strong>${a.head}头 · ${a.tail}尾</div></div><div class="metrics">${stats.map(([name,v])=>'<div>'+name+'<b>'+v+'</b></div>').join('')}</div>`
}
function paintSigns(){
 const recent=rows[tab].slice(0,30).filter(r=>r.s.z!=='—')
 const z=choices[tab].z||recent[0]?.s.z
 $('#signCount').textContent=recent.length?'近 '+recent.length+' 期 · 特码出现次数':'暂无生肖记录'
 for(const b of root.querySelectorAll('#signs button')){
  b.setAttribute('aria-pressed',b.dataset.sign===z)
  b.querySelector('b').textContent=recent.length?recent.filter(r=>r.s.z===b.dataset.sign).length:'—'
 }
 const hits=recent.filter(r=>r.s.z===z)
 $('#hits').innerHTML=z?'<strong>'+z+'肖</strong>'+(hits.map(r=>`<span>${issue(r)} <b class="${r.s.color}">${r.s.c}</b></span>`).join('')||(recent.length?'所列期次中未出现':'暂无记录')):'暂无记录'
}
function paintNumber(){
 const n=attrs(choices[tab].n),list=rows[tab]
 const count=list.filter(r=>r.nums.some(q=>q.c===n.c)).length
 for(const b of root.querySelectorAll('#numbers button')) b.setAttribute('aria-pressed',Number(b.dataset.num)===choices[tab].n)
 $('#detail').innerHTML=`<b class="${n.color}">${n.c} · ${n.color}波</b>　${n.size}${n.odd}　${n.head}头${n.tail}尾　合数 ${n.sum}<small>点选号码查阅 · ${list.length?'在现有 '+list.length+' 期中出现 '+count+' 次':'暂无开奖记录'}</small>`
}
function paintAtlas(){paintAnalysis();paintSigns();paintNumber()}
$('#signs').onclick=e=>{const b=e.target.closest('button');if(b){choices[tab].z=b.dataset.sign;paintSigns()}}
$('#numbers').onclick=e=>{const b=e.target.closest('button');if(b){choices[tab].n=Number(b.dataset.num);paintNumber()}}

XG26.watch(render,refresh);refresh();render();setInterval(update,1000);setInterval(()=>{if(!document.hidden)refresh()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
function selectOld(){
 const key=['newhk','newmo','hk'][tab]
 const item=document.querySelector('#channels [data-k="'+key+'"],#tabs [data-k="'+key+'"],#tabs [data-g="'+key+'"]')
 if(item&&!item.classList.contains('on'))item.click()
}
if(tab)selectOld()
window.addEventListener('load',()=>{if(tab)selectOld()})
let prevY=scrollY
window.addEventListener('scroll',()=>{
 if(Math.abs(prevY-scrollY)<6&&scrollY>48)return
 $('#dock').classList.toggle('away',scrollY>prevY&&scrollY>48)
 prevY=scrollY
},{passive:true})
root.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a?.hash||a.getRootNode()!==root)return
 const destination=root.getElementById(a.hash.slice(1))
 if(!destination)return
 e.preventDefault()
 destination.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
const floats23=$('.float23'), end23=$('#four')
function place23(){floats23.hidden=scrollY<60||end23.getBoundingClientRect().bottom>innerHeight-180}
place23()
window.addEventListener('scroll',place23,{passive:true})
window.addEventListener('resize',place23)
if(window.ResizeObserver)new ResizeObserver(place23).observe(end23)
const portrait23=new Image()
portrait23.onload=()=>$('#wealth').classList.add('portraits23')
portrait23.src='signs23.webp'

 // Stage coordinates match the three rows of the home artwork.
;(()=>{
const scene=0,hero=$('.hero'),links=[...root.querySelectorAll('#doors a')]
if(!hero||links.length!==4)return
const {PI,sin,cos,sqrt,abs,min,max,pow}=Math,tau=2*PI
const clip=x=>min(1,max(x,0)),ease=x=>clip(x)**2*(3-2*clip(x))
const path=d=>typeof d==='string'?new Path2D(d):d
function oval(x,y,w,h=w){const p=new Path2D;p.ellipse(x,y,w,h,0,0,tau);return p}
function fill(c,d,col){c.fillStyle=col;c.fill(path(d))}
function stroke(c,d,col,w=3){c.lineWidth=w;c.strokeStyle=col;c.stroke(path(d))}
function line(c,x,y,u,v,col,w){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function stops(g,s){s.forEach((a,i)=>g.addColorStop(i/(s.length-1),a));return g}
const grad=(c,x,y,u,v,...s)=>stops(c.createLinearGradient(x,y,u,v),s)
const gold=(c,y,h)=>grad(c,0,y,0,y+h,'#fffce1','#ffdc56','#cf6405','#ffed85','#9b3e02')
function aura(c,x,y,r,col='#ffaf20'){if(r<.5)return;fill(c,oval(x,y,r),stops(c.createRadialGradient(x,y,0,x,y,r),['#ffffdf',col+'ba',col+'38',col+'00']))}
function star(c,x,y,r,col){if(r<1)return;aura(c,x,y,r*1.6,col);c.save();c.translate(x,y);c.scale(r,r);fill(c,'M0 -1L.12 -.12L.73 0L.1 .1L0 1L-.1 .1L-.73 0L-.1 -.1Z','#fffce7');c.restore()}
function surface(w,h,f){const cv=document.createElement('canvas');cv.width=w;cv.height=h;f(cv.getContext('2d'));return cv}
function part(c,src,d,x,y,a=0,dx=0,dy=0,z=1){
 c.save();c.translate(x+dx,y+dy);c.rotate(a);c.scale(z,z);c.translate(-x,-y);c.clip(path(d));c.drawImage(src,0,0);c.restore()
}
function trail(c,x,y,r,a,b,col,w=4){const p=new Path2D;p.arc(x,y,r,a,b);stroke(c,p,col,w)}
function dial(c,x,y,r,t,purple){
 c.save();c.translate(x,y);c.rotate(purple?.21:0)
 const g=stops(c.createRadialGradient(0,-12,1,0,0,r),['#fffde8','#ffe4b7','#cc8737'])
 fill(c,oval(0,0,r),g);stroke(c,oval(0,0,r),'#874303',3)
 for(let j=0;j<60;j++){c.rotate(tau/60);line(c,0,3-r,0,(j%5?7:16)-r,'#602901',j%5?1.4:4)}
 if(!purple){for(let i=0;i<2;i++){
 c.save();c.translate((i*2-1)*16,35);c.rotate(t*(i?-2:2));fill(c,oval(0,0,17),'#5d2c07')
 for(let j=0;j<8;j++){c.rotate(PI/4);line(c,0,8,0,15,'#ffcf54',5)}c.restore()}}
 function hand(a,n,w,color){c.save();c.rotate(a);stroke(c,'M0 12V-'+n,color,w);c.restore()}
 hand(t*.31-.9,r*.52,8,'#512305');hand(2.1*t+1,r*.8,5,'#141b34');hand(t*5.7,r*.87,2.5,'#e1320b')
 fill(c,oval(0,0,8),gold(c,-8,16));c.restore()
}
function coin(c,x,y,r,turn){
 c.save();c.translate(x,y);c.rotate(.24*sin(turn));const w=r*(.1+.9*abs(cos(turn)))
 fill(c,oval(0,3,w+1,r),'#984102');fill(c,oval(0,0,w,r),gold(c,-r,2*r));stroke(c,oval(0,0,w*.76,r*.77),'#cd6004',2)
 c.fillStyle='#8d3000';c.fillRect(-w*.25,-r*.25,w*.5,r*.5);c.restore()
}
function make(i,s,c){
 if(i===0){
 const muzzle='M860 168 L887 163 Q912 124 934 134 L946 151 Q926 183 907 191 L882 226 860 218 873 203Z'
 const bell='M947 294Q952 275 970 274Q998 274 1001 302Q1001 331 971 331Q944 331 947 294'
 return t=>{
 const a=t%4.8,b=sin(PI*clip((a-.1)/1.55)),phase=sin(t*3.5)
 fill(c,'M0 0H840V418H0Z',grad(c,0,0,840,0,'#de2104','#ff7600','#ffac0788','#f60a0000'))
 c.save();c.clip(new Path2D('M0 0H642L564 418H0Z'))
 for(let n=0;n<18;n++)line(c,n*56-210+t*11%56,418,n*56+t*11%56,0,'#fff79a22',10)
 c.restore()
 // Turn the relief ball under the stationary paw.
 const orb=oval(804,396,105)
 part(c,s,orb,804,396,.78*sin(1.55*t))
 stroke(c,orb,'#febe45',3)
 part(c,s,'M710 230H900L899 291L814 286L752 297L720 317Z',0,0)
 fill(c,bell,'#602508')
 part(c,s,bell,973,266,.47*phase*(.4+.6*b))
 fill(c,muzzle,'#411003')
 part(c,s,muzzle,940,138,-.23*b)
 const shut=sin(PI*clip((a-3.69)/.35))
 fill(c,oval(894,82,11,6*shut+.05),'#c47822')
 star(c,893,80,(1-shut)*(9+7*b))
 if(b>0){aura(c,867,153,72*b);for(let j=0;j<3;j++){const p=(a*1.9+j/3)%1
 c.save();c.globalAlpha=b*(1-p);c.translate(844-108*p,153);c.scale(.5,1);trail(c,0,0,36+120*p,1.7,4.4,'#ffda54',11);c.restore()}}
 for(let n=0;n<7;n++){
 const u=clip((a-.47-.16*n)/1.61)
 if(u<=0||u>=1)continue
 const x=863-u*(132+n%3*37),y=155-(338+n%3*69)*u+(641+n%3*69)*u*u,r=(25+n%3*4)*ease(u*8)
 for(let k=1;k<8;k++)aura(c,x+4*k,y+k*(6-22*u),14-k,'#ffd640')
 if(n%2){coin(c,x,y,r,u*15);continue}
 const col=['#e00024','#01cc8a','#139bff','#dd0aff'][n/2]
 fill(c,oval(x,y,r),stops(c.createRadialGradient(x-r*.42,y-r*.43,0,x,y,r),['#ffffe8',col,'#410813']))
 stroke(c,oval(x,y,r),'#ffdf7c',3);star(c,x-r*.5,y-r*.53,14)
 }
 }
 }
 if(i===1){
 const glass='M125 84L236 84C247 132 186 146 186 169C186 190 245 204 236 271L126 271C113 205 176 194 176 169C176 144 117 134 125 84'
 return t=>{
 const a=t%5,p=clip(a/3.95),flip=ease((a-4)/.94)
 fill(c,'M0 0H362V362H0Z',grad(c,0,0,322,340,'#420002','#a60002','#4c0014'))
 c.translate(181,178);c.rotate(PI*flip);c.scale(1-.14*sin(PI*flip),1-.14*sin(PI*flip));c.translate(-181,-178)
 part(c,s,'M69 32Q180 -22 291 30L284 83 267 90 267 114Q326 140 272 223L273 271 294 288 291 329Q181 370 70 328L67 286 91 267 91 220Q40 147 93 115L99 78 63 67Z',0,0)
 c.clip(path(glass));fill(c,glass,grad(c,122,0,241,0,'#ffdfac','#7f291d','#541009','#b44020','#fffddc'))
 const top=169-80*sqrt(1-p),bottom=271-p*53
 fill(c,'M112 '+top+'H252V170H112Z',gold(c,top,84))
 fill(c,'M115 '+bottom+'Q150 '+bottom+' 181 '+(bottom-19*p)+' Q200 '+bottom+' 248 '+bottom+'V275H115Z',gold(c,bottom-20,72))
 if(p<1){line(c,181,169,181,bottom-16*p,'#ffda44',4)
 for(let j=0;j<26;j++){const v=(t*1.8+j*.389)%1;fill(c,oval(181+4*sin(j*19)*v,169+(bottom-169)*v*v,2),'#fffde3')}}
 stroke(c,glass,'#ffefcf',6);line(c,142,92,147,110,'#fff9',7)
 }
 }
 if(i===2){
 const brush='M169 274C191 249 176 225 196 199L277 44Q303 17 306 58L230 205C213 253 191 252 169 274'
 const strokes=[[104,152,187,132],[117,186,191,168],[146,144,165,213],[106,233,222,205]]
 return t=>{
 const a=t%5.3,p=clip((a-.15)/3.4)*4
 c.fillStyle=grad(c,0,0,0,362,'#051235','#123675','#03102a');c.fillRect(0,0,362,362)
 for(let n=0;n<30;n++)star(c,n*43%362,(n*123)%362,4+3*sin(t*2+n))
 const sheet='M44 103L218 57Q230 148 310 238L99 299Z'
 fill(c,sheet,grad(c,86,90,138,300,'#834315','#e3ad5a','#ffdf97','#ffebc2','#de9e4c','#fff2bf'))
 stroke(c,sheet,'#ffc970',3)
 stroke(c,'M67 127L204 94Q230 170 271 227L105 265Z','#bf762d',3)
 part(c,s,'M13 107Q9 76 48 79L223 47Q264 49 249 89L54 133Q19 138 13 107Z',0,0)
 part(c,s,'M70 300L83 279L106 275L119 307L226 274L237 243L291 218Q350 199 349 255L323 277L118 334Q73 333 70 300Z',0,0)
 fill(c,'M105 275L235 238L245 286L117 322Z',grad(c,169,254,184,305,'#a95e19','#ffe2a5','#fff9c7','#d28948','#88420f'))
 let x=106,y=150
 c.save();c.globalAlpha=1-ease((a-4.4)/.7)
 strokes.forEach(([x0,y0,x1,y1],n)=>{
 const u=clip((p-n)/.78);if(!u)return
 x=x0+(x1-x0)*u;y=y0+(y1-y0)*u
 line(c,x0,y0,x,y,'#763206',11);line(c,x0,y0,x-2,y-2,'#35100c',6)
 })
 if(p<4){
 const j=Math.floor(p),v=ease((p-j-.78)/.22),next=strokes[j+1]||[215,230]
 x+=(next[0]-x)*v;y+=(next[1]-y)*v-21*sin(PI*v)
 }
 if(p>=4){fill(c,'M217 222h23v23h-23Z','#c6000b');stroke(c,'M223 227h10v12h-10Z','#ffe5a2',2)}
 c.restore()
 const reset=ease((a-4.58)/.68)
 x+=(104-x)*reset;y+=(152-y)*reset
 const r=ease((a-3.55)/.65)-reset
 const tx=x*(1-r)+144*r,ty=y*(1-r)+231*r
 c.save();c.translate(tx,ty);c.rotate(.29+.07*sin(t*5));c.scale(.79,.79);c.translate(-169,-274)
 part(c,s,brush,0,0)
 c.restore()
 }
 }
 if(i===3)return t=>{
 const a=t%5
 c.fillStyle=grad(c,0,0,0,330,'#003b32','#006244','#002816');c.fillRect(0,0,362,362)
 for(let j=0;j<6;j++)line(c,15,35+50*j,348,35+50*j,'#9fffc433',2)
 part(c,s,'M31 222Q211 138 256 74L209 71L319 20L304 108L288 91Q207 191 31 222Z',0,0)
 for(let j=0;j<5;j++){
 const x=45+55*j,y=[243,216,189,157,115][j],h=285-y,u=ease((a-j*.31)/.93)-ease((a-3.9+j*.08)/.85)
 const z=285-h*u
 if(u>0){c.fillStyle=grad(c,x,0,x+46,0,'#ffc547','#ffffbc','#ffb312','#ac4604');c.fillRect(x,z,45,h*u);c.fillStyle='#fff9b5';c.fillRect(x,z,45,5);star(c,x+21,z,18*sin(PI*u))}
 }
 part(c,s,'M0 280L135 272L200 278L294 265L317 248L332 263L362 262V362H0Z',0,0)
 const k=ease((a-1)/2.4);star(c,50+251*k,210-73*k-100*k**3,32*sin(PI*k))
 }
 return t=>{
 const d=t%6,angle=PI/3*(Math.floor(d)+ease((d%1)/.65))
 part(c,s,oval(181,169,133),181,169,angle)
 part(c,s,oval(181,169,60),181,169,-t*.65)
 for(let j=0;j<12;j++){const a=j*PI/6;star(c,181+144*cos(a),169+144*sin(a),17*max(0,cos(a-3*t))**9)}
 }
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const targets=[hero,...links],layers=[],tracks=[]
let on=true,playing=false,elapsed=0,last=0,id=0
function install(img,wide){
 const start=wide?0:1,end=wide?1:5
 for(let i=start;i<end;i++){
 const w=wide?1254:362,h=wide?418:362
 const src=surface(w,h,c=>c.drawImage(img,wide?0:(i-1)*362,wide?[0,416,835][scene]:[0,360,721][scene],w,wide?[415,418,419][scene]:[360,361,365][scene],0,0,w,h))
 const canvas=document.createElement('canvas'),scale=wide?.72:.69
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 canvas.className='stage23';canvas.setAttribute('aria-hidden','true');canvas.hidden=true
 const c=canvas.getContext('2d',{alpha:false})
 c.scale(canvas.width/w,canvas.height/h);c.lineCap='round';c.lineJoin='round'
 const render=make(i,src,c)
 targets[i].appendChild(canvas);layers[i]=canvas
 tracks[i]=t=>{c.save();c.drawImage(src,0,0);render(t);c.restore();canvas.hidden=false}
 }
 resume()
}
function loop(ms){
 if(!last||ms-last>=33){
  if(last)elapsed+=min(100,ms-last)*.001
  last=ms
  tracks.forEach(f=>f(elapsed))
 }
 id=requestAnimationFrame(loop)
}
function resume(){
 const go=on&&!document.hidden&&!reduced.matches
 if(go&&!playing&&tracks.length){playing=true;last=0;id=requestAnimationFrame(loop)}
 if(!go){playing=false;cancelAnimationFrame(id);layers.forEach(el=>el.hidden=true)}
}
let loading=false
function load(){if(loading||reduced.matches)return;loading=true
 for(const wide of [true,false]){const im=new Image;im.onload=()=>install(im,wide);im.src=wide?'panels23.webp':'icons23.webp'}
}
if('IntersectionObserver'in window){
 const visible=new Set(targets)
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target)
 on=!!visible.size;resume()})
 targets.forEach(el=>io.observe(el))
}
document.addEventListener('visibilitychange',resume)
const preference=()=>{load();resume()}
if(reduced.addEventListener)reduced.addEventListener('change',preference);else reduced.addListener(preference)
load()
})()

})()