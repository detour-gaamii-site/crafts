import{r as e}from"./BSE4NP-h.js";import{D as t,c as n,x as r}from"./BfERwAUF.js";import{f as i,i as a,l as o,p as s,t as c}from"./CBEgvojY.js";import{a as l,i as u,n as d,r as f,t as p,u as m}from"./DF1lw3HS.js";import{r as h}from"./aGUHV-CJ.js";import{t as g}from"./FWfA8m3T.js";var _=e(t(),1);function v(e){let{lemma:t,children:r,css:a,...o}=e;return s(n,{shadow:`md`,css:[O.period.container,a].flat(),...o,children:[i(b,{children:t}),i(n,{className:`detail`,mt:`0.5em`,ml:`5px`,children:r})]})}function y(e){let{lemma:t,children:r,css:c,...m}=e,[h,g]=(0,_.useState)(!1),v=(0,_.useRef)(null),y=()=>g(e=>(e||v.current?.focus({preventScroll:!0}),!0));return i(u,{asChild:!0,collapsedHeight:`3em`,open:h,onOpenChange:e=>g(e.open),children:s(n,{shadow:`md`,css:[O.period.container,c].flat(),...m,children:[s(b,{children:[t,i(l,{asChild:!0,children:s(a,{size:`sm`,children:[i(d,{children:e=>e.open?`折りたたむ`:`すべて表示`}),i(f,{transition:`transform 0.2s`,_open:{transform:`rotate(180deg)`},children:i(o,{})})]})})]}),i(p,{asChild:!0,_closed:{shadow:`inset 0 -12px 12px -12px var(--shadow-color)`,shadowColor:`blackAlpha.500`},onClick:y,children:i(n,{className:`detail`,ml:`5px`,children:r})})]})})}function b(e){let{children:t,...n}=e;return i(m,{className:`lemma`,fontWeight:`bold`,...n,children:t})}function x(e){let{mark:t,fluid:n,children:a}=e,o=n?`width: 100%;`:``;return i(m,{as:`span`,css:r`
    font-size: 0.8em;
    display: inline-flex;
    ${o}
    &:before {
      content: '${t}';
      display: inline-block;
      padding-right: 0.3em;
    }
    > .details {
      display: inline-block;
      ${o}
    }
  `,children:i(`span`,{className:`details`,children:a})})}function S(e){let{image:t,contentWidth:n,contentAspectRatio:r,css:a,...o}=e;return i(T,{css:[n?void 0:O.defaultContentWidth,a].flat(),content:i(g,{className:`content`,src:t,w:n,aspectRatio:r,objectFit:`contain`,loading:`lazy`}),...o})}function C(e){let{images:t,contentWidth:n,contentAspectRatio:r,css:a,...o}=e;return i(T,{css:[n?void 0:O.defaultContentWidth,a].flat(),content:i(c,{w:n,slideList:t.map(e=>i(g,{className:`content`,src:e,w:n,aspectRatio:r,objectFit:`contain`,loading:`lazy`}))}),...o})}function w(e){let t=e,r=e,{contentWidth:a=`min(max(15em, 30%), 20em)`}=e;return i(T,{content:i(n,{className:`content`,w:a,children:i(h,{...t})}),...r})}function T(e){let{content:t,commentMinWidth:r=`min-content`,comment:a,children:o,css:c,...l}=e;return s(n,{as:`figure`,css:[O.contentWithComment,c].flat(),...l,children:[t,i(n,{as:`figcaption`,className:`comment`,flexGrow:`1`,flexBasis:r,ml:`5px`,children:a||o})]})}var E=r`
  display: inline-block;
  transform: scale(0.5, 1);
  transform-origin: left center;
`,D=r`
  background: rgb(255 240 180 / 0.4);
  box-shadow: 0.3px 0.3px 1px rgb(0 0 0 / 0.25);
  border: 2px solid transparent;
`,O={period:{container:r`
      background: rgb(255 255 150 / 0.7);
      padding: 5px;
      width: 100%;
      .lemma {
        background: rgb(255 255 150 / 0.7);
        margin: -5px -3px 0 -5px;
        padding: 4px 3px 2px 5px;
      }
    `},contentWithComment:r`
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    align-items: self-start;
    
    .content {
      background: rgb(255 255 255 / 0.9);
    }
    
    /* carouselの中で使用されている場合のスタイル */
    .carousel-group & {
      border: 1px solid rgb(3 3 3 / 0.3);
      background: rgb(200 3 150 / 0.3);
      /* 親carouselの高さは、全ページのmax-contentのうち最大で確定するようなので、全ページの高さをその最大へと100%で併せる */
      height: 100%;
      
      .comment {
        white-space: pre-wrap;
        word-wrap: break-word;
      }
    }
    .short.carousel-group & {
      .content {
        max-width: 50%;
      }
      .comment {
        flex-basis: 0;
        /* short(携帯端末横向き等で高さがない)の場合、MethodLink内の文字表示もbuttonデフォルトから変えて小さくする(設定を無にすることで周囲の文章に併せる) */
        & .method-link {
          font-size: unset;
          white-space: unset;
        }
      }
    }
  `,defaultContentWidth:r`
    container-name: content-with-comment;
    container-type: inline-size;
    
    > .content {
      width: min(max(15em, 30%), 20em);
      @container content-with-comment (width < 36em) {
        width: 10em;
      }
    }
    > div[data-scope='carousel'][data-part='root'] {
      width: min(max(15em, 30%), 20em);
      @container content-with-comment (width < 36em) {
        width: 10em;
      }
      .content {
        width: 100%;
      }
    }
  `};export{x as a,D as c,y as i,C as n,w as o,v as r,E as s,S as t};