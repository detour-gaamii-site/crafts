import{c as e,t,x as n}from"./BfERwAUF.js";import{a as r,f as i,i as a,o,p as s}from"./CBEgvojY.js";import{a as c,i as l,n as u,r as d}from"./C0GRM3jz.js";import{i as f}from"./aGUHV-CJ.js";import{l as p,t as m}from"./Dmju2DuU.js";function h(n){let{path:h,id:_,thumbnailVideo:v,thumbnailImage:y,children:b}=n,{inViewRef:x,videoRefs:S}=f(1),{targetProp:C,effectProp:w}=o();return C.css=[C.css,g.link].flat(),i(m,{to:p().pathname.endsWith(`${h}`)?`#${_}`:`${h}#${_}`,children:s(l,{children:[s(c,{...C,children:[b,i(r,{...w})]}),i(d,{children:i(u,{p:`0`,children:i(a,{as:`span`,h:`fit-content`,w:`fit-content`,paddingTop:`0.5em`,children:s(e,{as:`span`,ref:x,css:g.thumbnail,children:[i(t,{as:`span`}),y&&i(`img`,{src:y,loading:`lazy`}),v&&i(`video`,{ref:S.current[0],src:v,playsInline:!0,loop:!0,muted:!0})]})})})})]})})}var g={link:n`
    text-decoration: underline;
    cursor: var(--chakra-cursor-button);
  `,thumbnail:n`
    --width: 10em;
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
  `};export{h as t};