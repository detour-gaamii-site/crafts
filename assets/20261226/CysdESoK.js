import{r as e,t}from"./DYz6KvL9.js";import{D as n,c as r,l as i,o as a,t as o,x as s}from"./BterHV_W.js";import{A as c,Bt as l,H as u,Ht as d,M as f,Mt as p,N as m,Nt as h,O as ee,P as g,Rt as _,S as te,Vt as ne,c as re,d as ie,f as v,i as ae,j as y,jt as b,n as x,nt as oe,p as S,q as se,st as ce,tt as le,u as ue,w as de}from"./BGle-RQH.js";import{a as fe,r as pe,t as C}from"./D_TyW_WO.js";import{a as me,i as he,n as ge,r as _e,t as ve,u as ye}from"./Bt6jmRAq.js";import{t as be}from"./dfyxmUUy.js";import{l as xe}from"./BtvU9ER4.js";import{f as w}from"./index-n1eoqbh4.js";function Se(e,t){let{left:n,top:r,width:i,height:a}=t.getBoundingClientRect(),o={x:e.x-n,y:e.y-r},s={x:p(o.x/i),y:p(o.y/a)};function c(e={}){let{dir:t=`ltr`,orientation:n=`horizontal`,inverted:r}=e,i=typeof r==`object`?r.x:r,a=typeof r==`object`?r.y:r;return n===`horizontal`?t===`rtl`||i?1-s.x:s.x:a?1-s.y:s.y}return{offset:o,percent:s,getPercentValue:c}}var[T,E]=d({name:`RatingGroupContext`,hookName:`useRatingGroupContext`,providerName:`<RatingGroupProvider />`}),D=e(t(),1),O=e(n(),1),k=(0,O.forwardRef)((e,t)=>{let n=l(E().getControlProps(),e);return(0,D.jsx)(g.div,{...n,ref:t})});k.displayName=`RatingGroupControl`;var A=(0,O.forwardRef)((e,t)=>{let n=l(E().getHiddenInputProps(),e),r=C();return(0,D.jsx)(g.input,{"aria-describedby":r?.ariaDescribedby,...n,ref:t})});A.displayName=`RatingGroupHiddenInput`;var[j,Ce]=d({name:`RatingGroupItemContext`,hookName:`useRatingGroupItemContext`,providerName:`<RatingGroupItemProvider />`}),we=f(),M=(0,O.forwardRef)((e,t)=>{let[n,r]=we(e,[`index`]),i=E(),a=l(i.getItemProps(n),r);return(0,D.jsx)(j,{value:i.getItemState(n),children:(0,D.jsx)(g.span,{...a,ref:t})})});M.displayName=`RatingGroupItem`;var N=(0,O.forwardRef)((e,t)=>{let n=l(E().getLabelProps(),e);return(0,D.jsx)(g.label,{...n,ref:t})});N.displayName=`RatingGroupLabel`;var Te=e=>e.ids?.root??`rating:${e.id}`,P=e=>e.ids?.label??`rating:${e.id}:label`,F=e=>e.ids?.hiddenInput??`rating:${e.id}:input`,I=e=>e.ids?.control??`rating:${e.id}:control`,Ee=(e,t)=>e.ids?.item?.(t)??`rating:${e.id}:item:${t}`,L=e=>e.getById(I(e)),R=(e,t)=>{let n=`[role=radio][aria-posinset='${Math.ceil(t)}']`;return u(L(e),n)},z=e=>e.getById(F(e)),De=(e,t)=>{let n=z(e);n&&pe(n,{value:t})};function Oe(e,t){let{context:n,send:r,prop:i,scope:a,computed:o}=e,s=o(`isInteractive`),c=o(`isDisabled`),l=!!i(`readOnly`),u=!!i(`required`),d=n.get(`value`),f=n.get(`hoveredValue`),p=i(`translations`);function m(e){let t=o(`isHovering`)?f:d,n=Math.ceil(t)===e.index;return{highlighted:e.index<=t||n,half:n&&Math.abs(t-e.index)===.5,checked:n||d<=0&&e.index===1}}return{hovering:o(`isHovering`),value:d,hoveredValue:f,count:i(`count`),items:Array.from({length:i(`count`)}).map((e,t)=>t+1),setValue(e){r({type:`SET_VALUE`,value:e})},clearValue(){r({type:`CLEAR_VALUE`})},getRootProps(){return t.element({...w.root.attrs,dir:i(`dir`),id:Te(a)})},getHiddenInputProps(){return t.input({name:i(`name`),form:i(`form`),type:`text`,hidden:!0,disabled:c,readOnly:l,required:i(`required`),id:F(a),defaultValue:d})},getLabelProps(){return t.label({...w.label.attrs,dir:i(`dir`),id:P(a),"data-disabled":h(c),"data-required":h(u),htmlFor:F(a),onClick(e){e.defaultPrevented||s&&(e.preventDefault(),R(a,Math.max(1,n.get(`value`)))?.focus({preventScroll:!0}))}})},getControlProps(){return t.element({id:I(a),...w.control.attrs,dir:i(`dir`),role:`radiogroup`,"aria-orientation":`horizontal`,"aria-labelledby":P(a),"aria-readonly":b(l),"data-readonly":h(l),"data-disabled":h(c),onPointerMove(e){s&&e.pointerType!==`touch`&&r({type:`GROUP_POINTER_OVER`})},onPointerLeave(e){s&&e.pointerType!==`touch`&&r({type:`GROUP_POINTER_LEAVE`})}})},getItemState:m,getItemProps(e){let{index:n}=e,o=m(e),u=p.ratingValueText(n);return t.element({...w.item.attrs,dir:i(`dir`),id:Ee(a,n.toString()),role:`radio`,tabIndex:(()=>{if(l)return o.checked?0:void 0;if(!c)return o.checked?0:-1})(),"aria-roledescription":`rating`,"aria-label":u,"aria-disabled":c,"data-disabled":h(c),"data-readonly":h(l),"aria-setsize":i(`count`),"aria-checked":o.checked,"data-checked":h(o.checked),"aria-posinset":n,"data-highlighted":h(o.highlighted),"data-half":h(o.half),onPointerDown(e){s&&ce(e)&&e.preventDefault()},onPointerMove(e){s&&r({type:`POINTER_OVER`,index:n,isMidway:Se(oe(e),e.currentTarget).getPercentValue({orientation:`horizontal`,dir:i(`dir`)})<.5})},onKeyDown(e){if(e.defaultPrevented||!s)return;let t={ArrowLeft(){r({type:`ARROW_LEFT`})},ArrowRight(){r({type:`ARROW_RIGHT`})},ArrowUp(){r({type:`ARROW_LEFT`})},ArrowDown(){r({type:`ARROW_RIGHT`})},Space(){r({type:`SPACE`,value:n})},Home(){r({type:`HOME`})},End(){r({type:`END`})}}[le(e,{dir:i(`dir`)})];t&&(e.preventDefault(),t(e))},onClick(){s&&r({type:`CLICK`,value:n})},onFocus(){s&&r({type:`FOCUS`})},onBlur(){s&&r({type:`BLUR`})}})}}}var ke=_({props({props:e}){return{name:`rating`,count:5,dir:`ltr`,defaultValue:-1,...e,translations:{ratingValueText:e=>`${e} stars`,...e.translations}}},initialState(){return`idle`},context({prop:e,bindable:t}){return{value:t(()=>({defaultValue:e(`defaultValue`),value:e(`value`),onChange(t){e(`onValueChange`)?.({value:t})}})),hoveredValue:t(()=>({defaultValue:-1,onChange(t){e(`onHoverChange`)?.({hoveredValue:t})}})),fieldsetDisabled:t(()=>({defaultValue:!1}))}},watch({track:e,action:t,prop:n,context:r}){e([()=>n(`allowHalf`)],()=>{t([`roundValueIfNeeded`])}),e([()=>r.get(`value`)],()=>{t([`dispatchChangeEvent`])})},computed:{isDisabled:({context:e,prop:t})=>!!t(`disabled`)||e.get(`fieldsetDisabled`),isInteractive:({computed:e,prop:t})=>!(e(`isDisabled`)||t(`readOnly`)),isHovering:({context:e})=>e.get(`hoveredValue`)>-1},effects:[`trackFormControlState`],on:{SET_VALUE:{actions:[`setValue`]},CLEAR_VALUE:{actions:[`clearValue`]}},states:{idle:{entry:[`clearHoveredValue`],on:{GROUP_POINTER_OVER:{target:`hover`},FOCUS:{target:`focus`},CLICK:{actions:[`setValue`,`focusActiveRadio`]}}},focus:{on:{POINTER_OVER:{actions:[`setHoveredValue`]},GROUP_POINTER_LEAVE:{actions:[`clearHoveredValue`]},BLUR:{target:`idle`},SPACE:{guard:`isValueEmpty`,actions:[`setValue`]},CLICK:{actions:[`setValue`,`focusActiveRadio`]},ARROW_LEFT:{actions:[`setPrevValue`,`focusActiveRadio`]},ARROW_RIGHT:{actions:[`setNextValue`,`focusActiveRadio`]},HOME:{actions:[`setValueToMin`,`focusActiveRadio`]},END:{actions:[`setValueToMax`,`focusActiveRadio`]}}},hover:{on:{POINTER_OVER:{actions:[`setHoveredValue`]},GROUP_POINTER_LEAVE:[{guard:`isRadioFocused`,target:`focus`,actions:[`clearHoveredValue`]},{target:`idle`,actions:[`clearHoveredValue`]}],CLICK:{actions:[`setValue`,`focusActiveRadio`]}}}},implementations:{guards:{isInteractive:({prop:e})=>!(e(`disabled`)||e(`readOnly`)),isHoveredValueEmpty:({context:e})=>e.get(`hoveredValue`)===-1,isValueEmpty:({context:e})=>e.get(`value`)<=0,isRadioFocused:({scope:e})=>!!L(e)?.contains(e.getActiveElement())},effects:{trackFormControlState({context:e,scope:t}){return fe(z(t),{onFieldsetDisabledChange(t){e.set(`fieldsetDisabled`,t)},onFormReset(){e.set(`value`,e.initial(`value`))}})}},actions:{clearHoveredValue({context:e}){e.set(`hoveredValue`,-1)},focusActiveRadio({scope:e,context:t}){se(()=>R(e,t.get(`value`))?.focus())},setPrevValue({context:e,prop:t}){let n=t(`allowHalf`)?.5:1;e.set(`value`,Math.max(0,e.get(`value`)-n))},setNextValue({context:e,prop:t}){let n=t(`allowHalf`)?.5:1,r=e.get(`value`)===-1?0:e.get(`value`);e.set(`value`,Math.min(t(`count`),r+n))},setValueToMin({context:e}){e.set(`value`,1)},setValueToMax({context:e,prop:t}){e.set(`value`,t(`count`))},setValue({context:e,event:t}){let n=e.get(`hoveredValue`),r=n===-1?t.value:n;e.set(`value`,r)},clearValue({context:e}){e.set(`value`,-1)},setHoveredValue({context:e,prop:t,event:n}){let r=t(`allowHalf`)&&n.isMidway?.5:0;e.set(`hoveredValue`,n.index-r)},roundValueIfNeeded({context:e,prop:t}){t(`allowHalf`)||e.set(`value`,Math.round(e.get(`value`)))},dispatchChangeEvent({context:e,scope:t}){De(t,e.get(`value`))}}}}),Ae=e=>{let t=(0,O.useId)(),{getRootNode:n}=ne(),{dir:r}=m(),i=C();return Oe(y(ke,{id:t,ids:{label:i?.ids.label,hiddenInput:i?.ids.control},dir:r,disabled:i?.disabled,readOnly:i?.readOnly,required:i?.required,getRootNode:n,...e}),c)},je=f(),B=(0,O.forwardRef)((e,t)=>{let[n,r]=je(e,[`allowHalf`,`autoFocus`,`count`,`defaultValue`,`disabled`,`form`,`id`,`ids`,`name`,`onHoverChange`,`onValueChange`,`readOnly`,`required`,`translations`,`value`]),i=Ae(n),a=l(i.getRootProps(),r);return(0,D.jsx)(T,{value:i,children:(0,D.jsx)(g.div,{...a,ref:t})})});B.displayName=`RatingGroupRoot`;var Me=f(),V=(0,O.forwardRef)((e,t)=>{let[{value:n},r]=Me(e,[`value`]),i=l(n.getRootProps(),r);return(0,D.jsx)(T,{value:n,children:(0,D.jsx)(g.div,{...i,ref:t})})});V.displayName=`RatingGroupRootProvider`;function Ne(e){let{when:t,fallback:n,children:r}=e,i;return i=t?typeof r==`function`?r(t):r:n,(0,O.isValidElement)(i)?i:(0,D.jsx)(D.Fragment,{children:i})}var{withContext:Pe,PropsProvider:Fe}=a({key:`container`}),H=Pe(`div`);H.displayName=`Container`;function Ie(e){let{each:t,fallback:n,children:r}=e;return t?.length===0?n||null:t?.map(r)}var{withProvider:U,withContext:W,useStyles:Le,PropsProvider:Re}=de({key:`ratingGroup`});U(V,`root`,{forwardAsChild:!0});var ze=U(B,`root`,{forwardAsChild:!0}),Be=W(N,`label`,{forwardAsChild:!0}),G=W(M,`item`,{forwardAsChild:!0});function K(e,t){return(0,O.isValidElement)(e)?(0,O.cloneElement)(e,{[`data-${t}`]:``,"aria-hidden":``}):null}var q=(0,O.forwardRef)(function(e,t){let{icon:n=(0,D.jsx)(te,{}),...r}=e,a=Le(),o=Ce();return(0,D.jsxs)(i.span,{...r,"data-highlighted":o.highlighted?``:void 0,"data-checked":o.checked?``:void 0,"data-half":o.half?``:void 0,css:[a.itemIndicator,e.css],ref:t,children:[K(n,`bg`),K(n,`fg`)]})}),Ve=W(k,`control`,{forwardAsChild:!0,defaultProps:{children:(0,D.jsx)(e=>(0,D.jsx)(Ie,{each:E().items,children:t=>(0,D.jsx)(G,{index:t,...e,children:(0,D.jsx)(q,{})},t)}),{})}}),He=A;function Ue(e){return ue({tag:`svg`,attr:{viewBox:`0 0 24 24`},child:[{tag:`path`,attr:{fill:`none`,strokeWidth:`2`,d:`M4,4 L20,4 L20,20 L4,20 L4,4 Z M6,6 L18,6 L18,18 L6,18 L6,6 Z M8,8 L16,8 L16,16 L8,16 L8,8 Z M10,10 L14,10 L14,14 L10,14 L10,10 Z M11,11 L13,11 L13,13 L11,13 L11,11 Z`},child:[]}]})(e)}function J(e){return v(Z,{...e})}function Y(e){return v(Z,{...e})}function We(e){let{withCarousel:t,...n}=e;return v(J,{...n,content:t?v(x.Root,{slideCount:1,children:v(x.Item,{index:1,children:v(o,{w:`100%`,aspectRatio:`16 / 9`})},1)}):v(o,{w:`100%`,aspectRatio:`16 / 9`}),title:v(o,{h:`1lh`}),selectTarget:{selectId:void 0,location:void 0},children:v(o,{w:`100%`,h:`3em`})})}function X(e){let{withCarousel:t,...n}=e;return v(Y,{...n,content:t?v(x.Root,{slideCount:1,children:v(x.Item,{index:1,children:v(o,{w:`100%`,aspectRatio:`16 / 9`})},1)}):v(o,{w:`100%`,aspectRatio:`16 / 9`}),title:v(o,{h:`1lh`}),level:0,selectTarget:{selectId:void 0,location:void 0},children:v(o,{w:`100%`,h:`3em`})})}var Ge=e=>{let[t,n]=(0,O.useState)({selectId:void 0,location:void 0}),r=xe(),i=r.hash?.substr(1);return(0,O.useEffect)(()=>{i&&e===r.pathname&&n({selectId:i,location:r})},[n,r,i]),t};function Z(e){let{id:t,content:n,title:i,level:a,selectTarget:o,children:s,isRear:c}=e,l=ee({smDown:$.base,sm:$.sm,mmd:$.mmd,lg:$.lg},{ssr:!1})||$.base,u=(0,O.useRef)(null),[d,f]=(0,O.useState)(!1),p=e=>{if(f(e.open),e.open)return;let t=u.current?.getBoundingClientRect();t&&t.top<0&&u.current?.scrollIntoView({behavior:`smooth`,block:`start`})},[m,h]=(0,O.useState)(!1);return(0,O.useEffect)(()=>{t&&o.selectId&&u.current&&h(()=>{let e=o.selectId===t;return e&&u.current?.scrollIntoView({behavior:`smooth`,block:`start`}),e})},[h,o,u.current]),S(H,{as:`article`,fluid:!0,borderRadius:`md`,shadow:`md`,css:[Q.style,m?Q.selectStyle:void 0],id:t,children:[v(r,{ref:u,h:`var(--chakra-spacing-4)`}),S(r,{css:[l.style,$.common.style],children:[S(r,{className:[`content-area`,c?`is-rear`:void 0].filter(Boolean).join(` `),children:[v(r,{className:`content-block`,children:n}),S(r,{className:`title-block`,children:[v(ye,{as:`h4`,className:`title`,fontWeight:`bold`,children:i}),v(qe,{defaultValue:a})]})]}),v(r,{className:`explanation`,children:S(he,{open:d,onOpenChange:p,lazyMount:!0,children:[S(r,{as:`div`,paddingY:d?`0`:`4`,transition:`padding-block 0.5s`,display:`flex`,gap:`2`,alignItems:`center`,w:`fit-content`,style:{position:`sticky`,top:0,zIndex:1},children:[v(me,{asChild:!0,"aria-controls":``,children:S(ae,{children:[v(_e,{transition:`transform 0.2s`,_open:{transform:`rotateZ(90deg)`},children:v(re,{})}),v(ge,{children:e=>e.open?`『開いた説明』を閉じる`:`『裏側や作り方の説明』を開いて見る`})]})}),v(Ne,{when:!d,children:v(Je,{})})]}),v(ve,{children:v(O.Suspense,{fallback:v(Ke,{}),children:v(be,{padding:`0.5em 0`,gap:`1em`,alignItems:`start`,children:s})})})]})})]}),v(r,{h:`var(--chakra-spacing-4)`})]})}function Ke(){return v(o,{w:`100%`,h:`20em`})}function qe(e){let{defaultValue:t}=e;return v(ie,{children:(t===void 0?void 0:!0)&&S(ze,{className:`level`,count:5,readOnly:!0,allowHalf:!0,size:`xs`,colorPalette:`red`,...e,children:[v(He,{}),v(Be,{"aria-label":`レベル：${t}`,children:`レベル：`}),v(Ve,{children:Array.from({length:5}).map((e,t)=>v(G,{index:t+1,tabIndex:-1,children:v(q,{icon:v(Ue,{})})},t))})]})})}var Q={style:s`
    background-image: url('${`/crafts/`}/substrate_h.jpg');
    background-repeat: repeat repeat;
  `,selectStyle:s`
    /*border: 2px solid rgb(255 100 100 / 0.6);*/
    box-shadow: 0px 0px 2px 2px rgb(255 100 100 / 0.4), 0px 0px 2px 4px rgb(255 255 255 / 0.7);
  `},$={base:{style:s`
      flex-direction: column;
      flex-wrap: nowrap;
      
      .content-area {
        flex-direction: column;
        width: 100%;
        max-width: 28em;
        
        .content-block {
          width: 100%;
        }
        .title-block {
          display: contents;
          
          .level {
            position: absolute;
            top: 0;
            color: white;
            background: rgb(0 0 0 / 0.5);
            border-radius: 5px;
            padding-inline: 10px 5px;
          }
        }
      }
      .explanation {
        width: 100%;
      }
    `},sm:{style:s`
      flex-direction: column;
      flex-wrap: nowrap;
      
      .content-area {
        flex-direction: row;
        flex-wrap: wrap;
        
        .content-block {
          width: calc(28em - ((100dvw - 28em) / 2));
          min-width: 20em;
          flex-grow: 0;
          flex-shrink: 0;
        }
        .title-block {
          min-width: 15em;
          flex-grow: 1;
          flex-shrink: 1;
          flex-basis: min-content;
        }
      }
      .explanation {
        width: 100%;
      }
    `},mmd:{style:s`
      flex-direction: row;
      flex-wrap: nowrap;
      
      .content-area {
        flex-direction: column;
        position: sticky;
        top: 0;
        height: fit-content;
        width: 20em;
        flex-grow: 0;
        flex-shrink: 0;
        
        .content-block {
          width: 100%;
        }
        .title-block {
          width: 100%;
        }
      }
      .explanation {
        flex-grow: 1;
        flex-shrink: 1;
        flex-basis: min-content;
      }
    `},lg:{style:s`
      flex-direction: row;
      flex-wrap: nowrap;
      
      .content-area {
        flex-direction: column;
        position: sticky;
        top: 0;
        height: fit-content;
        width: 25dvw;
        flex-grow: 0;
        flex-shrink: 0;
        
        .content-block {
          width: 100%;
        }
        .title-block {
          width: 100%;
        }
      }
      .explanation {
        flex-grow: 1;
        flex-shrink: 1;
        flex-basis: min-content;
      }
    `},common:{style:s`
      display: flex;
      position: relative;
      gap: 0.5em;
      
      .is-rear img, .is-rear video{
        content-visibility: hidden;
      }
      .is-rear h4 {
        height: 1.75em;
        content-visibility: hidden;
      }
      .content-area {
        display: flex;
        background: rgb(250 250 200 / 0.5);
        border: 2px solid rgb(0 0 0 / 0);
        
        .title-block {
          display: flex;
          flex-direction: column;
          gap: 0.25em;
          
          .title {
            line-height: 1.75em;
            text-shadow: 0 0 1px white, 0 0 2px aliceblue;
            background: rgb(250 250 200 / 0.5);
            border-radius: 0.25em;
            padding-inline: 0.25em;
            //text-shadow: 0 0 1px greenyellow, 0 0 2px white;
            //background: rgb(200 255 200 / 0.8);
            //border-radius: 0.1em;
            //box-shadow: 0px 0px 1px rgb(0 0 0 / 0.5);
          }
          .level {
            padding-left: 0.25em;
          }
        }
      }
    `}};function Je(){return v(r,{css:Ye.bubble,children:`このボタンをクリックして`})}var Ye={bubble:s`
    position: absolute;
    top: -0.4rem;
    left: 1.5rem;
    
    --bubble-color: rgb(250 240 200);
    --bubble-shadow-color: rgb(0 0 0 / 0.1);
    
    background: var(--bubble-color);
    background-clip: border-box;
    border-bottom: 3px solid var(--bubble-shadow-color);
    border-left: 5px solid var(--bubble-color);
    padding: 0.25em 1em 0.3em 0.5em;
    border-top-right-radius: 1em 45%;
    border-bottom-right-radius: 1em 45%;
    border-top-left-radius: 1em 60%; 
    
    font-size: 0.8rem;
    line-height: 1.25rem;
    
    cursor: pointer;
  `};export{Ge as a,We as i,X as n,H as o,J as r,Y as t};