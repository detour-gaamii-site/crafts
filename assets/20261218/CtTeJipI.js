const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/20261218/1sKVtyI02.js","assets/20261218/BSE4NP-h.js","assets/20261218/index-DaOjwhtN.js","assets/20261218/BUWcTJC0.js","assets/20261218/BwKW5EC_.js","assets/20261218/CBEgvojY.js","assets/20261218/BfERwAUF.js","assets/20261218/DF1lw3HS.js","assets/20261218/BsLoQAJT.js","assets/20261218/BePpLgjC.js","assets/20261218/Br_NjzIf.js","assets/20261218/C8ZrNjSM.js","assets/20261218/CJ-9Hvim.js","assets/20261218/MhM3JIza.js","assets/20261218/aGUHV-CJ.js","assets/20261218/baA60nuc.js","assets/20261218/KL49Xcm2.js","assets/20261218/Dmju2DuU.js","assets/20261218/C1H6421T.js","assets/20261218/FWfA8m3T.js","assets/20261218/index-DDeLrWfN.css","assets/20261218/DDFkoNEA.js","assets/20261218/gIXKXaHB.js","assets/20261218/BUQJOaIX2.js","assets/20261218/C0GRM3jz.js","assets/20261218/D3hmz3my2.js","assets/20261218/u9RUzwPd.js","assets/20261218/Dv2SDMbF2.js","assets/20261218/CVugxdUq.js"])))=>i.map(i=>d[i]);
import{r as e,t}from"./BSE4NP-h.js";import{D as n,S as r,c as i,t as a,x as o}from"./BfERwAUF.js";import{A as s,B as c,Bt as l,D as u,F as d,Ht as f,I as ee,J as te,Jt as ne,M as p,N as re,Nt as m,O as ie,P as h,Tt as ae,U as oe,V as se,Vt as ce,a as le,d as g,f as _,ht as ue,it as de,j as fe,lt as pe,m as me,nn as he,o as ge,p as v,q as y,qt as b,r as _e,rt as ve,tn as ye,tt as be,vt as xe,w as Se,z as Ce,zt as we}from"./CBEgvojY.js";import{a as Te,i as Ee,n as De,t as Oe}from"./Br_NjzIf.js";import{a as ke,s as Ae}from"./C8ZrNjSM.js";import{t as je,y as Me}from"./BwKW5EC_.js";import{u as x}from"./DF1lw3HS.js";import{c as S,l as Ne,s as C}from"./CJ-9Hvim.js";import{a as Pe,i as Fe,n as Ie,r as Le,t as Re}from"./C0GRM3jz.js";import"./aGUHV-CJ.js";import{t as w}from"./DDFkoNEA.js";import{t as T}from"./baA60nuc.js";import{t as ze}from"./FWfA8m3T.js";import{t as Be}from"./KL49Xcm2.js";import{t as Ve}from"./BUWcTJC0.js";import{i as He,l as E,u as Ue}from"./Dmju2DuU.js";import"./C1H6421T.js";import{l as D}from"./index-DaOjwhtN.js";import{t as We}from"./CCSDy12s.js";var[O,k]=f({name:`TabsContext`,hookName:`useTabsContext`,providerName:`<TabsProvider />`}),A=e(t(),1),j=e(n(),1),Ge=p(),M=(0,j.forwardRef)((e,t)=>{let[n,r]=Ge(e,[`value`]),i=k(),a=Ae({...Ne(),present:i.value===e.value,immediate:!0}),o=l(i.getContentProps(n),a.getPresenceProps(),r);return(0,A.jsx)(ke,{value:a,children:a.unmounted?null:(0,A.jsx)(h.div,{...o,ref:d(a.ref,t)})})});M.displayName=`TabContent`;var N=(0,j.forwardRef)((e,t)=>{let n=l(k().getIndicatorProps(),e);return(0,A.jsx)(h.div,{...n,ref:t})});N.displayName=`TabIndicator`;var P=(0,j.forwardRef)((e,t)=>{let n=l(k().getListProps(),e);return(0,A.jsx)(h.div,{...n,ref:t})});P.displayName=`TabList`;var Ke=p(),F=(0,j.forwardRef)((e,t)=>{let[n,r]=Ke(e,[`disabled`,`value`]),i=l(k().getTriggerProps(n),r);return(0,A.jsx)(h.button,{...i,ref:t})});F.displayName=`TabTrigger`;var I=u(`tabs`).parts(`root`,`list`,`trigger`,`content`,`indicator`).build(),qe=e=>e.ids?.root??`tabs:${e.id}`,L=e=>e.ids?.list??`tabs:${e.id}:list`,R=(e,t)=>e.ids?.content?.(t)??`tabs:${e.id}:content-${t}`,z=(e,t)=>e.ids?.trigger?.(t)??`tabs:${e.id}:trigger-${t}`,B=e=>e.ids?.indicator??`tabs:${e.id}:indicator`,Je=e=>e.getById(L(e)),Ye=(e,t)=>e.getById(R(e,t)),V=(e,t)=>t==null?null:e.getById(z(e,t)),H=e=>e.getById(B(e)),U=e=>{let t=`[role=tab][data-ownedby='${CSS.escape(L(e))}']:not([disabled])`;return oe(Je(e),t)},Xe=e=>ye(U(e)),Ze=e=>he(U(e)),Qe=(e,t)=>c(U(e),z(e,t.value),t.loopFocus),$e=(e,t)=>se(U(e),z(e,t.value),t.loopFocus),W=e=>({x:e?.offsetLeft??0,y:e?.offsetTop??0,width:e?.offsetWidth??0,height:e?.offsetHeight??0}),et=(e,t)=>W(Ce(U(e),z(e,t)));function tt(e,t){let{state:n,send:r,context:i,prop:a,scope:o}=e,s=a(`translations`),c=n.matches(`focused`),l=a(`orientation`)===`vertical`,u=a(`orientation`)===`horizontal`,d=a(`composite`);function f(e){return{selected:i.get(`value`)===e.value,focused:i.get(`focusedValue`)===e.value,disabled:!!e.disabled}}return{value:i.get(`value`),focusedValue:i.get(`focusedValue`),setValue(e){r({type:`SET_VALUE`,value:e})},clearValue(){r({type:`CLEAR_VALUE`})},setIndicatorRect(e){r({type:`SET_INDICATOR_RECT`,id:z(o,e)})},syncTabIndex(){r({type:`SYNC_TAB_INDEX`})},selectNext(e){r({type:`TAB_FOCUS`,value:e,src:`selectNext`}),r({type:`ARROW_NEXT`,src:`selectNext`})},selectPrev(e){r({type:`TAB_FOCUS`,value:e,src:`selectPrev`}),r({type:`ARROW_PREV`,src:`selectPrev`})},focus(){let e=i.get(`value`);e&&V(o,e)?.focus()},getRootProps(){return t.element({...I.root.attrs,id:qe(o),"data-orientation":a(`orientation`),"data-focus":m(c),dir:a(`dir`)})},getListProps(){return t.element({...I.list.attrs,id:L(o),role:`tablist`,dir:a(`dir`),"data-focus":m(c),"aria-orientation":a(`orientation`),"data-orientation":a(`orientation`),"aria-label":s?.listLabel,onKeyDown(e){if(e.defaultPrevented||de(e)||!xe(e.currentTarget,ve(e)))return;let t={ArrowDown(){u||r({type:`ARROW_NEXT`,key:`ArrowDown`})},ArrowUp(){u||r({type:`ARROW_PREV`,key:`ArrowUp`})},ArrowLeft(){l||r({type:`ARROW_PREV`,key:`ArrowLeft`})},ArrowRight(){l||r({type:`ARROW_NEXT`,key:`ArrowRight`})},Home(){r({type:`HOME`})},End(){r({type:`END`})}}[be(e,{dir:a(`dir`),orientation:a(`orientation`)})];if(t){e.preventDefault(),t(e);return}}})},getTriggerState:f,getTriggerProps(e){let{value:n,disabled:s}=e,c=f(e);return t.button({...I.trigger.attrs,role:`tab`,type:`button`,disabled:s,dir:a(`dir`),"data-orientation":a(`orientation`),"data-disabled":m(s),"aria-disabled":s,"data-value":n,"aria-selected":c.selected,"data-selected":m(c.selected),"data-focus":m(c.focused),"aria-controls":c.selected?R(o,n):void 0,"data-ownedby":L(o),"data-ssr":m(i.get(`ssr`)),id:z(o,n),tabIndex:c.selected&&d?0:-1,onFocus(){r({type:`TAB_FOCUS`,value:n})},onBlur(e){e.relatedTarget?.getAttribute(`role`)!==`tab`&&r({type:`TAB_BLUR`})},onClick(e){e.defaultPrevented||pe(e)||s||(ue()&&e.currentTarget.focus(),r({type:`TAB_CLICK`,value:n}))}})},getContentProps(e){let{value:n}=e,r=i.get(`value`)===n;return t.element({...I.content.attrs,dir:a(`dir`),id:R(o,n),tabIndex:d?0:-1,"aria-labelledby":z(o,n),role:`tabpanel`,"data-ownedby":L(o),"data-selected":m(r),"data-orientation":a(`orientation`),hidden:!r})},getIndicatorProps(){let e=i.get(`indicatorRect`),n=e==null||e.width===0&&e.height===0&&e.x===0&&e.y===0;return t.element({id:B(o),...I.indicator.attrs,dir:a(`dir`),"data-orientation":a(`orientation`),hidden:n,style:{"--transition-property":`left, right, top, bottom, width, height`,"--left":b(e?.x),"--top":b(e?.y),"--width":b(e?.width),"--height":b(e?.height),position:`absolute`,willChange:`var(--transition-property)`,transitionProperty:`var(--transition-property)`,transitionDuration:`var(--transition-duration, 150ms)`,transitionTimingFunction:`var(--transition-timing-function)`,[u?`left`:`top`]:u?`var(--left)`:`var(--top)`}})}}}var{createMachine:nt}=we(),rt=nt({props({props:e}){return{dir:`ltr`,orientation:`horizontal`,activationMode:`automatic`,loopFocus:!0,composite:!0,navigate(e){Me(e.node)},defaultValue:null,...e}},initialState(){return`idle`},context({prop:e,bindable:t}){return{value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),onChange(t){e(`onValueChange`)?.({value:t})}})),focusedValue:t(()=>({defaultValue:e(`value`)||e(`defaultValue`),sync:!0,onChange(t){e(`onFocusChange`)?.({focusedValue:t})}})),ssr:t(()=>({defaultValue:!0})),indicatorRect:t(()=>({defaultValue:null}))}},watch({context:e,prop:t,track:n,action:r}){n([()=>e.get(`value`)],()=>{r([`syncIndicatorRect`,`syncTabIndex`,`navigateIfNeeded`])}),n([()=>t(`dir`),()=>t(`orientation`)],()=>{r([`syncIndicatorRect`])})},on:{SET_VALUE:{actions:[`setValue`]},CLEAR_VALUE:{actions:[`clearValue`]},SET_INDICATOR_RECT:{actions:[`setIndicatorRect`]},SYNC_TAB_INDEX:{actions:[`syncTabIndex`]}},entry:[`syncIndicatorRect`,`syncTabIndex`,`syncSsr`],exit:[`cleanupObserver`],states:{idle:{on:{TAB_FOCUS:{target:`focused`,actions:[`setFocusedValue`]},TAB_CLICK:{target:`focused`,actions:[`setFocusedValue`,`setValue`]}}},focused:{on:{TAB_CLICK:{actions:[`setFocusedValue`,`setValue`]},ARROW_PREV:[{guard:`selectOnFocus`,actions:[`focusPrevTab`,`selectFocusedTab`]},{actions:[`focusPrevTab`]}],ARROW_NEXT:[{guard:`selectOnFocus`,actions:[`focusNextTab`,`selectFocusedTab`]},{actions:[`focusNextTab`]}],HOME:[{guard:`selectOnFocus`,actions:[`focusFirstTab`,`selectFocusedTab`]},{actions:[`focusFirstTab`]}],END:[{guard:`selectOnFocus`,actions:[`focusLastTab`,`selectFocusedTab`]},{actions:[`focusLastTab`]}],TAB_FOCUS:{actions:[`setFocusedValue`]},TAB_BLUR:{target:`idle`,actions:[`clearFocusedValue`]}}}},implementations:{guards:{selectOnFocus:({prop:e})=>e(`activationMode`)===`automatic`},actions:{selectFocusedTab({context:e,prop:t}){y(()=>{let n=e.get(`focusedValue`);if(!n)return;let r=t(`deselectable`)&&e.get(`value`)===n?null:n;e.set(`value`,r)})},setFocusedValue({context:e,event:t,flush:n}){t.value!=null&&n(()=>{e.set(`focusedValue`,t.value)})},clearFocusedValue({context:e}){e.set(`focusedValue`,null)},setValue({context:e,event:t,prop:n}){let r=n(`deselectable`)&&e.get(`value`)===e.get(`focusedValue`);e.set(`value`,r?null:t.value)},clearValue({context:e}){e.set(`value`,null)},focusFirstTab({scope:e}){y(()=>{Xe(e)?.focus()})},focusLastTab({scope:e}){y(()=>{Ze(e)?.focus()})},focusNextTab({context:e,prop:t,scope:n,event:r}){let i=r.value??e.get(`focusedValue`);if(!i)return;let a=Qe(n,{value:i,loopFocus:t(`loopFocus`)});y(()=>{t(`composite`)?a?.focus():a?.dataset.value!=null&&e.set(`focusedValue`,a.dataset.value)})},focusPrevTab({context:e,prop:t,scope:n,event:r}){let i=r.value??e.get(`focusedValue`);if(!i)return;let a=$e(n,{value:i,loopFocus:t(`loopFocus`)});y(()=>{t(`composite`)?a?.focus():a?.dataset.value!=null&&e.set(`focusedValue`,a.dataset.value)})},syncTabIndex({context:e,scope:t}){y(()=>{let n=e.get(`value`);if(!n)return;let r=Ye(t,n);r&&(te(r).length>0?r.removeAttribute(`tabindex`):r.setAttribute(`tabindex`,`0`))})},cleanupObserver({refs:e}){let t=e.get(`indicatorCleanup`);t&&t()},setIndicatorRect({context:e,event:t,scope:n}){let r=t.id??e.get(`value`);H(n)&&r&&V(n,r)&&e.set(`indicatorRect`,et(n,r))},syncSsr({context:e}){e.set(`ssr`,!1)},syncIndicatorRect({context:e,refs:t,scope:n}){let r=t.get(`indicatorCleanup`);if(r&&r(),!H(n))return;let i=()=>{let t=V(n,e.get(`value`));if(!t)return;let r=W(t);e.set(`indicatorRect`,e=>Te(e,r)?e:r)};i();let a=ne(...U(n).map(e=>ee.observe(e,i)));t.set(`indicatorCleanup`,a)},navigateIfNeeded({context:e,prop:t,scope:n}){let r=e.get(`value`);if(!r)return;let i=V(n,r);ae(i)&&t(`navigate`)?.({value:r,node:i,href:i.href})}}}}),it=e=>{let t=(0,j.useId)(),{getRootNode:n}=ce(),{dir:r}=re();return tt(fe(rt,{id:t,dir:r,getRootNode:n,...e}),s)},at=p(),G=(0,j.forwardRef)((e,t)=>{let[n,r]=S(e),[i,a]=at(r,[`activationMode`,`composite`,`defaultValue`,`deselectable`,`id`,`ids`,`loopFocus`,`navigate`,`onFocusChange`,`onValueChange`,`orientation`,`translations`,`value`]),o=it(i),s=l(o.getRootProps(),a);return(0,A.jsx)(O,{value:o,children:(0,A.jsx)(C,{value:n,children:(0,A.jsx)(h.div,{...s,ref:t})})})});G.displayName=`TabsRoot`;var ot=p(),K=(0,j.forwardRef)((e,t)=>{let[n,r]=S(e),[{value:i},a]=ot(r,[`value`]),o=l(i.getRootProps(),a);return(0,A.jsx)(O,{value:i,children:(0,A.jsx)(C,{value:n,children:(0,A.jsx)(h.div,{...o,ref:t})})})});K.displayName=`TabsRootProvider`;var{withProvider:q,withContext:J,useStyles:st,PropsProvider:ct}=Se({key:`tabs`});q(K,`root`,{forwardAsChild:!0});var lt=q(G,`root`,{forwardAsChild:!0}),ut=J(F,`trigger`,{forwardAsChild:!0});J(M,`content`,{forwardAsChild:!0}),J(`div`,`contentGroup`);var dt=J(P,`list`,{forwardAsChild:!0}),ft=J(N,`indicator`,{forwardAsChild:!0}),pt=`/crafts/sheepicon.svg`;function mt(e){let{children:t}=e,[n,r]=(0,j.useState)(!1),a=E(),o=()=>{r(!0)};return(0,j.useEffect)(()=>{let e=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--init-timing-phase-01`)),t=setTimeout(()=>{a.state?.enteringViaLevelOne&&r(!0)},e);return()=>clearTimeout(t)},[a.state]),v(T,{as:`header`,gap:`1`,css:[Y.style,Y.loadingStyle],children:[v(Fe,{open:n,openDelay:100,positioning:{slide:!0},children:[v(T,{as:`div`,className:`title-area`,children:[_(Pe,{asChild:!0,children:_(me,{css:Y.iconArea.style,bg:`none`,"aria-label":`タイトルアイコン。クリックで冒頭紹介を開きます`,onClick:o,children:_(w,{className:`icon`,children:_(ze,{src:pt,loading:`lazy`})})})}),v(i,{as:`h1`,display:`flex`,alignItems:`flex-end`,children:[_(x,{fontFamily:`Stick`,fontSize:{base:`2xl`,md:`2xl`,lg:`3xl`},fontWeight:`900`,textShadow:`0 0 1px red, 0 0 4px white`,children:`がみ〜工房`}),_(x,{fontFamily:`Stick`,fontSize:{base:`md`,md:`md`,lg:`lg`},lineHeight:{base:1,md:1,lg:.9},fontWeight:`bold`,textShadow:`0 0 1px red, 0 0 4px white`,paddingLeft:`3`,children:`工作室`})]})]}),_(Ee,{disabled:!0,children:_(_t,{isOpen:n,closeMyself:()=>r(!1)})})]}),_(i,{flexGrow:`1`}),_(i,{h:`100%`,display:`flex`,alignItems:`flex-end`,children:t}),_(je,{})]})}var ht={fadeInShrink:r`
    0% {
      opacity: 0;
      transform: scale(1.5);
    }
    50% {
      opacity: 0.7;
      transform: scale(1.3);
    }
    100% {
      opacity: 1;
      transform: scale(1.0);
    }
  `},Y={style:o`
    width: 100%;
    /* headerの高さは、flexの自動調整の対象外にし、ただ--header-heightの値とする */
    height: var(--header-height);
    flex-grow: 0;
    flex-shrink: 0;
    
    z-index: 1;
    box-shadow: 1px 1px 2px rgb(0 0 0 / 0.25);
    
    padding-left: 0.25rem; padding-right: 0.25rem;
    background-image: url('${`/crafts/`}/substrate_h.jpg');
    background-repeat: repeat repeat;
    /* 背景画像が読み込まれるまでの表示のため、背景を画像のメイン色で塗りつぶす */
    background-color: rgb(228 180 114);
    
    .title-area {
      background-image: url('${`/crafts/`}/substrate_h.jpg');
      background-repeat: repeat repeat;
      height: calc(100% - (1px * 2));
      margin-top: 1px;
      border-radius: 0.5rem;
      box-shadow: -1px -1px 1px rgb(255 255 255 / 0.4), 1px 1px 2px rgb(0 0 0 / 0.25);
      padding-left: 0.25rem; padding-right: 1rem;
    }
  `,loadingStyle:o`
    opacity: 0;
    transform: scale(1.2);
    animation: ${ht.fadeInShrink} calc(var(--init-timing-phase-01) * 1ms) ease-out forwards;
  `,iconArea:{style:o`
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: rgb(0 0 0 / 0.5);
        clip-path: circle(1em);
      }
      > .icon {
        width: 2.5rem;
        height: 2.5rem;
        filter: drop-shadow(1px 1px 2px rgba(150, 50, 50, 0.8)) drop-shadow(1px 3px 8px rgba(100, 100, 100, 0.5));
        
        transform: scale(1);
        opacity: 1;
        transition: opacity 0.5s ease, transform 1s cubic-bezier(0.3, 0.2, 0.8, 1.8);
        @starting-style {
          transform: scale(0.2);
          opacity: 0.1;
        }
      }
    `}},gt=(0,j.lazy)(()=>Ve(()=>import(`./1sKVtyI02.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28])));function _t(e){let{isOpen:t,closeMyself:n}=e,r=De(),[i,o]=(0,j.useState)(!1);(0,j.useEffect)(()=>{r.scrollToEdge({edge:`top`}),o(!1)},[t]);let s=(0,j.useRef)(null),c=(0,j.useRef)(null);return(0,j.useEffect)(()=>{if(s.current&&c.current){let e=e=>{!s.current||!c.current||(e.type===`mousedown`&&e.target instanceof HTMLElement&&e.target.classList.contains(`scroll-thumb`)&&o(!0),e.type===`mouseup`&&o(!1))};return s.current.addEventListener(`mousedown`,e,{passive:!0}),s.current.addEventListener(`mouseup`,e,{passive:!0}),()=>{s.current?.removeEventListener(`mousedown`,e),s.current?.removeEventListener(`mouseup`,e)}}},[]),(0,j.useEffect)(()=>{if(s.current&&c.current){let e=e=>{!s.current||!c.current||e?.constructor===MouseEvent&&!i||(e instanceof WheelEvent&&r.isAtBottom&&e.deltaY>0||typeof TouchEvent<`u`&&e instanceof TouchEvent&&r.isAtBottom||e instanceof MouseEvent&&r.isAtBottom&&i&&e.movementY>0)&&(n(),e.stopPropagation(),e.cancelable&&e.preventDefault())};return s.current.addEventListener(`wheel`,e,{passive:!1}),s.current.addEventListener(`touchmove`,e,{passive:!1}),s.current.addEventListener(`mousemove`,e,{passive:!1}),()=>{s.current?.removeEventListener(`wheel`,e),s.current?.removeEventListener(`touchmove`,e),s.current?.removeEventListener(`mousemove`,e)}}},[r,i]),_(Le,{msmDown:{"--header-padding-inline":`0.5em`},children:v(Ie,{ref:s,css:vt.content,w:`calc(100svw - (var(--body-margin) + var(--x)) * 2)`,minW:`calc(100svw - (var(--body-margin) + var(--x)) * 2)`,maxHeight:`calc(95svh - 3rem)`,children:[_(Re,{}),_(_e,{className:`close-button`,onClick:n,"aria-label":`閉じるボタン。クリックで表示している冒頭紹介を閉じます`}),v(x,{as:`div`,className:`hello`,fontSize:{base:`2xl`,md:`2xl`,lg:`3xl`},children:[_(`span`,{children:`ー\xA0`}),_(`span`,{children:`こ`}),_(`span`,{children:`ん`}),_(`span`,{children:`に`}),_(`span`,{children:`ち`}),_(`span`,{children:`は`}),_(`span`,{children:`ー`})]}),_(Oe.Provider,{scrollArea:r,children:v(Be,{children:[_(j.Suspense,{fallback:_(a,{w:`100%`,h:`120lvh`}),children:_(gt,{})}),_(`div`,{ref:c})]})})]})})}var X={slideFromTop:r`
    0% {
      transform: translate(0, -50rem);
    }
    100% {
      transform: translate(0);
    }
  `,slideToTop:r`
    0% {
      transform: translate(0);
    }
    100% {
      transform: translate(0, -1rem);
    }
  `},vt={content:o`
    position: relative;
    
    // 吹き出しの三角部分と本体部分の背景色
    --hovercard-bg: rgb(230 230 255);
    background: radial-gradient(circle at 50% calc(5lh + min(15em, 40svh, 40svw) / 2), white 0, rgb(250 250 255) min(15em, 40svh, 40svw), rgb(230 230 255) calc(min(15em, 40svh, 40svw) + 10em));
    
    padding-inline: var(--header-padding-inline, revert-rule);
    
    // 閉じるときのアニメーション
    &:is([closed], [data-closed], [data-state=closed])[data-placement^=bottom] {
      animation-name: ${X.slideToTop}, fade-out;
      animation-duration: 100ms;
    }
    // 開くときのアニメーション
    &:is([open], [data-open], [data-state=open])[data-placement^=bottom] {
      animation-name: ${X.slideFromTop}, fade-in;
      animation-duration: 1s;
    }
    > .close-button {
      position: absolute;
      top: 0.5em;
      right: 1em;
      height: 2em;
      width: 2em;
      min-width: unset;
      padding-inline: unset;
    }
    
    > .hello {
      position: relative;
      height: 6em;
      margin: 0.25em auto;
      font-family: Stick;
      font-weight: 900;
      text-shadow: 0 0 1px red;
      
      > span {
        position: absolute;
        top: 0;
        left: calc(50% - 0.5em);
        transform-origin: center 15lh;
      }
      > span:nth-of-type(n) {
        transform: rotate(calc(6deg * (var(--number) - 4)));
      }
      > span:first-of-type, span:last-of-type {
        font-size: 0.5em;
      }
      > span:nth-of-type(1) { --number: 1; }
      > span:nth-of-type(2) { --number: 2; }
      > span:nth-of-type(3) { --number: 3; }
      > span:nth-of-type(4) { --number: 4; }
      > span:nth-of-type(5) { --number: 5; }
      > span:nth-of-type(6) { --number: 6; }
      > span:nth-of-type(7) { --number: 7; }
    }
  `},yt=`data:image/svg+xml,%3csvg%20id='block_small'%20width='128mm'%20height='128mm'%20version='1.1'%20viewBox='0%200%20128%20128'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20transform='translate(-12.433%203.2434)'%20fill='%23f00'%20stroke-width='0'%3e%3cpath%20transform='matrix(.18861%200%200%20.21924%2023.065%206.7685)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.601'/%3e%3cpath%20transform='matrix(.16572%200%200%20.19959%2024.857%209.4772)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(1%200%200%20.95124%20-13.749%20-67.803)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.97456%200%200%20.92321%20-11.979%20-63.812)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(1%200%200%20.95124%2043.61%20-67.855)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.97456%200%200%20.92321%2045.38%20-63.864)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(.18861%200%200%20.21924%20105.96%206.7087)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.16572%200%200%20.19959%20107.76%209.4174)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(.18861%200%200%20.21924%2051.765%20-21.913)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.16572%200%200%20.19959%2053.557%20-19.204)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(1%200%200%20.90224%2014.951%20-91.088)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.97456%200%200%20.841%2016.721%20-83.478)'%20d='m36.854%20110.08h49.391a1.671%201.671%2045%200%201%201.671%201.671v25.85h-53.131v-25.452a2.0697%202.0697%20135%200%201%202.0697-2.0697z'%20fill-opacity='.92381'/%3e%3cpath%20transform='matrix(.18861%200%200%20.21924%2077.305%20-21.919)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.6'/%3e%3cpath%20transform='matrix(.16572%200%200%20.19959%2079.097%20-19.21)'%20d='m38.475%20110.08h45.336a4.1035%204.1035%2045%200%201%204.1035%204.1035v23.418h-53.131v-23.83a3.6914%203.6914%20135%200%201%203.6914-3.6914z'%20fill-opacity='.92381'/%3e%3c/g%3e%3c/svg%3e`,bt=`/crafts/assets/layout-icon-block_large-19f0374662a.svg`,xt=`/crafts/assets/layout-icon-beads_small-19e2bb28ad4.svg`;function Z(){let e=Ue(),t=E(),[n,r]=(0,j.useState)(``),a=({value:t})=>{r(t),e(`/${t}`)};(0,j.useEffect)(()=>{let e=t.pathname.split(`/`)[1];e&&e!=n&&r(e)},[t]);let o=ie({lgDown:Q.base,lg:Q.lg},{ssr:!1})||Q.base;return _(lt,{onValueChange:a,value:n,fitted:{msmDown:!0,msm:!1},orientation:o.listOrientation,variant:`plain`,lazyMount:!0,unmountOnExit:!0,children:v(dt,{gap:`1px`,children:[[{value:D.block.key,srcSm:yt,srcLg:bt,title:`ブロック`,subTitle:_(g,{children:`LEGOやLaQなどのブロック系工作`})},{value:D.beads.key,srcSm:xt,srcLg:We,title:`ビーズ`,subTitle:_(g,{children:`アイロンビーズなどのビーズ3D工作`})}].map(e=>v(St,{value:e.value,tabIndex:n===e.value?-1:0,css:[Q.styles.button,o.button.style],"aria-label":`${e.subTitle}を紹介するタブのボタン。クリックすることで選択され、表示されます`,"aria-controls":``,children:[_(i,{css:[Q.styles.iconArea,o.iconArea.style],children:_(w,{className:`icon`,children:_(i,{as:`div`,maskImage:`url("${o.listOrientation==`horizontal`?e.srcSm:e.srcLg}")`,maskMode:`alpha`,maskSize:`100% auto`,maskRepeat:`no-repeat`})})}),v(i,{as:e.value===n?`h2`:`div`,css:o.title.style,children:[_(x,{as:`span`,className:`title`,children:e.title}),_(x,{as:`span`,className:`sub-title`,hideBelow:`lg`,children:e.subTitle})]})]},e.value)),_(ft,{css:Q.styles.indicator,msmDown:{roundedTop:`unset`,roundedBottom:`l2`},msm:{roundedTop:`l2`,roundedBottom:`unset`},lg:{roundedLeft:`l2`,roundedRight:`unset`}})]})})}function St(e){let{children:t,...n}=e,{targetProp:r,effectProp:i}=ge();return v(ut,{...n,...r,children:[t,_(le,{marginLeft:`calc(var(--chakra-spacing-2) * -1)`,...i})]})}var Q={styles:{button:o`
      border-top: 2px solid rgb(100 100 100 / 0.5);
      border-left: 2px solid rgb(100 100 100 / 0.5);
      border-right: 1px solid rgb(255 200 200 / 0.5);
      border-bottom: 1px solid rgb(255 200 200 / 0.5);
      background: rgb(90 30 30 / 0.3);
      color: rgb(90 30 30);
      text-shadow: 0 0 1px goldenrod;
      
      &:is([aria-selected=true], [data-selected]) {
        border-color: transparent;
        box-shadow: -1px -1px 2px rgb(255 200 200 / 9);
        background: transparent;
        color: rgb(30 30 30);
        text-shadow: 0 0 1px sandybrown;
      }
      @media (hover: hover) {
        &:not(:is([aria-selected=true], [data-selected])):hover {
          border-color: transparent;
          filter: invert(40%);
        }
      }
      &:active {
        border-color: transparent;
        background: rgb(90 30 30 / 0.4);
      }
    `,iconArea:o`
      aspect-ratio: 1 / 1;
      
      .icon {
        aspect-ratio: 1 / 1;
        background: rgb(120 60 60 / 1);
        filter: drop-shadow(10px 10px 5px rgb(90 90 30 / 0.5));
        
        *:is([aria-selected=true], [data-selected]) > & {
          background: rgb(200 50 50);
        }
        
        transition: all 1s cubic-bezier(0.3, 0.2, 0.8, 1.8);
      }
    `,indicator:o`
      background: rgb(255 255 255 / 0.7);
    `},base:{listOrientation:`horizontal`,button:{style:o`
        aspect-ratio: 3 / 2;
        position: relative;
        padding-block: unset;
        padding-inline: unset;
      `},iconArea:{style:o`
        width: var(--chakra-sizes-8);
        margin: 0 auto;
        
        .icon {
          width: var(--chakra-sizes-7);
          *:is([aria-selected=true], [data-selected]) > & {
            width: var(--chakra-sizes-8);
          }
        }
      `},title:{style:o`
        position: absolute;
        bottom: 0;
        width: 100%;
        .title {
          font-size: 0.7rem;
        }
      `}},lg:{listOrientation:`vertical`,button:{style:o`
        height: 5rem;
        width: 14rem;
        justify-content: left; 
      `},iconArea:{style:o`
        width: var(--chakra-sizes-10);
        
        .icon {
          width: var(--chakra-sizes-9);
          *:is([aria-selected=true], [data-selected]) > & {
            width: var(--chakra-sizes-10);
          }
        }
      `},title:{style:o`
        display: flex;
        flex-direction: column;
        .title {
          word-break: keep-all;
          text-align: left;
          font-size: 1rem;
        }
        .sub-title {
          text-align: left;
          font-size: 0.5rem;
        }
      `}}};function Ct(){return v(g,{children:[_(mt,{children:_(i,{as:`nav`,hideFrom:`lg`,hideBelow:`msm`,children:_(Z,{})})}),v(T,{flexGrow:`1`,w:`100%`,minH:`0`,gap:`1px`,children:[v(i,{as:`nav`,hideBelow:`lg`,css:$.sideNavi,children:[_(i,{h:`0.25em`,bg:`rgb(0 0 0 / 0.2)`}),v(i,{display:`flex`,flexDirection:`row`,children:[_(i,{w:`0.4em`,bg:`rgb(0 0 0 / 0.1)`}),_(Z,{})]}),_(i,{flexGrow:`1`,bg:`rgb(0 0 0 / 0.1)`})]}),_(i,{as:`main`,flexGrow:`1`,overflow:`auto`,h:`100%`,children:_(j.Suspense,{fallback:_(wt,{}),children:_(i,{maxHeight:`100%`,h:`100%`,bg:`var(--bg, #fff)`,children:_(He,{})})})})]}),_(i,{as:`footer`,children:_(i,{as:`nav`,hideFrom:`msm`,h:`var(--footer-height)`,css:$.bottomNavi,children:_(Z,{})})})]})}function wt(){return v(g,{children:[_(`style`,{children:`
        .main-suspense-area {
          width: 100%;
          height: 100%;
          background: var(--bg, #fff);
          opacity: 1;
          
          transition: opacity 4s ease;
          
          @starting-style {
            opacity: 0;
          }
        }
      `}),_(i,{className:`main-suspense-area`,children:_(a,{w:`100%`,h:`100%`})})]})}var $={sideNavi:o`
    display: flex;
    flex-direction: column;
    height: 100%;
    background-image: url('${`/crafts/`}/substrate_v.jpg');
    background-repeat: repeat repeat;
    /* 背景画像が読み込まれるまでの表示のため、背景を画像のメイン色で塗りつぶす */
    background-color: rgb(228 180 114);
    
    transition: opacity 2s 1s, transform 1.5s 1s;
    
    @starting-style {
      opacity: 0;
      transform: translateX(-5rem);
    }
  `,bottomNavi:o`
    background-image: url('${`/crafts/`}/substrate_h.jpg');
    background-repeat: repeat repeat;
    /* 背景画像が読み込まれるまでの表示のため、背景を画像のメイン色で塗りつぶす */
    background-color: rgb(228 180 114);
    
    transition: opacity 2s 1s, transform 1.5s 1s;
    
    @starting-style {
      opacity: 0;
      transform: translateY(3rem);
    }
  `};export{Ct as default};