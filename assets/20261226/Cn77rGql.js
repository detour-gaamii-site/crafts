import{r as e,t}from"./DYz6KvL9.js";import{D as n,c as r,i,l as a,t as o,x as s}from"./BterHV_W.js";import{f as c,i as l,p as u}from"./BGle-RQH.js";import{i as d,s as f}from"./CKFlcsTK.js";import{l as p,u as m}from"./BtvU9ER4.js";var h=e(t(),1),g=e(n(),1),_=(0,g.forwardRef)(function(e,t){let{offsetX:n,offsetY:r,offset:o=`0`,placement:s=`top-end`,...c}=e,l=(0,g.useMemo)(()=>({display:`inline-flex`,justifyContent:`center`,alignItems:`center`,position:`absolute`,insetBlockStart:i(s,e=>{let[t]=e.split(`-`);return{top:r??o,middle:`50%`,bottom:`auto`}[t]}),insetBlockEnd:i(s,e=>{let[t]=e.split(`-`);return{top:`auto`,middle:`50%`,bottom:r??o}[t]}),insetStart:i(s,e=>{let[,t]=e.split(`-`);return{start:n??o,center:`50%`,end:`auto`}[t]}),insetEnd:i(s,e=>{let[,t]=e.split(`-`);return{start:`auto`,center:`50%`,end:n??o}[t]}),translate:i(s,e=>{let[t,n]=e.split(`-`);return`${{start:`-50%`,center:`-50%`,end:`50%`}[n]} ${{top:`-50%`,middle:`-50%`,bottom:`50%`}[t]}`})}),[o,n,r,s]);return(0,h.jsx)(a.div,{ref:t,css:l,...c})});_.displayName=`Float`;function v(e){let{title:t,thumbnailVideo:n,thumbnailImage:i,openDrawer:a,size:s=`base`}=e,{inViewRef:p,videoRefs:m}=d(1),{setting:h}=f();return u(r,{className:`method-link`,css:b.outer,onClick:a,style:{"--width":s==`sm`?`5em`:`10em`},children:[u(l,{as:`span`,h:`fit-content`,w:`fit-content`,children:[t,u(r,{as:`span`,ref:p,css:b.thumbnail,children:[c(o,{as:`span`}),i&&c(`img`,{src:i,loading:`lazy`}),n&&h.autoPlaySample&&c(`video`,{ref:m.current[0],src:n,playsInline:!0,muted:!0})]})]}),s==`base`&&c(x,{})]})}function y(e){let t=m(),n=p();return(0,g.useCallback)((r,i)=>()=>{n.pathname.endsWith(`${r}`)?t(`${n.pathname}#${i}`):t(`${n.pathname.replace(`${e}`,`${r}`)}#${i}`)},[n,n.hash?.substr(1)||``,t,e])}var b={outer:s`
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
  `};function x(){return c(_,{placement:`bottom-end`,offsetY:`1.25em`,offsetX:`3.0em`,children:u(r,{css:S.bubble,children:[`クリックして`,c(`br`,{}),`　レシピを見る`]})})}var S={bubble:s`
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
  `};export{y as n,v as t};