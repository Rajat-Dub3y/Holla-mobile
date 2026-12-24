__d(function(g,r,i,a,m,e,d){'use strict';m.exports=r(d[0])},812,[878]);
__d(function(g,r,i,a,m,e,d){"use strict";function t({dispatch:t,isPreloaded:o,isRemovalPrevented:n,state:s}){return{isPreloaded:o,isRemovalPrevented:n,routeNames:s.routeNames,preload:o=>t({type:'PRELOAD',payload:{name:o}})}}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"createBaseTabProps",{enumerable:!0,get:function(){return t}})},813,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n,o){const s=n.routeNames.filter(t=>!n.routes.some(n=>n.name===t));if(0===s.length)return t;const u=s.reduce((t,n)=>(t[n]=o({key:void 0,name:n}),t),{});return{...t,...u}}function n(t,n){if(!t.routeNames.some(n=>!t.routes.some(t=>t.name===n)))return t;const s=t.routes[t.index]?.key,u=t.routeNames.map(s=>{const u=t.routes.find(t=>t.name===s);return u||o(s,n)}),c=Math.max(0,u.findIndex(t=>t.key===s));return{...t,index:c,routes:u}}function o(t,n){const o=n[t];if(!o)throw new Error(`Could not find a descriptor for route "${t}". This is most likely a bug in expo-router. Please report it at https://github.com/expo/expo/issues.`);return{...o.route,key:t,name:t}}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get appendMissingPlaceholderTabDescriptors(){return t},get appendMissingPlaceholderTabRoutes(){return n}})},814,[]);
__d(function(g,r,i,a,m,_e,d){m.exports=function(e,t){if(!{}.hasOwnProperty.call(e,t))throw new TypeError("attempted to use private field on non-instance");return e},m.exports.__esModule=!0,m.exports.default=m.exports},815,[]);
__d(function(g,r,i,a,m,_e,d){var e=0;m.exports=function(t){return"__private_"+e+++"_"+t},m.exports.__esModule=!0,m.exports.default=m.exports},816,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"HydrationBoundary",{enumerable:!0,get:function(){return l.HydrationBoundary}}),Object.defineProperty(e,"IsRestoringProvider",{enumerable:!0,get:function(){return C.IsRestoringProvider}}),Object.defineProperty(e,"QueryClientContext",{enumerable:!0,get:function(){return p.QueryClientContext}}),Object.defineProperty(e,"QueryClientProvider",{enumerable:!0,get:function(){return p.QueryClientProvider}}),Object.defineProperty(e,"QueryErrorResetBoundary",{enumerable:!0,get:function(){return O.QueryErrorResetBoundary}}),Object.defineProperty(e,"infiniteQueryOptions",{enumerable:!0,get:function(){return b.infiniteQueryOptions}}),Object.defineProperty(e,"mutationOptions",{enumerable:!0,get:function(){return I.mutationOptions}}),Object.defineProperty(e,"queryOptions",{enumerable:!0,get:function(){return y.queryOptions}}),Object.defineProperty(e,"useInfiniteQuery",{enumerable:!0,get:function(){return h.useInfiniteQuery}}),Object.defineProperty(e,"useIsFetching",{enumerable:!0,get:function(){return P.useIsFetching}}),Object.defineProperty(e,"useIsMutating",{enumerable:!0,get:function(){return Q.useIsMutating}}),Object.defineProperty(e,"useIsRestoring",{enumerable:!0,get:function(){return C.useIsRestoring}}),Object.defineProperty(e,"useMutation",{enumerable:!0,get:function(){return j.useMutation}}),Object.defineProperty(e,"useMutationState",{enumerable:!0,get:function(){return Q.useMutationState}}),Object.defineProperty(e,"usePrefetchInfiniteQuery",{enumerable:!0,get:function(){return c.usePrefetchInfiniteQuery}}),Object.defineProperty(e,"usePrefetchQuery",{enumerable:!0,get:function(){return f.usePrefetchQuery}}),Object.defineProperty(e,"useQueries",{enumerable:!0,get:function(){return t.useQueries}}),Object.defineProperty(e,"useQuery",{enumerable:!0,get:function(){return n.useQuery}}),Object.defineProperty(e,"useQueryClient",{enumerable:!0,get:function(){return p.useQueryClient}}),Object.defineProperty(e,"useQueryErrorResetBoundary",{enumerable:!0,get:function(){return O.useQueryErrorResetBoundary}}),Object.defineProperty(e,"useSuspenseInfiniteQuery",{enumerable:!0,get:function(){return o.useSuspenseInfiniteQuery}}),Object.defineProperty(e,"useSuspenseQueries",{enumerable:!0,get:function(){return s.useSuspenseQueries}}),Object.defineProperty(e,"useSuspenseQuery",{enumerable:!0,get:function(){return u.useSuspenseQuery}});var t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),s=r(d[4]),f=r(d[5]),c=r(d[6]),y=r(d[7]),b=r(d[8]),p=r(d[9]),l=r(d[10]),O=r(d[11]),P=r(d[12]),Q=r(d[13]),j=r(d[14]),I=r(d[15]),h=r(d[16]),C=r(d[17]),R=r(d[18]);Object.keys(R).forEach(function(t){'default'===t||Object.prototype.hasOwnProperty.call(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:function(){return R[t]}})})},817,[879,908,910,911,912,913,914,915,916,881,917,882,918,919,920,921,922,880,884]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t,n){return Object.keys(t).forEach(function(c){"default"===c||Object.prototype.hasOwnProperty.call(n,c)||Object.defineProperty(n,c,{enumerable:!0,get:function(){return t[c]}})}),t}Object.defineProperty(e,"__esModule",{value:!0}),r(d[0]),t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e)},818,[923,924,932,933,935]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.LoadingState=function(e){const n=(0,t.c)(3),{label:o}=e,y=void 0===o?"Loading":o;let x,b;n[0]===Symbol.for("react.memo_cache_sentinel")?(x=(0,f.jsx)(l.default,{color:u.hollaColors.primary}),n[0]=x):x=n[0];n[1]!==y?(b=(0,f.jsxs)(c.default,{style:h.centered,accessibilityRole:"progressbar",children:[x,(0,f.jsx)(s.default,{style:h.message,children:y})]}),n[1]=y,n[2]=b):b=n[2];return b},_e.EmptyState=function(e){const l=(0,t.c)(11),{title:o,message:u,actionLabel:y,onAction:x}=e;let b,j,p,S;l[0]!==o?(b=(0,f.jsx)(s.default,{style:h.title,children:o}),l[0]=o,l[1]=b):b=l[1];l[2]!==u?(j=(0,f.jsx)(s.default,{style:h.message,children:u}),l[2]=u,l[3]=j):j=l[3];l[4]!==y||l[5]!==x?(p=y&&x?(0,f.jsx)(n.default,{onPress:x,style:h.button,children:(0,f.jsx)(s.default,{style:h.buttonText,children:y})}):null,l[4]=y,l[5]=x,l[6]=p):p=l[6];l[7]!==b||l[8]!==j||l[9]!==p?(S=(0,f.jsxs)(c.default,{style:h.centered,children:[b,j,p]}),l[7]=b,l[8]=j,l[9]=p,l[10]=S):S=l[10];return S},_e.ErrorState=function(e){const l=(0,t.c)(8),{message:o,onRetry:u}=e;let y,x,b,j;l[0]===Symbol.for("react.memo_cache_sentinel")?(y=(0,f.jsx)(s.default,{style:h.title,children:"Something went wrong"}),l[0]=y):y=l[0];l[1]!==o?(x=(0,f.jsx)(s.default,{style:h.message,children:o}),l[1]=o,l[2]=x):x=l[2];l[3]!==u?(b=u?(0,f.jsx)(n.default,{onPress:u,style:h.button,children:(0,f.jsx)(s.default,{style:h.buttonText,children:"Try again"})}):null,l[3]=u,l[4]=b):b=l[4];l[5]!==x||l[6]!==b?(j=(0,f.jsxs)(c.default,{style:h.centered,accessibilityRole:"alert",children:[y,x,b]}),l[5]=x,l[6]=b,l[7]=j):j=l[7];return j};var t=r(d[0]),l=e(r(d[1])),n=e(r(d[2])),o=e(r(d[3])),s=e(r(d[4])),c=e(r(d[5])),u=r(d[6]),f=r(d[7]);const h=o.default.create({centered:{flex:1,alignItems:'center',justifyContent:'center',gap:u.hollaSpacing.md,padding:u.hollaSpacing.xl},title:{color:u.hollaColors.text,fontSize:20,fontWeight:'700',textAlign:'center'},message:{color:u.hollaColors.textMuted,textAlign:'center'},button:{minHeight:44,paddingHorizontal:u.hollaSpacing.xl,justifyContent:'center',borderRadius:u.hollaRadius.md,backgroundColor:u.hollaColors.primary},buttonText:{color:u.hollaColors.surface,fontWeight:'700'}})},819,[812,228,245,28,188,109,822,6]);
__d(function(g,r,i,a,m,_e,d){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),_e.Screen=function(e){const t=(0,l.c)(8),{children:c,scrollable:f,style:h}=e;let b,_,y;t[0]!==h?(b=[u.safeArea,h],t[0]=h,t[1]=b):b=t[1];t[2]===Symbol.for("react.memo_cache_sentinel")?(_=["top","left","right"],t[2]=_):_=t[2];t[3]!==c||t[4]!==b?(y=(0,s.jsx)(n.SafeAreaView,{style:b,edges:_,children:c}),t[3]=c,t[4]=b,t[5]=y):y=t[5];const C=y;if(!f)return C;let k;t[6]!==C?(k=(0,s.jsx)(o.default,{contentContainerStyle:u.scrollContent,keyboardShouldPersistTaps:"handled",style:u.scroll,children:C}),t[6]=C,t[7]=k):k=t[7];return k};var l=r(d[0]),o=e(r(d[1])),t=e(r(d[2])),n=r(d[3]),c=r(d[4]),s=r(d[5]);const u=t.default.create({safeArea:{flex:1,backgroundColor:c.hollaColors.background},scroll:{flex:1,backgroundColor:c.hollaColors.background},scrollContent:{flexGrow:1}})},820,[812,133,28,271,822,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.getThreads=function(){return(0,t.apiRequest)('/api/threads',{authenticated:!0})},e.createThread=function(n,s){return(0,t.apiRequest)('/api/threads',{authenticated:!0,method:'POST',body:JSON.stringify({matchLabel:n,whoOpened:s})})},e.getThread=function(n){return(0,t.apiRequest)(`/api/threads/${n}`,{authenticated:!0})},e.sendDraft=function(n,s){return(0,t.apiRequest)(`/api/threads/${n}/send`,{authenticated:!0,method:'POST',body:JSON.stringify({content:s})})},e.analyzeIncomingMessage=function(n,s){return(0,t.apiRequest)(`/api/threads/${n}/messages`,{authenticated:!0,method:'POST',body:JSON.stringify({type:'text',content:s})})},e.analyzeScreenshot=function(n,s,u){return(0,t.apiRequest)(`/api/threads/${n}/messages`,{authenticated:!0,method:'POST',body:JSON.stringify({type:'screenshot',imageBase64:s,mimeType:u})})},e.getDraftFeedback=function(n,s){return(0,t.apiRequest)(`/api/threads/${n}/draft-feedback`,{authenticated:!0,method:'POST',body:JSON.stringify({draftText:s})})},e.archiveThread=function(n){return(0,t.apiRequest)(`/api/threads/${n}`,{authenticated:!0,method:'PATCH',body:JSON.stringify({status:'archived'})})};var t=r(d[0])},821,[874]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"hollaColors",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"hollaSpacing",{enumerable:!0,get:function(){return f}}),Object.defineProperty(e,"hollaRadius",{enumerable:!0,get:function(){return n}});const t={background:'#faf7f2',surface:'#ffffff',surfaceMuted:'#f5f0e8',text:'#1a1a1a',textMuted:'#7a7060',primary:'#e8623a',primaryDark:'#cc4e28',secondary:'#3d6b4f',border:'#c8b99a',danger:'#ba1a1a',success:'#3d6b4f'},f={xs:4,sm:8,md:12,lg:16,xl:24,xxl:32},n={sm:8,md:14,lg:20,pill:999}},822,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.getProfileInsights=function(){return(0,t.apiRequest)('/api/profile/insights',{authenticated:!0})};var t=r(d[0])},823,[874]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.AuthProvider=function(u){const y=(0,t.c)(11),{children:p}=u,[S,v]=(0,n.useState)(null),[_,b]=(0,n.useState)(!0),[C,E]=(0,n.useState)(null),[O,P]=(0,n.useState)(null);let A;y[0]===Symbol.for("react.memo_cache_sentinel")?(A=async()=>{const t=s.auth.currentUser;if(!t)return E(null),void P(null);try{await f(t);const n=await(0,l.apiRequest)("/api/user/me",{authenticated:!0});E(null==n.persona),P(null)}catch(t){const n=t;throw P(n instanceof Error?n.message:"Could not load your Holla profile"),n}},y[0]=A):A=y[0];const k=A;let T,j;y[1]===Symbol.for("react.memo_cache_sentinel")?(T=()=>{const t=(0,o.onAuthStateChanged)(s.auth,async t=>{if(v(t),E(null),P(null),t)try{await k()}catch(t){const n=t;console.warn("Holla profile/session initialization failed:",n instanceof Error?n.message:"Unknown error")}b(!1)});return t},j=[],y[1]=T,y[2]=j):(T=y[1],j=y[2]);(0,n.useEffect)(T,j);const x=w;let z;y[3]!==_||y[4]!==C||y[5]!==O||y[6]!==S?(z={user:S,isInitializing:_,needsOnboarding:C,profileError:O,refreshProfile:k,signOut:x},y[3]=_,y[4]=C,y[5]=O,y[6]=S,y[7]=z):z=y[7];const H=z;let U;y[8]!==p||y[9]!==H?(U=(0,c.jsx)(h.Provider,{value:H,children:p}),y[8]=p,y[9]=H,y[10]=U):U=y[10];return U},e.useAuth=function(){const t=(0,n.useContext)(h);if(!t)throw new Error("useAuth must be used within AuthProvider");return t};var t=r(d[0]),n=r(d[1]),o=r(d[2]),s=r(d[3]),u=r(d[4]),l=r(d[5]),c=r(d[6]);const h=(0,n.createContext)(null);async function f(t){const n=await t.getIdToken();if(!(await fetch(`${u.env.apiUrl}/api/auth/session`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idToken:n})})).ok)throw new Error('Could not initialize your Holla account')}async function w(){await(0,o.signOut)(s.auth)}},870,[812,12,875,876,958,874,6]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.getMe=function(){return(0,t.apiRequest)('/api/user/me',{authenticated:!0})};var t=r(d[0])},871,[874]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.createCheckoutSession=function(){return(0,t.apiRequest)('/api/stripe/create-checkout-session',{authenticated:!0,method:'POST'})},e.cancelSubscription=function(){return(0,t.apiRequest)('/api/stripe/cancel',{authenticated:!0,method:'POST'})};var t=r(d[0])},872,[874]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),e.practiceTurn=function(n,u,o){return(0,t.apiRequest)('/api/learning/practice',{authenticated:!0,method:'POST',body:JSON.stringify({personaDescription:n,conversationSoFar:u,hisNewMessage:o})})},e.getQuiz=function(){return(0,t.apiRequest)('/api/learning/quiz',{authenticated:!0})},e.answerQuiz=function(n,u){return(0,t.apiRequest)('/api/learning/quiz',{authenticated:!0,method:'POST',body:JSON.stringify({scenarioId:n,selectedOptionId:u})})},e.askCoach=function(n){return(0,t.apiRequest)('/api/learning/qna',{authenticated:!0,method:'POST',body:JSON.stringify({question:n})})};var t=r(d[0])},873,[874]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ApiError",{enumerable:!0,get:function(){return o}}),e.apiRequest=async function(u,c={}){const{authenticated:l,timeoutMs:h=3e4,...p}=c,f=new Headers(c.headers);f.set('Accept','application/json'),p.body&&!f.has('Content-Type')&&f.set('Content-Type','application/json');if(l){const n=t.auth.currentUser;if(!n)throw new Error('Authentication required');const o=await n.getIdToken();f.set('Authorization',`Bearer ${o}`)}const y=new AbortController,w=setTimeout(()=>y.abort(),h);let b;try{b=await fetch(`${n.env.apiUrl}${u}`,{...p,headers:f,signal:y.signal})}catch(t){if(t instanceof Error&&'AbortError'===t.name)throw new Error('Request timed out');throw t}finally{clearTimeout(w)}const j=await s(b);if(!b.ok){const t='object'==typeof j&&null!==j?'message'in j&&j.message?String(j.message):'error'in j?String(j.error):`Request failed with status ${b.status}`:'string'==typeof j&&j?j:`Request failed with status ${b.status}`;throw new o(t,b.status,j)}return j};var t=r(d[0]),n=r(d[1]);class o extends Error{constructor(t,n,o){super(t),this.status=n,this.body=o,this.name='ApiError'}get code(){return'object'==typeof this.body&&null!==this.body&&'error'in this.body?String(this.body.error):null}}async function s(t){if(!(t.headers.get('content-type')??'').includes('application/json')){return await t.text()||null}const n=await t.text();if(!n)return null;try{return JSON.parse(n)}catch{return n}}},874,[876,958]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})})},875,[950]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"auth",{enumerable:!0,get:function(){return c}});var e=r(_d[0]),t=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[1]));r(_d[2]),r(_d[3]);var n=r(_d[4]);const o={apiKey:n.env.firebase.apiKey,authDomain:n.env.firebase.authDomain,projectId:n.env.firebase.projectId,appId:n.env.firebase.appId},u=Object.entries(o).filter(([,e])=>!e).map(([e])=>e);if(u.length>0)throw new Error(`Missing Firebase public configuration: ${u.join(', ')}`);const p=(0,e.getApps)().length>0?(0,e.getApp)():(0,e.initializeApp)(o),c=t.getAuth(p)},876,[942,875,952,104,958]);
__d(function(g,r,i,a,m,e,d){
/**
   * @license React
   * react-compiler-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */
"use strict";var _=r(d[0]).__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;e.c=function(N){return _.H.useMemoCache(N)}},878,[12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useQueries",{enumerable:!0,get:function(){return l}});var e=r(_d[0]),t=r(_d[1]),s=r(_d[2]),u=r(_d[3]),n=r(_d[4]),o=r(_d[5]),c=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(s){if('default'!==s){var u=Object.getOwnPropertyDescriptor(e,s);Object.defineProperty(t,s,u.get?u:{enumerable:!0,get:function(){return e[s]}})}}),t.default=e,t})(r(_d[6]));function l({queries:l,...f},y){const d=(0,t.useQueryClient)(y),p=(0,e.useIsRestoring)(),b=(0,s.useQueryErrorResetBoundary)(),h=!1!==f.subscribed,O=c.useMemo(()=>l.map(e=>{const t=d.defaultQueryOptions(e);return t._optimisticResults=p?"isRestoring":h?"optimistic":void 0,t}),[l,d,p,h]);O.forEach(e=>{(0,n.ensureSuspenseTimers)(e);const t=d.getQueryCache().get(e.queryHash);(0,u.ensurePreventErrorBoundaryRetry)(e,b,t)}),(0,u.useClearResetErrorBoundary)(b);const[E]=c.useState(()=>new o.QueriesObserver(d,O,f)),[R,Q,v]=E.getOptimisticResult(O,f.combine);c.useEffect(()=>{E.setQueries(O,f)},[O,f,E]);const C=!p&&h;c.useSyncExternalStore(c.useCallback(e=>C?E.subscribe(o.notifyManager.batchCalls(e)):o.noop,[E,C]),()=>E.getCurrentResult(),()=>E.getCurrentResult());const w=R.some((e,t)=>(0,n.shouldSuspend)(O[t],e))?R.flatMap((e,t)=>{const s=O[t];if(s&&(0,n.shouldSuspend)(s,e)){const e=new o.QueryObserver(d,s);return(0,n.fetchOptimistic)(s,e,b)}return[]}):[];if(w.length>0)throw Promise.all(w);const _=R.find((e,t)=>{const s=O[t];return s&&(0,u.getHasError)({result:e,errorResetBoundary:b,throwOnError:s.throwOnError,query:d.getQueryCache().get(s.queryHash),suspense:s.suspense})});if(_)throw _.error;return Q(v())}},879,[880,881,882,883,907,884,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"IsRestoringProvider",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"useIsRestoring",{enumerable:!0,get:function(){return n}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0]));const t=e.createContext(!1),n=()=>e.useContext(t),o=t.Provider},880,[12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryClientContext",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"QueryClientProvider",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"useQueryClient",{enumerable:!0,get:function(){return u}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0])),t=r(_d[1]);const n=e.createContext(void 0),u=t=>{const u=e.useContext(n);if(t)return t;if(!u)throw new Error("No QueryClient set, use QueryClientProvider to set one");return u},o=({client:u,children:o})=>(e.useEffect(()=>(u.mount(),()=>{u.unmount()}),[u]),(0,t.jsx)(n.Provider,{value:u,children:o}))},881,[12,6]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryErrorResetBoundary",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"useQueryErrorResetBoundary",{enumerable:!0,get:function(){return o}});var e=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[0])),t=r(_d[1]);function n(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}const u=e.createContext(n()),o=()=>e.useContext(u),c=({children:o})=>{const[c]=e.useState(()=>n());return(0,t.jsx)(u.Provider,{value:c,children:"function"==typeof o?o(c):o})}},882,[12,6]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"ensurePreventErrorBoundaryRetry",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"getHasError",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"useClearResetErrorBoundary",{enumerable:!0,get:function(){return o}});var e=r(_d[0]),t=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var o=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,o.get?o:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[1]));const n=(t,n,o)=>{const u="error"===o?.state.status&&"function"==typeof t.throwOnError?(0,e.shouldThrowError)(t.throwOnError,[o.state.error,o]):t.throwOnError;(t.suspense||u)&&(n.isReset()||(t.retryOnMount=!1))},o=e=>{t.useEffect(()=>{e.clearReset()},[e])},u=({result:t,errorResetBoundary:n,throwOnError:o,query:u,suspense:s})=>t.isError&&!n.isReset()&&!t.isFetching&&u&&(s&&void 0===t.data||(0,e.shouldThrowError)(o,[t.error,u]))},883,[884,12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"CancelledError",{enumerable:!0,get:function(){return j.CancelledError}}),Object.defineProperty(e,"InfiniteQueryObserver",{enumerable:!0,get:function(){return o.InfiniteQueryObserver}}),Object.defineProperty(e,"Mutation",{enumerable:!0,get:function(){return Q.Mutation}}),Object.defineProperty(e,"MutationCache",{enumerable:!0,get:function(){return c.MutationCache}}),Object.defineProperty(e,"MutationObserver",{enumerable:!0,get:function(){return b.MutationObserver}}),Object.defineProperty(e,"QueriesObserver",{enumerable:!0,get:function(){return y.QueriesObserver}}),Object.defineProperty(e,"Query",{enumerable:!0,get:function(){return v.Query}}),Object.defineProperty(e,"QueryCache",{enumerable:!0,get:function(){return p.QueryCache}}),Object.defineProperty(e,"QueryClient",{enumerable:!0,get:function(){return O.QueryClient}}),Object.defineProperty(e,"QueryObserver",{enumerable:!0,get:function(){return P.QueryObserver}}),Object.defineProperty(e,"dataTagErrorSymbol",{enumerable:!0,get:function(){return S.dataTagErrorSymbol}}),Object.defineProperty(e,"dataTagSymbol",{enumerable:!0,get:function(){return S.dataTagSymbol}}),Object.defineProperty(e,"defaultScheduler",{enumerable:!0,get:function(){return f.defaultScheduler}}),Object.defineProperty(e,"defaultShouldDehydrateMutation",{enumerable:!0,get:function(){return u.defaultShouldDehydrateMutation}}),Object.defineProperty(e,"defaultShouldDehydrateQuery",{enumerable:!0,get:function(){return u.defaultShouldDehydrateQuery}}),Object.defineProperty(e,"dehydrate",{enumerable:!0,get:function(){return u.dehydrate}}),Object.defineProperty(e,"dehydrateQuery",{enumerable:!0,get:function(){return u.dehydrateQuery}}),Object.defineProperty(e,"environmentManager",{enumerable:!0,get:function(){return n.environmentManager}}),Object.defineProperty(e,"experimental_streamedQuery",{enumerable:!0,get:function(){return M.streamedQuery}}),Object.defineProperty(e,"focusManager",{enumerable:!0,get:function(){return t.focusManager}}),Object.defineProperty(e,"hashKey",{enumerable:!0,get:function(){return h.hashKey}}),Object.defineProperty(e,"hydrate",{enumerable:!0,get:function(){return u.hydrate}}),Object.defineProperty(e,"isCancelledError",{enumerable:!0,get:function(){return j.isCancelledError}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return h.isServer}}),Object.defineProperty(e,"keepPreviousData",{enumerable:!0,get:function(){return h.keepPreviousData}}),Object.defineProperty(e,"matchMutation",{enumerable:!0,get:function(){return h.matchMutation}}),Object.defineProperty(e,"matchQuery",{enumerable:!0,get:function(){return h.matchQuery}}),Object.defineProperty(e,"noop",{enumerable:!0,get:function(){return h.noop}}),Object.defineProperty(e,"notifyManager",{enumerable:!0,get:function(){return f.notifyManager}}),Object.defineProperty(e,"onlineManager",{enumerable:!0,get:function(){return l.onlineManager}}),Object.defineProperty(e,"partialMatchKey",{enumerable:!0,get:function(){return h.partialMatchKey}}),Object.defineProperty(e,"replaceEqualDeep",{enumerable:!0,get:function(){return h.replaceEqualDeep}}),Object.defineProperty(e,"shouldThrowError",{enumerable:!0,get:function(){return h.shouldThrowError}}),Object.defineProperty(e,"skipToken",{enumerable:!0,get:function(){return h.skipToken}}),Object.defineProperty(e,"subscribeToSnapshot",{enumerable:!0,get:function(){return f.subscribeToSnapshot}}),Object.defineProperty(e,"timeoutManager",{enumerable:!0,get:function(){return s.timeoutManager}}),Object.defineProperty(e,"unsetMarker",{enumerable:!0,get:function(){return S.unsetMarker}});var t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),c=r(d[4]),b=r(d[5]),f=r(d[6]),l=r(d[7]),y=r(d[8]),p=r(d[9]),O=r(d[10]),P=r(d[11]),j=r(d[12]),s=r(d[13]),h=r(d[14]),M=r(d[15]),Q=r(d[16]),v=r(d[17]),S=r(d[18])},884,[885,887,890,891,899,901,894,898,902,903,904,893,897,889,888,905,900,895,906]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"FocusManager",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"focusManager",{enumerable:!0,get:function(){return n}});var s=r(d[0]),t=class extends s.Subscribable{#e;#s;#t;constructor(){super(),this.#t=s=>{if("undefined"!=typeof window&&window.addEventListener){const t=()=>s();return window.addEventListener("visibilitychange",t,!1),()=>{window.removeEventListener("visibilitychange",t)}}}}onSubscribe(){this.#s||this.setEventListener(this.#t)}onUnsubscribe(){this.hasListeners()||(this.#s?.(),this.#s=void 0)}setEventListener(s){this.#t=s,this.#s?.(),this.#s=s(s=>{"boolean"==typeof s?this.setFocused(s):this.onFocus()})}setFocused(s){this.#e!==s&&(this.#e=s,this.onFocus())}onFocus(){const s=this.isFocused();this.listeners.forEach(t=>{t(s)})}isFocused(){return"boolean"==typeof this.#e?this.#e:"hidden"!==globalThis.document?.visibilityState}};const n=new t},885,[886]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"Subscribable",{enumerable:!0,get:function(){return s}});var s=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(s){return this.listeners.add(s),this.onSubscribe(),()=>{this.listeners.delete(s),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}}},886,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"environmentManager",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return u}});var t=r(d[0]);let n=()=>t.isServer;const u=()=>n(),o={isServer:u,setIsServer(t){n=t}}},887,[888]);
__d(function(g,r,_i,_a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"addConsumeAwareSignal",{enumerable:!0,get:function(){return T}}),Object.defineProperty(e,"addToArray",{enumerable:!0,get:function(){return v}}),Object.defineProperty(e,"ensureQueryFn",{enumerable:!0,get:function(){return K}}),Object.defineProperty(e,"fetchSignal",{enumerable:!0,get:function(){return M}}),Object.defineProperty(e,"functionalUpdate",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"hashKey",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"hashQueryKeyByOptions",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"isPlainArray",{enumerable:!0,get:function(){return P}}),Object.defineProperty(e,"isPlainObject",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"isServer",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"isValidTimeout",{enumerable:!0,get:function(){return i}}),Object.defineProperty(e,"keepPreviousData",{enumerable:!0,get:function(){return k}}),Object.defineProperty(e,"matchMutation",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"matchQuery",{enumerable:!0,get:function(){return a}}),Object.defineProperty(e,"noop",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"partialMatchKey",{enumerable:!0,get:function(){return b}}),Object.defineProperty(e,"replaceData",{enumerable:!0,get:function(){return q}}),Object.defineProperty(e,"replaceEqualDeep",{enumerable:!0,get:function(){return j}}),Object.defineProperty(e,"resolveQueryValue",{enumerable:!0,get:function(){return f}}),Object.defineProperty(e,"shallowEqualObjects",{enumerable:!0,get:function(){return O}}),Object.defineProperty(e,"shouldThrowError",{enumerable:!0,get:function(){return F}}),Object.defineProperty(e,"skipToken",{enumerable:!0,get:function(){return w}}),Object.defineProperty(e,"sleep",{enumerable:!0,get:function(){return S}}),Object.defineProperty(e,"timeUntilStale",{enumerable:!0,get:function(){return c}});var t=r(d[0]);const n="undefined"==typeof window||"Deno"in globalThis;function u(){}function o(t,n){return"function"==typeof t?t(n):t}function i(t){return"number"==typeof t&&t>=0&&t!==1/0}function c(t,n){return Math.max(t+(n||0)-Date.now(),0)}function f(t,n){return"function"==typeof t?t(n):t}function a(t,n){const{type:u="all",exact:o,fetchStatus:i,predicate:c,queryKey:f,stale:a}=t;if(f)if(o){if(n.queryHash!==l(f,n.options))return!1}else if(!b(n.queryKey,f))return!1;if("all"!==u){const t=n.isActive();if("active"===u&&!t)return!1;if("inactive"===u&&t)return!1}return("boolean"!=typeof a||n.isStale()===a)&&((!i||i===n.state.fetchStatus)&&!(c&&!c(n)))}function y(t,n){const{exact:u,status:o,predicate:i,mutationKey:c}=t;if(c){if(!n.options.mutationKey)return!1;if(u){if(s(n.options.mutationKey)!==s(c))return!1}else if(!b(n.options.mutationKey,c))return!1}return(!o||n.state.status===o)&&!(i&&!i(n))}function l(t,n){return(n?.queryKeyHashFn||s)(t)}function s(t){return JSON.stringify(t,(t,n)=>h(n)?Object.keys(n).sort().reduce((t,u)=>(t[u]=n[u],t),{}):n)}function b(t,n){if(t===n)return!0;if(typeof t!=typeof n)return!1;if(t&&n&&"object"==typeof t&&"object"==typeof n){if(Array.isArray(t)!==Array.isArray(n))return!1;if(Array.isArray(t)&&Array.isArray(n)){if(n.length>t.length)return!1;for(let u=0;u<n.length;u++)if(!b(t[u],n[u]))return!1;return!0}const u=Object.keys(n);for(const o of u)if(!b(t[o],n[o]))return!1;return!0}return!1}const p=Object.prototype.hasOwnProperty;function j(t,n,u=0){if(t===n)return t;if(u>500)return n;const o=P(t)&&P(n);if(!(o||h(t)&&h(n)))return n;const i=(o?t:Object.keys(t)).length,c=o?n:Object.keys(n),f=c.length,a=o?new Array(f):{};let y=0;for(let l=0;l<f;l++){const f=o?l:c[l],s=t[f],b=n[f];if(s===b){a[f]=s,(o?l<i:p.call(t,f))&&y++;continue}if(null===s||null===b||"object"!=typeof s||"object"!=typeof b){a[f]=b;continue}const O=j(s,b,u+1);a[f]=O,O===s&&y++}return i===f&&y===i?t:a}function O(t,n){if(!n||Object.keys(t).length!==Object.keys(n).length)return!1;for(const u of Object.keys(t))if(!p.call(n,u)||t[u]!==n[u])return!1;return!0}function P(t){return Array.isArray(t)&&t.length===Object.keys(t).length}function h(t){if(!A(t))return!1;const n=Object.getPrototypeOf(t),u=n?.constructor;if(void 0===u)return!0;if("function"!=typeof u)return!1;const o=u.prototype;return!!A(o)&&(!!o.hasOwnProperty("isPrototypeOf")&&n===Object.prototype)}function A(t){return"[object Object]"===Object.prototype.toString.call(t)}function S(n){return new Promise(u=>{t.timeoutManager.setTimeout(u,n)})}function q(t,n,u){return"function"==typeof u.structuralSharing?u.structuralSharing(t,n):!1!==u.structuralSharing?j(t,n):n}function k(t){return t}function v(t,n,u,o){const i=o?[n,...t]:[...t,n];return u&&i.length>u?o?i.slice(0,u):i.slice(-u):i}const w=Symbol();function K(t,n){return!t.queryFn&&n?.initialPromise?()=>n.initialPromise:t.queryFn&&t.queryFn!==w?t.queryFn:()=>Promise.reject(new Error(`Missing queryFn: '${t.queryHash}'`))}function F(t,n){return"function"==typeof t?t(...n):!!t}const M=Symbol();function T(t,n,u,o){let i,c=!1;return Object.defineProperties(t,{[M]:{value:o},signal:{enumerable:!0,get:()=>(i??=n(),c||(c=!0,i.aborted?u():i.addEventListener("abort",u,{once:!0})),i)}}),t}},888,[889]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"TimeoutManager",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"defaultTimeoutProvider",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"systemSetTimeoutZero",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"timeoutManager",{enumerable:!0,get:function(){return o}});const t={setTimeout:(t,n)=>setTimeout(t,n),clearTimeout:t=>clearTimeout(t),setInterval:(t,n)=>setInterval(t,n),clearInterval:t=>clearInterval(t)};var n=class{#e=t;#t=!1;setTimeoutProvider(t){this.#e=t}setTimeout(t,n){return this.#e.setTimeout(t,n)}clearTimeout(t){this.#e.clearTimeout(t)}setInterval(t,n){return this.#e.setInterval(t,n)}clearInterval(t){this.#e.clearInterval(t)}};const o=new n;function u(t){setTimeout(t,0)}},889,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"defaultShouldDehydrateMutation",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"defaultShouldDehydrateQuery",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"dehydrate",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"dehydrateQuery",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"hydrate",{enumerable:!0,get:function(){return p}});var t=r(d[0]);function s(s){let u;if(s.then(t=>(u=t,t),t.noop)?.catch?.(t.noop),void 0!==u)return{data:u}}function u(t){return{mutationKey:t.options.mutationKey,state:t.state,...t.options.scope&&{scope:t.options.scope},...t.meta&&{meta:t.meta}}}function n(s,u,n){const o=s.promise?.then(u).catch(t=>!1===n?.(t)?Promise.reject(t):Promise.reject(new Error("redacted")));return o?.catch(t.noop),o}function o(t,s,u){return{dehydratedAt:Date.now(),state:{...t.state,...void 0!==t.state.data&&{data:s?s(t.state.data):t.state.data}},queryKey:t.queryKey,queryHash:t.queryHash,..."pending"===t.state.status&&{promise:n(t,s,u)},...t.meta&&{meta:t.meta},...t.queryType&&{queryType:t.queryType}}}function c(t){return t.state.isPaused}function y(t){return"success"===t.state.status}function h(t,s={}){const n=s.shouldDehydrateMutation??t.getDefaultOptions().dehydrate?.shouldDehydrateMutation??c,h=t.getMutationCache().getAll().flatMap(t=>n(t)?[u(t)]:[]),p=s.shouldDehydrateQuery??t.getDefaultOptions().dehydrate?.shouldDehydrateQuery??y,l=s.shouldRedactErrors??t.getDefaultOptions().dehydrate?.shouldRedactErrors,f=s.serializeData??t.getDefaultOptions().dehydrate?.serializeData;return{mutations:h,queries:t.getQueryCache().getAll().flatMap(t=>p(t)?[o(t,f,l)]:[])}}function p(u,n,o){const c=u.getMutationCache(),y=u.getQueryCache(),h=o?.defaultOptions?.deserializeData??u.getDefaultOptions().hydrate?.deserializeData;n.mutations?.forEach(({state:t,...s})=>{c.build(u,{...u.getDefaultOptions().hydrate?.mutations,...o?.defaultOptions?.mutations,...s},t)}),n.queries?.forEach(({queryKey:n,state:c,queryHash:p,meta:l,promise:f,dehydratedAt:D,queryType:q})=>{const O=f?s(f):void 0,b=void 0===c.data?O?.data:c.data,v=void 0===b?b:h?h(b):b;let P=y.get(p);const A="pending"===P?.state.status,j="fetching"===P?.state.fetchStatus;if(P){const t=O&&D>P.state.dataUpdatedAt;if(c.dataUpdatedAt>P.state.dataUpdatedAt||t){const{fetchStatus:t,...s}=c;P.setState({...s,data:v,..."pending"===c.status&&void 0!==v&&{status:"success",dataUpdatedAt:D,...!j&&{fetchStatus:"idle"}}})}}else P=y.build(u,{...u.getDefaultOptions().hydrate?.queries,...o?.defaultOptions?.queries,queryKey:n,queryHash:p,meta:l,_type:q},{...c,data:v,fetchStatus:"idle",status:"pending"===c.status&&void 0!==v?"success":c.status,..."pending"===c.status&&void 0!==v&&{dataUpdatedAt:D}});f&&!O&&!A&&!j&&D>P.state.dataUpdatedAt&&P.fetch(void 0,{initialPromise:Promise.resolve(f).then(h)}).catch(t.noop)})}},890,[888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"InfiniteQueryObserver",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),c=class extends s.QueryObserver{constructor(t,s){super(t,s)}bindMethods(){super.bindMethods(),this.fetchNextPage=this.fetchNextPage.bind(this),this.fetchPreviousPage=this.fetchPreviousPage.bind(this)}setOptions(t){t._type="infinite",super.setOptions(t)}getOptimisticResult(t){return t._type="infinite",super.getOptimisticResult(t)}fetchNextPage(t){return this.fetch({...t,meta:{fetchMore:{direction:"forward"}}})}fetchPreviousPage(t){return this.fetch({...t,meta:{fetchMore:{direction:"backward"}}})}createResult(s,c){const{state:h}=s,n=super.createResult(s,c),{isFetching:o,isRefetching:u,isError:f,isRefetchError:P}=n,p=h.fetchMeta?.fetchMore?.direction,v=f&&"forward"===p,b=o&&"forward"===p,x=f&&"backward"===p,N=o&&"backward"===p;return{...n,fetchNextPage:this.fetchNextPage,fetchPreviousPage:this.fetchPreviousPage,hasNextPage:(0,t.hasNextPage)(c,h.data),hasPreviousPage:(0,t.hasPreviousPage)(c,h.data),isFetchNextPageError:v,isFetchingNextPage:b,isFetchPreviousPageError:x,isFetchingPreviousPage:N,isRefetchError:P&&!v&&!x,isRefetching:u&&!b&&!N}}}},891,[892,893]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"hasNextPage",{enumerable:!0,get:function(){return u}}),Object.defineProperty(e,"hasPreviousPage",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"infiniteQueryBehavior",{enumerable:!0,get:function(){return n}});var t=r(d[0]);function n(n){return{onFetch:(u,c)=>{const l=u.options,p=u.fetchOptions?.meta?.fetchMore?.direction,P=u.state.data?.pages||[],f=u.state.data?.pageParams||[];let y={pages:[],pageParams:[]},h=0;const v=async()=>{let c=!1;const v=u,b=(0,t.ensureQueryFn)(u.options,u.fetchOptions),w=async(n,s,o)=>{if(c)return Promise.reject(u.signal.reason);if(null==s&&n.pages.length)return Promise.resolve(n);const l=(()=>{const n={client:u.client,queryKey:u.queryKey,pageParam:s,direction:o?"backward":"forward",meta:u.options.meta};var l;return l=n,(0,t.addConsumeAwareSignal)(l,()=>u.signal,()=>c=!0,v[t.fetchSignal]),n})(),p=await b(l),{maxPages:P}=u.options;return{pages:(0,t.addToArray)(n.pages,p,P,o),pageParams:(0,t.addToArray)(n.pageParams,s,P,o)}};if(p&&P.length){const t="backward"===p,n=t?o:s,u={pages:P,pageParams:f};y=await w(u,n(l,u),t)}else{const t=n??P.length;do{const t=0===h?void 0===f[0]?l.initialPageParam:f[0]:s(l,y);if(h>0&&null==t)break;y=await w(y,t),h++}while(h<t)}return y};u.options.persister?u.fetchFn=()=>u.options.persister?.(v,{client:u.client,queryKey:u.queryKey,meta:u.options.meta,signal:u.signal},c):u.fetchFn=v}}}function s(t,{pages:n,pageParams:s}){const o=n.length-1;return n.length>0?t.getNextPageParam(n[o],n,s[o],s):void 0}function o(t,{pages:n,pageParams:s}){return n.length>0?t.getPreviousPageParam?.(n[0],n,s[0],s):void 0}function u(t,n){return!!n&&null!=s(t,n)}function c(t,n){return!(!n||!t.getPreviousPageParam)&&null!=o(t,n)}},892,[888]);
__d(function(g,r,i,a,m,_e,d){"use strict";var e,t,s,u,l,o,n,h,f,c,p,v,b,y,O,P,R,Q,w,j,S,V,C;function U(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueryObserver",{enumerable:!0,get:function(){return A}});var I=U(r(d[0])),T=U(r(d[1])),D=r(d[2]),E=r(d[3]),F=r(d[4]),M=r(d[5]),_=r(d[6]),q=r(d[7]),L=r(d[8]),A=(e=(0,T.default)("client"),t=(0,T.default)("currentQuery"),s=(0,T.default)("currentQueryInitialState"),u=(0,T.default)("currentResult"),l=(0,T.default)("currentResultOptions"),o=(0,T.default)("selectError"),n=(0,T.default)("selectFn"),h=(0,T.default)("selectInput"),f=(0,T.default)("selectResult"),c=(0,T.default)("lastQueryWithDefinedData"),p=(0,T.default)("staleTimeoutId"),v=(0,T.default)("refetchIntervalId"),b=(0,T.default)("currentRefetchInterval"),y=(0,T.default)("trackedProps"),O=(0,T.default)("executeFetch"),P=(0,T.default)("shouldScheduleTimer"),R=(0,T.default)("updateStaleTimeout"),Q=(0,T.default)("computeRefetchInterval"),w=(0,T.default)("updateRefetchInterval"),j=(0,T.default)("updateTimers"),S=(0,T.default)("clearStaleTimeout"),V=(0,T.default)("clearRefetchInterval"),C=(0,T.default)("updateQuery"),class extends _.Subscribable{constructor(U,T){super(),Object.defineProperty(this,C,{value:K}),Object.defineProperty(this,V,{value:J}),Object.defineProperty(this,S,{value:G}),Object.defineProperty(this,j,{value:H}),Object.defineProperty(this,w,{value:B}),Object.defineProperty(this,Q,{value:z}),Object.defineProperty(this,R,{value:W}),Object.defineProperty(this,P,{value:x}),Object.defineProperty(this,O,{value:k}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,h,{writable:!0,value:void 0}),Object.defineProperty(this,f,{writable:!0,value:void 0}),Object.defineProperty(this,c,{writable:!0,value:void 0}),Object.defineProperty(this,p,{writable:!0,value:void 0}),Object.defineProperty(this,v,{writable:!0,value:void 0}),Object.defineProperty(this,b,{writable:!0,value:void 0}),Object.defineProperty(this,y,{writable:!0,value:new Set}),this.options=T,(0,I.default)(this,e)[e]=U,(0,I.default)(this,o)[o]=null,this.bindMethods(),this.setOptions(T)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){1===this.listeners.size&&((0,I.default)(this,t)[t].addObserver(this),X((0,I.default)(this,t)[t],this.options)?(0,I.default)(this,O)[O]():this.updateResult(),(0,I.default)(this,j)[j]())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return Y((0,I.default)(this,t)[t],this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return Y((0,I.default)(this,t)[t],this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,(0,I.default)(this,S)[S](),(0,I.default)(this,V)[V](),(0,I.default)(this,t)[t].removeObserver(this)}setOptions(s){const u=this.options,l=(0,I.default)(this,t)[t];if(this.options=(0,I.default)(this,e)[e].defaultQueryOptions(s),void 0!==this.options.enabled&&"boolean"!=typeof this.options.enabled&&"function"!=typeof this.options.enabled&&"boolean"!=typeof(0,L.resolveQueryValue)(this.options.enabled,(0,I.default)(this,t)[t]))throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");(0,I.default)(this,C)[C](),(0,I.default)(this,t)[t].setOptions(this.options),u._defaulted&&!(0,L.shallowEqualObjects)(this.options,u)&&(0,I.default)(this,e)[e].getQueryCache().notify({type:"observerOptionsUpdated",query:(0,I.default)(this,t)[t],observer:this});const o=this.hasListeners();o&&Z((0,I.default)(this,t)[t],l,this.options,u)&&(0,I.default)(this,O)[O](),this.updateResult(),!o||(0,I.default)(this,t)[t]===l&&(0,L.resolveQueryValue)(this.options.enabled,(0,I.default)(this,t)[t])===(0,L.resolveQueryValue)(u.enabled,(0,I.default)(this,t)[t])&&(0,L.resolveQueryValue)(this.options.staleTime,(0,I.default)(this,t)[t])===(0,L.resolveQueryValue)(u.staleTime,(0,I.default)(this,t)[t])||(0,I.default)(this,R)[R]();const n=(0,I.default)(this,Q)[Q]();!o||(0,I.default)(this,t)[t]===l&&(0,L.resolveQueryValue)(this.options.enabled,(0,I.default)(this,t)[t])===(0,L.resolveQueryValue)(u.enabled,(0,I.default)(this,t)[t])&&n===(0,I.default)(this,b)[b]||(0,I.default)(this,w)[w](n)}getOptimisticResult(t){const s=(0,I.default)(this,e)[e].getQueryCache().build((0,I.default)(this,e)[e],t),o=this.createResult(s,t);return(0,L.shallowEqualObjects)(this.getCurrentResult(),o)||((0,I.default)(this,u)[u]=o,(0,I.default)(this,l)[l]=t),o}getCurrentResult(){return(0,I.default)(this,u)[u]}trackResult(e,t){return new Proxy(e,{get:(e,s)=>(this.trackProp(s),t?.(s),Reflect.get(e,s))})}trackProp(e){(0,I.default)(this,y)[y].add(e)}getCurrentQuery(){return(0,I.default)(this,t)[t]}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(t){const s=(0,I.default)(this,e)[e].defaultQueryOptions(t),u=(0,I.default)(this,e)[e].getQueryCache().build((0,I.default)(this,e)[e],s);let l,o=()=>{};const n=new Promise(t=>{l=t,o=(0,I.default)(this,e)[e].getQueryCache().subscribe(e=>{"updated"===e.type&&e.query.queryHash===u.queryHash&&void 0!==u.state.data&&(o(),t(this.createResult(u,s)))})});return Promise.race([u.fetch(s).then(()=>{const e=this.createResult(u,s);return l?.(e),e}).finally(()=>{o()}),n])}fetch(e){return(0,I.default)(this,O)[O]({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),(0,I.default)(this,u)[u]))}createResult(e,p){const v=(0,I.default)(this,t)[t],b=this.options,y=(0,I.default)(this,u)[u],O=(0,I.default)(this,l)[l],P=e!==v?e.state:(0,I.default)(this,s)[s],{state:R}=e;let Q,w={...R},j=!1;if(p._optimisticResults){const t=this.hasListeners(),s=!t&&X(e,p),u=t&&Z(e,v,p,b);(s||u)&&(w={...w,...(0,M.fetchState)(R.data,e.options)}),"isRestoring"===p._optimisticResults&&(w.fetchStatus="idle")}let{error:S,errorUpdatedAt:V,status:C}=w;Q=w.data;let U=!1;if(void 0!==p.placeholderData&&void 0===Q&&"pending"===C){let e;const t=y?.isPlaceholderData&&p.placeholderData===O?.placeholderData;t?(e=y.data,U=!0):e="function"==typeof p.placeholderData?p.placeholderData((0,I.default)(this,c)[c]?.state.data,(0,I.default)(this,c)[c]):p.placeholderData,(t||void 0!==e)&&(C="success",Q=(0,L.replaceData)(p.select&&!U?(0,I.default)(this,h)[h]:y?.data,e,p),j=!0)}if(p.select&&void 0!==Q&&!U)if(Q===(0,I.default)(this,h)[h]&&p.select===(0,I.default)(this,n)[n])Q=(0,I.default)(this,f)[f];else try{(0,I.default)(this,n)[n]=p.select,(0,I.default)(this,h)[h]=Q,Q=p.select(Q),Q=(0,L.replaceData)(y?.data,Q,p),(0,I.default)(this,f)[f]=Q,(0,I.default)(this,o)[o]=null}catch(e){(0,I.default)(this,o)[o]=e}else void 0===Q&&((0,I.default)(this,h)[h]=void 0,(0,I.default)(this,o)[o]=null);(0,I.default)(this,o)[o]&&(S=(0,I.default)(this,o)[o],Q=(0,I.default)(this,f)[f],V=y?.error===S?y.errorUpdatedAt:Date.now(),C="error",j=!1);const T="fetching"===w.fetchStatus,D="pending"===C,E="error"===C,F=D&&T,_=void 0!==Q;return{status:C,fetchStatus:w.fetchStatus,isPending:D,isSuccess:"success"===C,isError:E,isInitialLoading:F,isLoading:F,data:Q,dataUpdatedAt:w.dataUpdatedAt,error:S,errorUpdatedAt:V,failureCount:w.fetchFailureCount,failureReason:w.fetchFailureReason,errorUpdateCount:w.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:w.dataUpdateCount>P.dataUpdateCount||w.errorUpdateCount>P.errorUpdateCount,isFetching:T,isRefetching:T&&!D,isLoadingError:E&&!_,isPaused:"paused"===w.fetchStatus,isPlaceholderData:j,isRefetchError:E&&_,isStale:$(e,p),refetch:this.refetch,isEnabled:!1!==(0,L.resolveQueryValue)(p.enabled,e)}}updateResult(){const s=(0,I.default)(this,u)[u],o=this.createResult((0,I.default)(this,t)[t],this.options);if((0,I.default)(this,l)[l]=this.options,void 0!==(0,I.default)(this,t)[t].state.data&&((0,I.default)(this,c)[c]=(0,I.default)(this,t)[t]),(0,L.shallowEqualObjects)(o,s))return;(0,I.default)(this,u)[u]=o;const n=(()=>{if(!s)return!0;const{notifyOnChangeProps:e}=this.options,t="function"==typeof e?e():e;if("all"===t||!t&&!(0,I.default)(this,y)[y].size)return!0;if(this.options.throwOnError&&(0,I.default)(this,u)[u].error!==s.error)return!0;for(const e of t??(0,I.default)(this,y)[y])if((0,I.default)(this,u)[u][e]!==s[e])return!0;return!1})();F.notifyManager.batch(()=>{n&&this.listeners.forEach(e=>{e((0,I.default)(this,u)[u])}),(0,I.default)(this,e)[e].getQueryCache().notify({query:(0,I.default)(this,t)[t],type:"observerResultsUpdated"})})}onQueryUpdate(){this.updateResult(),this.hasListeners()&&(0,I.default)(this,j)[j]()}});function k(e){(0,I.default)(this,C)[C]();let s=(0,I.default)(this,t)[t].fetch(this.options,e);return e?.throwOnError||(s=s.catch(L.noop)),s}function x(e){return!(0,D.isServer)()&&!1!==(0,L.resolveQueryValue)(this.options.enabled,(0,I.default)(this,t)[t])&&(0,L.isValidTimeout)(e)}function W(){(0,I.default)(this,S)[S]();const e=(0,L.resolveQueryValue)(this.options.staleTime,(0,I.default)(this,t)[t]);if((0,I.default)(this,u)[u].isStale||!(0,I.default)(this,P)[P](e))return;const s=(0,L.timeUntilStale)((0,I.default)(this,u)[u].dataUpdatedAt,e)+1;(0,I.default)(this,p)[p]=q.timeoutManager.setTimeout(()=>{(0,I.default)(this,u)[u].isStale||this.updateResult()},s)}function z(){return(0,L.resolveQueryValue)(this.options.refetchInterval,(0,I.default)(this,t)[t])??!1}function B(e){(0,I.default)(this,V)[V](),(0,I.default)(this,b)[b]=e,0!==(0,I.default)(this,b)[b]&&(0,I.default)(this,P)[P]((0,I.default)(this,b)[b])&&((0,I.default)(this,v)[v]=q.timeoutManager.setInterval(()=>{(this.options.refetchIntervalInBackground||E.focusManager.isFocused())&&(0,I.default)(this,O)[O]()},(0,I.default)(this,b)[b]))}function H(){(0,I.default)(this,R)[R](),(0,I.default)(this,w)[w]((0,I.default)(this,Q)[Q]())}function G(){void 0!==(0,I.default)(this,p)[p]&&(q.timeoutManager.clearTimeout((0,I.default)(this,p)[p]),(0,I.default)(this,p)[p]=void 0)}function J(){void 0!==(0,I.default)(this,v)[v]&&(q.timeoutManager.clearInterval((0,I.default)(this,v)[v]),(0,I.default)(this,v)[v]=void 0)}function K(){const u=(0,I.default)(this,e)[e].getQueryCache().build((0,I.default)(this,e)[e],this.options);if(u===(0,I.default)(this,t)[t])return;const l=(0,I.default)(this,t)[t];(0,I.default)(this,t)[t]=u,(0,I.default)(this,s)[s]=u.state,this.hasListeners()&&(l?.removeObserver(this),u.addObserver(this))}function N(e,t){return!1!==(0,L.resolveQueryValue)(t.enabled,e)&&void 0===e.state.data&&!("error"===e.state.status&&!1===(0,L.resolveQueryValue)(t.retryOnMount,e))}function X(e,t){return N(e,t)||void 0!==e.state.data&&Y(e,t,t.refetchOnMount)}function Y(e,t,s){if(!1!==(0,L.resolveQueryValue)(t.enabled,e)&&"static"!==(0,L.resolveQueryValue)(t.staleTime,e)){const u=(0,L.resolveQueryValue)(s,e);return"always"===u||!1!==u&&$(e,t)}return!1}function Z(e,t,s,u){return(e!==t||!1===(0,L.resolveQueryValue)(u.enabled,e))&&(!s.suspense||"error"!==e.state.status)&&$(e,s)}function $(e,t){return!1!==(0,L.resolveQueryValue)(t.enabled,e)&&e.isStaleByTime((0,L.resolveQueryValue)(t.staleTime,e))}},893,[815,816,887,885,894,895,886,889,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"createNotifyManager",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"defaultScheduler",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"notifyManager",{enumerable:!0,get:function(){return c}}),Object.defineProperty(e,"subscribeToSnapshot",{enumerable:!0,get:function(){return u}});const t=r(d[0]).systemSetTimeoutZero;function n(){let n=[],c=0,u=t=>{t()},o=t=>{t()},l=t;const s=t=>{c?n.push(t):l(()=>{u(t)})},f=()=>{const t=n;n=[],t.length&&l(()=>{o(()=>{t.forEach(t=>{u(t)})})})};return{batch:t=>{let n;c++;try{n=t()}finally{c--,c||f()}return n},batchCalls:t=>(...n)=>{s(()=>{t(...n)})},schedule:s,setNotifyFunction:t=>{u=t},setBatchNotifyFunction:t=>{o=t},setScheduler:t=>{l=t}}}const c=n();function u(t,n){let u=!1,o=!0;const l=c.batchCalls(()=>{u=!1,o&&n()}),s=t(()=>{u||(u=!0,l())});return()=>{o=!1,s()}}},894,[889]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,n,o,u,h,l,c,f,p;function v(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Query",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"fetchState",{enumerable:!0,get:function(){return R}});var y=v(r(d[0])),b=v(r(d[1])),O=r(d[2]),S=r(d[3]),C=r(d[4]),F=r(d[5]),w=r(d[6]),U=(t=(0,b.default)("queryType"),e=(0,b.default)("initialState"),s=(0,b.default)("revertState"),n=(0,b.default)("cache"),o=(0,b.default)("client"),u=(0,b.default)("retryer"),h=(0,b.default)("fetchPromise"),l=(0,b.default)("defaultOptions"),c=(0,b.default)("abortSignalConsumed"),f=(0,b.default)("scheduleGcIfCached"),p=(0,b.default)("dispatch"),class extends C.Removable{constructor(v){super(),Object.defineProperty(this,p,{value:q}),Object.defineProperty(this,f,{value:P}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,h,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,c,{writable:!0,value:void 0}),(0,y.default)(this,c)[c]=!1,(0,y.default)(this,l)[l]=v.defaultOptions,this.setOptions(v.options),this.observers=[],(0,y.default)(this,o)[o]=v.client,(0,y.default)(this,n)[n]=(0,y.default)(this,o)[o].getQueryCache(),this.queryKey=v.queryKey,this.queryHash=v.queryHash,(0,y.default)(this,e)[e]=A(this.options),this.state=v.state??(0,y.default)(this,e)[e],this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return(0,y.default)(this,t)[t]}get promise(){return(0,y.default)(this,u)[u]?.promise}setOptions(s){if(this.options={...(0,y.default)(this,l)[l],...s},s?._type&&((0,y.default)(this,t)[t]=s._type),this.updateGcTime(this.options.gcTime),this.state&&void 0===this.state.data){const t=A(this.options);void 0!==t.data&&(this.setState(j(t.data,t.dataUpdatedAt)),(0,y.default)(this,e)[e]=t)}}optionalRemove(){this.observers.length||"idle"!==this.state.fetchStatus||(0,y.default)(this,n)[n].remove(this)}setData(t,e){const s=(0,w.replaceData)(this.state.data,t,this.options);return(0,y.default)(this,p)[p]({data:s,type:"success",dataUpdatedAt:e?.updatedAt,manual:e?.manual}),s}setState(t){(0,y.default)(this,p)[p]({type:"setState",state:t})}cancel(t){const e=(0,y.default)(this,u)[u]?.promise;return(0,y.default)(this,u)[u]?.cancel(t),e?e.then(w.noop).catch(w.noop):Promise.resolve()}destroy(){this.cancel({silent:!0}),super.destroy()}get resetState(){return(0,y.default)(this,e)[e]}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(t=>!1!==(0,w.resolveQueryValue)(t.options.enabled,this))}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===w.skipToken||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return void 0!==this.state.data&&(this.getObserversCount()>0&&this.observers.some(t=>"static"===(0,w.resolveQueryValue)(t.options.staleTime,this)))}isStale(){return this.getObserversCount()>0?this.observers.some(t=>t.getCurrentResult().isStale):void 0===this.state.data||this.state.isInvalidated}isStaleByTime(t=0){return void 0===this.state.data||"static"!==t&&(!!this.state.isInvalidated||!(0,w.timeUntilStale)(this.state.dataUpdatedAt,t))}onFocus(){this.observers.find(t=>t.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),(0,y.default)(this,u)[u]?.continue()}onOnline(){this.observers.find(t=>t.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),(0,y.default)(this,u)[u]?.continue()}addObserver(t){this.observers.includes(t)||(this.observers.push(t),this.clearGcTimeout(),(0,y.default)(this,n)[n].notify({type:"observerAdded",query:this,observer:t}))}removeObserver(t){const e=this.observers.indexOf(t);-1!==e&&(this.observers.splice(e,1),this.observers.length||((0,y.default)(this,u)[u]&&((0,y.default)(this,c)[c]||"paused"===this.state.fetchStatus&&"pending"===this.state.status?(0,y.default)(this,u)[u].cancel({revert:!0}):(0,y.default)(this,u)[u].cancelRetry()),(0,y.default)(this,f)[f]()),(0,y.default)(this,n)[n].notify({type:"observerRemoved",query:this,observer:t}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||(0,y.default)(this,p)[p]({type:"invalidate"})}async fetch(e,l){if("idle"!==this.state.fetchStatus&&"rejected"!==(0,y.default)(this,u)[u]?.status())if(void 0!==this.state.data&&l?.cancelRefetch)this.cancel({silent:!0});else if((0,y.default)(this,u)[u]&&(0,y.default)(this,h)[h])return(0,y.default)(this,u)[u].continueRetry(),(0,y.default)(this,h)[h];if(e&&this.setOptions(e),!this.options.queryFn){const t=this.observers.find(t=>t.options.queryFn);t&&this.setOptions(t.options)}const v=new AbortController,b=t=>{Object.defineProperties(t,{[w.fetchSignal]:{value:v.signal,enumerable:!0},signal:{enumerable:!0,get:()=>((0,y.default)(this,c)[c]=!0,v.signal)}})},S=()=>{const t=(0,w.ensureQueryFn)(this.options,l),e=(()=>{const t={client:(0,y.default)(this,o)[o],queryKey:this.queryKey,meta:this.meta};return b(t),t})();return(0,y.default)(this,c)[c]=!1,this.options.persister?this.options.persister(t,e,this):t(e)},C=(()=>{const t={fetchOptions:l,options:this.options,queryKey:this.queryKey,client:(0,y.default)(this,o)[o],state:this.state,fetchFn:S};return b(t),t})();("infinite"===(0,y.default)(this,t)[t]?(0,O.infiniteQueryBehavior)(this.options.pages):this.options.behavior)?.onFetch(C,this),(0,y.default)(this,s)[s]=this.state,"idle"!==this.state.fetchStatus&&this.state.fetchMeta===C.fetchOptions?.meta||(0,y.default)(this,p)[p]({type:"fetch",meta:C.fetchOptions?.meta});const U=(0,y.default)(this,u)[u]=(0,F.createRetryer)({initialPromise:l?.initialPromise,fn:C.fetchFn,onCancel:t=>{t instanceof F.CancelledError&&t.revert&&this.setState({...(0,y.default)(this,s)[s],fetchStatus:"idle"}),v.abort()},onFail:(t,e)=>{(0,y.default)(this,p)[p]({type:"failed",failureCount:t,error:e})},onPause:()=>{(0,y.default)(this,p)[p]({type:"pause"})},onContinue:()=>{(0,y.default)(this,p)[p]({type:"continue"})},retry:C.options.retry,retryDelay:C.options.retryDelay,networkMode:C.options.networkMode,canRun:()=>!0}),P=(async()=>{try{const t=await U.promise;if(void 0===t)throw new Error(`${this.queryHash} data is undefined`);return this.setData(t),(0,y.default)(this,n)[n].config.onSuccess?.(t,this),(0,y.default)(this,n)[n].config.onSettled?.(t,this.state.error,this),t}catch(t){if(t instanceof F.CancelledError){if(t.silent){if((0,y.default)(this,u)[u]!==U&&(0,y.default)(this,h)[h])return(0,y.default)(this,h)[h];throw t}if(t.revert){if(void 0===this.state.data)throw t;return this.state.data}}throw(0,y.default)(this,p)[p]({type:"error",error:t}),(0,y.default)(this,n)[n].config.onError?.(t,this),(0,y.default)(this,n)[n].config.onSettled?.(this.state.data,t,this),t}finally{(0,y.default)(this,u)[u]===U&&((0,y.default)(this,u)[u]=void 0,(0,y.default)(this,h)[h]=void 0),(0,y.default)(this,f)[f]()}})();return(0,y.default)(this,h)[h]=P,U.start(),P}});function P(){(0,y.default)(this,n)[n].get(this.queryHash)===this&&this.scheduleGc()}function q(t){this.state=(e=>{switch(t.type){case"failed":return{...e,fetchFailureCount:t.failureCount,fetchFailureReason:t.error};case"pause":return{...e,fetchStatus:"paused"};case"continue":return{...e,fetchStatus:"fetching"};case"fetch":return{...e,...R(e.data,this.options),fetchMeta:t.meta??null};case"success":{const n={...e,...j(t.data,t.dataUpdatedAt),dataUpdateCount:e.dataUpdateCount+1,...!t.manual&&{fetchStatus:"idle",fetchFailureCount:0,fetchFailureReason:null}};return(0,y.default)(this,s)[s]=t.manual?n:void 0,n}case"error":{const s=t.error;return{...e,error:s,errorUpdateCount:e.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:e.fetchFailureCount+1,fetchFailureReason:s,fetchStatus:"idle",status:"error",isInvalidated:!0}}case"invalidate":return{...e,isInvalidated:!0};case"setState":return{...e,...t.state}}})(this.state),S.notifyManager.batch(()=>{this.observers.slice().forEach(t=>{t.onQueryUpdate()}),(0,y.default)(this,n)[n].notify({query:this,type:"updated",action:t})})}function R(t,e){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:(0,F.canFetch)(e.networkMode)?"fetching":"paused",...void 0===t&&{error:null,status:"pending"}}}function j(t,e){return{data:t,dataUpdatedAt:e??Date.now(),error:null,isInvalidated:!1,status:"success"}}function A(t){const e="function"==typeof t.initialData?t.initialData():t.initialData,s=void 0!==e,n=s?"function"==typeof t.initialDataUpdatedAt?t.initialDataUpdatedAt():t.initialDataUpdatedAt:0;return{data:e,dataUpdateCount:0,dataUpdatedAt:s?n??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:s?"success":"pending",fetchStatus:"idle"}}},895,[815,816,892,894,896,897,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"Removable",{enumerable:!0,get:function(){return u}});var t=r(d[0]),c=r(d[1]),o=r(d[2]),u=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),(0,o.isValidTimeout)(this.gcTime)&&(this.#e=c.timeoutManager.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(c){this.gcTime=Math.max(this.gcTime||0,c??((0,t.isServer)()?1/0:3e5))}clearGcTimeout(){void 0!==this.#e&&(c.timeoutManager.clearTimeout(this.#e),this.#e=void 0)}}},896,[887,889,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"CancelledError",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"canFetch",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"createRetryer",{enumerable:!0,get:function(){return y}}),Object.defineProperty(e,"isCancelledError",{enumerable:!0,get:function(){return f}});var n=r(d[0]),t=r(d[1]),o=r(d[2]),c=r(d[3]);function u(n){return Math.min(1e3*2**n,3e4)}function s(n){return"online"!==(n??"online")||o.onlineManager.isOnline()}var l=class extends Error{constructor(n){super("CancelledError"),this.revert=n?.revert,this.silent=n?.silent}};function f(n){return n instanceof l}function y(f){let y,p,h,v=!1,P=0,b="pending";const j=new Promise((n,t)=>{p=n,h=t});j.catch(c.noop);const M=()=>"pending"!==b,O=()=>t.focusManager.isFocused()&&("always"===f.networkMode||o.onlineManager.isOnline())&&f.canRun(),w=()=>s(f.networkMode)&&f.canRun(),C=n=>{M()||(y?.(),b="resolved",p(n))},R=n=>{M()||(y?.(),b="rejected",h(n))},E=n=>new Promise(t=>{y=o=>{(M()||n())&&t(o)},f.onPause?.()}).then(()=>{y=void 0,M()||f.onContinue?.()}),_=()=>{if(M())return;let t;const o=0===P?f.initialPromise:void 0;try{t=o??f.fn()}catch(n){t=Promise.reject(n)}Promise.resolve(t).then(C).catch(t=>{if(M())return;const o=f.retry??((0,n.isServer)()?0:3),s=f.retryDelay??u,l="function"==typeof s?s(P,t):s,y=!0===o||"number"==typeof o&&P<o||"function"==typeof o&&o(P,t);!v&&y?(P++,f.onFail?.(P,t),(0,c.sleep)(l).then(()=>M()||O()?void 0:E(O)).then(()=>{v?R(t):_()})):R(t)})};return{promise:j,status:()=>b,cancel:n=>{if(!M()){const t=new l(n);R(t),f.onCancel?.(t)}},continue:()=>(y?.(),j),cancelRetry:()=>{v=!0},continueRetry:()=>{v=!1},canStart:w,start:()=>(w()?_():E(w).then(_),j)}}},897,[887,885,898,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"OnlineManager",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"onlineManager",{enumerable:!0,get:function(){return s}});var n=r(d[0]),t=class extends n.Subscribable{#e=!0;#n;#t;constructor(){super(),this.#t=n=>{if("undefined"!=typeof window&&window.addEventListener){const t=()=>n(!0),s=()=>n(!1);return window.addEventListener("online",t,!1),window.addEventListener("offline",s,!1),()=>{window.removeEventListener("online",t),window.removeEventListener("offline",s)}}}}onSubscribe(){this.#n||this.setEventListener(this.#t)}onUnsubscribe(){this.hasListeners()||(this.#n?.(),this.#n=void 0)}setEventListener(n){this.#t=n,this.#n?.(),this.#n=n(this.setOnline.bind(this))}setOnline(n){this.#e!==n&&(this.#e=n,this.listeners.forEach(t=>{t(n)}))}isOnline(){return this.#e}};const s=new t},898,[886]);
__d(function(g,r,i,a,_m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"MutationCache",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),n=r(d[2]),o=r(d[3]),c=class extends n.Subscribable{#t;#e;#s;constructor(t={}){super(),this.config=t,this.#t=new Set,this.#e=new Map,this.#s=0}build(s,n,o){const c=new t.Mutation({client:s,mutationCache:this,mutationId:++this.#s,options:s.defaultMutationOptions(n),state:o});return this.add(c),c}add(t){this.#t.add(t);const s=u(t);if("string"==typeof s){const n=this.#e.get(s);n?n.push(t):this.#e.set(s,[t])}this.notify({type:"added",mutation:t})}remove(t){if(this.#t.delete(t)){t.destroy();const s=u(t);if("string"==typeof s){const n=this.#e.get(s);if(n)if(n.length>1){const s=n.indexOf(t);-1!==s&&n.splice(s,1)}else n[0]===t&&this.#e.delete(s)}}this.notify({type:"removed",mutation:t})}has(t){return this.#t.has(t)}canRun(t){const s=u(t);if("string"==typeof s){const n=this.#e.get(s)?.find(t=>"pending"===t.state.status);return!n||n===t}return!0}runNext(t){const s=u(t);return"string"==typeof s?this.#e.get(s)?.find(s=>s!==t&&s.state.isPaused)?.continue()??Promise.resolve():Promise.resolve()}clear(){s.notifyManager.batch(()=>{const t=this.getAll();this.#t.clear(),this.#e.clear(),t.forEach(t=>t.destroy()),t.forEach(t=>{this.notify({type:"removed",mutation:t})})})}getAll(){return Array.from(this.#t)}find(t){const s={exact:!0,...t};return this.getAll().find(t=>(0,o.matchMutation)(s,t))}findAll(t={}){return this.getAll().filter(s=>(0,o.matchMutation)(t,s))}notify(t){s.notifyManager.batch(()=>{this.listeners.forEach(s=>{s(t)})})}resumePausedMutations(){const t=this.getAll().filter(t=>t.state.isPaused);return s.notifyManager.batch(()=>Promise.all(t.map(t=>t.continue().catch(o.noop))))}};function u(t){return t.options.scope?.id}},899,[900,894,886,888]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,o,n;function u(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Mutation",{enumerable:!0,get:function(){return v}}),Object.defineProperty(_e,"getDefaultState",{enumerable:!0,get:function(){return b}});var l=u(r(d[0])),h=u(r(d[1])),c=r(d[2]),f=r(d[3]),p=r(d[4]),v=(t=(0,h.default)("client"),e=(0,h.default)("observers"),s=(0,h.default)("mutationCache"),o=(0,h.default)("retryer"),n=(0,h.default)("dispatch"),class extends f.Removable{constructor(u){super(),Object.defineProperty(this,n,{value:y}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:void 0}),(0,l.default)(this,t)[t]=u.client,this.mutationId=u.mutationId,(0,l.default)(this,s)[s]=u.mutationCache,(0,l.default)(this,e)[e]=[],this.state=u.state||b(),this.setOptions(u.options),this.scheduleGc()}setOptions(t){this.options=t,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(t){(0,l.default)(this,e)[e].includes(t)||((0,l.default)(this,e)[e].push(t),this.clearGcTimeout(),(0,l.default)(this,s)[s].notify({type:"observerAdded",mutation:this,observer:t}))}removeObserver(t){(0,l.default)(this,e)[e]=(0,l.default)(this,e)[e].filter(e=>e!==t),(0,l.default)(this,s)[s].has(this)&&this.scheduleGc(),(0,l.default)(this,s)[s].notify({type:"observerRemoved",mutation:this,observer:t})}optionalRemove(){(0,l.default)(this,e)[e].length||("pending"===this.state.status?this.scheduleGc():(0,l.default)(this,s)[s].remove(this))}continue(){return(0,l.default)(this,o)[o]?.continue()??("pending"===this.state.status?this.execute(this.state.variables):Promise.resolve())}async execute(e){const u=()=>{(0,l.default)(this,n)[n]({type:"continue"})},h={client:(0,l.default)(this,t)[t],meta:this.options.meta,mutationKey:this.options.mutationKey},c=(0,l.default)(this,o)[o]=(0,p.createRetryer)({fn:()=>this.options.mutationFn?this.options.mutationFn(e,h):Promise.reject(new Error("No mutationFn found")),onFail:(t,e)=>{(0,l.default)(this,n)[n]({type:"failed",failureCount:t,error:e})},onPause:()=>{(0,l.default)(this,n)[n]({type:"pause"})},onContinue:u,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>(0,l.default)(this,s)[s].canRun(this)}),f="pending"===this.state.status,v=!c.canStart();try{if(f)u();else{(0,l.default)(this,n)[n]({type:"pending",variables:e,isPaused:v}),(0,l.default)(this,s)[s].config.onMutate&&await(0,l.default)(this,s)[s].config.onMutate(e,this,h);const t=await(this.options.onMutate?.(e,h));t!==this.state.context&&(0,l.default)(this,n)[n]({type:"pending",context:t,variables:e,isPaused:v})}this.state.isPaused&&c.canStart()&&u();const t=await c.start();return await((0,l.default)(this,s)[s].config.onSuccess?.(t,e,this.state.context,this,h)),await(this.options.onSuccess?.(t,e,this.state.context,h)),await((0,l.default)(this,s)[s].config.onSettled?.(t,null,this.state.variables,this.state.context,this,h)),await(this.options.onSettled?.(t,null,e,this.state.context,h)),(0,l.default)(this,n)[n]({type:"success",data:t}),t}catch(t){try{await((0,l.default)(this,s)[s].config.onError?.(t,e,this.state.context,this,h))}catch(t){Promise.reject(t)}try{await(this.options.onError?.(t,e,this.state.context,h))}catch(t){Promise.reject(t)}try{await((0,l.default)(this,s)[s].config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,h))}catch(t){Promise.reject(t)}try{await(this.options.onSettled?.(void 0,t,e,this.state.context,h))}catch(t){Promise.reject(t)}throw(0,l.default)(this,n)[n]({type:"error",error:t}),t}finally{(0,l.default)(this,o)[o]===c&&((0,l.default)(this,o)[o]=void 0),(0,l.default)(this,s)[s].runNext(this)}}});function y(t){this.state=(e=>{switch(t.type){case"failed":return{...e,failureCount:t.failureCount,failureReason:t.error};case"pause":return{...e,isPaused:!0};case"continue":return{...e,isPaused:!1};case"pending":return{...e,context:t.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:t.isPaused,status:"pending",variables:t.variables,submittedAt:Date.now()};case"success":return{...e,data:t.data,failureCount:0,failureReason:null,error:null,status:"success",isPaused:!1};case"error":return{...e,data:void 0,error:t.error,failureCount:e.failureCount+1,failureReason:t.error,isPaused:!1,status:"error"}}})(this.state),c.notifyManager.batch(()=>{(0,l.default)(this,e)[e].forEach(e=>{e.onMutationUpdate(t)}),(0,l.default)(this,s)[s].notify({mutation:this,type:"updated",action:t})})}function b(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:"idle",variables:void 0,submittedAt:0}}},900,[815,816,894,896,897]);
__d(function(g,r,i,a,m,_e,d){"use strict";var t,e,s,u,o,n;function h(t){return t&&t.__esModule?t:{default:t}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"MutationObserver",{enumerable:!0,get:function(){return y}});var l=h(r(d[0])),f=h(r(d[1])),c=r(d[2]),b=r(d[3]),p=r(d[4]),v=r(d[5]),y=(t=(0,f.default)("client"),e=(0,f.default)("currentResult"),s=(0,f.default)("currentMutation"),u=(0,f.default)("mutateOptions"),o=(0,f.default)("updateResult"),n=(0,f.default)("notify"),class extends p.Subscribable{constructor(h,f){super(),Object.defineProperty(this,n,{value:j}),Object.defineProperty(this,o,{value:O}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),(0,l.default)(this,t)[t]=h,this.setOptions(f),this.bindMethods(),(0,l.default)(this,o)[o]()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){const u=this.options;this.options=(0,l.default)(this,t)[t].defaultMutationOptions(e),u&&!(0,v.shallowEqualObjects)(this.options,u)&&(0,l.default)(this,t)[t].getMutationCache().notify({type:"observerOptionsUpdated",mutation:(0,l.default)(this,s)[s],observer:this}),u?.mutationKey&&this.options.mutationKey&&(0,v.hashKey)(u.mutationKey)!==(0,v.hashKey)(this.options.mutationKey)?this.reset():"pending"===(0,l.default)(this,s)[s]?.state.status&&(0,l.default)(this,s)[s].setOptions(this.options)}onSubscribe(){1===this.listeners.size&&(0,l.default)(this,s)[s]&&((0,l.default)(this,s)[s].addObserver(this),(0,l.default)(this,o)[o]())}onUnsubscribe(){this.hasListeners()||(0,l.default)(this,s)[s]?.removeObserver(this)}onMutationUpdate(t){(0,l.default)(this,o)[o](),(0,l.default)(this,n)[n](t)}getCurrentResult(){return(0,l.default)(this,e)[e]}reset(){(0,l.default)(this,s)[s]?.removeObserver(this),(0,l.default)(this,s)[s]=void 0,(0,l.default)(this,o)[o](),(0,l.default)(this,n)[n]()}mutate(e,o){return(0,l.default)(this,u)[u]=o,(0,l.default)(this,s)[s]?.removeObserver(this),(0,l.default)(this,s)[s]=(0,l.default)(this,t)[t].getMutationCache().build((0,l.default)(this,t)[t],this.options),(0,l.default)(this,s)[s].addObserver(this),(0,l.default)(this,s)[s].execute(e)}});function O(){const t=(0,l.default)(this,s)[s]?.state??(0,c.getDefaultState)();(0,l.default)(this,e)[e]={...t,isPending:"pending"===t.status,isSuccess:"success"===t.status,isError:"error"===t.status,isIdle:"idle"===t.status,mutate:this.mutate,reset:this.reset}}function j(s){b.notifyManager.batch(()=>{const o=(0,l.default)(this,u)[u];if(o&&this.hasListeners()){const u=(0,l.default)(this,e)[e].variables,n=(0,l.default)(this,e)[e].context,h={client:(0,l.default)(this,t)[t],meta:this.options.meta,mutationKey:this.options.mutationKey};if("success"===s?.type){try{o.onSuccess?.(s.data,u,n,h)}catch(t){Promise.reject(t)}try{o.onSettled?.(s.data,null,u,n,h)}catch(t){Promise.reject(t)}}else if("error"===s?.type){try{o.onError?.(s.error,u,n,h)}catch(t){Promise.reject(t)}try{o.onSettled?.(void 0,s.error,u,n,h)}catch(t){Promise.reject(t)}}}this.listeners.forEach(t=>{t((0,l.default)(this,e)[e])})})}},901,[815,816,900,894,886,888]);
__d(function(g,_r,_i,a,_m,_e,d){"use strict";var e,t,s,i,r,u,l,n,f,o,h,c,b,p,v,y,O;function m(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"QueriesObserver",{enumerable:!0,get:function(){return q}});var P=m(_r(d[0])),j=m(_r(d[1])),w=_r(d[2]),Q=_r(d[3]),E=_r(d[4]),R=_r(d[5]);function C(e,t){const s=new Set(t);return e.filter(e=>!s.has(e))}var q=(e=(0,j.default)("client"),t=(0,j.default)("result"),s=(0,j.default)("queries"),i=(0,j.default)("options"),r=(0,j.default)("observers"),u=(0,j.default)("combinedResult"),l=(0,j.default)("lastCombine"),n=(0,j.default)("lastResult"),f=(0,j.default)("lastQueryHashes"),o=(0,j.default)("observerMatches"),h=(0,j.default)("trackResult"),c=(0,j.default)("combineResult"),b=(0,j.default)("shouldSkipCombine"),p=(0,j.default)("findMatchingObservers"),v=(0,j.default)("subscribeTo"),y=(0,j.default)("onUpdate"),O=(0,j.default)("notify"),class extends E.Subscribable{constructor(m,j,w){super(),Object.defineProperty(this,O,{value:z}),Object.defineProperty(this,y,{value:x}),Object.defineProperty(this,v,{value:k}),Object.defineProperty(this,p,{value:H}),Object.defineProperty(this,b,{value:_}),Object.defineProperty(this,c,{value:S}),Object.defineProperty(this,h,{value:M}),Object.defineProperty(this,e,{writable:!0,value:void 0}),Object.defineProperty(this,t,{writable:!0,value:void 0}),Object.defineProperty(this,s,{writable:!0,value:void 0}),Object.defineProperty(this,i,{writable:!0,value:void 0}),Object.defineProperty(this,r,{writable:!0,value:void 0}),Object.defineProperty(this,u,{writable:!0,value:void 0}),Object.defineProperty(this,l,{writable:!0,value:void 0}),Object.defineProperty(this,n,{writable:!0,value:void 0}),Object.defineProperty(this,f,{writable:!0,value:void 0}),Object.defineProperty(this,o,{writable:!0,value:[]}),(0,P.default)(this,e)[e]=m,(0,P.default)(this,i)[i]=w,(0,P.default)(this,s)[s]=[],(0,P.default)(this,r)[r]=[],(0,P.default)(this,t)[t]=[],this.setQueries(j)}onSubscribe(){1===this.listeners.size&&(0,P.default)(this,r)[r].forEach(e=>(0,P.default)(this,v)[v](e))}onUnsubscribe(){this.listeners.size||this.destroy()}destroy(){this.listeners=new Set,(0,P.default)(this,r)[r].forEach(e=>{e.destroy()})}setQueries(e,u){(0,P.default)(this,s)[s]=e,(0,P.default)(this,i)[i]=u,w.notifyManager.batch(()=>{const e=(0,P.default)(this,r)[r],i=(0,P.default)(this,p)[p]((0,P.default)(this,s)[s]);i.forEach(e=>e.observer.setOptions(e.defaultedQueryOptions));const u=i.map(e=>e.observer),l=u.map(e=>e.getCurrentResult()),n=e.length!==u.length,f=u.some((t,s)=>t!==e[s]),h=n||f,c=!!h||l.some((e,s)=>{const i=(0,P.default)(this,t)[t][s];return!i||!(0,R.shallowEqualObjects)(e,i)});(h||c)&&(h&&((0,P.default)(this,o)[o]=i,(0,P.default)(this,r)[r]=u),(0,P.default)(this,t)[t]=l,this.hasListeners()&&(h&&(C(e,u).forEach(e=>{e.destroy()}),C(u,e).forEach(e=>(0,P.default)(this,v)[v](e))),(0,P.default)(this,O)[O]()))})}getCurrentResult(){return(0,P.default)(this,t)[t]}getQueries(){return(0,P.default)(this,r)[r].map(e=>e.getCurrentQuery())}getObservers(){return(0,P.default)(this,r)[r]}getOptimisticResult(e,s){const i=(0,P.default)(this,p)[p](e),u=i.map(e=>e.observer.getOptimisticResult(e.defaultedQueryOptions));i.length===(0,P.default)(this,r)[r].length&&i.some((e,s)=>e.observer.getCurrentResult()!==(0,P.default)(this,t)[t][s])&&i.every((e,t)=>e.observer===(0,P.default)(this,r)[r][t])&&((0,P.default)(this,t)[t]=i.map(e=>e.observer.getCurrentResult()));const l=i.map(e=>e.defaultedQueryOptions.queryHash);return[u,e=>(0,P.default)(this,c)[c](e??u,s,l),()=>(0,P.default)(this,h)[h](u,i)]}});function M(e,t){const s=new Set;return t.map((i,r)=>{const u=e[r];return i.defaultedQueryOptions.notifyOnChangeProps?u:i.observer.trackResult(u,e=>{s.has(e)||(s.add(e),t.forEach(t=>{t.observer.trackProp(e)}))})})}function S(e,s,i){if(s){const r=(0,P.default)(this,f)[f],o=void 0!==i&&void 0!==r&&(r.length!==i.length||i.some((e,t)=>e!==r[t]));return((0,P.default)(this,t)[t]!==(0,P.default)(this,n)[n]||o||s!==(0,P.default)(this,l)[l])&&((0,P.default)(this,l)[l]=s,(0,P.default)(this,n)[n]=(0,P.default)(this,t)[t],void 0!==i&&((0,P.default)(this,f)[f]=i),(0,P.default)(this,u)[u]=(0,R.replaceEqualDeep)((0,P.default)(this,u)[u],s(e))),(0,P.default)(this,u)[u]}return e}function _(){return!(0,P.default)(this,i)[i]?.combine||(0,P.default)(this,r)[r].some((e,s)=>{const i=(0,P.default)(this,t)[t][s];return e.options.suspense&&void 0===i?.data||!!i?.isError&&!i.isFetching&&(0,R.shouldThrowError)(e.options.throwOnError,[i.error,e.getCurrentQuery()])})}function H(t){const s=new Map;(0,P.default)(this,r)[r].forEach(e=>{const t=e.options.queryHash;if(!t)return;const i=s.get(t);i?i.push(e):s.set(t,[e])});const i=[];return t.forEach(t=>{const r=(0,P.default)(this,e)[e].defaultQueryOptions(t),u=s.get(r.queryHash)?.shift()??new Q.QueryObserver((0,P.default)(this,e)[e],r);i.push({defaultedQueryOptions:r,observer:u})}),i}function k(e){e.subscribe(t=>{(0,P.default)(this,y)[y](e,t)})}function x(e,s){const i=(0,P.default)(this,r)[r].indexOf(e);-1!==i&&((0,P.default)(this,t)[t]=(0,P.default)(this,t)[t].slice(),(0,P.default)(this,t)[t][i]=s,(0,P.default)(this,O)[O]())}function z(){if(this.hasListeners()){const e=(0,P.default)(this,b)[b](),s=(0,P.default)(this,u)[u],r=e?s:(0,P.default)(this,c)[c]((0,P.default)(this,h)[h]((0,P.default)(this,t)[t],(0,P.default)(this,o)[o]),(0,P.default)(this,i)[i]?.combine,(0,P.default)(this,o)[o].map(e=>e.defaultedQueryOptions.queryHash));(e||s!==r)&&w.notifyManager.batch(()=>{this.listeners.forEach(e=>{e((0,P.default)(this,t)[t])})})}}},902,[815,816,894,893,886,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"QueryCache",{enumerable:!0,get:function(){return h}});var t=r(d[0]),s=r(d[1]),n=r(d[2]),u=r(d[3]),h=class extends n.Subscribable{#e;constructor(t={}){super(),this.config=t,this.#e=new Map}build(t,n,h){const o=n.queryKey,y=n.queryHash??(0,u.hashQueryKeyByOptions)(o,n);let l=this.get(y);return l||(l=new s.Query({client:t,queryKey:o,queryHash:y,options:t.defaultQueryOptions(n),state:h,defaultOptions:t.getQueryDefaults(o)}),this.add(l)),l}add(t){this.#e.has(t.queryHash)||(this.#e.set(t.queryHash,t),this.notify({type:"added",query:t}))}remove(t){this.#e.get(t.queryHash)===t&&(t.destroy(),this.#e.delete(t.queryHash),this.notify({type:"removed",query:t}))}clear(){t.notifyManager.batch(()=>{this.getAll().forEach(t=>{this.remove(t)})})}get(t){return this.#e.get(t)}getAll(){return[...this.#e.values()]}find(t){const s={exact:!0,...t};return this.getAll().find(t=>(0,u.matchQuery)(s,t))}findAll(t={}){const s=this.getAll();return Object.keys(t).length>0?s.filter(s=>(0,u.matchQuery)(t,s)):s}notify(s){t.notifyManager.batch(()=>{this.listeners.forEach(t=>{t(s)})})}onFocus(){t.notifyManager.batch(()=>{this.getAll().forEach(t=>{t.onFocus()})})}onOnline(){t.notifyManager.batch(()=>{this.getAll().forEach(t=>{t.onOnline()})})}}},903,[894,895,886,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"QueryClient",{enumerable:!0,get:function(){return c}});var t=r(d[0]),s=r(d[1]),u=r(d[2]),n=r(d[3]),h=r(d[4]),o=r(d[5]),c=class{#e;#t;#s;#u;#a;#r;#i;#n;constructor(t={}){this.#e=t.queryCache||new h.QueryCache,this.#t=t.mutationCache||new s.MutationCache,this.#s=t.defaultOptions||{},this.#u=new Map,this.#a=new Map,this.#r=0}mount(){this.#r++,1===this.#r&&(this.#i=t.focusManager.subscribe(async t=>{t&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#n=n.onlineManager.subscribe(async t=>{t&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#r--,0===this.#r&&(this.#i?.(),this.#i=void 0,this.#n?.(),this.#n=void 0)}isFetching(t){return this.#e.findAll({...t,fetchStatus:"fetching"}).length}isMutating(t){return this.#t.findAll({...t,status:"pending"}).length}getQueryData(t){const s=this.defaultQueryOptions({queryKey:t});return this.#e.get(s.queryHash)?.state.data}ensureQueryData(t){const s=this.defaultQueryOptions(t),u=this.#e.build(this,s),n=u.state.data;return void 0===n?this.fetchQuery(t):(t.revalidateIfStale&&u.isStaleByTime((0,o.resolveQueryValue)(s.staleTime,u))&&this.prefetchQuery(s),Promise.resolve(n))}getQueriesData(t){return this.#e.findAll(t).map(({queryKey:t,state:s})=>[t,s.data])}setQueryData(t,s,u){const n=this.defaultQueryOptions({queryKey:t}),h=this.#e.get(n.queryHash)?.state.data,c=(0,o.functionalUpdate)(s,h);if(void 0!==c)return this.#e.build(this,n).setData(c,{...u,manual:!0})}setQueriesData(t,s,n){return u.notifyManager.batch(()=>this.#e.findAll(t).map(({queryKey:t})=>[t,this.setQueryData(t,s,n)]))}getQueryState(t){const s=this.defaultQueryOptions({queryKey:t});return this.#e.get(s.queryHash)?.state}removeQueries(t){const s=this.#e;u.notifyManager.batch(()=>{s.findAll(t).forEach(t=>{s.remove(t)})})}resetQueries(t,s){const n=this.#e;return u.notifyManager.batch(()=>{const u=n.findAll(t),h=new Set(u);return u.forEach(t=>{t.reset()}),this.refetchQueries({type:"active",predicate:t=>h.has(t)},s)})}cancelQueries(t,s={}){const n={revert:!0,...s},h=u.notifyManager.batch(()=>this.#e.findAll(t).map(t=>t.cancel(n)));return Promise.all(h).then(o.noop).catch(o.noop)}invalidateQueries(t,s={}){return u.notifyManager.batch(()=>(this.#e.findAll(t).forEach(t=>{t.invalidate()}),"none"===t?.refetchType?Promise.resolve():this.refetchQueries({...t,type:t?.refetchType??t?.type??"active"},s)))}refetchQueries(t,s={}){const n={...s,cancelRefetch:s.cancelRefetch??!0},h=u.notifyManager.batch(()=>this.#e.findAll(t).filter(t=>!t.isDisabled()&&!t.isStatic()).map(t=>{let s=t.fetch(void 0,n);const u="paused"===t.state.fetchStatus;return n.throwOnError&&!u||(s=s.catch(o.noop)),u?Promise.resolve():s}));return Promise.all(h).then(o.noop)}async query(t){const s=this.defaultQueryOptions(t);void 0===s.retry&&(s.retry=!1);const u=this.#e.build(this,s),n=u.isStaleByTime((0,o.resolveQueryValue)(s.staleTime,u))?await u.fetch(s):u.state.data,h=s.select;return h?h(n):n}fetchQuery(t){const s=this.defaultQueryOptions(t);void 0===s.retry&&(s.retry=!1);const u=this.#e.build(this,s);return u.isStaleByTime((0,o.resolveQueryValue)(s.staleTime,u))?u.fetch(s):Promise.resolve(u.state.data)}prefetchQuery(t){return this.fetchQuery(t).then(o.noop).catch(o.noop)}infiniteQuery(t){return t._type="infinite",this.query(t)}fetchInfiniteQuery(t){return t._type="infinite",this.fetchQuery(t)}prefetchInfiniteQuery(t){return this.fetchInfiniteQuery(t).then(o.noop).catch(o.noop)}ensureInfiniteQueryData(t){return t._type="infinite",this.ensureQueryData(t)}resumePausedMutations(){return n.onlineManager.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#s}setDefaultOptions(t){this.#s=t}setQueryDefaults(t,s){this.#u.set((0,o.hashKey)(t),{queryKey:t,defaultOptions:s})}getQueryDefaults(t){const s=[...this.#u.values()],u={};return s.forEach(s=>{(0,o.partialMatchKey)(t,s.queryKey)&&Object.assign(u,s.defaultOptions)}),u}setMutationDefaults(t,s){this.#a.set((0,o.hashKey)(t),{mutationKey:t,defaultOptions:s})}getMutationDefaults(t){const s=[...this.#a.values()],u={};return s.forEach(s=>{(0,o.partialMatchKey)(t,s.mutationKey)&&Object.assign(u,s.defaultOptions)}),u}defaultQueryOptions(t){if(t._defaulted)return t;const s={...this.#s.queries,...this.getQueryDefaults(t.queryKey),...t,_defaulted:!0};return s.queryHash||(s.queryHash=(0,o.hashQueryKeyByOptions)(s.queryKey,s)),void 0===s.refetchOnReconnect&&(s.refetchOnReconnect="always"!==s.networkMode),void 0===s.throwOnError&&(s.throwOnError=!!s.suspense),!s.networkMode&&s.persister&&(s.networkMode="offlineFirst"),s.queryFn===o.skipToken&&(s.enabled=!1),s}defaultMutationOptions(t){return t?._defaulted?t:{...this.#s.mutations,...t?.mutationKey&&this.getMutationDefaults(t.mutationKey),...t,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}}},904,[885,899,894,898,903,888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"streamedQuery",{enumerable:!0,get:function(){return n}});var t=r(d[0]);function n({streamFn:n,refetchMode:c="reset",reducer:u=(t,n)=>[...t,n],initialValue:y=[]}){return async o=>{const s=o[t.fetchSignal];if(s?.aborted)return y;const l=o.client.getQueryCache().find({queryKey:o.queryKey,exact:!0}),f=!!l&&l.isFetched();f&&"reset"===c&&l.setState({...l.resetState,fetchStatus:"fetching"});let q=y,K=!1;const b=(0,t.addConsumeAwareSignal)({client:o.client,meta:o.meta,queryKey:o.queryKey,pageParam:o.pageParam,direction:o.direction},()=>o.signal,()=>K=!0,s),h=()=>K||!0===s?.aborted,p=await n(b),Q=f&&"replace"===c;for await(const t of p){if(h())break;Q?q=u(q,t):o.client.setQueryData(o.queryKey,n=>u(void 0===n?y:n,t))}Q&&!h()&&o.client.setQueryData(o.queryKey,q);const S=o.client.getQueryData(o.queryKey);return void 0===S?y:S}}},905,[888]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"dataTagErrorSymbol",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"dataTagSymbol",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"unsetMarker",{enumerable:!0,get:function(){return o}});const t=Symbol(),n=Symbol(),o=Symbol()},906,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"defaultThrowOnError",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"ensureSuspenseTimers",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"fetchOptimistic",{enumerable:!0,get:function(){return s}}),Object.defineProperty(e,"shouldSuspend",{enumerable:!0,get:function(){return c}});const t=(t,n)=>void 0===n.state.data,n=t=>{if(t.suspense){const n=1e3,c=t=>"static"===t?t:Math.max(t??n,n),s=t.staleTime;t.staleTime="function"==typeof s?(...t)=>c(s(...t)):c(s),"number"==typeof t.gcTime&&(t.gcTime=Math.max(t.gcTime,n))}},c=(t,n)=>t?.suspense&&n.isPending,s=(t,n,c)=>n.fetchOptimistic(t).catch(()=>{c.clearReset()})},907,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useQuery",{enumerable:!0,get:function(){return n}});var u=r(d[0]),t=r(d[1]);function n(n,s){return(0,u.useBaseQuery)(n,t.QueryObserver,s)}},908,[909,884]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useBaseQuery",{enumerable:!0,get:function(){return l}});var e=r(_d[0]),t=r(_d[1]),s=r(_d[2]),u=r(_d[3]),n=r(_d[4]),o=r(_d[5]),c=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(s){if('default'!==s){var u=Object.getOwnPropertyDescriptor(e,s);Object.defineProperty(t,s,u.get?u:{enumerable:!0,get:function(){return e[s]}})}}),t.default=e,t})(r(_d[6]));function l(l,f,y){const d=(0,e.useIsRestoring)(),p=(0,s.useQueryErrorResetBoundary)(),b=(0,t.useQueryClient)(y),O=b.defaultQueryOptions(l),R=b.getQueryCache().get(O.queryHash),h=!1!==l.subscribed;O._optimisticResults=d?"isRestoring":h?"optimistic":void 0,(0,n.ensureSuspenseTimers)(O),(0,u.ensurePreventErrorBoundaryRetry)(O,p,R),(0,u.useClearResetErrorBoundary)(p);const[E]=c.useState(()=>new f(b,O)),C=E.getOptimisticResult(O);c.useEffect(()=>{E.setOptions(O)},[O,E]);const _=!d&&h;if(c.useSyncExternalStore(c.useCallback(e=>{const t=_?E.subscribe(o.notifyManager.batchCalls(e)):o.noop;return E.updateResult(),t},[E,_]),()=>E.getCurrentResult(),()=>E.getCurrentResult()),(0,n.shouldSuspend)(O,C))throw(0,n.fetchOptimistic)(O,E,p);if((0,u.getHasError)({result:C,errorResetBoundary:p,throwOnError:O.throwOnError,query:R,suspense:O.suspense}))throw C.error;return O.notifyOnChangeProps?C:E.trackResult(C)}},909,[880,881,882,883,907,884,12]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseQuery",{enumerable:!0,get:function(){return o}});var u=r(d[0]),n=r(d[1]),t=r(d[2]);function o(o,s){return(0,n.useBaseQuery)({...o,enabled:!0,suspense:!0,throwOnError:u.defaultThrowOnError,placeholderData:void 0},t.QueryObserver,s)}},910,[907,909,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseInfiniteQuery",{enumerable:!0,get:function(){return o}});var n=r(d[0]),t=r(d[1]),u=r(d[2]);function o(o,s){return(0,t.useBaseQuery)({...o,enabled:!0,suspense:!0,throwOnError:n.defaultThrowOnError,placeholderData:void 0},u.InfiniteQueryObserver,s)}},911,[907,909,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useSuspenseQueries",{enumerable:!0,get:function(){return t}});var u=r(d[0]),n=r(d[1]);function t(t,s){return(0,n.useQueries)({...t,queries:t.queries.map(n=>({...n,suspense:!0,throwOnError:u.defaultThrowOnError,enabled:!0,placeholderData:void 0}))},s)}r(d[2])},912,[907,879,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"usePrefetchQuery",{enumerable:!0,get:function(){return n}});var t=r(d[0]),u=r(d[1]);function n(n,c){const o=(0,t.useQueryClient)(c);o.getQueryState(n.queryKey)||o.query(n).catch(u.noop)}},913,[881,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"usePrefetchInfiniteQuery",{enumerable:!0,get:function(){return u}});var t=r(d[0]),n=r(d[1]);function u(u,c){const o=(0,t.useQueryClient)(c);o.getQueryState(u.queryKey)||o.infiniteQuery(u).catch(n.noop)}},914,[881,884]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return t}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"queryOptions",{enumerable:!0,get:function(){return t}})},915,[]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(n){return n}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"infiniteQueryOptions",{enumerable:!0,get:function(){return n}})},916,[]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"HydrationBoundary",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));const u=({children:u,options:s={},state:c,queryClient:o})=>{const d=(0,e.useQueryClient)(o),f=n.useRef(s);n.useEffect(()=>{f.current=s});const y=n.useMemo(()=>{if(c){if("object"!=typeof c)return;const e=d.getQueryCache(),n=c.queries||[],u=[],s=[];for(const t of n){const n=e.get(t.queryHash);n?(t.state.dataUpdatedAt>n.state.dataUpdatedAt||t.promise&&"pending"!==n.state.status&&"fetching"!==n.state.fetchStatus&&t.dehydratedAt>n.state.dataUpdatedAt)&&s.push(t):u.push(t)}if(u.length>0&&(0,t.hydrate)(d,{queries:u},f.current),s.length>0)return s}},[d,c]);return n.useEffect(()=>{y&&(0,t.hydrate)(d,{queries:y},f.current)},[d,y]),u}},917,[881,884,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useIsFetching",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(u,c){const s=(0,e.useQueryClient)(c),o=s.getQueryCache();return n.useSyncExternalStore(n.useCallback(e=>(0,t.subscribeToSnapshot)(e=>o.subscribe(e),e),[o]),()=>s.isFetching(u),()=>s.isFetching(u))}},918,[881,884,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useIsMutating",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"useMutationState",{enumerable:!0,get:function(){return c}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(t,n){return c({filters:{...t,status:"pending"}},(0,e.useQueryClient)(n)).length}function s(){let e;return(n,u)=>{let s,c=[];return()=>{const l=n.findAll(u.filters),o=l.flatMap(e=>[e,e.state]);return s&&o.length===c.length&&!o.some((e,t)=>!Object.is(e,c[t]))||(c=o,s=(0,t.replaceEqualDeep)(e,l.map(e=>u.select?u.select(e):e.state)),e=s),s}}}function c(u={},c){const l=(0,e.useQueryClient)(c).getMutationCache(),[o]=n.useState(()=>s()),f=o(l,u);return n.useSyncExternalStore(n.useCallback(e=>(0,t.subscribeToSnapshot)(e=>l.subscribe(e),e),[l]),f,f)}},919,[881,884,12]);
__d(function(g,r,i,a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useMutation",{enumerable:!0,get:function(){return u}});var e=r(_d[0]),t=r(_d[1]),n=(function(e){if(e&&e.__esModule)return e;var t={};return e&&Object.keys(e).forEach(function(n){if('default'!==n){var u=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,u.get?u:{enumerable:!0,get:function(){return e[n]}})}}),t.default=e,t})(r(_d[2]));function u(u,o){const s=(0,e.useQueryClient)(o),[c]=n.useState(()=>new t.MutationObserver(s,u));n.useEffect(()=>{c.setOptions(u)},[c,u]);const f=n.useSyncExternalStore(n.useCallback(e=>c.subscribe(t.notifyManager.batchCalls(e)),[c]),()=>c.getCurrentResult(),()=>c.getCurrentResult()),l=n.useCallback((...e)=>{c.mutate(e[0],e[1]).catch(t.noop)},[c]);if(f.error&&(0,t.shouldThrowError)(c.options.throwOnError,[f.error]))throw f.error;return{...f,mutate:l,mutateAsync:f.mutate}}},920,[881,884,12]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return t}Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"mutationOptions",{enumerable:!0,get:function(){return t}})},921,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"useInfiniteQuery",{enumerable:!0,get:function(){return u}});var n=r(d[0]),t=r(d[1]);function u(u,f){return(0,n.useBaseQuery)(u,t.InfiniteQueryObserver,f)}},922,[909,884]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},923,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get Badge(){return D.Badge},get DarkTheme(){return y.DarkTheme},get DefaultTheme(){return _.DefaultTheme},get ErrorBoundary(){return v.ErrorBoundary},get ExperimentalStack(){return U.ExperimentalStack},get ExpoRoot(){return c.ExpoRoot},get Icon(){return D.Icon},get IsWithinNativeNavigator(){return x.IsWithinNativeNavigator},get Label(){return D.Label},get LocaleProvider(){return I.LocaleProvider},get NativeStackView(){return E.NativeStackView},get NavigationAwareActivity(){return R.NavigationAwareActivity},get Navigator(){return t.Navigator},get RouterActionHandling(){return W.RouterActionHandling},get Sitemap(){return b.Sitemap},get Slot(){return t.Slot},get SplashScreen(){return S},get StackRouter(){return W.StackRouter},get SuspenseFallback(){return f.SuspenseFallback},get TabRouter(){return W.TabRouter},get Tabs(){return M.Tabs},get ThemeProvider(){return T.ThemeProvider},get Unmatched(){return l.Unmatched},get VectorIcon(){return D.VectorIcon},get attachRouteState(){return W.attachRouteState},get createBaseStackProps(){return C.createBaseStackProps},get createBaseTabProps(){return H.createBaseTabProps},get createNativeStackProps(){return j.createNativeStackProps},get createStandardRouterNavigator(){return x.createStandardRouterNavigator},get enableLegacyHeaderAppearance(){return F.enableLegacyHeaderAppearance},get extendRouter(){return W.extendRouter},get extendRouterActions(){return W.extendRouterActions},get integrateWithRouter(){return x.integrateWithRouter},get isActionHandled(){return W.isActionHandled},get router(){return u.router},get unstable_PerformanceObserver(){return G.unstable_PerformanceObserver},get unstable_createStandardRouterNavigator(){return x.unstable_createStandardRouterNavigator},get unstable_enablePerformanceIntegration(){return G.unstable_enablePerformanceIntegration},get unstable_integrateWithRouter(){return x.unstable_integrateWithRouter},get unstable_performance(){return G.unstable_performance},get unstable_useIsNavigating(){return o.useIsNavigating},get unstable_useReconcileTabHistory(){return B.useReconcileTabHistory},get useCanDismiss(){return n.useCanDismiss},get useCanGoBack(){return n.useCanGoBack},get useCurrentRouteInfo(){return n.useCurrentRouteInfo},get useFocusEffect(){return h.useFocusEffect},get useGlobalSearchParams(){return n.useGlobalSearchParams},get useIsFocused(){return N.useIsFocused},get useLoaderData(){return n.useLoaderData},get useLocalSearchParams(){return n.useLocalSearchParams},get useNavigation(){return P.useNavigation},get useNavigationContainerRef(){return n.useNavigationContainerRef},get usePathname(){return n.usePathname},get usePreventRemove(){return L.usePreventRemove},get useRootNavigation(){return n.useRootNavigation},get useRootNavigationState(){return n.useRootNavigationState},get useRoute(){return A.useRoute},get useRoutePath(){return O.useRoutePath},get useRouter(){return n.useRouter},get useScrollToTop(){return w.useScrollToTop},get useSegments(){return n.useSegments},get useSitemap(){return p.useSitemap},get useTheme(){return k.useTheme},get useUnstableGlobalHref(){return n.useUnstableGlobalHref},get withLayoutContext(){return s.withLayoutContext}});const t=r(d[0]),n=r(d[1]),u=r(d[2]),o=r(d[3]),s=r(d[4]),c=r(d[5]),l=r(d[6]),b=r(d[7]),p=r(d[8]),v=r(d[9]),f=r(d[10]),R=r(d[11]),S=q(r(d[12])),P=r(d[13]),h=r(d[14]),N=r(d[15]),y=r(d[16]),_=r(d[17]),T=r(d[18]),k=r(d[19]),I=r(d[20]),O=r(d[21]),w=r(d[22]),A=r(d[23]),L=r(d[24]),D=r(d[25]),x=r(d[26]),B=r(d[27]),C=r(d[28]),H=r(d[29]),j=r(d[30]),W=r(d[31]),E=r(d[32]),F=r(d[33]),G=r(d[34]),M=r(d[35]),U=r(d[36]);function V(t){if("function"!=typeof WeakMap)return null;var n=new WeakMap,u=new WeakMap;return(V=function(t){return t?u:n})(t)}function q(t,n){if(!n&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var u=V(n);if(u&&u.has(t))return u.get(t);var o={__proto__:null},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var c in t)if("default"!==c&&Object.prototype.hasOwnProperty.call(t,c)){var l=s?Object.getOwnPropertyDescriptor(t,c):null;l&&(l.get||l.set)?Object.defineProperty(o,c,l):o[c]=t[c]}return o.default=t,u&&u.set(t,o),o}},924,[684,409,501,925,702,14,758,749,752,926,632,630,635,525,529,534,470,472,437,438,927,477,478,467,465,515,701,626,716,813,715,343,693,698,366,928,930]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"useIsNavigating",{enumerable:!0,get:function(){return u}});const t=r(d[1]);function u(){return(0,n().use)(t.NavigationPendingContext)}},925,[12,362]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const o=r(d[0]);return t=function(){return o},o}function o(){const t=r(d[1]);return o=function(){return t},t}function n(){const t=r(d[2]);return n=function(){return t},t}function l(){const t=r(d[3]);return l=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"ErrorBoundary",{enumerable:!0,get:function(){return f}});r(d[4]);const s=r(d[5]),c=r(d[6]),u=r(d[7]);function h({error:o}){return(0,t().jsxs)(n().View,{style:{marginBottom:12,gap:4,flexWrap:'wrap'},children:[(0,t().jsx)(n().Text,{role:"heading","aria-level":1,style:y.title,children:"Something went wrong"}),(0,t().jsxs)(n().Text,{testID:"router_error_message",role:"heading","aria-level":2,style:y.errorMessage,children:["Error: ",o.message]})]})}function f({error:f,retry:x}){const w=(0,o().use)(s.BottomTabBarHeightContext)?n().View:l().SafeAreaView,S=f instanceof c.ReactServerError;return(0,t().jsx)(n().View,{style:y.container,children:(0,t().jsxs)(w,{style:{flex:1,gap:8,maxWidth:720,marginHorizontal:'auto'},children:[S?(0,t().jsx)(b,{error:f}):(0,t().jsx)(h,{error:f}),(0,t().jsx)(n().View,{style:{flex:1}}),!1,(0,t().jsx)(u.Pressable,{testID:"router_error_retry",onPress:x,children:({hovered:o,pressed:l})=>(0,t().jsx)(n().View,{style:[y.buttonInner,(o||l)&&{backgroundColor:'white'}],children:(0,t().jsx)(n().Text,{style:[y.buttonText,{color:o||l?'black':'white'}],children:"Retry"})})})]})})}const x={404:'NOT_FOUND',500:'INTERNAL_SERVER_ERROR',503:'SERVICE_UNAVAILABLE',504:'GATEWAY_TIMEOUT'};function b({error:o}){let l=String(o.statusCode);l+=': '+(x[o.statusCode]??'Server Error');const s=o.headers.get('cf-ray'),c=o.headers.get('Date');return(0,t().jsxs)(n().View,{style:{padding:12,gap:8},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:n().Platform.select({web:24,default:16}),fontWeight:'bold',marginBottom:4,color:'white'},children:l}),(0,t().jsx)(n().ScrollView,{style:{borderColor:'rgba(255,255,255,0.5)',borderTopWidth:n().StyleSheet.hairlineWidth,borderBottomWidth:n().StyleSheet.hairlineWidth,maxHeight:150},contentContainerStyle:{paddingVertical:4},children:(0,t().jsx)(n().Text,{testID:"router_error_message",selectable:!0,allowFontScaling:!0,style:{color:'white'},children:o.message})}),(0,t().jsx)(w,{title:"Code",right:o.statusCode}),s&&(0,t().jsx)(w,{title:"ID",right:s}),c&&(0,t().jsx)(w,{title:"Date",right:c}),o.url&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:{fontSize:14,opacity:.5,color:'white'},children:o.url})]})}function w({title:o,right:l}){const s={fontSize:16,color:'white'};return(0,t().jsxs)(n().View,{style:{flexDirection:'row',justifyContent:'space-between'},children:[(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:s,children:o}),l&&(0,t().jsx)(n().Text,{selectable:!0,allowFontScaling:!0,style:[s,y.code],children:l})]})}const y=n().StyleSheet.create({container:{flex:1,backgroundColor:'black',padding:24,alignItems:'stretch',justifyContent:'center'},title:{color:'white',fontSize:n().Platform.select({web:32,default:24}),fontWeight:'bold'},buttonText:{fontSize:18,fontWeight:'bold',color:'black',...n().Platform.select({web:{transitionDuration:'100ms'}})},buttonInner:{...n().Platform.select({web:{transitionDuration:'100ms'}}),paddingVertical:12,paddingHorizontal:24,borderColor:'white',borderWidth:2,marginLeft:8,justifyContent:'center',alignItems:'center'},code:{fontFamily:n().Platform.select({default:'Courier',ios:'Courier New',android:'monospace'}),fontWeight:'500'},errorMessage:{color:'white',fontSize:16},subtitle:{color:'white',fontSize:14,marginBottom:12},link:{color:'rgba(255,255,255,0.4)',textDecorationStyle:'solid',textDecorationLine:'underline',fontSize:14,textAlign:'center'}})},926,[6,12,15,271,497,537,634,751]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(){const t=r(d[0]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"LocaleProvider",{enumerable:!0,get:function(){return o}});const t=r(d[1]);function o({direction:o,children:c}){return(0,n().jsx)(t.LocaleDirContext.Provider,{value:o,children:c})}},927,[6,420]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,o){for(var n in o)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(o,n).get})})(e,{get BottomTabBar(){return n.BottomTabBar},get BottomTabBarHeightCallbackContext(){return n.BottomTabBarHeightCallbackContext},get BottomTabBarHeightContext(){return n.BottomTabBarHeightContext},get BottomTabView(){return n.BottomTabView},get SceneStyleInterpolators(){return u},get Tabs(){return n.default},get TransitionPresets(){return c},get TransitionSpecs(){return f},get createJSTabsProps(){return n.createJSTabsProps},get createStandardBottomTabNavigator(){return n.createStandardBottomTabNavigator},get default(){return s},get useBottomTabBarHeight(){return n.useBottomTabBarHeight}});const t=r(d[0]),o=r(d[1]),n=b(r(d[2])),u=b(r(d[3])),c=b(r(d[4])),f=b(r(d[5]));function l(t){if("function"!=typeof WeakMap)return null;var o=new WeakMap,n=new WeakMap;return(l=function(t){return t?n:o})(t)}function b(t,o){if(!o&&t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var n=l(o);if(n&&n.has(t))return n.get(t);var u={__proto__:null},c=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var f in t)if("default"!==f&&Object.prototype.hasOwnProperty.call(t,f)){var b=c?Object.getOwnPropertyDescriptor(t,f):null;b&&(b.get||b.set)?Object.defineProperty(u,f,b):u[f]=t[f]}return u.default=t,n&&n.set(t,u),u}n.default.Screen=o.Screen,n.default.Protected=t.Protected;const s=n.default},928,[708,709,929,538,539,540]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}function n(){const t=r(d[1]);return n=function(){return t},t}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get createJSTabsProps(){return h},get default(){return y}});const o=r(d[2]),s=r(d[3]),c=r(d[4]),u=r(d[5]),p=r(d[6]),l=r(d[7]);var f,b;function h(t){const{dispatch:n,state:o}=t;return{...(0,l.createBaseTabProps)(t),popNestedStackToTop:t=>{const s=o.routes.find(n=>n.key===t)?.state;s?.key&&n({...c.StackActions.popToTop(),target:s.key})}}}f=r(d[8]),b=e,Object.keys(f).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(b,t)||Object.defineProperty(b,t,{enumerable:!0,get:function(){return f[t]}})});const y=(0,u.integrateWithRouter)(s.createStandardBottomTabNavigator,c.TabRouter,{activityDefaultThreshold:1,processDescriptors:p.appendMissingPlaceholderTabDescriptors,processState:p.appendMissingPlaceholderTabRoutes,createProps:h,processScreens:s=>s.map(s=>{if('function'!=typeof s.options&&void 0!==s.options?.href){const{href:c,...u}=s.options;if(u.tabBarButton)throw new Error('Cannot use `href` and `tabBarButton` together.');return null===c?{...s,options:{...u,tabBarItemStyle:{display:'none'},tabBarButton:()=>null}}:{...s,options:{...u,tabBarButton:s=>{const u='web'===n().Platform.OS?s.children:(0,t().jsx)(n().Pressable,{children:s.children});return(0,t().jsx)(o.Link,{...s,style:[{display:'flex'},s.style],href:c,asChild:'web'!==n().Platform.OS,children:u})}}}}return s})})},929,[6,15,497,621,418,701,814,813,537]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(){const n=r(d[0]);return t=function(){return n},n}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var u in n)Object.defineProperty(t,u,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,u).get})})(e,{get ExperimentalStack(){return c},get default(){return o}});const n=u(r(d[1]));function u(t){return t&&t.__esModule?t:{default:t}}const c=Object.assign(u=>(0,t().jsx)(n.default,{...u}),{Screen:n.default.Screen,Protected:n.default.Protected}),o=c},930,[6,931]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),(function(t,u){for(var n in u)Object.defineProperty(t,n,{enumerable:!0,get:Object.getOwnPropertyDescriptor(u,n).get})})(e,{get Stack(){return t.default},get default(){return l}});const t=c(r(d[0])),u=r(d[1]),n=r(d[2]);function c(t){return t&&t.__esModule?t:{default:t}}t.default.Screen=u.StackScreen,t.default.Header=u.StackHeader,t.default.Title=u.StackTitle,t.default.Toolbar=n.StackToolbar;const l=t.default},931,[685,720,725]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"default",{enumerable:!0,get:function(){return t.default}});const t=o((n=r(d[0]),u=e,Object.keys(n).forEach(function(t){"default"===t||Object.prototype.hasOwnProperty.call(u,t)||Object.defineProperty(u,t,{enumerable:!0,get:function(){return n[t]}})}),n));var n,u;function o(t){return t&&t.__esModule?t:{default:t}}},932,[931]);
__d(function(g,r,i,a,m,e,d){"use strict";var t,n;Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get useIsPreview(){return s.useIsPreview},get usePreventZoomTransitionDismissal(){return o.usePreventZoomTransitionDismissal}}),t=r(d[0]),n=e,Object.keys(t).forEach(function(o){"default"===o||Object.prototype.hasOwnProperty.call(n,o)||Object.defineProperty(n,o,{enumerable:!0,get:function(){return t[o]}})});const o=r(d[1]),s=r(d[2])},933,[497,934,411]);
__d(function(g,r,i,a,m,e,d){"use strict";function n(n){}Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"usePreventZoomTransitionDismissal",{enumerable:!0,get:function(){return n}})},934,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),Object.defineProperty(e,"Color",{enumerable:!0,get:function(){return y}});r(d[0]);function t(t,n){return Object.keys(t).forEach(function(u){"default"===u||Object.prototype.hasOwnProperty.call(n,u)||Object.defineProperty(n,u,{enumerable:!0,get:function(){return t[u]}})}),t}t(r(d[1]),e),t(r(d[2]),e),t(r(d[3]),e),t(r(d[4]),e),t(r(d[5]),e);const n=new Proxy({},{get(t,n){return null}}),u=new Proxy({},{get(t,n){return null}}),o=new Proxy({},{get(t,n){return null}}),l=new Proxy({},{get(t,n){return null}}),c=new Proxy({get attr(){return u},get material(){return o},get dynamic(){return l}},{get(t,n){return n in t?t[n]:null}}),y={get ios(){return n},get android(){return c}}},935,[936,937,938,939,940,941]);
__d(function(g,r,i,a,m,e,d){"use strict";function t(t){return null}function n(t){return null}Object.defineProperty(e,"__esModule",{value:!0}),(function(t,n){for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:Object.getOwnPropertyDescriptor(n,o).get})})(e,{get Material3Color(){return n},get Material3DynamicColor(){return t}})},936,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},937,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},938,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},939,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},940,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,"__esModule",{value:!0})},941,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0});var t=r(d[0]);Object.keys(t).forEach(function(n){'default'===n||Object.prototype.hasOwnProperty.call(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:function(){return t[n]}})});
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
(0,t.registerVersion)("firebase","13.5.1",'app')},942,[943]);
__d(function(g,r,_i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return n.FirebaseError}}),Object.defineProperty(_e,"SDK_VERSION",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"_DEFAULT_ENTRY_NAME",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"_addComponent",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"_addOrOverwriteComponent",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"_apps",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"_clearComponents",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"_components",{enumerable:!0,get:function(){return J}}),Object.defineProperty(_e,"_getProvider",{enumerable:!0,get:function(){return Y}}),Object.defineProperty(_e,"_isFirebaseApp",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"_isFirebaseServerApp",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"_isFirebaseServerAppSettings",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"_registerComponent",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"_removeServiceInstance",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"_serverApps",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"_setTrustedScriptSrc",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"deleteApp",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"getApp",{enumerable:!0,get:function(){return pe}}),Object.defineProperty(_e,"getApps",{enumerable:!0,get:function(){return le}}),Object.defineProperty(_e,"initializeApp",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"initializeServerApp",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"onLog",{enumerable:!0,get:function(){return he}}),Object.defineProperty(_e,"registerVersion",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"setLogLevel",{enumerable:!0,get:function(){return de}});var e=r(d[0]),t=r(d[1]),n=r(d[2]),i=r(d[3]);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class o{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(s(e)){const t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(' ')}}function s(e){const t=e.getComponent();return"VERSION"===t?.type}const c="@firebase/app",p="0.16.8",l=new t.Logger('@firebase/app'),f="@firebase/app-compat",u="@firebase/analytics-compat",h="@firebase/analytics",b="@firebase/app-check-compat",w="@firebase/app-check",y="@firebase/auth",v="@firebase/auth-compat",C="@firebase/crashlytics",_="@firebase/database",D="@firebase/data-connect",O="@firebase/database-compat",P="@firebase/functions",E="@firebase/functions-compat",S="@firebase/installations",j="@firebase/installations-compat",A="@firebase/messaging",I="@firebase/messaging-compat",k="@firebase/performance",$="@firebase/performance-compat",F="@firebase/remote-config",N="@firebase/remote-config-compat",T="@firebase/storage",R="@firebase/storage-compat",x="@firebase/firestore",B="@firebase/ai",L="@firebase/firestore-compat",z="firebase",H='[DEFAULT]',M={[c]:'fire-core',[f]:'fire-core-compat',[h]:'fire-analytics',[u]:'fire-analytics-compat',[w]:'fire-app-check',[b]:'fire-app-check-compat',[y]:'fire-auth',[v]:'fire-auth-compat',[C]:'fire-cls',[_]:'fire-rtdb',[D]:'fire-data-connect',[O]:'fire-rtdb-compat',[P]:'fire-fn',[E]:'fire-fn-compat',[S]:'fire-iid',[j]:'fire-iid-compat',[A]:'fire-fcm',[I]:'fire-fcm-compat',[k]:'fire-perf',[$]:'fire-perf-compat',[F]:'fire-rc',[N]:'fire-rc-compat',[T]:'fire-gcs',[R]:'fire-gcs-compat',[x]:'fire-fst',[L]:'fire-fst-compat',[B]:'fire-vertex','fire-js':'fire-js',[z]:'fire-js-all'},U=new Map,V=new Map,J=new Map;function W(e,t){try{e.container.addComponent(t)}catch(n){l.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function q(e,t){e.container.addOrOverwriteComponent(t)}function K(e){const t=e.name;if(J.has(t))return l.debug(`There were multiple attempts to register component ${t}.`),!1;J.set(t,e);for(const t of U.values())W(t,e);for(const t of V.values())W(t,e);return!0}function Y(e,t){const n=e.container.getProvider('heartbeat').getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function G(e,t,n=H){Y(e,t).clearInstance(n)}function Q(e){return void 0!==e.options}function X(e){return!Q(e)&&('authIdToken'in e||'appCheckToken'in e||'releaseOnDeref'in e||'automaticDataCollectionEnabled'in e)}function Z(e){return null!=e&&void 0!==e.settings}function ee(){J.clear()}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const te={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":'Firebase Server App has been deleted',"no-options":'Need to provide options, when not being deployed to hosting via source.',"invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":'First argument to `onLog` must be null or a function.',"idb-open":'Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.',"idb-get":'Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.',"idb-set":'Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.',"idb-delete":'Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.',"finalization-registry-not-supported":'FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.',"invalid-server-app-environment":'FirebaseServerApp is not for use in browser environments.'},re=new n.ErrorFactory('app','Firebase',te);
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class ae{constructor(t,n,i){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new e.Component('app',()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw re.create("app-deleted",{appName:this._name})}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ne(e,t){const i=(0,n.base64Decode)(e.split('.')[1]);if(null===i)return void console.error(`FirebaseServerApp ${t} is invalid: second part could not be parsed.`);if(void 0===JSON.parse(i).exp)return void console.error(`FirebaseServerApp ${t} is invalid: expiration claim could not be parsed`);1e3*JSON.parse(i).exp-(new Date).getTime()<=0&&console.error(`FirebaseServerApp ${t} is invalid: the token has expired.`)}class ie extends ae{constructor(e,t,n,i){const o=void 0===t.automaticDataCollectionEnabled||t.automaticDataCollectionEnabled,s={name:n,automaticDataCollectionEnabled:o};if(void 0!==e.apiKey)super(e,s,i);else{super(e.options,s,i)}this._serverConfig={automaticDataCollectionEnabled:o,...t},this._serverConfig.authIdToken&&ne(this._serverConfig.authIdToken,'authIdToken'),this._serverConfig.appCheckToken&&ne(this._serverConfig.appCheckToken,'appCheckToken'),this._finalizationRegistry=null,'undefined'!=typeof FinalizationRegistry&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,ue(c,p,'serverapp')}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,void 0!==e&&null!==this._finalizationRegistry&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){this.isDeleted||fe(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw re.create("server-app-deleted")}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const oe="13.5.0";function se(t,i={}){let o=t;if('object'!=typeof i){i={name:i}}const s={name:H,automaticDataCollectionEnabled:!0,...i},c=s.name;if('string'!=typeof c||!c)throw re.create("bad-app-name",{appName:String(c)});if(o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const p=U.get(c);if(p){if((0,n.deepEqual)(o,p.options)){if((0,n.deepEqual)(s,p.config))return p;throw re.create("duplicate-app",{appName:c,mismatchedParam:'config',oldValue:JSON.stringify(p.config),newValue:JSON.stringify(s)})}throw re.create("duplicate-app",{appName:c,mismatchedParam:'options',oldValue:JSON.stringify(p.options),newValue:JSON.stringify(o)})}const l=new e.ComponentContainer(c);for(const e of J.values())l.addComponent(e);const f=new ae(o,s,l);return U.set(c,f),f}function ce(t,i={}){if((0,n.isBrowser)()&&!(0,n.isWebWorker)())throw re.create("invalid-server-app-environment");let o,s=i||{};if(t&&(Q(t)?o=t.options:X(t)?s=t:o=t),void 0===s.automaticDataCollectionEnabled&&(s.automaticDataCollectionEnabled=!0),o||(o=(0,n.getDefaultAppConfig)()),!o)throw re.create("no-options");const c={...s,...o};void 0!==c.releaseOnDeref&&delete c.releaseOnDeref;if(void 0!==s.releaseOnDeref&&'undefined'==typeof FinalizationRegistry)throw re.create("finalization-registry-not-supported",{});const p=''+(l=JSON.stringify(c),[...l].reduce((e,t)=>Math.imul(31,e)+t.charCodeAt(0)|0,0));var l;const f=V.get(p);if(f)return f.incRefCount(s.releaseOnDeref),f;const u=new e.ComponentContainer(p);for(const e of J.values())u.addComponent(e);const h=new ie(o,s,p,u);return V.set(p,h),h}function pe(e=H){const t=U.get(e);if(!t&&e===H&&(0,n.getDefaultAppConfig)())return se();if(!t)throw re.create("no-app",{appName:e});return t}function le(){return Array.from(U.values())}async function fe(e){let t=!1;const n=e.name;if(U.has(n))t=!0,U.delete(n);else if(V.has(n)){e.decRefCount()<=0&&(V.delete(n),t=!0)}t&&(await Promise.all(e.container.getProviders().map(e=>e.delete())),e.isDeleted=!0)}function ue(t,n,i){let o=M[t]??t;i&&(o+=`-${i}`);const s=o.match(/\s|\//),c=n.match(/\s|\//);if(s||c){const e=[`Unable to register library "${o}" with version "${n}":`];return s&&e.push(`library name "${o}" contains illegal characters (whitespace or "/")`),s&&c&&e.push('and'),c&&e.push(`version name "${n}" contains illegal characters (whitespace or "/")`),void l.warn(e.join(' '))}K(new e.Component(`${o}-version`,()=>({library:o,version:n}),"VERSION"))}function he(e,n){if(null!==e&&'function'!=typeof e)throw re.create("invalid-log-argument");(0,t.setUserLogHandler)(e,n)}function de(e){(0,t.setLogLevel)(e)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const be='firebase-heartbeat-store';let ge=null;function me(){return ge||(ge=(0,i.openDB)("firebase-heartbeat-database",1,{upgrade:(e,t)=>{if(0===t)try{e.createObjectStore(be)}catch(e){console.warn(e)}}}).catch(e=>{throw re.create("idb-open",{originalErrorMessage:e.message})})),ge}async function we(e){try{const t=(await me()).transaction(be),n=await t.objectStore(be).get(ve(e));return await t.done,n}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-get",{originalErrorMessage:e?.message});l.warn(t.message)}}}async function ye(e,t){try{const n=(await me()).transaction(be,'readwrite'),i=n.objectStore(be);await i.put(t,ve(e)),await n.done}catch(e){if(e instanceof n.FirebaseError)l.warn(e.message);else{const t=re.create("idb-set",{originalErrorMessage:e?.message});l.warn(t.message)}}}function ve(e){return`${e.name}!${e.options.appId}`}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ce{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider('app').getImmediate();this._storage=new Pe(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{const e=this.container.getProvider('platform-logger').getImmediate().getPlatformInfoString(),t=De();if(null==this._heartbeatsCache?.heartbeats&&(this._heartbeatsCache=await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats))return;if(this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>30){const e=Se(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){l.warn(e)}}async getHeartbeatsHeader(){try{if(null===this._heartbeatsCache&&await this._heartbeatsCachePromise,null==this._heartbeatsCache?.heartbeats||0===this._heartbeatsCache.heartbeats.length)return'';const e=De(),{heartbeatsToSend:t,unsentEntries:i}=Oe(this._heartbeatsCache.heartbeats),o=(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return l.warn(e),''}}}function De(){return(new Date).toISOString().substring(0,10)}function Oe(e,t=1024){const n=[];let i=e.slice();for(const o of e){const e=n.find(e=>e.agent===o.agent);if(e){if(e.dates.push(o.date),Ee(n)>t){e.dates.pop();break}}else if(n.push({agent:o.agent,dates:[o.date]}),Ee(n)>t){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}class Pe{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return!!(0,n.isIndexedDBAvailable)()&&(0,n.validateIndexedDBOpenable)().then(()=>!0).catch(()=>!1)}async read(){if(await this._canUseIndexedDBPromise){const e=await we(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){const t=await this.read();return ye(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}}function Ee(e){return(0,n.base64urlEncodeWithoutPadding)(JSON.stringify({version:2,heartbeats:e})).length}function Se(e){if(0===e.length)return-1;let t=0,n=e[0].date;for(let i=1;i<e.length;i++)e[i].date<n&&(n=e[i].date,t=i);return t}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
/**
   * @license
   * Copyright 2026 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const je='firebase-js-sdk-policy',Ae=['https://www.googletagmanager.com/gtag/js','https://apis.google.com/js/api.js','https://www.google.com/recaptcha/api.js','https://www.google.com/recaptcha/enterprise.js'];let Ie,ke=!1;function $e(e){if(!Ae.some(t=>e.startsWith(t)&&(e.length===t.length||'?'===e.charAt(t.length))))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function Fe(){if(void 0===Ie){Ie=null;const e='undefined'!=typeof window?window.trustedTypes:void 0;if(e?.createPolicy)try{Ie=e.createPolicy(je,{createScriptURL:$e})}catch{ke=!0}}return Ie}function Ne(e,t){$e(t);const n=Fe();if(n)e.src=n.createScriptURL(t);else try{e.src=t}catch(e){throw ke&&l.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${je}" Trusted Types policy. To fix this, add "${je}" to the trusted-types directive of the page's Content-Security-Policy.`),e}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var Te;Te='',K(new e.Component('platform-logger',e=>new o(e),"PRIVATE")),K(new e.Component('heartbeat',e=>new Ce(e),"PRIVATE")),ue(c,p,Te),ue(c,p,'esm2020'),ue('fire-js','')},943,[944,947,945,948]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"Component",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"ComponentContainer",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"ComponentType",{enumerable:!0,get:function(){return l}}),Object.defineProperty(_e,"InstantiationMode",{enumerable:!0,get:function(){return h}}),Object.defineProperty(_e,"Provider",{enumerable:!0,get:function(){return s}});var e=r(d[0]);class t{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const n='[DEFAULT]';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class s{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){const n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){const t=new e.Deferred;if(this.instancesDeferred.set(n,t),this.isInitialized(n)||this.shouldAutoInitialize())try{const e=this.getOrInitializeService({instanceIdentifier:n});e&&t.resolve(e)}catch(e){}}return this.instancesDeferred.get(n).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(!this.isInitialized(t)&&!this.shouldAutoInitialize()){if(n)return null;throw Error(`Service ${this.name} is not available`)}try{return this.getOrInitializeService({instanceIdentifier:t})}catch(e){if(n)return null;throw e}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,this.shouldAutoInitialize()){if(o(e))try{this.getOrInitializeService({instanceIdentifier:n})}catch(e){}for(const[e,t]of this.instancesDeferred.entries()){const n=this.normalizeInstanceIdentifier(e);try{const e=this.getOrInitializeService({instanceIdentifier:n});t.resolve(e)}catch(e){}}}}clearInstance(e=n){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(e=>'INTERNAL'in e).map(e=>e.INTERNAL.delete()),...e.filter(e=>'_delete'in e).map(e=>e._delete())])}isComponentSet(){return null!=this.component}isInitialized(e=n){return this.instances.has(e)}getOptions(e=n){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[e,t]of this.instancesDeferred.entries()){n===this.normalizeInstanceIdentifier(e)&&t.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const o=this.instances.get(n);return o&&e(o,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:(o=e,o===n?void 0:o),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}var o;return s||null}normalizeInstanceIdentifier(e=n){return this.component?this.component.multipleInstances?e:n:e}shouldAutoInitialize(){return!!this.component&&"EXPLICIT"!==this.component.instantiationMode}}function o(e){return"EAGER"===e.instantiationMode}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class c{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new s(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */var h,l;!(function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"})(h||(h={})),(function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"})(l||(l={}))},944,[945]);
__d(function(g,r,_i,_a,m,_e,_d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"CONSTANTS",{enumerable:!0,get:function(){return t}}),Object.defineProperty(_e,"DecodeBase64StringError",{enumerable:!0,get:function(){return u}}),Object.defineProperty(_e,"Deferred",{enumerable:!0,get:function(){return k}}),Object.defineProperty(_e,"ErrorFactory",{enumerable:!0,get:function(){return X}}),Object.defineProperty(_e,"FirebaseError",{enumerable:!0,get:function(){return Q}}),Object.defineProperty(_e,"MAX_VALUE_MILLIS",{enumerable:!0,get:function(){return Ne}}),Object.defineProperty(_e,"RANDOM_FACTOR",{enumerable:!0,get:function(){return Be}}),Object.defineProperty(_e,"Sha1",{enumerable:!0,get:function(){return ge}}),Object.defineProperty(_e,"areCookiesEnabled",{enumerable:!0,get:function(){return q}}),Object.defineProperty(_e,"assert",{enumerable:!0,get:function(){return n}}),Object.defineProperty(_e,"assertionError",{enumerable:!0,get:function(){return o}}),Object.defineProperty(_e,"async",{enumerable:!0,get:function(){return Oe}}),Object.defineProperty(_e,"base64",{enumerable:!0,get:function(){return c}}),Object.defineProperty(_e,"base64Decode",{enumerable:!0,get:function(){return l}}),Object.defineProperty(_e,"base64Encode",{enumerable:!0,get:function(){return a}}),Object.defineProperty(_e,"base64urlEncodeWithoutPadding",{enumerable:!0,get:function(){return f}}),Object.defineProperty(_e,"calculateBackoffMillis",{enumerable:!0,get:function(){return Me}}),Object.defineProperty(_e,"contains",{enumerable:!0,get:function(){return se}}),Object.defineProperty(_e,"createMockUserToken",{enumerable:!0,get:function(){return N}}),Object.defineProperty(_e,"createSubscribe",{enumerable:!0,get:function(){return ye}}),Object.defineProperty(_e,"decode",{enumerable:!0,get:function(){return te}}),Object.defineProperty(_e,"deepCopy",{enumerable:!0,get:function(){return h}}),Object.defineProperty(_e,"deepEqual",{enumerable:!0,get:function(){return fe}}),Object.defineProperty(_e,"deepExtend",{enumerable:!0,get:function(){return d}}),Object.defineProperty(_e,"errorPrefix",{enumerable:!0,get:function(){return Ae}}),Object.defineProperty(_e,"extractQuerystring",{enumerable:!0,get:function(){return pe}}),Object.defineProperty(_e,"generateSHA256Hash",{enumerable:!0,get:function(){return Re}}),Object.defineProperty(_e,"getDefaultAppConfig",{enumerable:!0,get:function(){return D}}),Object.defineProperty(_e,"getDefaultEmulatorHost",{enumerable:!0,get:function(){return w}}),Object.defineProperty(_e,"getDefaultEmulatorHostnameAndPort",{enumerable:!0,get:function(){return C}}),Object.defineProperty(_e,"getDefaults",{enumerable:!0,get:function(){return P}}),Object.defineProperty(_e,"getExperimentalSetting",{enumerable:!0,get:function(){return T}}),Object.defineProperty(_e,"getGlobal",{enumerable:!0,get:function(){return p}}),Object.defineProperty(_e,"getModularInstance",{enumerable:!0,get:function(){return We}}),Object.defineProperty(_e,"getUA",{enumerable:!0,get:function(){return B}}),Object.defineProperty(_e,"isAdmin",{enumerable:!0,get:function(){return ie}}),Object.defineProperty(_e,"isBrowser",{enumerable:!0,get:function(){return x}}),Object.defineProperty(_e,"isBrowserExtension",{enumerable:!0,get:function(){return L}}),Object.defineProperty(_e,"isCloudWorkstation",{enumerable:!0,get:function(){return Fe}}),Object.defineProperty(_e,"isCloudflareWorker",{enumerable:!0,get:function(){return F}}),Object.defineProperty(_e,"isElectron",{enumerable:!0,get:function(){return U}}),Object.defineProperty(_e,"isEmpty",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(_e,"isIE",{enumerable:!0,get:function(){return H}}),Object.defineProperty(_e,"isIndexedDBAvailable",{enumerable:!0,get:function(){return G}}),Object.defineProperty(_e,"isMobileCordova",{enumerable:!0,get:function(){return M}}),Object.defineProperty(_e,"isNode",{enumerable:!0,get:function(){return I}}),Object.defineProperty(_e,"isNodeSdk",{enumerable:!0,get:function(){return V}}),Object.defineProperty(_e,"isReactNative",{enumerable:!0,get:function(){return R}}),Object.defineProperty(_e,"isSafari",{enumerable:!0,get:function(){return z}}),Object.defineProperty(_e,"isSafariOrWebkit",{enumerable:!0,get:function(){return J}}),Object.defineProperty(_e,"isUWP",{enumerable:!0,get:function(){return $}}),Object.defineProperty(_e,"isValidFormat",{enumerable:!0,get:function(){return oe}}),Object.defineProperty(_e,"isValidTimestamp",{enumerable:!0,get:function(){return re}}),Object.defineProperty(_e,"isWebWorker",{enumerable:!0,get:function(){return W}}),Object.defineProperty(_e,"issuedAtTime",{enumerable:!0,get:function(){return ne}}),Object.defineProperty(_e,"jsonEval",{enumerable:!0,get:function(){return Z}}),Object.defineProperty(_e,"map",{enumerable:!0,get:function(){return ae}}),Object.defineProperty(_e,"ordinal",{enumerable:!0,get:function(){return Ie}}),Object.defineProperty(_e,"pingServer",{enumerable:!0,get:function(){return Le}}),Object.defineProperty(_e,"promiseWithTimeout",{enumerable:!0,get:function(){return he}}),Object.defineProperty(_e,"querystring",{enumerable:!0,get:function(){return de}}),Object.defineProperty(_e,"querystringDecode",{enumerable:!0,get:function(){return be}}),Object.defineProperty(_e,"safeGet",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(_e,"stringLength",{enumerable:!0,get:function(){return De}}),Object.defineProperty(_e,"stringToByteArray",{enumerable:!0,get:function(){return Ce}}),Object.defineProperty(_e,"stringify",{enumerable:!0,get:function(){return ee}}),Object.defineProperty(_e,"validateArgCount",{enumerable:!0,get:function(){return Se}}),Object.defineProperty(_e,"validateCallback",{enumerable:!0,get:function(){return Pe}}),Object.defineProperty(_e,"validateContextObject",{enumerable:!0,get:function(){return we}}),Object.defineProperty(_e,"validateIndexedDBOpenable",{enumerable:!0,get:function(){return K}}),Object.defineProperty(_e,"validateNamespace",{enumerable:!0,get:function(){return ve}});var e=r(_d[0]);
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const t={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:'${JSCORE_VERSION}'},n=function(e,t){if(!e)throw o(t)},o=function(e){return new Error('Firebase Database ('+t.SDK_VERSION+') INTERNAL ASSERT FAILED: '+e)},i=function(e){const t=[];let n=0;for(let o=0;o<e.length;o++){let i=e.charCodeAt(o);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=63&i|128):55296==(64512&i)&&o+1<e.length&&56320==(64512&e.charCodeAt(o+1))?(i=65536+((1023&i)<<10)+(1023&e.charCodeAt(++o)),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=63&i|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=63&i|128)}return t},s=function(e){const t=[];let n=0,o=0;for(;n<e.length;){const i=e[n++];if(i<128)t[o++]=String.fromCharCode(i);else if(i>191&&i<224){const s=e[n++];t[o++]=String.fromCharCode((31&i)<<6|63&s)}else if(i>239&&i<365){const s=((7&i)<<18|(63&e[n++])<<12|(63&e[n++])<<6|63&e[n++])-65536;t[o++]=String.fromCharCode(55296+(s>>10)),t[o++]=String.fromCharCode(56320+(1023&s))}else{const s=e[n++],c=e[n++];t[o++]=String.fromCharCode((15&i)<<12|(63&s)<<6|63&c)}}return t.join('')},c={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+'+/='},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+'-_.'},HAS_NATIVE_SUPPORT:'function'==typeof atob,encodeByteArray(e,t){if(!Array.isArray(e))throw Error('encodeByteArray takes an array as a parameter');this.init_();const n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,o=[];for(let t=0;t<e.length;t+=3){const i=e[t],s=t+1<e.length,c=s?e[t+1]:0,u=t+2<e.length,a=u?e[t+2]:0,f=i>>2,l=(3&i)<<4|c>>4;let h=(15&c)<<2|a>>6,d=63&a;u||(d=64,s||(h=64)),o.push(n[f],n[l],n[h],n[d])}return o.join('')},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(i(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):s(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();const n=t?this.charToByteMapWebSafe_:this.charToByteMap_,o=[];for(let t=0;t<e.length;){const i=n[e.charAt(t++)],s=t<e.length?n[e.charAt(t)]:0;++t;const c=t<e.length?n[e.charAt(t)]:64;++t;const a=t<e.length?n[e.charAt(t)]:64;if(++t,null==i||null==s||null==c||null==a)throw new u;const f=i<<2|s>>4;if(o.push(f),64!==c){const e=s<<4&240|c>>2;if(o.push(e),64!==a){const e=c<<6&192|a;o.push(e)}}}return o},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class u extends Error{constructor(){super(...arguments),this.name='DecodeBase64StringError'}}const a=function(e){const t=i(e);return c.encodeByteArray(t,!0)},f=function(e){return a(e).replace(/\./g,'')},l=function(e){try{return c.decodeString(e,!0)}catch(e){console.error('base64Decode failed: ',e)}return null};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function h(e){return d(void 0,e)}function d(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:void 0===e&&(e={});break;case Array:e=[];break;default:return t}for(const n in t)t.hasOwnProperty(n)&&b(n)&&(e[n]=d(e[n],t[n]));return e}function b(e){return'__proto__'!==e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function p(){if('undefined'!=typeof self)return self;if('undefined'!=typeof window)return window;if(void 0!==g)return g;throw new Error('Unable to locate global object.')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const y=()=>{if('undefined'==typeof process||void 0===process.env)return;const e=process.env.__FIREBASE_DEFAULTS__;return e?JSON.parse(e):void 0},_=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,O=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,E=new Set;function j(e){E.has(e)||(E.add(e),console.warn(`[@firebase/util] ${e}`))}function S(e){if('string'!=typeof e)return!1;const t=O.exec(e);if(!t)return!1;const n=Number(t[1]);return n>=1&&n<=65535}function A(e){if(!e||'object'!=typeof e||Array.isArray(e))return;const t=e;if('forceEnvironment'in t&&(j('Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie.'),delete t.forceEnvironment),'emulatorHosts'in t){const e='undefined'!=typeof location&&location?location.hostname:document.location?.hostname;if(e&&_.test(e))if(!t.emulatorHosts||'object'!=typeof t.emulatorHosts||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(const e of Object.keys(t.emulatorHosts)){const n=t.emulatorHosts[e];S(n)||(j(`Ignoring \`emulatorHosts.${e}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(n)}' is not a loopback host, so '${e}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[e])}0===Object.keys(t.emulatorHosts).length&&delete t.emulatorHosts}else j(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${e||'unknown'}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts}return Object.keys(t).length>0?t:void 0}const v=()=>{if('undefined'==typeof document)return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch(e){return}const t=e&&l(e[1]);return t?A(JSON.parse(t)):void 0},P=()=>{try{return(0,e.getDefaultsFromPostinstall)()||p().__FIREBASE_DEFAULTS__||y()||v()}catch(e){return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`)}},w=e=>P()?.emulatorHosts?.[e],C=e=>{const t=w(e);if(!t)return;const n=t.lastIndexOf(':');if(n<=0||n+1===t.length)throw new Error(`Invalid host ${t} with no separate hostname and port!`);const o=parseInt(t.substring(n+1),10);return'['===t[0]?[t.substring(1,n-1),o]:[t.substring(0,n),o]},D=()=>P()?.config,T=e=>P()?.[`_${e}`];
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class k{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),'function'==typeof e&&(this.promise.catch(()=>{}),1===e.length?e(t):e(t,n))}}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function N(e,t){if(e.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n=t||'demo-project',o=e.iat||0,i=e.sub||e.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const s={iss:`https://securetoken.google.com/${n}`,aud:n,iat:o,exp:o+3600,auth_time:o,sub:i,user_id:i,firebase:{sign_in_provider:'custom',identities:{}},...e};return[f(JSON.stringify({alg:'none',type:'JWT'})),f(JSON.stringify(s)),''].join('.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function B(){return'undefined'!=typeof navigator&&'string'==typeof navigator.userAgent?navigator.userAgent:''}function M(){return'undefined'!=typeof window&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(B())}function I(){const e=P()?.forceEnvironment;if('node'===e)return!0;if('browser'===e)return!1;try{return'[object process]'===Object.prototype.toString.call(g.process)}catch(e){return!1}}function x(){return'undefined'!=typeof window||W()}function W(){return'undefined'!=typeof WorkerGlobalScope&&'undefined'!=typeof self&&self instanceof WorkerGlobalScope}function F(){return'undefined'!=typeof navigator&&'Cloudflare-Workers'===navigator.userAgent}function L(){const e='object'==typeof chrome?chrome.runtime:'object'==typeof browser?browser.runtime:void 0;return'object'==typeof e&&void 0!==e.id}function R(){return'object'==typeof navigator&&'ReactNative'===navigator.product}function U(){return B().indexOf('Electron/')>=0}function H(){const e=B();return e.indexOf('MSIE ')>=0||e.indexOf('Trident/')>=0}function $(){return B().indexOf('MSAppHost/')>=0}function V(){return!0===t.NODE_CLIENT||!0===t.NODE_ADMIN}function z(){return!I()&&!!navigator.userAgent&&navigator.userAgent.includes('Safari')&&!navigator.userAgent.includes('Chrome')}function J(){return!I()&&!!navigator.userAgent&&(navigator.userAgent.includes('Safari')||navigator.userAgent.includes('WebKit'))&&!navigator.userAgent.includes('Chrome')}function G(){try{return'object'==typeof indexedDB}catch(e){return!1}}function K(){return new Promise((e,t)=>{try{let n=!0;const o='validate-browser-context-for-indexeddb-analytics-module',i=self.indexedDB.open(o);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(o),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||'')}}catch(e){t(e)}})}function q(){return!('undefined'==typeof navigator||!navigator.cookieEnabled)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Q extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name="FirebaseError",Object.setPrototypeOf(this,Q.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,X.prototype.create)}}class X{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},o=`${this.service}/${e}`,i=this.errors[e],s=i?Y(i,n):'Error',c=`${this.serviceName}: ${s} (${o}).`;return new Q(o,c,n)}}function Y(e,t){try{let n=0,o='';for(;n<e.length;){const i=e.indexOf('{$',n);if(-1===i){o+=e.substring(n);break}const s=e.indexOf('}',i+2);if(-1===s){o+=e.substring(n);break}const c=e.substring(i+2,s),u=t[c];o+=e.substring(n,i)+(null!=u?String(u):`<${c}?>`),n=s+1}return o}catch(t){return e}}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Z(e){return JSON.parse(e)}function ee(e){return JSON.stringify(e)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const te=function(e){let t={},n={},o={},i='';try{const s=e.split('.');t=Z(l(s[0])||''),n=Z(l(s[1])||''),i=s[2],o=n.d||{},delete n.d}catch(e){}return{header:t,claims:n,data:o,signature:i}},re=function(e){const t=te(e).claims,n=Math.floor((new Date).getTime()/1e3);let o=0,i=0;return'object'==typeof t&&(t.hasOwnProperty('nbf')?o=t.nbf:t.hasOwnProperty('iat')&&(o=t.iat),i=t.hasOwnProperty('exp')?t.exp:o+86400),!!n&&!!o&&!!i&&n>=o&&n<=i},ne=function(e){const t=te(e).claims;return'object'==typeof t&&t.hasOwnProperty('iat')?t.iat:null},oe=function(e){const t=te(e).claims;return!!t&&'object'==typeof t&&t.hasOwnProperty('iat')},ie=function(e){const t=te(e).claims;return'object'==typeof t&&!0===t.admin};
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function se(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function ce(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function ue(e){for(const t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function ae(e,t,n){const o={};for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&(o[i]=t.call(n,e[i],i,e));return o}function fe(e,t){if(e===t)return!0;const n=Object.keys(e),o=Object.keys(t);for(const i of n){if(!o.includes(i))return!1;const n=e[i],s=t[i];if(le(n)&&le(s)){if(!fe(n,s))return!1}else if(n!==s)return!1}for(const e of o)if(!n.includes(e))return!1;return!0}function le(e){return null!==e&&'object'==typeof e}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function he(e,t=2e3){const n=new k;return setTimeout(()=>n.reject('timeout!'),t),e.then(n.resolve,n.reject),n.promise}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function de(e){const t=[];for(const[n,o]of Object.entries(e))Array.isArray(o)?o.forEach(e=>{t.push(encodeURIComponent(n)+'='+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+'='+encodeURIComponent(o));return t.length?'&'+t.join('&'):''}function be(e){const t={};return e.replace(/^\?/,'').split('&').forEach(e=>{if(e){const[n,o]=e.split('=');t[decodeURIComponent(n)]=decodeURIComponent(o)}}),t}function pe(e){const t=e.indexOf('?');if(!t)return'';const n=e.indexOf('#',t);return e.substring(t,n>0?n:void 0)}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ge{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const n=this.W_;if('string'==typeof e)for(let o=0;o<16;o++)n[o]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let o=0;o<16;o++)n[o]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){const t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=4294967295&(t<<1|t>>>31)}let o,i,s=this.chain_[0],c=this.chain_[1],u=this.chain_[2],a=this.chain_[3],f=this.chain_[4];for(let e=0;e<80;e++){e<40?e<20?(o=a^c&(u^a),i=1518500249):(o=c^u^a,i=1859775393):e<60?(o=c&u|a&(c|u),i=2400959708):(o=c^u^a,i=3395469782);const t=(s<<5|s>>>27)+o+f+i+n[e]&4294967295;f=a,a=u,u=4294967295&(c<<30|c>>>2),c=s,s=t}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+c&4294967295,this.chain_[2]=this.chain_[2]+u&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+f&4294967295}update(e,t){if(null==e)return;void 0===t&&(t=e.length);const n=t-this.blockSize;let o=0;const i=this.buf_;let s=this.inbuf_;for(;o<t;){if(0===s)for(;o<=n;)this.compress_(e,o),o+=this.blockSize;if('string'==typeof e){for(;o<t;)if(i[s]=e.charCodeAt(o),++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}else for(;o<t;)if(i[s]=e[o],++s,++o,s===this.blockSize){this.compress_(i),s=0;break}}this.inbuf_=s,this.total_+=t}digest(){const e=[];let t=8*this.total_;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=255&t,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let o=24;o>=0;o-=8)e[n]=this.chain_[t]>>o&255,++n;return e}}function ye(e,t){const n=new me(e,t);return n.subscribe.bind(n)}class me{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(e=>{this.error(e)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let o;if(void 0===e&&void 0===t&&void 0===n)throw new Error('Missing Observer.');o=Ee(e,['next','error','complete'])?e:{next:e,error:t,complete:n},void 0===o.next&&(o.next=je),void 0===o.error&&(o.error=je),void 0===o.complete&&(o.complete=je);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch(e){}}),this.observers.push(o),i}unsubscribeOne(e){void 0!==this.observers&&void 0!==this.observers[e]&&(delete this.observers[e],this.observerCount-=1,0===this.observerCount&&void 0!==this.onNoObservers&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(void 0!==this.observers&&void 0!==this.observers[e])try{t(this.observers[e])}catch(e){'undefined'!=typeof console&&console.error&&console.error(e)}})}close(e){this.finalized||(this.finalized=!0,void 0!==e&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Oe(e,t){return(...n)=>{Promise.resolve(!0).then(()=>{e(...n)}).catch(e=>{t&&t(e)})}}function Ee(e,t){if('object'!=typeof e||null===e)return!1;for(const n of t)if(n in e&&'function'==typeof e[n])return!0;return!1}function je(){}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Se=function(e,t,n,o){let i;if(o<t?i='at least '+t:o>n&&(i=0===n?'none':'no more than '+n),i){throw new Error(e+' failed: Was called with '+o+(1===o?' argument.':' arguments.')+' Expects '+i+'.')}};function Ae(e,t){return`${e} failed: ${t} argument `}function ve(e,t,n){if((!n||t)&&'string'!=typeof t)throw new Error(Ae(e,'namespace')+'must be a valid firebase namespace.')}function Pe(e,t,n,o){if((!o||n)&&'function'!=typeof n)throw new Error(Ae(e,t)+'must be a valid function.')}function we(e,t,n,o){if((!o||n)&&('object'!=typeof n||null===n))throw new Error(Ae(e,t)+'must be a valid context object.')}
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Ce=function(e){const t=[];let o=0;for(let i=0;i<e.length;i++){let s=e.charCodeAt(i);if(s>=55296&&s<=56319){const t=s-55296;i++,n(i<e.length,'Surrogate pair missing trail surrogate.');s=65536+(t<<10)+(e.charCodeAt(i)-56320)}s<128?t[o++]=s:s<2048?(t[o++]=s>>6|192,t[o++]=63&s|128):s<65536?(t[o++]=s>>12|224,t[o++]=s>>6&63|128,t[o++]=63&s|128):(t[o++]=s>>18|240,t[o++]=s>>12&63|128,t[o++]=s>>6&63|128,t[o++]=63&s|128)}return t},De=function(e){let t=0;for(let n=0;n<e.length;n++){const o=e.charCodeAt(n);o<128?t++:o<2048?t+=2:o>=55296&&o<=56319?(t+=4,n++):t+=3}return t},Te=1e3,ke=2,Ne=144e5,Be=.5;function Me(e,t=Te,n=ke){const o=t*Math.pow(n,e),i=Math.round(Be*o*(Math.random()-.5)*2);return Math.min(Ne,o+i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ie(e){return Number.isFinite(e)?e+xe(e):`${e}`}function xe(e){const t=(e=Math.abs(e))%100;if(t>=10&&t<=20)return'th';const n=e%10;return 1===n?'st':2===n?'nd':3===n?'rd':'th'}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function We(e){return e&&e._delegate?e._delegate:e}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Fe(e){try{return(e.startsWith('http://')||e.startsWith('https://')?new URL(e).hostname:e).endsWith('.cloudworkstations.dev')}catch{return!1}}async function Le(e){return(await fetch(e,{credentials:'include'})).ok}
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Re(e){const t=(new TextEncoder).encode(e),n=await crypto.subtle.digest('SHA-256',t);return Array.from(new Uint8Array(n)).map(e=>e.toString(16).padStart(2,'0')).join('')}},945,[946]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"getDefaultsFromPostinstall",{enumerable:!0,get:function(){return t}});const t=()=>{}},946,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"LogLevel",{enumerable:!0,get:function(){return n}}),Object.defineProperty(e,"Logger",{enumerable:!0,get:function(){return h}}),Object.defineProperty(e,"setLogLevel",{enumerable:!0,get:function(){return L}}),Object.defineProperty(e,"setUserLogHandler",{enumerable:!0,get:function(){return f}});
/**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const t=[];var n;!(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(n||(n={}));const o={debug:n.DEBUG,verbose:n.VERBOSE,info:n.INFO,warn:n.WARN,error:n.ERROR,silent:n.SILENT},l=n.INFO,s={[n.DEBUG]:'log',[n.VERBOSE]:'log',[n.INFO]:'info',[n.WARN]:'warn',[n.ERROR]:'error'},u=(t,n,...o)=>{if(n<t.logLevel)return;const l=(new Date).toISOString(),u=s[n];if(!u)throw new Error(`Attempted to log a message with an invalid logType (value: ${n})`);console[u](`[${l}]  ${t.name}:`,...o)};class h{constructor(n){this.name=n,this._logLevel=l,this._logHandler=u,this._userLogHandler=null,t.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in n))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel='string'==typeof t?o[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if('function'!=typeof t)throw new TypeError('Value assigned to `logHandler` must be a function');this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,n.DEBUG,...t),this._logHandler(this,n.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,n.VERBOSE,...t),this._logHandler(this,n.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,n.INFO,...t),this._logHandler(this,n.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,n.WARN,...t),this._logHandler(this,n.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,n.ERROR,...t),this._logHandler(this,n.ERROR,...t)}}function L(n){t.forEach(t=>{t.setLogLevel(n)})}function f(l,s){for(const u of t){let t=null;s&&s.level&&(t=o[s.level]),u.userLogHandler=null===l?null:(o,s,...u)=>{const h=u.map(t=>{if(null==t)return null;if('string'==typeof t)return t;if('number'==typeof t||'boolean'==typeof t)return t.toString();if(t instanceof Error)return t.message;try{return JSON.stringify(t)}catch(t){return null}}).filter(t=>t).join(' ');s>=(t??o.logLevel)&&l({level:n[s].toLowerCase(),message:h,args:u,type:o.name})}}}},947,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"unwrap",{enumerable:!0,get:function(){return n.u}}),Object.defineProperty(e,"wrap",{enumerable:!0,get:function(){return n.w}}),Object.defineProperty(e,"deleteDB",{enumerable:!0,get:function(){return o}}),Object.defineProperty(e,"openDB",{enumerable:!0,get:function(){return t}});var n=r(d[0]);function t(t,o,{blocked:s,upgrade:c,blocking:u,terminated:l}={}){const f=indexedDB.open(t,o),b=(0,n.w)(f);return c&&f.addEventListener('upgradeneeded',t=>{c((0,n.w)(f.result),t.oldVersion,t.newVersion,(0,n.w)(f.transaction),t)}),s&&f.addEventListener('blocked',n=>s(n.oldVersion,n.newVersion,n)),b.then(n=>{l&&n.addEventListener('close',()=>l()),u&&n.addEventListener('versionchange',n=>u(n.oldVersion,n.newVersion,n))}).catch(()=>{}),b}function o(t,{blocked:o}={}){const s=indexedDB.deleteDatabase(t);return o&&s.addEventListener('blocked',n=>o(n.oldVersion,n)),(0,n.w)(s).then(()=>{})}const s=['get','getKey','getAll','getAllKeys','count'],c=['put','add','delete','clear'],u=new Map;function l(n,t){if(!(n instanceof IDBDatabase)||t in n||'string'!=typeof t)return;if(u.get(t))return u.get(t);const o=t.replace(/FromIndex$/,''),l=t!==o,f=c.includes(o);if(!(o in(l?IDBIndex:IDBObjectStore).prototype)||!f&&!s.includes(o))return;const b=async function(n,...t){const s=this.transaction(n,f?'readwrite':'readonly');let c=s.store;return l&&(c=c.index(t.shift())),(await Promise.all([c[o](...t),f&&s.done]))[0]};return u.set(t,b),b}(0,n.r)(n=>({...n,get:(t,o,s)=>l(t,o)||n.get(t,o,s),has:(t,o)=>!!l(t,o)||n.has(t,o)}))},948,[949]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"a",{enumerable:!0,get:function(){return p}}),Object.defineProperty(e,"i",{enumerable:!0,get:function(){return t}}),Object.defineProperty(e,"r",{enumerable:!0,get:function(){return l}}),Object.defineProperty(e,"u",{enumerable:!0,get:function(){return B}}),Object.defineProperty(e,"w",{enumerable:!0,get:function(){return I}});const t=(t,n)=>n.some(n=>t instanceof n);let n,o;const s=new WeakMap,c=new WeakMap,u=new WeakMap,f=new WeakMap,p=new WeakMap;function b(t){const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('success',c),t.removeEventListener('error',u)},c=()=>{n(I(t.result)),s()},u=()=>{o(t.error),s()};t.addEventListener('success',c),t.addEventListener('error',u)});return n.then(n=>{n instanceof IDBCursor&&s.set(n,t)}).catch(()=>{}),p.set(n,t),n}function v(t){if(c.has(t))return;const n=new Promise((n,o)=>{const s=()=>{t.removeEventListener('complete',c),t.removeEventListener('error',u),t.removeEventListener('abort',u)},c=()=>{n(),s()},u=()=>{o(t.error||new DOMException('AbortError','AbortError')),s()};t.addEventListener('complete',c),t.addEventListener('error',u),t.addEventListener('abort',u)});c.set(t,n)}let D={get(t,n,o){if(t instanceof IDBTransaction){if('done'===n)return c.get(t);if('objectStoreNames'===n)return t.objectStoreNames||u.get(t);if('store'===n)return o.objectStoreNames[1]?void 0:o.objectStore(o.objectStoreNames[0])}return I(t[n])},set(t,n,o){return t[n]=o,!0},has(t,n){return t instanceof IDBTransaction&&('done'===n||'store'===n)||n in t}};function l(t){D=t(D)}function y(c){return'function'==typeof c?(f=c)!==IDBDatabase.prototype.transaction||'objectStoreNames'in IDBTransaction.prototype?(o||(o=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])).includes(f)?function(...t){return f.apply(B(this),t),I(s.get(this))}:function(...t){return I(f.apply(B(this),t))}:function(t,...n){const o=f.call(B(this),t,...n);return u.set(o,t.sort?t.sort():[t]),I(o)}:(c instanceof IDBTransaction&&v(c),t(c,n||(n=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]))?new Proxy(c,D):c);var f}function I(t){if(t instanceof IDBRequest)return b(t);if(f.has(t))return f.get(t);const n=y(t);return n!==t&&(f.set(t,n),p.set(n,t)),n}const B=t=>p.get(t)},949,[]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"ActionCodeOperation",{enumerable:!0,get:function(){return t.A}}),Object.defineProperty(e,"ActionCodeURL",{enumerable:!0,get:function(){return t.a}}),Object.defineProperty(e,"AuthCredential",{enumerable:!0,get:function(){return t.b}}),Object.defineProperty(e,"AuthErrorCodes",{enumerable:!0,get:function(){return t.c}}),Object.defineProperty(e,"EmailAuthCredential",{enumerable:!0,get:function(){return t.E}}),Object.defineProperty(e,"EmailAuthProvider",{enumerable:!0,get:function(){return t.d}}),Object.defineProperty(e,"FacebookAuthProvider",{enumerable:!0,get:function(){return t.F}}),Object.defineProperty(e,"FactorId",{enumerable:!0,get:function(){return t.e}}),Object.defineProperty(e,"GithubAuthProvider",{enumerable:!0,get:function(){return t.G}}),Object.defineProperty(e,"GoogleAuthProvider",{enumerable:!0,get:function(){return t.f}}),Object.defineProperty(e,"OAuthCredential",{enumerable:!0,get:function(){return t.O}}),Object.defineProperty(e,"OAuthProvider",{enumerable:!0,get:function(){return t.g}}),Object.defineProperty(e,"OperationType",{enumerable:!0,get:function(){return t.h}}),Object.defineProperty(e,"PhoneAuthCredential",{enumerable:!0,get:function(){return t.P}}),Object.defineProperty(e,"PhoneAuthProvider",{enumerable:!0,get:function(){return t.i}}),Object.defineProperty(e,"PhoneMultiFactorGenerator",{enumerable:!0,get:function(){return t.j}}),Object.defineProperty(e,"ProviderId",{enumerable:!0,get:function(){return t.k}}),Object.defineProperty(e,"RecaptchaVerifier",{enumerable:!0,get:function(){return t.R}}),Object.defineProperty(e,"SAMLAuthProvider",{enumerable:!0,get:function(){return t.S}}),Object.defineProperty(e,"SignInMethod",{enumerable:!0,get:function(){return t.l}}),Object.defineProperty(e,"TotpMultiFactorGenerator",{enumerable:!0,get:function(){return t.T}}),Object.defineProperty(e,"TotpSecret",{enumerable:!0,get:function(){return t.m}}),Object.defineProperty(e,"TwitterAuthProvider",{enumerable:!0,get:function(){return t.n}}),Object.defineProperty(e,"applyActionCode",{enumerable:!0,get:function(){return t.o}}),Object.defineProperty(e,"beforeAuthStateChanged",{enumerable:!0,get:function(){return t.p}}),Object.defineProperty(e,"browserCookiePersistence",{enumerable:!0,get:function(){return t.q}}),Object.defineProperty(e,"browserLocalPersistence",{enumerable:!0,get:function(){return t.r}}),Object.defineProperty(e,"browserPopupRedirectResolver",{enumerable:!0,get:function(){return t.s}}),Object.defineProperty(e,"browserSessionPersistence",{enumerable:!0,get:function(){return t.t}}),Object.defineProperty(e,"checkActionCode",{enumerable:!0,get:function(){return t.u}}),Object.defineProperty(e,"confirmPasswordReset",{enumerable:!0,get:function(){return t.v}}),Object.defineProperty(e,"connectAuthEmulator",{enumerable:!0,get:function(){return t.w}}),Object.defineProperty(e,"createUserWithEmailAndPassword",{enumerable:!0,get:function(){return t.x}}),Object.defineProperty(e,"debugErrorMap",{enumerable:!0,get:function(){return t.y}}),Object.defineProperty(e,"deleteUser",{enumerable:!0,get:function(){return t.z}}),Object.defineProperty(e,"fetchSignInMethodsForEmail",{enumerable:!0,get:function(){return t.B}}),Object.defineProperty(e,"getAdditionalUserInfo",{enumerable:!0,get:function(){return t.C}}),Object.defineProperty(e,"getAuth",{enumerable:!0,get:function(){return t.D}}),Object.defineProperty(e,"getIdToken",{enumerable:!0,get:function(){return t.H}}),Object.defineProperty(e,"getIdTokenResult",{enumerable:!0,get:function(){return t.I}}),Object.defineProperty(e,"getMultiFactorResolver",{enumerable:!0,get:function(){return t.J}}),Object.defineProperty(e,"getRedirectResult",{enumerable:!0,get:function(){return t.K}}),Object.defineProperty(e,"inMemoryPersistence",{enumerable:!0,get:function(){return t.L}}),Object.defineProperty(e,"indexedDBLocalPersistence",{enumerable:!0,get:function(){return t.M}}),Object.defineProperty(e,"initializeAuth",{enumerable:!0,get:function(){return t.N}}),Object.defineProperty(e,"initializeRecaptchaConfig",{enumerable:!0,get:function(){return t.Q}}),Object.defineProperty(e,"isSignInWithEmailLink",{enumerable:!0,get:function(){return t.U}}),Object.defineProperty(e,"linkWithCredential",{enumerable:!0,get:function(){return t.V}}),Object.defineProperty(e,"linkWithPhoneNumber",{enumerable:!0,get:function(){return t.W}}),Object.defineProperty(e,"linkWithPopup",{enumerable:!0,get:function(){return t.X}}),Object.defineProperty(e,"linkWithRedirect",{enumerable:!0,get:function(){return t.Y}}),Object.defineProperty(e,"multiFactor",{enumerable:!0,get:function(){return t.Z}}),Object.defineProperty(e,"onAuthStateChanged",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(e,"onIdTokenChanged",{enumerable:!0,get:function(){return t.$}}),Object.defineProperty(e,"parseActionCodeURL",{enumerable:!0,get:function(){return t.a0}}),Object.defineProperty(e,"prodErrorMap",{enumerable:!0,get:function(){return t.a1}}),Object.defineProperty(e,"reauthenticateWithCredential",{enumerable:!0,get:function(){return t.a2}}),Object.defineProperty(e,"reauthenticateWithPhoneNumber",{enumerable:!0,get:function(){return t.a3}}),Object.defineProperty(e,"reauthenticateWithPopup",{enumerable:!0,get:function(){return t.a4}}),Object.defineProperty(e,"reauthenticateWithRedirect",{enumerable:!0,get:function(){return t.a5}}),Object.defineProperty(e,"reload",{enumerable:!0,get:function(){return t.a6}}),Object.defineProperty(e,"revokeAccessToken",{enumerable:!0,get:function(){return t.a7}}),Object.defineProperty(e,"sendEmailVerification",{enumerable:!0,get:function(){return t.a8}}),Object.defineProperty(e,"sendPasswordResetEmail",{enumerable:!0,get:function(){return t.a9}}),Object.defineProperty(e,"sendSignInLinkToEmail",{enumerable:!0,get:function(){return t.aa}}),Object.defineProperty(e,"setPersistence",{enumerable:!0,get:function(){return t.ab}}),Object.defineProperty(e,"signInAnonymously",{enumerable:!0,get:function(){return t.ac}}),Object.defineProperty(e,"signInWithCredential",{enumerable:!0,get:function(){return t.ad}}),Object.defineProperty(e,"signInWithCustomToken",{enumerable:!0,get:function(){return t.ae}}),Object.defineProperty(e,"signInWithEmailAndPassword",{enumerable:!0,get:function(){return t.af}}),Object.defineProperty(e,"signInWithEmailLink",{enumerable:!0,get:function(){return t.ag}}),Object.defineProperty(e,"signInWithPhoneNumber",{enumerable:!0,get:function(){return t.ah}}),Object.defineProperty(e,"signInWithPopup",{enumerable:!0,get:function(){return t.ai}}),Object.defineProperty(e,"signInWithRedirect",{enumerable:!0,get:function(){return t.aj}}),Object.defineProperty(e,"signOut",{enumerable:!0,get:function(){return t.ak}}),Object.defineProperty(e,"unlink",{enumerable:!0,get:function(){return t.al}}),Object.defineProperty(e,"updateCurrentUser",{enumerable:!0,get:function(){return t.am}}),Object.defineProperty(e,"updateEmail",{enumerable:!0,get:function(){return t.an}}),Object.defineProperty(e,"updatePassword",{enumerable:!0,get:function(){return t.ao}}),Object.defineProperty(e,"updatePhoneNumber",{enumerable:!0,get:function(){return t.ap}}),Object.defineProperty(e,"updateProfile",{enumerable:!0,get:function(){return t.aq}}),Object.defineProperty(e,"useDeviceLanguage",{enumerable:!0,get:function(){return t.ar}}),Object.defineProperty(e,"validatePassword",{enumerable:!0,get:function(){return t.as}}),Object.defineProperty(e,"verifyBeforeUpdateEmail",{enumerable:!0,get:function(){return t.at}}),Object.defineProperty(e,"verifyPasswordResetCode",{enumerable:!0,get:function(){return t.au}});var t=r(d[0]);r(d[1]),r(d[2]),r(d[3]),r(d[4])},950,[951,943,945,947,944]);
__d(function(e,t,n,r,i,s,o){"use strict";Object.defineProperty(s,'__esModule',{value:!0}),Object.defineProperty(s,"$",{enumerable:!0,get:function(){return er}}),Object.defineProperty(s,"A",{enumerable:!0,get:function(){return m}}),Object.defineProperty(s,"B",{enumerable:!0,get:function(){return Mn}}),Object.defineProperty(s,"C",{enumerable:!0,get:function(){return Yn}}),Object.defineProperty(s,"D",{enumerable:!0,get:function(){return Fs}}),Object.defineProperty(s,"E",{enumerable:!0,get:function(){return Ct}}),Object.defineProperty(s,"F",{enumerable:!0,get:function(){return Jt}}),Object.defineProperty(s,"G",{enumerable:!0,get:function(){return Qt}}),Object.defineProperty(s,"H",{enumerable:!0,get:function(){return ce}}),Object.defineProperty(s,"I",{enumerable:!0,get:function(){return ue}}),Object.defineProperty(s,"J",{enumerable:!0,get:function(){return lr}}),Object.defineProperty(s,"K",{enumerable:!0,get:function(){return zi}}),Object.defineProperty(s,"L",{enumerable:!0,get:function(){return Oe}}),Object.defineProperty(s,"M",{enumerable:!0,get:function(){return Xr}}),Object.defineProperty(s,"N",{enumerable:!0,get:function(){return ht}}),Object.defineProperty(s,"O",{enumerable:!0,get:function(){return Lt}}),Object.defineProperty(s,"P",{enumerable:!0,get:function(){return xt}}),Object.defineProperty(s,"Q",{enumerable:!0,get:function(){return Xn}}),Object.defineProperty(s,"R",{enumerable:!0,get:function(){return ui}}),Object.defineProperty(s,"S",{enumerable:!0,get:function(){return Zt}}),Object.defineProperty(s,"T",{enumerable:!0,get:function(){return As}}),Object.defineProperty(s,"U",{enumerable:!0,get:function(){return Cn}}),Object.defineProperty(s,"V",{enumerable:!0,get:function(){return mn}}),Object.defineProperty(s,"W",{enumerable:!0,get:function(){return pi}}),Object.defineProperty(s,"X",{enumerable:!0,get:function(){return ki}}),Object.defineProperty(s,"Y",{enumerable:!0,get:function(){return Wi}}),Object.defineProperty(s,"Z",{enumerable:!0,get:function(){return gr}}),Object.defineProperty(s,"_",{enumerable:!0,get:function(){return nr}}),Object.defineProperty(s,"a",{enumerable:!0,get:function(){return Wt}}),Object.defineProperty(s,"a0",{enumerable:!0,get:function(){return Gt}}),Object.defineProperty(s,"a1",{enumerable:!0,get:function(){return _}}),Object.defineProperty(s,"a2",{enumerable:!0,get:function(){return gn}}),Object.defineProperty(s,"a3",{enumerable:!0,get:function(){return fi}}),Object.defineProperty(s,"a4",{enumerable:!0,get:function(){return Ai}}),Object.defineProperty(s,"a5",{enumerable:!0,get:function(){return Hi}}),Object.defineProperty(s,"a6",{enumerable:!0,get:function(){return _e}}),Object.defineProperty(s,"a7",{enumerable:!0,get:function(){return or}}),Object.defineProperty(s,"a8",{enumerable:!0,get:function(){return Un}}),Object.defineProperty(s,"a9",{enumerable:!0,get:function(){return bn}}),Object.defineProperty(s,"aA",{enumerable:!0,get:function(){return vs}}),Object.defineProperty(s,"aB",{enumerable:!0,get:function(){return He}}),Object.defineProperty(s,"aC",{enumerable:!0,get:function(){return P}}),Object.defineProperty(s,"aD",{enumerable:!0,get:function(){return Xi}}),Object.defineProperty(s,"aE",{enumerable:!0,get:function(){return $i}}),Object.defineProperty(s,"aF",{enumerable:!0,get:function(){return Ae}}),Object.defineProperty(s,"aG",{enumerable:!0,get:function(){return Re}}),Object.defineProperty(s,"aH",{enumerable:!0,get:function(){return Ki}}),Object.defineProperty(s,"aI",{enumerable:!0,get:function(){return Ui}}),Object.defineProperty(s,"aJ",{enumerable:!0,get:function(){return Mi}}),Object.defineProperty(s,"aK",{enumerable:!0,get:function(){return Je}}),Object.defineProperty(s,"aL",{enumerable:!0,get:function(){return $e}}),Object.defineProperty(s,"aM",{enumerable:!0,get:function(){return fs}}),Object.defineProperty(s,"aN",{enumerable:!0,get:function(){return V}}),Object.defineProperty(s,"aO",{enumerable:!0,get:function(){return Xt}}),Object.defineProperty(s,"aP",{enumerable:!0,get:function(){return Pe}}),Object.defineProperty(s,"aQ",{enumerable:!0,get:function(){return Or}}),Object.defineProperty(s,"aR",{enumerable:!0,get:function(){return Ge}}),Object.defineProperty(s,"aa",{enumerable:!0,get:function(){return Nn}}),Object.defineProperty(s,"ab",{enumerable:!0,get:function(){return Qn}}),Object.defineProperty(s,"ac",{enumerable:!0,get:function(){return sn}}),Object.defineProperty(s,"ad",{enumerable:!0,get:function(){return fn}}),Object.defineProperty(s,"ae",{enumerable:!0,get:function(){return _n}}),Object.defineProperty(s,"af",{enumerable:!0,get:function(){return Rn}}),Object.defineProperty(s,"ag",{enumerable:!0,get:function(){return Dn}}),Object.defineProperty(s,"ah",{enumerable:!0,get:function(){return hi}}),Object.defineProperty(s,"ai",{enumerable:!0,get:function(){return Si}}),Object.defineProperty(s,"aj",{enumerable:!0,get:function(){return Vi}}),Object.defineProperty(s,"ak",{enumerable:!0,get:function(){return sr}}),Object.defineProperty(s,"al",{enumerable:!0,get:function(){return un}}),Object.defineProperty(s,"am",{enumerable:!0,get:function(){return ir}}),Object.defineProperty(s,"an",{enumerable:!0,get:function(){return xn}}),Object.defineProperty(s,"ao",{enumerable:!0,get:function(){return Hn}}),Object.defineProperty(s,"ap",{enumerable:!0,get:function(){return gi}}),Object.defineProperty(s,"aq",{enumerable:!0,get:function(){return Vn}}),Object.defineProperty(s,"ar",{enumerable:!0,get:function(){return rr}}),Object.defineProperty(s,"as",{enumerable:!0,get:function(){return Zn}}),Object.defineProperty(s,"at",{enumerable:!0,get:function(){return jn}}),Object.defineProperty(s,"au",{enumerable:!0,get:function(){return kn}}),Object.defineProperty(s,"av",{enumerable:!0,get:function(){return R}}),Object.defineProperty(s,"aw",{enumerable:!0,get:function(){return C}}),Object.defineProperty(s,"ax",{enumerable:!0,get:function(){return xe}}),Object.defineProperty(s,"ay",{enumerable:!0,get:function(){return je}}),Object.defineProperty(s,"az",{enumerable:!0,get:function(){return b}}),Object.defineProperty(s,"b",{enumerable:!0,get:function(){return yt}}),Object.defineProperty(s,"c",{enumerable:!0,get:function(){return v}}),Object.defineProperty(s,"d",{enumerable:!0,get:function(){return zt}}),Object.defineProperty(s,"e",{enumerable:!0,get:function(){return d}}),Object.defineProperty(s,"f",{enumerable:!0,get:function(){return Yt}}),Object.defineProperty(s,"g",{enumerable:!0,get:function(){return $t}}),Object.defineProperty(s,"h",{enumerable:!0,get:function(){return f}}),Object.defineProperty(s,"i",{enumerable:!0,get:function(){return _i}}),Object.defineProperty(s,"j",{enumerable:!0,get:function(){return Ss}}),Object.defineProperty(s,"k",{enumerable:!0,get:function(){return h}}),Object.defineProperty(s,"l",{enumerable:!0,get:function(){return p}}),Object.defineProperty(s,"m",{enumerable:!0,get:function(){return Os}}),Object.defineProperty(s,"n",{enumerable:!0,get:function(){return en}}),Object.defineProperty(s,"o",{enumerable:!0,get:function(){return Sn}}),Object.defineProperty(s,"p",{enumerable:!0,get:function(){return tr}}),Object.defineProperty(s,"q",{enumerable:!0,get:function(){return br}}),Object.defineProperty(s,"r",{enumerable:!0,get:function(){return vr}}),Object.defineProperty(s,"s",{enumerable:!0,get:function(){return ws}}),Object.defineProperty(s,"t",{enumerable:!0,get:function(){return Sr}}),Object.defineProperty(s,"u",{enumerable:!0,get:function(){return An}}),Object.defineProperty(s,"v",{enumerable:!0,get:function(){return Pn}}),Object.defineProperty(s,"w",{enumerable:!0,get:function(){return ft}}),Object.defineProperty(s,"x",{enumerable:!0,get:function(){return On}}),Object.defineProperty(s,"y",{enumerable:!0,get:function(){return I}}),Object.defineProperty(s,"z",{enumerable:!0,get:function(){return ar}});var a=t(o[0]),c=t(o[1]),u=t(o[2]),l=t(o[3]);
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const d={PHONE:'phone',TOTP:'totp'},h={FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PASSWORD:'password',PHONE:'phone',TWITTER:'twitter.com'},p={EMAIL_LINK:'emailLink',EMAIL_PASSWORD:'password',FACEBOOK:'facebook.com',GITHUB:'github.com',GOOGLE:'google.com',PHONE:'phone',TWITTER:'twitter.com'},f={LINK:'link',REAUTHENTICATE:'reauthenticate',SIGN_IN:'signIn'},m={EMAIL_SIGNIN:'EMAIL_SIGNIN',PASSWORD_RESET:'PASSWORD_RESET',RECOVER_EMAIL:'RECOVER_EMAIL',REVERT_SECOND_FACTOR_ADDITION:'REVERT_SECOND_FACTOR_ADDITION',VERIFY_AND_CHANGE_EMAIL:'VERIFY_AND_CHANGE_EMAIL',VERIFY_EMAIL:'VERIFY_EMAIL'};function g(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const I=
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function(){return{"admin-restricted-operation":'This operation is restricted to administrators only.',"argument-error":'',"app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":'Cordova framework is not ready.',"cors-unsupported":'This browser is not supported.',"credential-already-in-use":'This credential is already associated with a different user account.',"custom-token-mismatch":'The custom token corresponds to a different audience.',"requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":'Multi-factor users must always have a verified email.',"email-already-in-use":'The email address is already in use by another account.',"emulator-config-failed":"Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling \"connectAuthEmulator()\" sooner.","expired-action-code":'The action code has expired.',"cancelled-popup-request":'This operation has been cancelled due to another conflicting popup being opened.',"internal-error":'An internal AuthError has occurred.',"invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":'The mobile app identifier is not registered for the current project.',"invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":'An internal AuthError has occurred.',"invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":'The continue URL provided in the request is invalid.',"invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":'The custom token format is incorrect. Please check the documentation.',"invalid-dynamic-link-domain":'The provided dynamic link domain is not configured or authorized for the current project.',"invalid-email":'The email address is badly formatted.',"invalid-emulator-scheme":'Emulator URL must start with a valid scheme (http:// or https://).',"invalid-api-key":'Your API key is invalid, please check you have copied it correctly.',"invalid-cert-hash":'The SHA-1 certificate hash provided is invalid.',"invalid-credential":'The supplied auth credential is incorrect, malformed or has expired.',"invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":'The request does not contain a valid proof of first factor successful sign-in.',"invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":'The password is invalid or the user does not have a password.',"invalid-persistence-type":'The specified persistence type is invalid. It can only be local, session or none.',"invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":'The specified provider ID is invalid.',"invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":'The verification ID used to create the phone auth credential is invalid.',"invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":'Login blocked by user-provided method: {$originalMessage}',"missing-android-pkg-name":'An Android Package Name must be provided if the Android App is required to be installed.',"auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":'The phone auth credential was created with an empty SMS verification code.',"missing-continue-uri":'A continue URL must be provided in the request.',"missing-iframe-start":'An internal AuthError has occurred.',"missing-ios-bundle-id":'An iOS Bundle ID must be provided if an App Store ID is provided.',"missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":'A non-empty password must be provided',"missing-multi-factor-info":'No second factor identifier is provided.',"missing-multi-factor-session":'The request is missing proof of first factor successful sign-in.',"missing-phone-number":'To send verification codes, provide a phone number for the recipient.',"missing-verification-id":'The phone auth credential was created with an empty verification ID.',"app-deleted":'This instance of FirebaseApp has been deleted.',"multi-factor-info-not-found":'The user does not have a second factor matching the identifier provided.',"multi-factor-auth-required":'Proof of ownership of a second factor is required to complete sign-in.',"account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":'A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.',"no-auth-event":'An internal AuthError has occurred.',"no-such-provider":'User was not linked to an account with the given provider.',"null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":"This operation is not supported in the environment this application is running on. \"location.protocol\" must be http, https or chrome-extension and web storage must be enabled.","popup-blocked":'Unable to establish a connection with the popup. It may have been blocked by the browser.',"popup-closed-by-user":'The popup has been closed by the user before finalizing the operation.',"provider-already-linked":'User can only be linked to one identity for the given provider.',"quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":'The redirect operation has been cancelled by the user before finalizing.',"redirect-operation-pending":'A redirect sign-in operation is already pending.',"rejected-credential":'The request contains malformed or mismatching credentials.',"second-factor-already-in-use":'The second factor is already enrolled on this account.',"maximum-second-factor-count-exceeded":'The maximum allowed number of second factors on a user has been exceeded.',"tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:'The operation has timed out.',"user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":'Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.',"unsupported-persistence-type":'The current environment does not support the specified persistence type.',"unsupported-tenant-operation":'This operation is not supported in a multi-tenant context.',"unverified-email":'The operation requires a verified email.',"user-cancelled":'The user did not grant your application the permissions it requested.',"user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":'The user account has been disabled by an administrator.',"user-mismatch":'The supplied credentials do not correspond to the previously signed in user.',"user-signed-out":'',"weak-password":'The password must be 6 characters long or more.',"web-storage-unsupported":'This browser is not supported or 3rd party cookies and data may be disabled.',"already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":'The reCAPTCHA token is missing when sending request to the backend.',"invalid-recaptcha-token":'The reCAPTCHA token is invalid when sending request to the backend.',"invalid-recaptcha-action":'The reCAPTCHA action is invalid when sending request to the backend.',"recaptcha-not-enabled":'reCAPTCHA Enterprise integration is not enabled for this project.',"missing-client-type":'The reCAPTCHA client type is missing when sending request to the backend.',"missing-recaptcha-version":'The reCAPTCHA version is missing when sending request to the backend.',"invalid-req-type":'Invalid request parameters.',"invalid-recaptcha-version":'The reCAPTCHA version is invalid when sending request to the backend.',"unsupported-password-policy-schema-version":'The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.',"password-does-not-meet-requirements":'The password does not meet the requirements.',"invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}},_=g,y=new c.ErrorFactory('auth','Firebase',{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}),v={ADMIN_ONLY_OPERATION:'auth/admin-restricted-operation',ARGUMENT_ERROR:'auth/argument-error',APP_NOT_AUTHORIZED:'auth/app-not-authorized',APP_NOT_INSTALLED:'auth/app-not-installed',CAPTCHA_CHECK_FAILED:'auth/captcha-check-failed',CODE_EXPIRED:'auth/code-expired',CORDOVA_NOT_READY:'auth/cordova-not-ready',CORS_UNSUPPORTED:'auth/cors-unsupported',CREDENTIAL_ALREADY_IN_USE:'auth/credential-already-in-use',CREDENTIAL_MISMATCH:'auth/custom-token-mismatch',CREDENTIAL_TOO_OLD_LOGIN_AGAIN:'auth/requires-recent-login',DEPENDENT_SDK_INIT_BEFORE_AUTH:'auth/dependent-sdk-initialized-before-auth',DYNAMIC_LINK_NOT_ACTIVATED:'auth/dynamic-link-not-activated',EMAIL_CHANGE_NEEDS_VERIFICATION:'auth/email-change-needs-verification',EMAIL_EXISTS:'auth/email-already-in-use',EMULATOR_CONFIG_FAILED:'auth/emulator-config-failed',EXPIRED_OOB_CODE:'auth/expired-action-code',EXPIRED_POPUP_REQUEST:'auth/cancelled-popup-request',INTERNAL_ERROR:'auth/internal-error',INVALID_API_KEY:'auth/invalid-api-key',INVALID_APP_CREDENTIAL:'auth/invalid-app-credential',INVALID_APP_ID:'auth/invalid-app-id',INVALID_AUTH:'auth/invalid-user-token',INVALID_AUTH_EVENT:'auth/invalid-auth-event',INVALID_CERT_HASH:'auth/invalid-cert-hash',INVALID_CODE:'auth/invalid-verification-code',INVALID_CONTINUE_URI:'auth/invalid-continue-uri',INVALID_CORDOVA_CONFIGURATION:'auth/invalid-cordova-configuration',INVALID_CUSTOM_TOKEN:'auth/invalid-custom-token',INVALID_DYNAMIC_LINK_DOMAIN:'auth/invalid-dynamic-link-domain',INVALID_EMAIL:'auth/invalid-email',INVALID_EMULATOR_SCHEME:'auth/invalid-emulator-scheme',INVALID_IDP_RESPONSE:'auth/invalid-credential',INVALID_LOGIN_CREDENTIALS:'auth/invalid-credential',INVALID_MESSAGE_PAYLOAD:'auth/invalid-message-payload',INVALID_MFA_SESSION:'auth/invalid-multi-factor-session',INVALID_OAUTH_CLIENT_ID:'auth/invalid-oauth-client-id',INVALID_OAUTH_PROVIDER:'auth/invalid-oauth-provider',INVALID_OOB_CODE:'auth/invalid-action-code',INVALID_ORIGIN:'auth/unauthorized-domain',INVALID_PASSWORD:'auth/wrong-password',INVALID_PERSISTENCE:'auth/invalid-persistence-type',INVALID_PHONE_NUMBER:'auth/invalid-phone-number',INVALID_PROVIDER_ID:'auth/invalid-provider-id',INVALID_RECIPIENT_EMAIL:'auth/invalid-recipient-email',INVALID_SENDER:'auth/invalid-sender',INVALID_SESSION_INFO:'auth/invalid-verification-id',INVALID_TENANT_ID:'auth/invalid-tenant-id',MFA_INFO_NOT_FOUND:'auth/multi-factor-info-not-found',MFA_REQUIRED:'auth/multi-factor-auth-required',MISSING_ANDROID_PACKAGE_NAME:'auth/missing-android-pkg-name',MISSING_APP_CREDENTIAL:'auth/missing-app-credential',MISSING_AUTH_DOMAIN:'auth/auth-domain-config-required',MISSING_CODE:'auth/missing-verification-code',MISSING_CONTINUE_URI:'auth/missing-continue-uri',MISSING_IFRAME_START:'auth/missing-iframe-start',MISSING_IOS_BUNDLE_ID:'auth/missing-ios-bundle-id',MISSING_OR_INVALID_NONCE:'auth/missing-or-invalid-nonce',MISSING_MFA_INFO:'auth/missing-multi-factor-info',MISSING_MFA_SESSION:'auth/missing-multi-factor-session',MISSING_PHONE_NUMBER:'auth/missing-phone-number',MISSING_PASSWORD:'auth/missing-password',MISSING_SESSION_INFO:'auth/missing-verification-id',MODULE_DESTROYED:'auth/app-deleted',NEED_CONFIRMATION:'auth/account-exists-with-different-credential',NETWORK_REQUEST_FAILED:'auth/network-request-failed',NULL_USER:'auth/null-user',NO_AUTH_EVENT:'auth/no-auth-event',NO_SUCH_PROVIDER:'auth/no-such-provider',OPERATION_NOT_ALLOWED:'auth/operation-not-allowed',OPERATION_NOT_SUPPORTED:'auth/operation-not-supported-in-this-environment',POPUP_BLOCKED:'auth/popup-blocked',POPUP_CLOSED_BY_USER:'auth/popup-closed-by-user',PROVIDER_ALREADY_LINKED:'auth/provider-already-linked',QUOTA_EXCEEDED:'auth/quota-exceeded',REDIRECT_CANCELLED_BY_USER:'auth/redirect-cancelled-by-user',REDIRECT_OPERATION_PENDING:'auth/redirect-operation-pending',REJECTED_CREDENTIAL:'auth/rejected-credential',SECOND_FACTOR_ALREADY_ENROLLED:'auth/second-factor-already-in-use',SECOND_FACTOR_LIMIT_EXCEEDED:'auth/maximum-second-factor-count-exceeded',TENANT_ID_MISMATCH:'auth/tenant-id-mismatch',TIMEOUT:'auth/timeout',TOKEN_EXPIRED:'auth/user-token-expired',TOO_MANY_ATTEMPTS_TRY_LATER:'auth/too-many-requests',UNAUTHORIZED_DOMAIN:'auth/unauthorized-continue-uri',UNSUPPORTED_FIRST_FACTOR:'auth/unsupported-first-factor',UNSUPPORTED_PERSISTENCE:'auth/unsupported-persistence-type',UNSUPPORTED_TENANT_OPERATION:'auth/unsupported-tenant-operation',UNVERIFIED_EMAIL:'auth/unverified-email',USER_CANCELLED:'auth/user-cancelled',USER_DELETED:'auth/user-not-found',USER_DISABLED:'auth/user-disabled',USER_MISMATCH:'auth/user-mismatch',USER_SIGNED_OUT:'auth/user-signed-out',WEAK_PASSWORD:'auth/weak-password',WEB_STORAGE_UNSUPPORTED:'auth/web-storage-unsupported',ALREADY_INITIALIZED:'auth/already-initialized',RECAPTCHA_NOT_ENABLED:'auth/recaptcha-not-enabled',MISSING_RECAPTCHA_TOKEN:'auth/missing-recaptcha-token',INVALID_RECAPTCHA_TOKEN:'auth/invalid-recaptcha-token',INVALID_RECAPTCHA_ACTION:'auth/invalid-recaptcha-action',MISSING_CLIENT_TYPE:'auth/missing-client-type',MISSING_RECAPTCHA_VERSION:'auth/missing-recaptcha-version',INVALID_RECAPTCHA_VERSION:'auth/invalid-recaptcha-version',INVALID_REQ_TYPE:'auth/invalid-req-type',INVALID_HOSTING_LINK_DOMAIN:'auth/invalid-hosting-link-domain'},T=new u.Logger('@firebase/auth');function E(e,...t){T.logLevel<=u.LogLevel.WARN&&T.warn(`Auth (${a.SDK_VERSION}): ${e}`,...t)}function w(e,...t){T.logLevel<=u.LogLevel.ERROR&&T.error(`Auth (${a.SDK_VERSION}): ${e}`,...t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function b(e,...t){throw O(e,...t)}function P(e,...t){return O(e,...t)}function S(e,t,n){const r={..._(),[t]:n};return new c.ErrorFactory('auth','Firebase',r).create(t,{appName:e.name})}function A(e){return S(e,"operation-not-supported-in-this-environment",'Operations that alter the current user are not supported in conjunction with FirebaseServerApp')}function k(e,t,n){if(!(t instanceof n))throw n.name!==t.constructor.name&&b(e,"argument-error"),S(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function O(e,...t){if('string'!=typeof e){const n=t[0],r=[...t.slice(1)];return r[0]&&(r[0].appName=e.name),e._errorFactory.create(n,...r)}return y.create(e,...t)}function R(e,t,...n){if(!e)throw O(t,...n)}function N(e){const t="INTERNAL ASSERTION FAILED: "+e;throw w(t),new Error(t)}function C(e,t){e||N(t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function D(){return'undefined'!=typeof self&&self.location?.href||''}function L(){return'http:'===M()||'https:'===M()}function M(){return'undefined'!=typeof self&&self.location?.protocol||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function U(){if('undefined'==typeof navigator)return null;const e=navigator;return e.languages&&e.languages[0]||e.language||null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class j{constructor(e,t){this.shortDelay=e,this.longDelay=t,C(t>e,'Short delay should be less than long delay!'),this.isMobile=(0,c.isMobileCordova)()||(0,c.isReactNative)()}get(){return'undefined'!=typeof navigator&&navigator&&'onLine'in navigator&&'boolean'==typeof navigator.onLine&&(L()||(0,c.isBrowserExtension)()||'connection'in navigator)&&!navigator.onLine?Math.min(5e3,this.shortDelay):this.isMobile?this.longDelay:this.shortDelay}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function F(e,t){C(e.emulator,'Emulator should always be set here');const{url:n}=e.emulator;return t?`${n}${t.startsWith('/')?t.slice(1):t}`:n}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class V{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){return this.fetchImpl?this.fetchImpl:'undefined'!=typeof self&&'fetch'in self?self.fetch:'undefined'!=typeof globalThis&&globalThis.fetch?globalThis.fetch:'undefined'!=typeof fetch?fetch:void N('Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static headers(){return this.headersImpl?this.headersImpl:'undefined'!=typeof self&&'Headers'in self?self.Headers:'undefined'!=typeof globalThis&&globalThis.Headers?globalThis.Headers:'undefined'!=typeof Headers?Headers:void N('Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}static response(){return this.responseImpl?this.responseImpl:'undefined'!=typeof self&&'Response'in self?self.Response:'undefined'!=typeof globalThis&&globalThis.Response?globalThis.Response:'undefined'!=typeof Response?Response:void N('Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const x={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"},H=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],q=new j(3e4,6e4),W=new WeakMap;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function G(e){return e instanceof c.FirebaseError?W.get(e):void 0}function z(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function K(e,t,n,r,i={}){return B(e,i,async()=>{let i={},s={};r&&("GET"===t?s=r:i={body:JSON.stringify(r)});const o=(0,c.querystring)({...s,key:e.config.apiKey}).slice(1),a=await e._getAdditionalHeaders();a["Content-Type"]='application/json',e.languageCode&&(a["X-Firebase-Locale"]=e.languageCode);const u={method:t,headers:a,...i};return(0,c.isCloudflareWorker)()||(u.referrerPolicy='strict-origin-when-cross-origin'),e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(u.credentials='include'),V.fetch()(await J(e,e.config.apiHost,n,o),u)})}async function B(e,t,n){e._canInitEmulator=!1;const r={...x,...t};try{const t=new Q(e),i=await Promise.race([n(),t.promise]);t.clearNetworkTimeout();const s=await i.json();if('needConfirmation'in s)throw X(e,"account-exists-with-different-credential",s);if(i.ok&&!('errorMessage'in s))return s;{const t=i.ok?s.errorMessage:s.error.message,[n,o]=t.split(' : ');let a;if("FEDERATED_USER_ID_ALREADY_LINKED"===n)a=X(e,"credential-already-in-use",s);else if("EMAIL_EXISTS"===n)a=X(e,"email-already-in-use",s);else if("USER_DISABLED"===n)a=X(e,"user-disabled",s);else{const t=r[n]||n.toLowerCase().replace(/[_\s]+/g,'-');a=o?S(e,t,o):P(e,t)}throw i.ok||W.set(a,i.status),a}}catch(t){if(t instanceof c.FirebaseError)throw t;b(e,"network-request-failed",{message:String(t)})}}async function $(e,t,n,r,i={}){const s=await K(e,t,n,r,i);return'mfaPendingCredential'in s&&b(e,"multi-factor-auth-required",{_serverResponse:s}),s}async function J(e,t,n,r){const i=`${t}${n}?${r}`,s=e,o=s.config.emulator?F(e.config,i):`${e.config.apiScheme}://${i}`;if(H.includes(n)&&(await s._persistenceManagerAvailable,"COOKIE"===s._getPersistenceType())){return s._getPersistence()._getFinalTarget(o).toString()}return o}function Y(e){switch(e){case'ENFORCE':return"ENFORCE";case'AUDIT':return"AUDIT";case'OFF':return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Q{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((e,t)=>{this.timer=setTimeout(()=>t(P(this.auth,"network-request-failed")),q.get())})}}function X(e,t,n){const r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=P(e,t,r);return i.customData._tokenResponse=n,i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Z(e){return void 0!==e&&void 0!==e.getResponse}function ee(e){return void 0!==e&&void 0!==e.enterprise}class te{constructor(e){if(this.siteKey='',this.recaptchaEnforcementState=[],void 0===e.recaptchaKey)throw new Error('recaptchaKey undefined');this.siteKey=e.recaptchaKey.split('/')[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||0===this.recaptchaEnforcementState.length)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Y(t.enforcementState);return null}isProviderEnabled(e){return"ENFORCE"===this.getProviderEnforcementState(e)||"AUDIT"===this.getProviderEnforcementState(e)}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ne(e){return(await K(e,"GET","/v1/recaptchaParams")).recaptchaSiteKey||''}async function re(e,t){return K(e,"GET","/v2/recaptchaConfig",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function ie(e,t){return K(e,"POST","/v1/accounts:delete",t)}async function se(e,t){return K(e,"POST","/v1/accounts:update",t)}async function oe(e,t){return K(e,"POST","/v1/accounts:lookup",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ae(e){if(e)try{const t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch(e){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ce(e,t=!1){return(0,c.getModularInstance)(e).getIdToken(t)}async function ue(e,t=!1){const n=(0,c.getModularInstance)(e),r=await n.getIdToken(t),i=de(r);R(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s='object'==typeof i.firebase?i.firebase:void 0,o=s?.sign_in_provider;return{claims:i,token:r,authTime:ae(le(i.auth_time)),issuedAtTime:ae(le(i.iat)),expirationTime:ae(le(i.exp)),signInProvider:o||null,signInSecondFactor:s?.sign_in_second_factor||null}}function le(e){return 1e3*Number(e)}function de(e){const[t,n,r]=e.split('.');if(void 0===t||void 0===n||void 0===r)return w('JWT malformed, contained fewer than 3 sections'),null;try{const e=(0,c.base64Decode)(n);return e?JSON.parse(e):(w('Failed to decode base64 JWT payload'),null)}catch(e){return w('Caught error parsing JWT payload as JSON',e?.toString()),null}}function he(e){const t=de(e);return R(t,"internal-error"),R(void 0!==t.exp,"internal-error"),R(void 0!==t.iat,"internal-error"),Number(t.exp)-Number(t.iat)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function pe(e,t,n=!1){if(n)return t;try{return await t}catch(t){throw fe(t)&&e.auth.currentUser===e&&await e.auth.signOut(),t}}function fe(e){return e instanceof c.FirebaseError&&("auth/user-disabled"===e.code||"auth/user-token-expired"===e.code)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class me{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,null!==this.timerId&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const e=this.errorBackoff;return this.errorBackoff=Math.min(2*this.errorBackoff,96e4),e}{this.errorBackoff=3e4;const e=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,e)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;null!==this.timerId&&(clearTimeout(this.timerId),this.timerId=null);const n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(fe(e))return!1;const t=e?.code;if("auth/network-request-failed"===t||"auth/too-many-requests"===t||"auth/quota-exceeded"===t||'auth/try-again-later'===t)return!0;const n=G(e);return void 0!==n&&(429===n||n>=500&&n<600)}async iteration(e){if(this.isRunning&&e===this.runId){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;return void(this.isRetryableError(t)?this.schedule(e,!0):this._stop())}this.schedule(e)}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ge{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=ae(this.lastLoginAt),this.creationTime=ae(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ie(e){const t=e.auth,n=await e.getIdToken(),r=await pe(e,oe(t,{idToken:n}));R(r?.users.length,t,"internal-error");const i=r.users[0];e._notifyReloadListener(i);const s=i.providerUserInfo?.length?ve(i.providerUserInfo):[],o=ye(e.providerData,s),a=e.isAnonymous,c=!(e.email&&i.passwordHash||o?.length),u=!!a&&c,l={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new ge(i.createdAt,i.lastLoginAt),isAnonymous:u};Object.assign(e,l)}async function _e(e){const t=(0,c.getModularInstance)(e);await Ie(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function ye(e,t){return[...e.filter(e=>!t.some(t=>t.providerId===e.providerId)),...t]}function ve(e){return e.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||'',displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Te(e,t){const n=await B(e,{},async()=>{const n=(0,c.querystring)({grant_type:'refresh_token',refresh_token:t}).slice(1),{tokenApiHost:r,apiKey:i}=e.config,s=await J(e,r,"/v1/token",`key=${i}`),o=await e._getAdditionalHeaders();o["Content-Type"]='application/x-www-form-urlencoded';const a={method:"POST",headers:o,body:n};return e.emulatorConfig&&(0,c.isCloudWorkstation)(e.emulatorConfig.host)&&(a.credentials='include'),V.fetch()(s,a)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Ee(e,t){return K(e,"POST","/v2/accounts:revokeToken",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class we{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){R(e.idToken,"internal-error"),R(void 0!==e.idToken,"internal-error"),R(void 0!==e.refreshToken,"internal-error");const t='expiresIn'in e&&void 0!==e.expiresIn?Number(e.expiresIn):he(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){R(0!==e.length,"internal-error");const t=he(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return t||!this.accessToken||this.isExpired?(R(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null):this.accessToken}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:r,expiresIn:i}=await Te(e,t);this.updateTokensAndExpiration(n,r,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+1e3*n}static fromJSON(e,t){const{refreshToken:n,accessToken:r,expirationTime:i}=t,s=new we;return n&&(R('string'==typeof n,"internal-error",{appName:e}),s.refreshToken=n),r&&(R('string'==typeof r,"internal-error",{appName:e}),s.accessToken=r),i&&(R('number'==typeof i,"internal-error",{appName:e}),s.expirationTime=i),s}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new we,this.toJSON())}_performRefresh(){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function be(e,t){R('string'==typeof e||void 0===e,"internal-error",{appName:t})}class Pe{constructor({uid:e,auth:t,stsTokenManager:n,...r}){this.providerId="firebase",this.proactiveRefresh=new me(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new ge(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){const t=await pe(this,this.stsTokenManager.getToken(this.auth,e));if(R(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(e){E(`Failed to persist refreshed token: ${e}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return ue(this,e)}reload(){return _e(this)}_assign(e){this!==e&&(R(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(e=>({...e})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new Pe({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){R(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await Ie(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if((0,a._isFirebaseServerApp)(this.auth.app))return Promise.reject(A(this.auth));const e=await this.getIdToken();return await pe(this,ie(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||''}static _fromJSON(e,t){const n=t.displayName??void 0,r=t.email??void 0,i=t.phoneNumber??void 0,s=t.photoURL??void 0,o=t.tenantId??void 0,a=t._redirectEventId??void 0,c=t.createdAt??void 0,u=t.lastLoginAt??void 0,{uid:l,emailVerified:d,isAnonymous:h,providerData:p,stsTokenManager:f}=t;R(l&&f,e,"internal-error");const m=we.fromJSON(this.name,f);R('string'==typeof l,e,"internal-error"),be(n,e.name),be(r,e.name),R('boolean'==typeof d,e,"internal-error"),R('boolean'==typeof h,e,"internal-error"),be(i,e.name),be(s,e.name),be(o,e.name),be(a,e.name),be(c,e.name),be(u,e.name);const g=new Pe({uid:l,auth:e,email:r,emailVerified:d,displayName:n,isAnonymous:h,photoURL:s,phoneNumber:i,tenantId:o,stsTokenManager:m,createdAt:c,lastLoginAt:u});return p&&Array.isArray(p)&&(g.providerData=p.map(e=>({...e}))),a&&(g._redirectEventId=a),g}static async _fromIdTokenResponse(e,t,n=!1){const r=new we;r.updateFromServerResponse(t);const i=new Pe({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:n});return await Ie(i),i}static async _fromGetAccountInfoResponse(e,t,n){const r=t.users[0];R(void 0!==r.localId,"internal-error");const i=void 0!==r.providerUserInfo?ve(r.providerUserInfo):[],s=!(r.email&&r.passwordHash||i?.length),o=new we;o.updateFromIdToken(n);const a=new Pe({uid:r.localId,auth:e,stsTokenManager:o,isAnonymous:s}),c={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new ge(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash||i?.length)};return Object.assign(a,c),a}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Se=new Map;function Ae(e){C(e instanceof Function,'Expected a class definition');let t=Se.get(e);return t?(C(t instanceof e,'Instance stored in cache mismatched with class'),t):(t=new e,Se.set(e,t),t)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ke{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return void 0===t?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}ke.type='NONE';const Oe=ke;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Re(e,t,n){return`firebase:${e}:${t}:${n}`}class Ne{constructor(e,t,n,r=null){this.persistence=e,this.auth=t,this.userKey=n;const{config:i,name:s}=this.auth;this.fullUserKey=Re(this.userKey,i.apiKey,s),this.fullPersistenceKey=Re("persistence",i.apiKey,s),this.initialUser=r,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),t=>'object'==typeof t&&null!==t&&t.uid===e.uid);if(t.persisted)return{persisted:!0};const n=t.existingValue??null;if(!n||'object'!=typeof n)return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Pe._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if('string'==typeof e){const t=await oe(this.auth,{idToken:e}).catch(()=>{});return t?Pe._fromGetAccountInfoResponse(this.auth,t,e):null}return Pe._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();return await this.removeCurrentUser(),this.persistence=e,t?this.setCurrentUser(t):void 0}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new Ne(Ae(Oe),e,n);const r=Re(n,e.config.apiKey,e.name);let i=null,s=null;const o=new Set;for(const n of t){let t=null;try{t=await n._get(r)}catch{o.add(n);continue}if(t)try{let r;if('string'==typeof t){const n=await oe(e,{idToken:t}).catch(()=>{});if(!n)break;r=await Pe._fromGetAccountInfoResponse(e,n,t)}else r=Pe._fromJSON(e,t);i=r,s=n;break}catch{}}const a=new Set,c=(await Promise.all(t.map(async e=>{try{if(e._probeAvailability){const{available:t,timedOut:n}=await e._probeAvailability();return t?e:void(n&&(o.add(e),a.add(e)))}if(await e._isAvailable())return e}catch{return}}))).filter(e=>e);let u=c[0]||Ae(Oe),l=null;s&&i&&(s!==u&&(l=i),u=s);const d=a.has(u)?i:null,h=c.filter(e=>e._shouldAllowMigration);return u._shouldAllowMigration&&(h.length||a.has(u))?(a.has(u)||(u=h[0],l&&await u._set(r,l.toJSON())),await Promise.all(t.map(async e=>{if(e!==u&&!o.has(e))try{await e._remove(r)}catch{}})),new Ne(u,e,n,d)):new Ne(u,e,n,d)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ce(e){const t=e.toLowerCase();if(t.includes('opera/')||t.includes('opr/')||t.includes('opios/'))return"Opera";if(Ue(t))return"IEMobile";if(t.includes('msie')||t.includes('trident/'))return"IE";if(t.includes('edge/'))return"Edge";if(De(t))return"Firefox";if(t.includes('silk/'))return"Silk";if(Fe(t))return"Blackberry";if(Ve(t))return"Webos";if(Le(t))return"Safari";if((t.includes('chrome/')||Me(t))&&!t.includes('edge/'))return"Chrome";if(je(t))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=e.match(t);if(2===n?.length)return n[1]}return"Other"}function De(e=(0,c.getUA)()){return/firefox\//i.test(e)}function Le(e=(0,c.getUA)()){const t=e.toLowerCase();return t.includes('safari/')&&!t.includes('chrome/')&&!t.includes('crios/')&&!t.includes('android')}function Me(e=(0,c.getUA)()){return/crios\//i.test(e)}function Ue(e=(0,c.getUA)()){return/iemobile/i.test(e)}function je(e=(0,c.getUA)()){return/android/i.test(e)}function Fe(e=(0,c.getUA)()){return/blackberry/i.test(e)}function Ve(e=(0,c.getUA)()){return/webos/i.test(e)}function xe(e=(0,c.getUA)()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function He(e=(0,c.getUA)()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(e)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(e)}function qe(e=(0,c.getUA)()){return xe(e)&&!!window.navigator?.standalone}function We(e=(0,c.getUA)()){return xe(e)||je(e)||Ve(e)||Fe(e)||/windows phone/i.test(e)||Ue(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ge(e,t=[]){let n;switch(e){case"Browser":n=Ce((0,c.getUA)());break;case"Worker":n=`${Ce((0,c.getUA)())}-${e}`;break;default:n=e}const r=t.length?t.join(','):'FirebaseCore-web';return`${n}/JsCore/${a.SDK_VERSION}/${r}`}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ze{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=t=>new Promise((n,r)=>{try{n(e(t))}catch(e){r(e)}});n.onAbort=t,this.queue.push(n);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(e){t.reverse();for(const e of t)try{e()}catch(e){}throw this.auth._errorFactory.create("login-blocked",{originalMessage:e?.message})}}}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ke(e,t={}){return K(e,"GET","/v2/passwordPolicy",z(e,t))}
/**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Be{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??6,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),void 0!==t.containsLowercaseCharacter&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),void 0!==t.containsUppercaseCharacter&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),void 0!==t.containsNumericCharacter&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),void 0!==t.containsNonAlphanumericCharacter&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,'ENFORCEMENT_STATE_UNSPECIFIED'===this.enforcementState&&(this.enforcementState='OFF'),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join('')??'',this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){let n;this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);for(let r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>='a'&&n<='z',n>='A'&&n<='Z',n>='0'&&n<='9',this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $e{constructor(e,t,n,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ye(this),this.idTokenSubscription=new Ye(this),this.beforeStateQueue=new ze(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=y,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(e=>this._resolvePersistenceManagerAvailable=e)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Ae(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await Ne.create(this,e)}catch(e){E(`Failed to initialize persistence: ${e}`),this.persistenceManager=await Ne.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch(e){}try{await this.initializeCurrentUser(t)}catch(e){E(`Failed to initialize current user: ${e}`)}this.lastNotifiedUid=this.currentUser?.uid||null,this._deleted||(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&(this.currentUser||t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const n=this._currentUser.stsTokenManager.accessToken;return this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired?void(n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners()):void(e=this._currentUser)}t&&R(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await oe(this,{idToken:e}),n=await Pe._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(e){console.warn('FirebaseServerApp could not login user with provided authIdToken: ',e),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app)){const e=this.app.settings.authIdToken;return e?new Promise(t=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(e).then(t,t))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null;let r=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const t=this.redirectUser?._redirectEventId,n=r?._redirectEventId,s=await this.tryRedirectSignIn(e);t&&t!==n||!s?.user||(r=s.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(e){r=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(e))}return r?this.reloadAndSetCurrentUserOrClear(r,r===t?n:null):this.directlySetCurrentUser(null)}return R(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r,!1,r===t):this.reloadAndSetCurrentUserOrClear(r,r===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch(e){await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await Ie(e)}catch(e){if(fe(e))return this.directlySetCurrentUser(null)}const n=null!==t,r=n&&JSON.stringify(e.toJSON())===t;return!n||r?this.directlySetCurrentUser(e,!1,r):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=U()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if((0,a._isFirebaseServerApp)(this.app))return Promise.reject(A(this));const t=e?(0,c.getModularInstance)(e):null;return t&&R(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&R(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(A(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return(0,a._isFirebaseServerApp)(this.app)?Promise.reject(A(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Ae(e))})}_getRecaptchaConfig(){return null==this.tenantId?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return null===this.tenantId?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Ke(this),t=new Be(e);null===this.tenantId?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new c.ErrorFactory('auth','Firebase',e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t={providerId:'apple.com',tokenType:"ACCESS_TOKEN",token:e,idToken:await this.currentUser.getIdToken()};null!=this.tenantId&&(t.tenantId=this.tenantId),await Ee(this,t)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return null===e?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Ae(e)||this._popupRedirectResolver;R(t,this,"argument-error"),this.redirectPersistenceManager=await Ne.create(this,[Ae(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted)return;if(!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(e){const t=S(this,"internal-error",`An internal AuthError has occurred: ${e?.message||String(e)}`);throw t.customData={originalError:e},t}if(!this._deleted&&e===this.currentUser&&!t.persisted){const e=t.storedUser??null;e&&R(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(e,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,r){if(this._deleted)return()=>{};const i='function'==typeof t?t:t.next.bind(t);let s=!1;const o=this._isInitialized?Promise.resolve():this._initializationPromise;if(R(o,this,"internal-error"),o.then(()=>{s||i(this.currentUser)}).catch(e=>{if(!s)if('function'!=typeof t&&t.error)t.error(e);else{if(!n)throw e;n(e)}}),'function'==typeof t){const i=e.addObserver(t,n,r);return()=>{s=!0,i()}}{const n=e.addObserver(t);return()=>{s=!0,n()}}}async directlySetCurrentUser(e,t=!1,n=!1){const r=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if(t&&!n||r(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(e){const t=S(this,"internal-error",`An internal AuthError has occurred: ${e?.message||String(e)}`);throw t.customData={originalError:e},t}if(t&&!n){if(this._deleted)return void(this.currentUser&&this._currentUser._stopProactiveRefresh());r()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return R(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){e&&!this.frameworks.includes(e)&&(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ge(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await(this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if((0,a._isFirebaseServerApp)(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await(this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken());return e?.error&&E(`Error while retrieving App Check token: ${e.error}`),e?.token}}function Je(e){return(0,c.getModularInstance)(e)}class Ye{constructor(e){this.auth=e,this.observer=null,this.addObserver=(0,c.createSubscribe)(e=>this.observer=e)}get next(){return R(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */let Qe={async loadJS(){throw new Error('Unable to load external scripts')},recaptchaV2Script:'',recaptchaEnterpriseScript:'',gapiScript:''};function Xe(e){return Qe.loadJS(e)}function Ze(e){return`__${e}${Math.floor(1e6*Math.random())}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const et=1e12;class tt{constructor(e){this.auth=e,this.counter=et,this._widgets=new Map}render(e,t){const n=this.counter;return this._widgets.set(n,new it(e,this.auth.name,t||{})),this.counter++,n}reset(e){const t=e||et;this._widgets.get(t)?.delete(),this._widgets.delete(t)}getResponse(e){const t=e||et;return this._widgets.get(t)?.getResponse()||''}async execute(e){const t=e||et;return this._widgets.get(t)?.execute(),''}}class nt{constructor(){this.enterprise=new rt}ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class rt{ready(e){e()}execute(e,t){return Promise.resolve('token')}render(e,t){return''}}class it{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const r='string'==typeof e?document.getElementById(e):e;R(r,"argument-error",{appName:t}),this.container=r,this.isVisible='invisible'!==this.params.size,this.isVisible?this.execute():this.container.addEventListener('click',this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener('click',this.clickHandler)}execute(){this.checkIfDeleted(),this.timerId||(this.timerId=window.setTimeout(()=>{this.responseToken=st(50);const{callback:e,'expired-callback':t}=this.params;if(e)try{e(this.responseToken)}catch(e){}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch(e){}this.isVisible&&this.execute()},6e4)},500))}checkIfDeleted(){if(this.deleted)throw new Error('reCAPTCHA mock was already deleted!')}}function st(e){const t=[],n='1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';for(let r=0;r<e;r++)t.push(n.charAt(Math.floor(62*Math.random())));return t.join('')}
/**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ot='NO_RECAPTCHA',at='onFirebaseAuthREInstanceReady';class ct{constructor(e){this.type="recaptcha-enterprise",this.auth=Je(e)}async verify(e="verify",t=!1){async function n(e){if(!t){if(null==e.tenantId&&null!=e._agentRecaptchaConfig)return e._agentRecaptchaConfig.siteKey;if(null!=e.tenantId&&void 0!==e._tenantRecaptchaConfigs[e.tenantId])return e._tenantRecaptchaConfigs[e.tenantId].siteKey}return new Promise(async(t,n)=>{re(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(r=>{if(void 0!==r.recaptchaKey){const n=new te(r);return null==e.tenantId?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,t(n.siteKey)}n(new Error('recaptcha Enterprise site key undefined'))}).catch(e=>{n(e)})})}function r(t,n,r){const i=window.grecaptcha;ee(i)?i.enterprise.ready(()=>{i.enterprise.execute(t,{action:e}).then(e=>{n(e)}).catch(()=>{n(ot)})}):r(Error('No reCAPTCHA enterprise script loaded.'))}if(this.auth.settings.appVerificationDisabledForTesting){return(new nt).execute('siteKey',{action:'verify'})}return new Promise((e,i)=>{n(this.auth).then(async n=>{if(!t&&ee(window.grecaptcha)&&ct.scriptInjectionDeferred)await ct.scriptInjectionDeferred.promise,r(n,e,i);else{if('undefined'==typeof window)return void i(new Error('RecaptchaVerifier is only supported in browser'));let t=Qe.recaptchaEnterpriseScript;0!==t.length&&(t+=n+`&onload=${at}`),ct.scriptInjectionDeferred=new c.Deferred,window[at]=()=>{ct.scriptInjectionDeferred?.resolve()},Xe(t).then(()=>ct.scriptInjectionDeferred?.promise).then(()=>{r(n,e,i)}).catch(e=>{i(e)})}}).catch(e=>{i(e)})})}}async function ut(e,t,n,r=!1,i=!1){const s=new ct(e);let o;if(i)o=ot;else try{o=await s.verify(n)}catch(e){o=await s.verify(n,!0)}const a={...t};if("mfaSmsEnrollment"===n||"mfaSmsSignIn"===n){if('phoneEnrollmentInfo'in a){const e=a.phoneEnrollmentInfo.phoneNumber,t=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:t,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if('phoneSignInInfo'in a){const e=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:e,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function lt(e,t,n,r,i){if("EMAIL_PASSWORD_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await ut(e,t,n,"getOobCode"===n);return r(e,i)}return r(e,t).catch(async i=>{if("auth/missing-recaptcha-token"===i.code){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const i=await ut(e,t,n,"getOobCode"===n);return r(e,i)}return Promise.reject(i)})}if("PHONE_PROVIDER"===i){if(e._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){const i=await ut(e,t,n);return r(e,i).catch(async i=>{if("AUDIT"===e._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")&&("auth/missing-recaptcha-token"===i.code||"auth/invalid-app-credential"===i.code)){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const i=await ut(e,t,n,!1,!0);return r(e,i)}return Promise.reject(i)})}{const i=await ut(e,t,n,!1,!0);return r(e,i)}}return Promise.reject(i+' provider is not supported.')}async function dt(e){const t=Je(e),n=await re(t,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new te(n);if(null==t.tenantId?t._agentRecaptchaConfig=r:t._tenantRecaptchaConfigs[t.tenantId]=r,r.isAnyProviderEnabled()){new ct(t).verify().catch(()=>{})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function ht(e,t){const n=(0,a._getProvider)(e,'auth');if(n.isInitialized()){const e=n.getImmediate(),r=n.getOptions();if((0,c.deepEqual)(r,t??{}))return e;b(e,"already-initialized")}return n.initialize({options:t})}function pt(e,t){const n=t?.persistence||[],r=(Array.isArray(n)?n:[n]).map(Ae);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,t?.popupRedirectResolver)}function ft(e,t,n){const r=Je(e);R(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");const i=!!n?.disableWarnings,s=mt(t),{host:o,port:a}=gt(t),u=null===a?'':`:${a}`,l={url:`${s}//${o}${u}/`},d=Object.freeze({host:o,port:a,protocol:s.replace(':',''),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator)return R(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),void R((0,c.deepEqual)(l,r.config.emulator)&&(0,c.deepEqual)(d,r.emulatorConfig),r,"emulator-config-failed");r.config.emulator=l,r.emulatorConfig=d,r.settings.appVerificationDisabledForTesting=!0,(0,c.isCloudWorkstation)(o)?(0,c.pingServer)(`${s}//${o}${u}`):i||_t()}function mt(e){const t=e.indexOf(':');return t<0?'':e.substr(0,t+1)}function gt(e){const t=mt(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:'',port:null};const r=n[2].split('@').pop()||'',i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const e=i[1];return{host:e,port:It(r.substr(e.length+1))}}{const[e,t]=r.split(':');return{host:e,port:It(t)}}}function It(e){if(!e)return null;const t=Number(e);return isNaN(t)?null:t}function _t(){function e(){const e=document.createElement('p'),t=e.style;e.innerText='Running in emulator mode. Do not use with production credentials.',t.position='fixed',t.width='100%',t.backgroundColor='#ffffff',t.border='.1em solid #000000',t.color='#b50000',t.bottom='0px',t.left='0px',t.margin='0px',t.zIndex='10000',t.textAlign='center',e.classList.add('firebase-emulator-warning'),document.body.appendChild(e)}'undefined'!=typeof console&&'function'==typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),'undefined'!=typeof window&&'undefined'!=typeof document&&('loading'===document.readyState?window.addEventListener('DOMContentLoaded',e):e())}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */ct.scriptInjectionDeferred=null;class yt{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return N('not implemented')}_getIdTokenResponse(e){return N('not implemented')}_linkToIdToken(e,t){return N('not implemented')}_getReauthenticationResolver(e){return N('not implemented')}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function vt(e,t){return K(e,"POST","/v1/accounts:resetPassword",z(e,t))}async function Tt(e,t){return K(e,"POST","/v1/accounts:update",t)}async function Et(e,t){return K(e,"POST","/v1/accounts:signUp",t)}async function wt(e,t){return K(e,"POST","/v1/accounts:update",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function bt(e,t){return $(e,"POST","/v1/accounts:signInWithPassword",z(e,t))}async function Pt(e,t){return K(e,"POST","/v1/accounts:sendOobCode",z(e,t))}async function St(e,t){return Pt(e,t)}async function At(e,t){return Pt(e,t)}async function kt(e,t){return Pt(e,t)}async function Ot(e,t){return Pt(e,t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Rt(e,t){return $(e,"POST","/v1/accounts:signInWithEmailLink",z(e,t))}async function Nt(e,t){return $(e,"POST","/v1/accounts:signInWithEmailLink",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Ct extends yt{constructor(e,t,n,r=null){super("password",n),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Ct(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new Ct(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e;if(t?.email&&t?.password){if("password"===t.signInMethod)return this._fromEmailAndPassword(t.email,t.password);if("emailLink"===t.signInMethod)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":return lt(e,{returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signInWithPassword",bt,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Rt(e,{email:this._email,oobCode:this._password});default:b(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":return lt(e,{idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Et,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Nt(e,{idToken:t,email:this._email,oobCode:this._password});default:b(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Dt(e,t){return $(e,"POST","/v1/accounts:signInWithIdp",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Lt extends yt{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Lt(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):b("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,...i}=t;if(!n||!r)return null;const s=new Lt(n,r);return s.idToken=i.idToken||void 0,s.accessToken=i.accessToken||void 0,s.secret=i.secret,s.nonce=i.nonce,s.pendingToken=i.pendingToken||null,s}_getIdTokenResponse(e){return Dt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Dt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Dt(e,t)}buildRequest(){const e={requestUri:"http://localhost",returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=(0,c.querystring)(t)}return e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Mt(e,t){return K(e,"POST","/v1/accounts:sendVerificationCode",z(e,t))}async function Ut(e,t){return $(e,"POST","/v1/accounts:signInWithPhoneNumber",z(e,t))}async function jt(e,t){const n=await $(e,"POST","/v1/accounts:signInWithPhoneNumber",z(e,t));if(n.temporaryProof)throw X(e,"account-exists-with-different-credential",n);return n}const Ft={USER_NOT_FOUND:"user-not-found"};async function Vt(e,t){return $(e,"POST","/v1/accounts:signInWithPhoneNumber",z(e,{...t,operation:'REAUTH'}),Ft)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class xt extends yt{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new xt({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new xt({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Ut(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return jt(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return Vt(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:r}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){'string'==typeof e&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}=e;return n||t||r||i?new xt({verificationId:t,verificationCode:n,phoneNumber:r,temporaryProof:i}):null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ht(e){switch(e){case'recoverEmail':return"RECOVER_EMAIL";case'resetPassword':return"PASSWORD_RESET";case'signIn':return"EMAIL_SIGNIN";case'verifyEmail':return"VERIFY_EMAIL";case'verifyAndChangeEmail':return"VERIFY_AND_CHANGE_EMAIL";case'revertSecondFactorAddition':return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function qt(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).link,n=t?(0,c.querystringDecode)((0,c.extractQuerystring)(t)).deep_link_id:null,r=(0,c.querystringDecode)((0,c.extractQuerystring)(e)).deep_link_id;return(r?(0,c.querystringDecode)((0,c.extractQuerystring)(r)).link:null)||r||n||t||e}class Wt{constructor(e){const t=(0,c.querystringDecode)((0,c.extractQuerystring)(e)),n=t.apiKey??null,r=t.oobCode??null,i=Ht(t.mode??null);R(n&&r&&i,"argument-error"),this.apiKey=n,this.operation=i,this.code=r,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=qt(e);try{return new Wt(t)}catch{return null}}}function Gt(e){return Wt.parseLink(e)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class zt{constructor(){this.providerId=zt.PROVIDER_ID}static credential(e,t){return Ct._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=Wt.parseLink(t);return R(n,"argument-error"),Ct._fromEmailAndCode(e,n.code,n.tenantId)}}zt.PROVIDER_ID="password",zt.EMAIL_PASSWORD_SIGN_IN_METHOD="password",zt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Kt{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Bt extends Kt{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class $t extends Bt{static credentialFromJSON(e){const t='string'==typeof e?JSON.parse(e):e;return R('providerId'in t&&'signInMethod'in t,"argument-error"),Lt._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return R(e.idToken||e.accessToken,"argument-error"),Lt._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return $t.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return $t.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:r,pendingToken:i,nonce:s,providerId:o}=e;if(!(n||r||t||i))return null;if(!o)return null;try{return new $t(o)._credential({idToken:t,accessToken:n,nonce:s,pendingToken:i})}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Jt extends Bt{constructor(){super("facebook.com")}static credential(e){return Lt._fromParams({providerId:Jt.PROVIDER_ID,signInMethod:Jt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Jt.credentialFromTaggedObject(e)}static credentialFromError(e){return Jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return Jt.credential(e.oauthAccessToken)}catch{return null}}}Jt.FACEBOOK_SIGN_IN_METHOD="facebook.com",Jt.PROVIDER_ID="facebook.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Yt extends Bt{constructor(){super("google.com"),this.addScope('profile')}static credential(e,t){return Lt._fromParams({providerId:Yt.PROVIDER_ID,signInMethod:Yt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Yt.credentialFromTaggedObject(e)}static credentialFromError(e){return Yt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Yt.credential(t,n)}catch{return null}}}Yt.GOOGLE_SIGN_IN_METHOD="google.com",Yt.PROVIDER_ID="google.com";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Qt extends Bt{constructor(){super("github.com")}static credential(e){return Lt._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!('oauthAccessToken'in e))return null;if(!e.oauthAccessToken)return null;try{return Qt.credential(e.oauthAccessToken)}catch{return null}}}Qt.GITHUB_SIGN_IN_METHOD="github.com",Qt.PROVIDER_ID="github.com";class Xt extends yt{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){return Dt(e,this.buildRequest())}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Dt(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Dt(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t='string'==typeof e?JSON.parse(e):e,{providerId:n,signInMethod:r,pendingToken:i}=t;return n&&r&&i&&n===r?new Xt(n,i):null}static _create(e,t){return new Xt(e,t)}buildRequest(){return{requestUri:"http://localhost",returnSecureToken:!0,pendingToken:this.pendingToken}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Zt extends Kt{constructor(e){R(e.startsWith("saml."),"argument-error"),super(e)}static credentialFromResult(e){return Zt.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Zt.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=Xt.fromJSON(e);return R(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return Xt._create(n,t)}catch(e){return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class en extends Bt{constructor(){super("twitter.com")}static credential(e,t){return Lt._fromParams({providerId:en.PROVIDER_ID,signInMethod:en.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return en.credentialFromTaggedObject(e)}static credentialFromError(e){return en.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return en.credential(t,n)}catch{return null}}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
async function tn(e,t){return $(e,"POST","/v1/accounts:signUp",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */en.TWITTER_SIGN_IN_METHOD="twitter.com",en.PROVIDER_ID="twitter.com";class nn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,r=!1){const i=await Pe._fromIdTokenResponse(e,n,r),s=rn(n);return new nn({user:i,providerId:s,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const r=rn(n);return new nn({user:e,providerId:r,_tokenResponse:n,operationType:t})}}function rn(e){return e.providerId?e.providerId:'phoneNumber'in e?"phone":null}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function sn(e){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const t=Je(e);if(await t._initializationPromise,t.currentUser?.isAnonymous)return new nn({user:t.currentUser,providerId:null,operationType:"signIn"});const n=await tn(t,{returnSecureToken:!0}),r=await nn._fromIdTokenResponse(t,"signIn",n,!0);return await t._updateCurrentUser(r.user),r}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class on extends c.FirebaseError{constructor(e,t,n,r){super(t.code,t.message),this.operationType=n,this.user=r,Object.setPrototypeOf(this,on.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,r){return new on(e,t,n,r)}}function an(e,t,n,r){return("reauthenticate"===t?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(n=>{if("auth/multi-factor-auth-required"===n.code)throw on._fromErrorAndOperation(e,n,t,r);throw n})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function cn(e){return new Set(e.map(({providerId:e})=>e).filter(e=>!!e))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function un(e,t){const n=(0,c.getModularInstance)(e);await dn(!0,n,t);const{providerUserInfo:r}=await se(n.auth,{idToken:await n.getIdToken(),deleteProvider:[t]}),i=cn(r||[]);return n.providerData=n.providerData.filter(e=>i.has(e.providerId)),i.has("phone")||(n.phoneNumber=null),await n.auth._persistUserIfCurrent(n),n}async function ln(e,t,n=!1){const r=await pe(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return nn._forOperation(e,"link",r)}async function dn(e,t,n){await Ie(t);const r=!1===e?"provider-already-linked":"no-such-provider";R(cn(t.providerData).has(n)===e,t.auth,r)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function hn(e,t,n=!1){const{auth:r}=e;if((0,a._isFirebaseServerApp)(r.app))return Promise.reject(A(r));const i="reauthenticate";try{const s=await pe(e,an(r,i,t,e),n);R(s.idToken,r,"internal-error");const o=de(s.idToken);R(o,r,"internal-error");const{sub:a}=o;return R(e.uid===a,r,"user-mismatch"),nn._forOperation(e,i,s)}catch(e){throw"auth/user-not-found"===e?.code&&b(r,"user-mismatch"),e}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function pn(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r="signIn",i=await an(e,r,t),s=await nn._fromIdTokenResponse(e,r,i);return n||await e._updateCurrentUser(s.user),s}async function fn(e,t){return pn(Je(e),t)}async function mn(e,t){const n=(0,c.getModularInstance)(e);return await dn(!1,n,t.providerId),ln(n,t)}async function gn(e,t){return hn((0,c.getModularInstance)(e),t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function In(e,t){return $(e,"POST","/v1/accounts:signInWithCustomToken",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function _n(e,t){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const n=Je(e),r=await In(n,{token:t,returnSecureToken:!0}),i=await nn._fromIdTokenResponse(n,"signIn",r);return await n._updateCurrentUser(i.user),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yn{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return'phoneInfo'in t?vn._fromServerResponse(e,t):'totpInfo'in t?Tn._fromServerResponse(e,t):b(e,"internal-error")}}class vn extends yn{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new vn(t)}}class Tn extends yn{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new Tn(t)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function En(e,t,n){R(n.url?.length>0,e,"invalid-continue-uri"),R(void 0===n.dynamicLinkDomain||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),R(void 0===n.linkDomain||n.linkDomain.length>0,e,"invalid-hosting-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(R(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(R(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function wn(e){const t=Je(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function bn(e,t,n){const r=Je(e),i={requestType:"PASSWORD_RESET",email:t,clientType:"CLIENT_TYPE_WEB"};n&&En(r,i,n),await lt(r,i,"getOobCode",At,"EMAIL_PASSWORD_PROVIDER")}async function Pn(e,t,n){await vt((0,c.getModularInstance)(e),{oobCode:t,newPassword:n}).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&wn(e),t})}async function Sn(e,t){await wt((0,c.getModularInstance)(e),{oobCode:t})}async function An(e,t){const n=(0,c.getModularInstance)(e),r=await vt(n,{oobCode:t}),i=r.requestType;switch(R(i,n,"internal-error"),i){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":R(r.newEmail,n,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":R(r.mfaInfo,n,"internal-error");default:R(r.email,n,"internal-error")}let s=null;return r.mfaInfo&&(s=yn._fromServerResponse(Je(n),r.mfaInfo)),{data:{email:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.newEmail:r.email)||null,previousEmail:("VERIFY_AND_CHANGE_EMAIL"===r.requestType?r.email:r.newEmail)||null,multiFactorInfo:s},operation:i}}async function kn(e,t){const{data:n}=await An((0,c.getModularInstance)(e),t);return n.email}async function On(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r=Je(e),i=lt(r,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",tn,"EMAIL_PASSWORD_PROVIDER"),s=await i.catch(t=>{throw"auth/password-does-not-meet-requirements"===t.code&&wn(e),t}),o=await nn._fromIdTokenResponse(r,"signIn",s);return await r._updateCurrentUser(o.user),o}function Rn(e,t,n){return(0,a._isFirebaseServerApp)(e.app)?Promise.reject(A(e)):fn((0,c.getModularInstance)(e),zt.credential(t,n)).catch(async t=>{throw"auth/password-does-not-meet-requirements"===t.code&&wn(e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Nn(e,t,n){const r=Je(e),i={requestType:"EMAIL_SIGNIN",email:t,clientType:"CLIENT_TYPE_WEB"};!(function(e,t){R(t.handleCodeInApp,r,"argument-error"),t&&En(r,e,t)})(i,n),await lt(r,i,"getOobCode",kt,"EMAIL_PASSWORD_PROVIDER")}function Cn(e,t){const n=Wt.parseLink(t);return"EMAIL_SIGNIN"===n?.operation}async function Dn(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r=(0,c.getModularInstance)(e),i=zt.credentialWithLink(t,n||D());return R(i._tenantId===(r.tenantId||null),r,"tenant-id-mismatch"),fn(r,i)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Ln(e,t){return K(e,"POST","/v1/accounts:createAuthUri",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Mn(e,t){const n={identifier:t,continueUri:L()?D():'http://localhost'},{signinMethods:r}=await Ln((0,c.getModularInstance)(e),n);return r||[]}async function Un(e,t){const n=(0,c.getModularInstance)(e),r={requestType:"VERIFY_EMAIL",idToken:await e.getIdToken()};t&&En(n.auth,r,t);const{email:i}=await St(n.auth,r);i!==e.email&&await e.reload()}async function jn(e,t,n){const r=(0,c.getModularInstance)(e),i={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await e.getIdToken(),newEmail:t};n&&En(r.auth,i,n);const{email:s}=await Ot(r.auth,i);s!==e.email&&await e.reload()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Fn(e,t){return K(e,"POST","/v1/accounts:update",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Vn(e,t){const{displayName:n,photoURL:r}=t;if(void 0===n&&void 0===r)return;const i=(0,c.getModularInstance)(e),s={idToken:await i.getIdToken(),displayName:n,photoUrl:r,returnSecureToken:!0},o=await pe(i,Fn(i.auth,s));i.displayName=o.displayName||null,i.photoURL=o.photoUrl||null;const a=i.providerData.find(({providerId:e})=>"password"===e);a&&(a.displayName=i.displayName,a.photoURL=i.photoURL),await i._updateTokensIfNecessary(o)}function xn(e,t){const n=(0,c.getModularInstance)(e);return(0,a._isFirebaseServerApp)(n.auth.app)?Promise.reject(A(n.auth)):qn(n,t,null)}function Hn(e,t){return qn((0,c.getModularInstance)(e),null,t)}async function qn(e,t,n){const{auth:r}=e,i={idToken:await e.getIdToken(),returnSecureToken:!0};t&&(i.email=t),n&&(i.password=n);const s=await pe(e,Tt(r,i));await e._updateTokensIfNecessary(s,!0)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Wn(e){if(!e)return null;const{providerId:t}=e,n=e.rawUserInfo?JSON.parse(e.rawUserInfo):{},r=e.isNewUser||"identitytoolkit#SignupNewUserResponse"===e.kind;if(!t&&e?.idToken){const t=de(e.idToken)?.firebase?.sign_in_provider;if(t){return new Gn(r,"anonymous"!==t&&"custom"!==t?t:null)}}if(!t)return null;switch(t){case"facebook.com":return new Kn(r,n);case"github.com":return new Bn(r,n);case"google.com":return new $n(r,n);case"twitter.com":return new Jn(r,n,e.screenName||null);case"custom":case"anonymous":return new Gn(r,null);default:return new Gn(r,t,n)}}class Gn{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}}class zn extends Gn{constructor(e,t,n,r){super(e,t,n),this.username=r}}class Kn extends Gn{constructor(e,t){super(e,"facebook.com",t)}}class Bn extends zn{constructor(e,t){super(e,"github.com",t,'string'==typeof t?.login?t?.login:null)}}class $n extends Gn{constructor(e,t){super(e,"google.com",t)}}class Jn extends zn{constructor(e,t,n){super(e,"twitter.com",t,n)}}function Yn(e){const{user:t,_tokenResponse:n}=e;return t.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:Wn(n)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Qn(e,t){return(0,c.getModularInstance)(e).setPersistence(t)}function Xn(e){return dt(e)}async function Zn(e,t){return Je(e).validatePassword(t)}function er(e,t,n,r){return(0,c.getModularInstance)(e).onIdTokenChanged(t,n,r)}function tr(e,t,n){return(0,c.getModularInstance)(e).beforeAuthStateChanged(t,n)}function nr(e,t,n,r){return(0,c.getModularInstance)(e).onAuthStateChanged(t,n,r)}function rr(e){(0,c.getModularInstance)(e).useDeviceLanguage()}function ir(e,t){return(0,c.getModularInstance)(e).updateCurrentUser(t)}function sr(e){return(0,c.getModularInstance)(e).signOut()}function or(e,t){return Je(e).revokeAccessToken(t)}async function ar(e){return(0,c.getModularInstance)(e).delete()}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class cr{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new cr("enroll",e,t)}static _fromMfaPendingCredential(e){return new cr("signin",e)}toJSON(){const e="enroll"===this.type?'idToken':'pendingCredential';return{multiFactorSession:{[e]:this.credential}}}static fromJSON(e){if(e?.multiFactorSession){if(e.multiFactorSession?.pendingCredential)return cr._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if(e.multiFactorSession?.idToken)return cr._fromIdtoken(e.multiFactorSession.idToken)}return null}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class ur{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){const n=Je(e),r=t.customData._serverResponse,i=(r.mfaInfo||[]).map(e=>yn._fromServerResponse(n,e));R(r.mfaPendingCredential,n,"internal-error");const s=cr._fromMfaPendingCredential(r.mfaPendingCredential);return new ur(s,i,async e=>{const i=await e._process(n,s);delete r.mfaInfo,delete r.mfaPendingCredential;const o={...r,idToken:i.idToken,refreshToken:i.refreshToken};switch(t.operationType){case"signIn":const e=await nn._fromIdTokenResponse(n,t.operationType,o);return await n._updateCurrentUser(e.user),e;case"reauthenticate":return R(t.user,n,"internal-error"),nn._forOperation(t.user,t.operationType,o);default:b(n,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function lr(e,t){const n=(0,c.getModularInstance)(e),r=t;return R(t.customData.operationType,n,"argument-error"),R(r.customData._serverResponse?.mfaPendingCredential,n,"argument-error"),ur._fromError(n,r)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function dr(e,t){return K(e,"POST","/v2/accounts/mfaEnrollment:start",z(e,t))}function hr(e,t){return K(e,"POST","/v2/accounts/mfaEnrollment:finalize",z(e,t))}function pr(e,t){return K(e,"POST","/v2/accounts/mfaEnrollment:finalize",z(e,t))}class fr{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(t=>yn._fromServerResponse(e.auth,t)))})}static _fromUser(e){return new fr(e)}async getSession(){return cr._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const n=e,r=await this.getSession(),i=await pe(this.user,n._process(this.user.auth,r,t));return await this.user._updateTokensIfNecessary(i),this.user.reload()}async unenroll(e){const t='string'==typeof e?e:e.uid,n=await this.user.getIdToken();try{const e=await pe(this.user,(r=this.user.auth,i={idToken:n,mfaEnrollmentId:t},K(r,"POST","/v2/accounts/mfaEnrollment:withdraw",z(r,i))));this.enrolledFactors=this.enrolledFactors.filter(({uid:e})=>e!==t),await this.user._updateTokensIfNecessary(e),await this.user.reload()}catch(e){throw e}var r,i}}const mr=new WeakMap;function gr(e){const t=(0,c.getModularInstance)(e);return mr.has(t)||mr.set(t,fr._fromUser(t)),mr.get(t)}const Ir='__sak';
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _r{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Ir,'1'),this.storage.removeItem(Ir),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class yr extends _r{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=We(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),r=this.localCache[t];n!==r&&e(t,r,n)}}onStorageEvent(e,t=!1){if(!e.key)return void this.forAllChangedKeys((e,t,n)=>{this.notifyListeners(e,n)});const n=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const e=this.storage.getItem(n);(t||this.localCache[n]!==e)&&this.notifyListeners(n,e)},i=this.storage.getItem(n);(0,c.isIE)()&&10===document.documentMode&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,10):r()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t?JSON.parse(t):t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent('storage',{key:e,oldValue:t,newValue:n}),!0)})},1e3)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener('storage',this.boundEventHandler)}detachListener(){window.removeEventListener('storage',this.boundEventHandler)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}yr.type='LOCAL';const vr=yr;
/**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Tr(e){const t=e.replace(/[\\^$.*+?()[\]{}|]/g,'\\$&'),n=RegExp(`${t}=([^;]+)`);return document.cookie.match(n)?.[1]??null}function Er(e){return`${'http:'===window.location.protocol?'__dev_':'__HOST-'}FIREBASE_${e.split(':')[3]}`}class wr{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(void 0===typeof window)return e;const t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set('finalTarget',e),t}async _isAvailable(){return!('boolean'==typeof isSecureContext&&!isSecureContext)&&('undefined'!=typeof navigator&&'undefined'!=typeof document&&(navigator.cookieEnabled??!0))}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;const t=Er(e);if(window.cookieStore){const e=await window.cookieStore.get(t);return e?.value}return Tr(t)}async _remove(e){if(!this._isAvailable())return;if(!await this._get(e))return;const t=Er(e);document.cookie=`${t}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:'DELETE'}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;const n=Er(e);if(window.cookieStore){const e=e=>{const r=e.changed.find(e=>e.name===n);r&&t(r.value);e.deleted.find(e=>e.name===n)&&t(null)},r=()=>window.cookieStore.removeEventListener('change',e);return this.listenerUnsubscribes.set(t,r),window.cookieStore.addEventListener('change',e)}let r=Tr(n);const i=setInterval(()=>{const e=Tr(n);e!==r&&(t(e),r=e)},1e3);this.listenerUnsubscribes.set(t,()=>clearInterval(i))}_removeListener(e,t){const n=this.listenerUnsubscribes.get(t);n&&(n(),this.listenerUnsubscribes.delete(t))}}wr.type='COOKIE';const br=wr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class Pr extends _r{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Pr.type='SESSION';const Sr=Pr;
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ar(e){return Promise.all(e.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(e){return{fulfilled:!1,reason:e}}}))}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class kr{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(t=>t.isListeningto(e));if(t)return t;const n=new kr(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:r,data:i}=t.data,s=this.handlersMap[r];if(!s?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:r});const o=Array.from(s).map(async e=>e(t.origin,i)),a=await Ar(o);t.ports[0].postMessage({status:"done",eventId:n,eventType:r,response:a})}_subscribe(e,t){0===Object.keys(this.handlersMap).length&&this.eventTarget.addEventListener('message',this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),t&&0!==this.handlersMap[e].size||delete this.handlersMap[e],0===Object.keys(this.handlersMap).length&&this.eventTarget.removeEventListener('message',this.boundEventHandler)}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function Or(e="",t=10){let n='';for(let e=0;e<t;e++)n+=Math.floor(10*Math.random());return e+n}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */kr.receivers=[];class Rr{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener('message',e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const r='undefined'!=typeof MessageChannel?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,s;return new Promise((o,a)=>{const c=Or('',20);r.port1.start();const u=setTimeout(()=>{a(new Error("unsupported_event"))},n);s={messageChannel:r,onMessage(e){const t=e;if(t.data.eventId===c)switch(t.data.status){case"ack":clearTimeout(u),i=setTimeout(()=>{a(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),o(t.data.response);break;default:clearTimeout(u),clearTimeout(i),a(new Error("invalid_response"))}}},this.handlers.add(s),r.port1.addEventListener('message',s.onMessage),this.target.postMessage({eventType:e,eventId:c,data:t},[r.port2])}).finally(()=>{s&&this.removeMessageHandler(s)})}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Nr(){return window}function Cr(e){Nr().location.href=e}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Dr(){return void 0!==Nr().WorkerGlobalScope&&'function'==typeof Nr().importScripts}async function Lr(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Mr='firebaseLocalStorageDb',Ur='firebaseLocalStorage',jr='fbase_key',Fr='firebase:auth:idb',Vr=2500,xr='DB_TIMEOUT';class Hr{constructor(e){this.request=e}toPromise(e=2500){return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{if(!r){r=!0;try{this.request.transaction?.abort()}catch{}n(new Error(xr))}},e);this.request.addEventListener('success',()=>{r||(r=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(this.request.error))})})}}function qr(e,t){return e.transaction([Ur],t?'readwrite':'readonly').objectStore(Ur)}function Wr(){const e=indexedDB.deleteDatabase(Mr);return new Hr(e).toPromise()}function Gr(){const e=indexedDB.open(Mr,1);return new Promise((t,n)=>{let r=!1;const i=setTimeout(()=>{r||(r=!0,n(new Error(xr)))},Vr);e.addEventListener('error',()=>{r||(r=!0,clearTimeout(i),n(e.error))}),e.addEventListener('upgradeneeded',()=>{const t=e.result;try{t.createObjectStore(Ur,{keyPath:jr})}catch(e){r||(r=!0,clearTimeout(i),n(e))}}),e.addEventListener('success',async()=>{const s=e.result;if(r)s.close();else if(clearTimeout(i),s.objectStoreNames.contains(Ur))r=!0,t(s);else{s.close();try{await Wr();const e=await Gr();r=!0,t(e)}catch(e){r||(r=!0,n(e))}}})})}async function zr(e,t,n,r=2500){const i=qr(e,!0).put({[jr]:t,value:n});return new Hr(i).toPromise(r)}async function Kr(e,t){const n=qr(e,!1).get(t),r=await new Hr(n).toPromise();return void 0===r?null:r.value}function Br(e,t,n=2500){const r=qr(e,!0).delete(t);return new Hr(r).toPromise(n)}function $r(e){return e.error?e.error:'function'==typeof DOMException?new DOMException('Transaction aborted','AbortError'):new Error('Transaction aborted')}function Jr(e,t){if(void 0===e)return!0;try{return JSON.stringify(e.value)!==JSON.stringify(t)}catch{return!0}}function Yr(e,t,n,r=2500){const i=e.transaction([Ur],'readwrite'),s=i.objectStore(Ur);return new Promise((e,o)=>{let a=!1,c=!1,u={changed:!0,skipped:!1,existingValue:null};const l=setTimeout(()=>{if(!a){a=!0;try{i.abort()}catch{}o(new Error(xr))}},r),d=e=>{a||(a=!0,clearTimeout(l),o(e))};try{i.addEventListener('complete',()=>{var t;c&&(t=u,a||(a=!0,clearTimeout(l),e(t)))}),i.addEventListener('error',()=>d(i.error??new Error('IndexedDB transaction error'))),i.addEventListener('abort',()=>d($r(i)));const r=s.get(t);r.addEventListener('error',()=>d(r.error)),r.addEventListener('success',()=>{if(!a)try{const e=r.result,t=e?.value??null,{request:i,changed:o}=n(s,e);if(!i)return u={changed:!1,skipped:!0,existingValue:t},void(c=!0);u={changed:o,skipped:!1,existingValue:t},i.addEventListener('error',()=>d(i.error)),i.addEventListener('success',()=>{c=!0})}catch(e){try{i.abort()}catch{}d(e)}})}catch(e){d(e)}})}class Qr{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.addEventListener&&(window.addEventListener('pagehide',this.onPageHide),window.addEventListener('pageshow',this.onPageShow),window.addEventListener('focus',this.onFocus)),'undefined'!=typeof document&&'function'==typeof document.addEventListener&&document.addEventListener('visibilitychange',this.onVisibilityChange)}unregisterLifecycleListeners(){'undefined'!=typeof window&&'function'==typeof window.removeEventListener&&(window.removeEventListener('pagehide',this.onPageHide),window.removeEventListener('pageshow',this.onPageShow),window.removeEventListener('focus',this.onFocus)),'undefined'!=typeof document&&'function'==typeof document.removeEventListener&&document.removeEventListener('visibilitychange',this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{'undefined'!=typeof document&&'visible'===document.visibilityState&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Gr();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let r,i=null;try{const n=this._openDb();if(i=this.dbPromise,r=await n,!t())return;return await e(r)}catch(e){if(r)r.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){const e=this.dbPromise;this.dbPromise=null;try{(await e).close()}catch{}}if(e instanceof Error&&e.message===xr||!t()||n++>3)throw e}}}async initializeServiceWorkerMessaging(){return Dr()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=kr._getInstance(Dr()?self:null),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await Lr(),!this.activeServiceWorker)return;this.sender=new Rr(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(this.sender&&this.activeServiceWorker&&(navigator?.serviceWorker?.controller||null)===this.activeServiceWorker)try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return'undefined'!=typeof indexedDB&&indexedDB?(await this._withRetries(async e=>{await zr(e,Ir,'1',800),await Br(e,Ir,800)}),{available:!0,timedOut:!1}):{available:!1,timedOut:!1}}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===xr}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,0===this.pendingWrites&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const n=await this._withRetries(n=>Yr(n,e,(n,r)=>({changed:Jr(r,t),request:n.put({[jr]:e,value:t})})));return this.localCache[e]=t,n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){const r=await this._withPendingWrite(async()=>{const r=await this._withRetries(r=>Yr(r,e,(r,i)=>n(i?.value??null)?{changed:Jr(i,t),request:r.put({[jr]:e,value:t})}:{request:null,changed:!1}));return this.localCache[e]=r.skipped?r.existingValue:t,r});return r.skipped?{persisted:!1,existingValue:r.existingValue}:(r.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(t=>Kr(t,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===xr&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const t=await this._withRetries(t=>Yr(t,e,(t,n)=>({changed:void 0!==n,request:t.delete(e)})));return delete this.localCache[e],t})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(0!==this.pendingWrites)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(e=>{const t=qr(e,!1).getAll();return new Hr(t).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(0!==this.pendingWrites)return this.pollPendingAfterWrite=!0,[];const n=[],r=new Set;if(0!==t.length)for(const{fbase_key:e,value:i}of t)r.add(e),JSON.stringify(this.localCache[e])!==JSON.stringify(i)&&(this.notifyListeners(e,i),n.push(e));for(const e of Object.keys(this.localCache))this.localCache[e]&&!r.has(e)&&(this.notifyListeners(e,null),n.push(e));return n}catch(t){return this.isClosing||e!==this.pollGeneration||E(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const e of Array.from(n))e(t)}schedulePoll(){this.isClosing||0===Object.keys(this.listeners).length||(this.activePollPromise?this.pollQueued=!0:this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())}))}startBroadcastChannel(){if('function'!=typeof BroadcastChannel)return!1;try{const e=new BroadcastChannel(Fr);return e.onmessage=e=>{const t=e.data?.key;('string'!=typeof t||Object.prototype.hasOwnProperty.call(this.listeners,t))&&this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if('function'==typeof BroadcastChannel)try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(Fr);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),this.startBroadcastChannel()||this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},800)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){0===Object.keys(this.listeners).length&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.stopSync(),this.unregisterLifecycleListeners())}}Qr.type='LOCAL';const Xr=Qr;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Zr(e,t){return K(e,"POST","/v2/accounts/mfaSignIn:start",z(e,t))}function ei(e,t){return K(e,"POST","/v2/accounts/mfaSignIn:finalize",z(e,t))}function ti(e,t){return K(e,"POST","/v2/accounts/mfaSignIn:finalize",z(e,t))}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ni=Ze('rcb'),ri=new j(3e4,6e4);class ii{constructor(){this.hostLanguage='',this.counter=0,this.librarySeparatelyLoaded=!!Nr().grecaptcha?.render}load(e,t=""){return R(si(t),e,"argument-error"),this.shouldResolveImmediately(t)&&Z(Nr().grecaptcha)?Promise.resolve(Nr().grecaptcha):new Promise((n,r)=>{const i=Nr().setTimeout(()=>{r(P(e,"network-request-failed"))},ri.get());Nr()[ni]=()=>{Nr().clearTimeout(i),delete Nr()[ni];const s=Nr().grecaptcha;if(!s||!Z(s))return void r(P(e,"internal-error"));const o=s.render;s.render=(e,t)=>{const n=o(e,t);return this.counter++,n},this.hostLanguage=t,n(s)};Xe(`${Qe.recaptchaV2Script}?${(0,c.querystring)({onload:ni,render:'explicit',hl:t})}`).catch(()=>{clearTimeout(i),r(P(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){return!!Nr().grecaptcha?.render&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function si(e){return e.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(e)}class oi{async load(e){return new tt(e)}clearedOneInstance(){}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ai='recaptcha',ci={theme:'light',type:'image'};class ui{constructor(e,t,n={...ci}){this.parameters=n,this.type=ai,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=Je(e),this.isInvisible='invisible'===this.parameters.size,R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment");const r='string'==typeof t?document.getElementById(t):t;R(r,this.auth,"argument-error"),this.container=r,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new oi:new ii,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(n=>{const r=e=>{e&&(this.tokenChangeListeners.delete(r),n(e))};this.tokenChangeListeners.add(r),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise||(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e})),this.renderPromise}_reset(){this.assertNotDestroyed(),null!==this.widgetId&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){R(!this.parameters.sitekey,this.auth,"argument-error"),R(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),R('undefined'!=typeof document,this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(e=>e(t)),'function'==typeof e)e(t);else if('string'==typeof e){const n=Nr()[e];'function'==typeof n&&n(t)}}}assertNotDestroyed(){R(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement('div');e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){R(L()&&!Dr(),this.auth,"internal-error"),await li(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await ne(this.auth);R(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return R(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}function li(){let e=null;return new Promise(t=>{'complete'!==document.readyState?(e=()=>t(),window.addEventListener('load',e)):t()}).catch(t=>{throw e&&window.removeEventListener('load',e),t})}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class di{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=xt._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function hi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r=Je(e),i=await mi(r,t,(0,c.getModularInstance)(n));return new di(i,e=>fn(r,e))}async function pi(e,t,n){const r=(0,c.getModularInstance)(e);await dn(!1,r,"phone");const i=await mi(r.auth,t,(0,c.getModularInstance)(n));return new di(i,e=>mn(r,e))}async function fi(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(A(r.auth));const i=await mi(r.auth,t,(0,c.getModularInstance)(n));return new di(i,e=>gn(r,e))}async function mi(e,t,n){if(!e._getRecaptchaConfig())try{await dt(e)}catch(e){console.log('Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.')}try{let r;if(r='string'==typeof t?{phoneNumber:t}:t,'session'in r){const t=r.session;if('phoneNumber'in r){R("enroll"===t.type,e,"internal-error");const i={idToken:t.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}},s=lt(e,i,"mfaSmsEnrollment",async(e,t)=>{if(t.phoneEnrollmentInfo.captchaResponse===ot){R(n?.type===ai,e,"argument-error");return dr(e,await Ii(e,t,n))}return dr(e,t)},"PHONE_PROVIDER");return(await s.catch(e=>Promise.reject(e))).phoneSessionInfo.sessionInfo}{R("signin"===t.type,e,"internal-error");const i=r.multiFactorHint?.uid||r.multiFactorUid;R(i,e,"missing-multi-factor-info");const s={mfaPendingCredential:t.credential,mfaEnrollmentId:i,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}},o=lt(e,s,"mfaSmsSignIn",async(e,t)=>{if(t.phoneSignInInfo.captchaResponse===ot){R(n?.type===ai,e,"argument-error");return Zr(e,await Ii(e,t,n))}return Zr(e,t)},"PHONE_PROVIDER");return(await o.catch(e=>Promise.reject(e))).phoneResponseInfo.sessionInfo}}{const t={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"},i=lt(e,t,"sendVerificationCode",async(e,t)=>{if(t.captchaResponse===ot){R(n?.type===ai,e,"argument-error");return Mt(e,await Ii(e,t,n))}return Mt(e,t)},"PHONE_PROVIDER");return(await i.catch(e=>Promise.reject(e))).sessionInfo}}finally{n?._reset()}}async function gi(e,t){const n=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(n.auth.app))return Promise.reject(A(n.auth));await ln(n,t)}async function Ii(e,t,n){R(n.type===ai,e,"argument-error");const r=await n.verify();R('string'==typeof r,e,"argument-error");const i={...t};if('phoneEnrollmentInfo'in i){const e=i.phoneEnrollmentInfo.phoneNumber,t=i.phoneEnrollmentInfo.captchaResponse,n=i.phoneEnrollmentInfo.clientType,s=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:e,recaptchaToken:r,captchaResponse:t,clientType:n,recaptchaVersion:s}}),i}if('phoneSignInInfo'in i){const e=i.phoneSignInInfo.captchaResponse,t=i.phoneSignInInfo.clientType,n=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:e,clientType:t,recaptchaVersion:n}}),i}return Object.assign(i,{recaptchaToken:r}),i}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class _i{constructor(e){this.providerId=_i.PROVIDER_ID,this.auth=Je(e)}verifyPhoneNumber(e,t){return mi(this.auth,e,(0,c.getModularInstance)(t))}static credential(e,t){return xt._fromVerification(e,t)}static credentialFromResult(e){const t=e;return _i.credentialFromTaggedObject(t)}static credentialFromError(e){return _i.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?xt._fromTokenResponse(t,n):null}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
function yi(e,t){return t?Ae(t):(R(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}
/**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */_i.PROVIDER_ID="phone",_i.PHONE_SIGN_IN_METHOD="phone";class vi extends yt{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Dt(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Dt(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Dt(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Ti(e){return pn(e.auth,new vi(e),e.bypassAuthState)}function Ei(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),hn(n,new vi(e),e.bypassAuthState)}async function wi(e){const{auth:t,user:n}=e;return R(n,t,"internal-error"),ln(n,new vi(e),e.bypassAuthState)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class bi{constructor(e,t,n,r,i=!1){this.auth=e,this.resolver=n,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise)return;if(await this.onExecution(),!this.pendingPromise)return;this.eventManager.registerConsumer(this)}catch(e){this.reject(e)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:t,sessionId:n,postBody:r,tenantId:i,error:s,type:o}=e;if(s)return void this.reject(s);const a={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let c;try{c=await this.getIdpTask(o)(a)}catch(e){return void this.reject(e)}this.resolve(c)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Ti;case"linkViaPopup":case"linkViaRedirect":return wi;case"reauthViaPopup":case"reauthViaRedirect":return Ei;default:b(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Pi=new j(2e3,1e4);async function Si(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(P(e,"operation-not-supported-in-this-environment"));const r=Je(e);k(e,t,Kt);const i=yi(r,n);return new Oi(r,"signInViaPopup",t,i).executeNotNull()}async function Ai(e,t,n){const r=(0,c.getModularInstance)(e);if((0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(P(r.auth,"operation-not-supported-in-this-environment"));k(r.auth,t,Kt);const i=yi(r.auth,n);return new Oi(r.auth,"reauthViaPopup",t,i,r).executeNotNull()}async function ki(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,Kt);const i=yi(r.auth,n);return new Oi(r.auth,"linkViaPopup",t,i,r).executeNotNull()}class Oi extends bi{constructor(e,t,n,r,i){super(e,t,r,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,Oi.currentPopupAction&&Oi.currentPopupAction.cancel(),Oi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return R(e,this.auth,"internal-error"),e}async onExecution(){C(1===this.filter.length,'Popup operations only handle one event');const e=Or();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped)return this.authWindow.close(),void(this.authWindow=null);this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(e=>{this.reject(e)}),this.resolver._isIframeWebStorageSupported(this.auth,e=>{e||this.reject(P(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(P(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,Oi.currentPopupAction===this&&(Oi.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,null!==this.pollId&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{this.pollStopped||(this.authWindow?.window?.closed?this.pollId=window.setTimeout(()=>{this.pollId=null,this.pollStopped||this.reject(P(this.auth,"popup-closed-by-user"))},2e3):this.pollId=window.setTimeout(e,Pi.get()))};e()}}Oi.currentPopupAction=null;
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Ri='pendingRedirect',Ni=new Map;class Ci extends bi{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=Ni.get(this.auth._key());if(!e){try{const t=await Di(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(t)}catch(t){e=()=>Promise.reject(t)}Ni.set(this.auth._key(),e)}return this.bypassAuthState||Ni.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if("signInViaRedirect"===e.type)return super.onAuthEvent(e);if("unknown"!==e.type){if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}else this.resolve(null)}async onExecution(){}cleanUp(){}}async function Di(e,t){const n=Fi(t),r=ji(e);if(!await r._isAvailable())return!1;const i='true'===await r._get(n);return await r._remove(n),i}async function Li(e,t){return ji(e)._set(Fi(t),'true')}function Mi(){Ni.clear()}function Ui(e,t){Ni.set(e._key(),t)}function ji(e){return Ae(e._redirectPersistence)}function Fi(e){return Re(Ri,e.config.apiKey,e.name)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Vi(e,t,n){return xi(e,t,n)}async function xi(e,t,n){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r=Je(e);k(e,t,Kt),await r._initializationPromise;const i=yi(r,n);return await Li(i,r),i._openRedirect(r,t,"signInViaRedirect")}function Hi(e,t,n){return qi(e,t,n)}async function qi(e,t,n){const r=(0,c.getModularInstance)(e);if(k(r.auth,t,Kt),(0,a._isFirebaseServerApp)(r.auth.app))return Promise.reject(A(r.auth));await r.auth._initializationPromise;const i=yi(r.auth,n);await Li(i,r.auth);const s=await Bi(r);return i._openRedirect(r.auth,t,"reauthViaRedirect",s)}function Wi(e,t,n){return Gi(e,t,n)}async function Gi(e,t,n){const r=(0,c.getModularInstance)(e);k(r.auth,t,Kt),await r.auth._initializationPromise;const i=yi(r.auth,n);await dn(!1,r,t.providerId),await Li(i,r.auth);const s=await Bi(r);return i._openRedirect(r.auth,t,"linkViaRedirect",s)}async function zi(e,t){return await Je(e)._initializationPromise,Ki(e,t,!1)}async function Ki(e,t,n=!1){if((0,a._isFirebaseServerApp)(e.app))return Promise.reject(A(e));const r=Je(e),i=yi(r,t),s=new Ci(r,i,n),o=await s.execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,t)),o}async function Bi(e){const t=Or(`${e.uid}:::`);return e._redirectEventId=t,await e.auth._setRedirectUser(e),await e.auth._persistUserIfCurrent(e),t}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */class $i{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Qi(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!Yi(e)){const n=e.error.code?.split('auth/')[1]||"internal-error";t.onError(P(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=null===t.eventId||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=6e5&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ji(e))}saveEventToCache(e){this.cachedEventUids.add(Ji(e)),this.lastProcessedEventTime=Date.now()}}function Ji(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(e=>e).join('-')}function Yi({type:e,error:t}){return"unknown"===e&&"auth/no-auth-event"===t?.code}function Qi(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Yi(e);default:return!1}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */async function Xi(e,t={}){return K(e,"GET","/v1/projects",t)}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Zi=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,es=/^https?/;async function ts(e){if(e.config.emulator)return;const{authorizedDomains:t}=await Xi(e);for(const e of t)try{if(ns(e))return}catch{}b(e,"unauthorized-domain")}function ns(e){const t=D(),{protocol:n,hostname:r}=new URL(t);if(e.startsWith('chrome-extension://')){const i=new URL(e);return''===i.hostname&&''===r?'chrome-extension:'===n&&e.replace('chrome-extension://','')===t.replace('chrome-extension://',''):'chrome-extension:'===n&&i.hostname===r}if(!es.test(n))return!1;if(Zi.test(e))return r===e;const i=e.replace(/\./g,'\\.');return new RegExp('^(.+\\.'+i+'|'+i+')$','i').test(r)}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const rs=new j(3e4,6e4);function is(){const e=Nr().___jsl;if(e?.H)for(const t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let t=0;t<e.CP.length;t++)e.CP[t]=null}function ss(e){return new Promise((t,n)=>{function r(){is(),gapi.load('gapi.iframes',{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{is(),n(P(e,"network-request-failed"))},timeout:rs.get()})}if(Nr().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else{if(!Nr().gapi?.load){const t=Ze('iframefcb');return Nr()[t]=()=>{gapi.load?r():n(P(e,"network-request-failed"))},Xe(`${Qe.gapiScript}?onload=${t}`).catch(e=>n(e))}r()}}).catch(e=>{throw os=null,e})}let os=null;function as(e){return os=os||ss(e),os}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const cs=new j(5e3,15e3),us={style:{position:'absolute',top:'-100px',width:'1px',height:'1px'},'aria-hidden':'true',tabindex:'-1'},ls=new Map([["identitytoolkit.googleapis.com",'p'],['staging-identitytoolkit.sandbox.googleapis.com','s'],['test-identitytoolkit.sandbox.googleapis.com','t']]);function ds(e){const t=e.config;R(t.authDomain,e,"auth-domain-config-required");const n=t.emulator?F(t,"emulator/auth/iframe"):`https://${e.config.authDomain}/__/auth/iframe`,r={apiKey:t.apiKey,appName:e.name,v:a.SDK_VERSION},i=ls.get(e.config.apiHost);i&&(r.eid=i);const s=e._getFrameworks();return s.length&&(r.fw=s.join(',')),`${n}?${(0,c.querystring)(r).slice(1)}`}async function hs(e){const t=await as(e),n=Nr().gapi;return R(n,e,"internal-error"),t.open({where:document.body,url:ds(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:us,dontclear:!0},t=>new Promise(async(n,r)=>{await t.restyle({setHideOnLeave:!1});const i=P(e,"network-request-failed"),s=Nr().setTimeout(()=>{r(i)},cs.get());function o(){Nr().clearTimeout(s),n(t)}t.ping(o).then(o,()=>{r(i)})}))}
/**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const ps={location:'yes',resizable:'yes',statusbar:'yes',toolbar:'no'};class fs{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch(e){}}}function ms(e,t,n,r=500,i=600){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a='';const u={...ps,width:r.toString(),height:i.toString(),top:s,left:o},l=(0,c.getUA)().toLowerCase();n&&(a=Me(l)?"_blank":n),De(l)&&(t=t||"http://localhost",u.scrollbars='yes');const d=Object.entries(u).reduce((e,[t,n])=>`${e}${t}=${n},`,'');if(qe(l)&&'_self'!==a)return gs(t||'',a),new fs(null);const h=window.open(t||'',a,d);R(h,e,"popup-blocked");try{h.focus()}catch(e){}return new fs(h)}function gs(e,t){const n=document.createElement('a');n.href=e,n.target=t;const r=document.createEvent('MouseEvent');r.initMouseEvent('click',!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Is='__/auth/handler',_s='emulator/auth/handler',ys=encodeURIComponent('fac');async function vs(e,t,n,r,i,s){R(e.config.authDomain,e,"auth-domain-config-required"),R(e.config.apiKey,e,"invalid-api-key");const o={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:r,v:a.SDK_VERSION,eventId:i};if(t instanceof Kt){t.setDefaultLanguage(e.languageCode),o.providerId=t.providerId||'',(0,c.isEmpty)(t.getCustomParameters())||(o.customParameters=JSON.stringify(t.getCustomParameters()));for(const[e,t]of Object.entries(s||{}))o[e]=t}if(t instanceof Bt){const e=t.getScopes().filter(e=>''!==e);e.length>0&&(o.scopes=e.join(','))}e.tenantId&&(o.tid=e.tenantId);const u=o;for(const e of Object.keys(u))void 0===u[e]&&delete u[e];const l=await e._getAppCheckToken(),d=l?`#${ys}=${encodeURIComponent(l)}`:'';return`${Ts(e)}?${(0,c.querystring)(u).slice(1)}${d}`}function Ts({config:e}){return e.emulator?F(e,_s):`https://${e.authDomain}/${Is}`}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */const Es='webStorageSupport';const ws=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Sr,this._completeRedirectFn=Ki,this._overrideRedirectResult=Ui}async _openPopup(e,t,n,r){C(this.eventManagers[e._key()]?.manager,'_initialize() not called before _openPopup()');return ms(e,await vs(e,t,n,D(),r),Or())}async _openRedirect(e,t,n,r){await this._originValidation(e);return Cr(await vs(e,t,n,D(),r)),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:e,promise:n}=this.eventManagers[t];return e?Promise.resolve(e):(C(n,'If manager is not set, promise should be'),n)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await hs(e),n=new $i(e);return t.register('authEvent',t=>{R(t?.authEvent,e,"invalid-auth-event");return{status:n.onEvent(t.authEvent)?"ACK":"ERROR"}},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Es,{type:Es},n=>{const r=n?.[0]?.[Es];void 0!==r&&t(!!r),b(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=ts(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return We()||Le()||xe()}};class bs{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return N('unexpected MultiFactorSessionType')}}}class Ps extends bs{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new Ps(e)}_finalizeEnroll(e,t,n){return hr(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return ei(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Ss{constructor(){}static assertion(e){return Ps._fromCredential(e)}}Ss.FACTOR_ID='phone';class As{static assertionForEnrollment(e,t){return ks._fromSecret(e,t)}static assertionForSignIn(e,t){return ks._fromEnrollmentId(e,t)}static async generateSecret(e){const t=e;R(void 0!==t.user?.auth,"internal-error");const n=await(r=t.user.auth,i={idToken:t.credential,totpEnrollmentInfo:{}},K(r,"POST","/v2/accounts/mfaEnrollment:start",z(r,i)));var r,i;return Os._fromStartTotpMfaEnrollmentResponse(n,t.user.auth)}}As.FACTOR_ID="totp";class ks extends bs{constructor(e,t,n){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=n}static _fromSecret(e,t){return new ks(t,void 0,e)}static _fromEnrollmentId(e,t){return new ks(t,e)}async _finalizeEnroll(e,t,n){return R(void 0!==this.secret,e,"argument-error"),pr(e,{idToken:t,displayName:n,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){R(void 0!==this.enrollmentId&&void 0!==this.otp,e,"argument-error");const n={verificationCode:this.otp};return ti(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:n})}}class Os{constructor(e,t,n,r,i,s,o){this.sessionInfo=s,this.auth=o,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=n,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new Os(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){let n=!1;return(Rs(e)||Rs(t))&&(n=!0),n&&(Rs(e)&&(e=this.auth.currentUser?.email||'unknownuser'),Rs(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Rs(e){return void 0===e||0===e?.length}var Ns="@firebase/auth",Cs="1.13.13";
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
class Ds{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(e)}}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(t=>{e(t?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){R(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}
/**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */function Ls(e){switch(e){case"Node":return'node';case"ReactNative":return'rn';case"Worker":return'webworker';case"Cordova":return'cordova';case"WebExtension":return'web-extension';default:return}}
/**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
const Ms=(0,c.getExperimentalSetting)('authIdTokenMaxAge')||300;let Us=null;const js=e=>async t=>{const n=t&&await t.getIdTokenResult(),r=n&&((new Date).getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>Ms)return;const i=n?.token;Us!==i&&(Us=i,await fetch(e,{method:i?'POST':'DELETE',headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Fs(e=(0,a.getApp)()){const t=(0,a._getProvider)(e,'auth');if(t.isInitialized())return t.getImmediate();const n=ht(e,{popupRedirectResolver:ws,persistence:[Xr,vr,Sr]}),r=(0,c.getExperimentalSetting)('authTokenSyncURL');if(r&&'boolean'==typeof isSecureContext&&isSecureContext){const e=new URL(r,location.origin);if(location.origin===e.origin){const t=js(e.toString());tr(n,t,()=>t(n.currentUser)),er(n,e=>t(e))}}const i=(0,c.getDefaultEmulatorHost)('auth');return i&&ft(n,`http://${i}`),n}var Vs;Qe={loadJS:function(e){return new Promise((t,n)=>{const r=document.createElement('script');try{(0,a._setTrustedScriptSrc)(r,e)}catch(e){return void n(e)}r.onload=t,r.onerror=e=>{const t=P("internal-error");t.customData=e,n(t)},r.type='text/javascript',r.charset='UTF-8',(document.getElementsByTagName('head')?.[0]??document).appendChild(r)})},gapiScript:'https://apis.google.com/js/api.js',recaptchaV2Script:'https://www.google.com/recaptcha/api.js',recaptchaEnterpriseScript:'https://www.google.com/recaptcha/enterprise.js?render='},Vs="Browser",(0,a._registerComponent)(new l.Component("auth",(e,{options:t})=>{const n=e.getProvider('app').getImmediate(),r=e.getProvider('heartbeat'),i=e.getProvider('app-check-internal'),{apiKey:s,authDomain:o}=n.options;R(s&&!s.includes(':'),"invalid-api-key",{appName:n.name});const a={apiKey:s,authDomain:o,clientPlatform:Vs,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ge(Vs)},c=new $e(n,r,i,a);return pt(c,t),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),(0,a._registerComponent)(new l.Component("auth-internal",e=>(e=>new Ds(e))(Je(e.getProvider("auth").getImmediate())),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,a.registerVersion)(Ns,Cs,Ls(Vs)),(0,a.registerVersion)(Ns,Cs,'esm2020')},951,[943,945,947,944]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"useAsyncStorage",{enumerable:!0,get:function(){return n.useAsyncStorage}}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return o}});var e,t=r(d[0]),u=(e=t)&&e.__esModule?e:{default:e},n=r(d[1]),o=u.default},952,[953,957]);
__d(function(g,r,_i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return i}});var e,t=r(d[0]);const o=((e=t)&&e.__esModule?e:{default:e}).default.bind({concatArrays:!0,ignoreUndefined:!0});function n(e,t){const n=window.localStorage.getItem(e);if(n){const l=JSON.parse(n),c=JSON.parse(t),s=JSON.stringify(o(l,c));window.localStorage.setItem(e,s)}else window.localStorage.setItem(e,t)}function l(e,t){return new Promise((o,n)=>{try{const n=e();t?.(null,n),o(n)}catch(e){t?.(e),n(e)}})}function c(e,t,o){return Promise.all(e).then(e=>{const n=o?.(e)??null;return t?.(null,n),Promise.resolve(n)},e=>(t?.(e),Promise.reject(e)))}const s={getItem:(e,t)=>l(()=>window.localStorage.getItem(e),t),setItem:(e,t,o)=>l(()=>window.localStorage.setItem(e,t),o),removeItem:(e,t)=>l(()=>window.localStorage.removeItem(e),t),mergeItem:(e,t,o)=>l(()=>n(e,t),o),clear:e=>l(()=>window.localStorage.clear(),e),getAllKeys:e=>l(()=>{const e=window.localStorage.length,t=[];for(let o=0;o<e;o+=1){const e=window.localStorage.key(o)||"";t.push(e)}return t},e),flushGetRequests:()=>{},multiGet:(e,t)=>c(e.map(e=>s.getItem(e)),t,t=>t.map((t,o)=>[e[o],t])),multiSet:(e,t)=>c(e.map(e=>s.setItem(e[0],e[1])),t),multiRemove:(e,t)=>c(e.map(e=>s.removeItem(e)),t),multiMerge:(e,t)=>c(e.map(e=>s.mergeItem(e[0],e[1])),t)};var i=s},953,[954]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),Object.defineProperty(_e,"default",{enumerable:!0,get:function(){return u}});var e,t=r(d[0]),u=((e=t)&&e.__esModule?e:{default:e}).default},954,[955]);
__d(function(g,r,i,a,m,e,d){'use strict';const t=r(d[0]),{hasOwnProperty:n}=Object.prototype,{propertyIsEnumerable:o}=Object,c=(t,n,o)=>Object.defineProperty(t,n,{value:o,writable:!0,enumerable:!0,configurable:!0}),s=this,f={concatArrays:!1,ignoreUndefined:!1},l=t=>{const c=[];for(const o in t)n.call(t,o)&&c.push(o);if(Object.getOwnPropertySymbols){const n=Object.getOwnPropertySymbols(t);for(const s of n)o.call(t,s)&&c.push(s)}return c};function u(n){return Array.isArray(n)?y(n):t(n)?p(n):n}function y(t){const n=t.slice(0,0);return l(t).forEach(o=>{c(n,o,u(t[o]))}),n}function p(t){const n=null===Object.getPrototypeOf(t)?Object.create(null):{};return l(t).forEach(o=>{c(n,o,u(t[o]))}),n}const b=(t,n,o,s)=>(o.forEach(o=>{void 0===n[o]&&s.ignoreUndefined||(o in t&&t[o]!==Object.getPrototypeOf(t)?c(t,o,h(t[o],n[o],s)):c(t,o,u(n[o])))}),t),O=(t,o,s)=>{let f=t.slice(0,0),y=0;return[t,o].forEach(o=>{const p=[];for(let s=0;s<o.length;s++)n.call(o,s)&&(p.push(String(s)),c(f,y++,o===t?o[s]:u(o[s])));f=b(f,o,l(o).filter(t=>!p.includes(t)),s)}),f};function h(n,o,c){return c.concatArrays&&Array.isArray(n)&&Array.isArray(o)?O(n,o,c):t(o)&&t(n)?b(n,o,l(o),c):u(o)}m.exports=function(...n){const o=h(u(f),this!==s&&this||{},f);let c={_:{}};for(const s of n)if(void 0!==s){if(!t(s))throw new TypeError('`'+s+'` is not an Option Object');c=h(c,{_:s},o)}return c._}},955,[956]);
__d(function(g,r,i,a,m,e,d){'use strict';m.exports=t=>{if('[object Object]'!==Object.prototype.toString.call(t))return!1;const o=Object.getPrototypeOf(t);return null===o||o===Object.prototype}},956,[]);
__d(function(g,r,i,a,m,_e,d){"use strict";Object.defineProperty(_e,'__esModule',{value:!0}),_e.useAsyncStorage=function(e){return{getItem:(...t)=>u.default.getItem(e,...t),setItem:(...t)=>u.default.setItem(e,...t),mergeItem:(...t)=>u.default.mergeItem(e,...t),removeItem:(...t)=>u.default.removeItem(e,...t)}};var e,t=r(d[0]),u=(e=t)&&e.__esModule?e:{default:e}},957,[953]);
__d(function(g,r,i,a,m,e,d){"use strict";Object.defineProperty(e,'__esModule',{value:!0}),Object.defineProperty(e,"env",{enumerable:!0,get:function(){return t}});const t={apiUrl:"https://holla-mu.vercel.app".replace(/\/$/,''),firebase:{apiKey:"AIzaSyAH8e2lEENrZM16_LXtyA6tqNYlOeRJoww",authDomain:"holla-fe2db.firebaseapp.com",projectId:"holla-fe2db",appId:"1:419506661639:web:8a1236bcdbb35e11a5bda2"}}},958,[]);