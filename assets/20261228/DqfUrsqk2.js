import{C as e,u as t}from"./BbsHoOmU.js";import{f as n,p as r,s as i}from"./CDuwPUDh.js";import{t as a}from"./K8fMQ0u_.js";import{t as o}from"./DRR9oB9Q.js";function s(e){let{children:s,imgWidth:l,...u}=e,d=l?c.div(l):void 0;return n(o,{css:[c.link,d],colorPalette:`teal`,variant:`underline`,target:`_blank`,rel:`noopener noreferrer`,...u,children:r(t,{as:`div`,children:[s,n(a,{className:`icon`,children:n(i,{})})]})})}var c={link:e`
    width: fit-content;
    margin-inline: 5px;
    
    > div {
      display: inline-flex;
      .icon {
        margin: 0 3px 0 5px;
      }
    }
    
    > div:has(img) {
      position: relative;
      .icon {
        position: absolute;
        right: 0;
        top: 3px;
        
        mix-blend-mode: difference;
      }
    }
  `,div:t=>e`
    width: ${t};
    > div {
      width: 100%;
      > img {
        width: 100%;
      }
    }
  `};export{s as t};