import{r as e,t}from"./BSE4NP-h.js";import{D as n,c as r,i,l as a,t as o,x as s}from"./BfERwAUF.js";import{f as c,i as l,p as u}from"./CBEgvojY.js";import{i as d}from"./aGUHV-CJ.js";import{l as f,u as p}from"./Dmju2DuU.js";var m=e(t(),1),h=e(n(),1),g=(0,h.forwardRef)(function(e,t){let{offsetX:n,offsetY:r,offset:o=`0`,placement:s=`top-end`,...c}=e,l=(0,h.useMemo)(()=>({display:`inline-flex`,justifyContent:`center`,alignItems:`center`,position:`absolute`,insetBlockStart:i(s,e=>{let[t]=e.split(`-`);return{top:r??o,middle:`50%`,bottom:`auto`}[t]}),insetBlockEnd:i(s,e=>{let[t]=e.split(`-`);return{top:`auto`,middle:`50%`,bottom:r??o}[t]}),insetStart:i(s,e=>{let[,t]=e.split(`-`);return{start:n??o,center:`50%`,end:`auto`}[t]}),insetEnd:i(s,e=>{let[,t]=e.split(`-`);return{start:`auto`,center:`50%`,end:n??o}[t]}),translate:i(s,e=>{let[t,n]=e.split(`-`);return`${{start:`-50%`,center:`-50%`,end:`50%`}[n]} ${{top:`-50%`,middle:`-50%`,bottom:`50%`}[t]}`})}),[o,n,r,s]);return(0,m.jsx)(a.div,{ref:t,css:l,...c})});g.displayName=`Float`;function _(e){let{title:t,thumbnailVideo:n,thumbnailImage:i,openDrawer:a,size:s=`base`}=e,{inViewRef:f,videoRefs:p}=d(1);return u(r,{className:`method-link`,css:y.outer,onClick:a,style:{"--width":s==`sm`?`5em`:`10em`},children:[u(l,{as:`span`,h:`fit-content`,w:`fit-content`,children:[t,u(r,{as:`span`,ref:f,css:y.thumbnail,children:[c(o,{as:`span`}),i&&c(`img`,{src:i,loading:`lazy`}),n&&c(`video`,{ref:p.current[0],src:n,playsInline:!0,muted:!0})]})]}),s==`base`&&c(b,{})]})}function v(e){let t=p(),n=f();return(0,h.useCallback)((r,i)=>()=>{n.pathname.endsWith(`${r}`)?t(`${n.pathname}#${i}`):t(`${n.pathname.replace(`${e}`,`${r}`)}#${i}`)},[n,n.hash?.substr(1)||``,t,e])}var y={outer:s`
    display: inline-flex;
    position: relative;
    
    > span[type='button'] {
      display: inline-flex;
      flex-direction: column;
      vertical-align: 0.2em;
      gap: 0.25em;
      margin: 0.25em 0.25em 0.35em 0.25em;
    }
  `,thumbnail:s`
    position: relative;
    width: var(--width);
    height: fit-content;
    
    > span {
      display: inline-block;
      width: var(--width);
      aspect-ratio: 16 / 9;
    }
    > video, > img {
      position: absolute;
      top: 0;
      left: 0;
      width: var(--width);
      aspect-ratio: 16 / 9;
    }
    > img {
      object-fit: contain;
      background-color: black;
    }
  `};function b(){return c(g,{placement:`bottom-end`,offsetY:`1.25em`,offsetX:`3.0em`,children:u(r,{css:x.bubble,children:[`クリックして`,c(`br`,{}),`　レシピを見る`]})})}var x={bubble:s`
    --bubble-color: rgb(250 200 200);
    --bubble-shadow-color: rgb(0 0 0 / 0.1);
    
    background: var(--bubble-color);
    background-clip: border-box;
    border-top: 3px solid var(--bubble-shadow-color);
    border-left: 5px solid var(--bubble-color);
    box-shadow: 0px 1px 1px var(--bubble-shadow-color);
    border-bottom-right-radius: 1em 45%;
    border-top-right-radius: 1em 45%;
    border-bottom-left-radius: 1em 60%; 
    
    padding: 0.3em 1em 0.25em 0.5em;
    font-size: 70%;
    line-height: 1.25em;
    
    cursor: pointer;
  `};export{v as n,_ as t};