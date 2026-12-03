var Mo=Object.defineProperty;var Ro=(h,s,e)=>s in h?Mo(h,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):h[s]=e;var a=(h,s,e)=>(Ro(h,typeof s!="symbol"?s+"":s,e),e);import{b3 as Ht,f as V,aU as ri,g as Ze,b4 as Fo,l as k,a as L,aO as Me,ai as Ls,a2 as M,aZ as Na,a_ as Oa,a$ as za,b0 as Ha,L as Ms,M as te,I as B,T as je,a4 as ce,A as de,d as G,a5 as jt,a3 as Co,b5 as na,ab as _o,O as pe,V as f,t as kt,aG as mi,D as la,c as ge,E,s as ai,b6 as Rs,ao as Lt,am as Ee,B as tt,b7 as ha,b8 as Gi,aH as da,F as Ce,b9 as Io,aY as Xt,ba as ko,aX as Zt,q as Ge,r as To,h as yt,C as ki,i as Ti,n as Ua,j as De,N as Po,bb as Eo,bc as No,au as Oo,bd as zo,be as Ho,bf as Uo,bg as Wo,k as rt,aW as dt,aV as Ut,b1 as Bo,b2 as ca,bh as Vo,bi as ga}from"./conifers.0166cd85.js";import{f as Go}from"./scheduler.05185c5f.js";import{w as ye}from"./index.205d685d.js";const Tt=!1,H={Chase:{pitch:{near:.25,far:.15},yOffset:{near:1,far:1.3},posOffset:[1.4,0,0],range:{min:-1,near:4,far:4.75,max:45},farSpeed:45,smoothFactor:1.5,rollFactor:0,nearPlane:.3,yawLimit:-1,minPitch:-.25,maxPitch:1.3,fovFactor:.4,hasCollisions:!0},ChaseFar:{pitch:{near:.2,far:.1},yOffset:{near:1.2,far:2.4},posOffset:[0,0,0],range:{min:-3,near:6,far:9,max:41},farSpeed:45,smoothFactor:1.25,rollFactor:0,nearPlane:.5,yawLimit:-1,minPitch:-.2,maxPitch:1.37,fovFactor:.3,hasCollisions:!0},FirstPerson:{pitch:{near:0,far:0},yOffset:{near:.7,far:.7},posOffset:[0,1,0],range:{min:0,near:.75,far:.75,max:0},farSpeed:45,smoothFactor:0,isInterior:!0,nearPlane:.05,rollFactor:.5,yawLimit:1,minPitch:-.5,maxPitch:.5,fovFactor:0},Bonnet:{pitch:{near:-0,far:-0},yOffset:{near:.7,far:.7},posOffset:[.75,.75,0],range:{min:0,near:.75,far:.75,max:0},farSpeed:45,smoothFactor:.3,rollFactor:1,nearPlane:.1,yawLimit:0,minPitch:0,maxPitch:0,fovFactor:.2,static:!0},Bumper:{pitch:{near:-0,far:-0},yOffset:{near:.7,far:.7},posOffset:[1,.5,0],range:{min:0,near:0,far:0,max:0},farSpeed:45,smoothFactor:.3,hideVehicle:!0,rollFactor:1,nearPlane:.25,yawLimit:0,minPitch:0,maxPitch:0,fovFactor:.2,static:!0}};class _e{constructor(){a(this,"hasInit",!1);a(this,"autodrive",!1);a(this,"braking",!1);a(this,"softBraking",!1)}init(){r.onReady()}reset(){r.onReset()}update(s){}destroy(){}setInterior(){}setShadow(){}setGripFactor(){}setSpeedFactor(){}setShowWheel(){}setDriveMode(){}setDriverSide(){}setDriveLane(){}setHeadlightIntensity(s){}setAutodrive(s){this.autodrive=s}}a(_e,"id","vehicle"),a(_e,"name","Vehicle"),a(_e,"icon","/img/ico_veh_coupe.svg"),a(_e,"custom",{}),a(_e,"cameras",H);const jo=""+new URL("../assets/coupe_wheel.a5e44cdf.obj",import.meta.url).href,Xo=""+new URL("../assets/coach_main.8cd45813.obj",import.meta.url).href,Zo=""+new URL("../assets/coach_interior.6d4ae57a.obj",import.meta.url).href,Yo=""+new URL("../assets/coupe_dash.c2d78df2.obj",import.meta.url).href,qo=""+new URL("../assets/coupe_steering.4443a960.obj",import.meta.url).href,Ko=""+new URL("../assets/coach_window.870255d8.webp",import.meta.url).href,Wa={value:0},Qo=h=>{h.uniforms.shadow=Wa,h.fragmentShader=h.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform float shadow;
`),h.fragmentShader=h.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.directDiffuse *= 1.0 - shadow; //reflectedLight.indirectDiffuse *= min(1.0, 1.5 - shadow);
`)};class Jo{constructor(){a(this,"default",new Ht({color:8947848}));a(this,"grey",new V({color:6710886}));a(this,"wheel",new V({color:4473924}));a(this,"black",new V({color:3355443}));a(this,"tire",new V({color:2236962}));a(this,"tiremap",new V);a(this,"body",new Ht({color:16316664,specular:16777215,shininess:10}));a(this,"map",new Ht({specular:4473924,shininess:40}));a(this,"metal",new Ht({color:3881787,specular:5592405,shininess:20}));a(this,"redlight",new ri({color:6702148,emissive:16711680,roughness:.5,emissiveIntensity:0}));a(this,"rearlight",new ri({color:6702148,emissive:16711680,roughness:.5,emissiveIntensity:0}));a(this,"reverselight",new ri({color:6710852,emissive:16777096}));a(this,"headlight",new ri({color:6710886,emissive:16777181}));a(this,"window",new Ht({color:6712183,specular:8961023,shininess:30}));a(this,"windscreen",new V({color:5596791,transparent:!0,opacity:1}));a(this,"shadow",new Ze({color:0,colorWrite:!1,depthWrite:!1,side:Fo}));a(this,"null",new V({color:16711935}));a(this,"brakesOn",!1);this.makeShadowMaterial(this.map),this.makeShadowMaterial(this.body),this.makeShadowMaterial(this.metal),this.makeShadowMaterial(this.window),this.makeShadowMaterial(this.windscreen),this.makeShadowMaterial(this.grey),this.makeShadowMaterial(this.default),this.makeShadowMaterial(this.black),this.shadow.shouldCastShadow=!0,this.grey.needsCameraPosition=!0,this.wheel.needsCameraPosition=!0,this.black.needsCameraPosition=!0,this.tire.needsCameraPosition=!0,this.tiremap.needsCameraPosition=!0,this.windscreen.needsCameraPosition=!0,this.null.needsCameraPosition=!0}setMapForMaterial(s,e){this[s]&&(this[s].map=k(e))}makeShadowMaterial(s){s.onBeforeCompile=Qo}setShadow(s){Wa.value=s,this.body.shininess=10*(1-s),this.map.shininess=30*(1-s),this.metal.shininess=20*(1-s)}setBrakeLights(s,e=!1){this.brakesOn=s,s?e?this.redlight.emissiveIntensity=Math.max(.2,.2+L.softBrakeForce**2-.3):this.redlight.emissiveIntensity=.9:this.redlight.emissiveIntensity=0}getMaterialByName(s){let e=this.default,i=s.split("_")[1];return this[i]&&(e=this[i]),e}setOnObject(s){s.traverse(e=>{e.isMesh&&(e.material=this.getMaterialByName(e.name),e.material.shouldCastShadow&&(e.castShadow=!0))})}}const P=new Jo,p={fineTail:null,head:null,tail:null,vehicleIndex:0,vehicleNodeDidChange:!1,vehicleNode:null,initIndex:0,generation:0},d={},Dg=(h,s,e)=>{for(d.checkNode=e,d.dist=(e.p.x-h)*(e.p.x-h)+(e.p.z-s)*(e.p.z-s),d.closestDist=d.dist,d.closestNode=d.checkNode,d.closestFwdDist=d.dist,d.closestRearDist=d.dist,d.checkInterval=10;d.checkInterval>0;d.checkInterval-=9){for(d.checkMargin=d.checkInterval==10?1.9:1.2,d.closestFwdNode=d.closestNode,d.closestRearNode=d.closestNode,d.lastChance=!1,d.checkCount=0,d.checkNode=d.closestFwdNode;!(d.checkCount>=10||d.checkNode.i+d.checkInterval>p.tail.i);){if(d.checkInterval>1?d.checkNode=d.checkNode.next.next.next.next.next.next.next.next.next.next:d.checkNode=d.checkNode.next,d.dist=(d.checkNode.p.x-h)*(d.checkNode.p.x-h)+(d.checkNode.p.z-s)*(d.checkNode.p.z-s),d.dist<d.closestDist)d.lastChance=!1,d.closestDist=d.dist,d.closestFwdDist=d.closestDist,d.closestFwdNode=d.checkNode;else if(d.dist<d.closestDist*d.checkMargin)d.lastChance=!1;else if(!d.lastChance)d.lastChance=!0;else break;d.checkCount++}for(d.checkNode=d.closestRearNode,d.lastChance=!1,d.checkCount=0;!(d.checkCount>=10||d.checkNode.i-d.checkInterval<p.head.i);){if(d.checkInterval>1?d.checkNode=d.checkNode.prev.prev.prev.prev.prev.prev.prev.prev.prev.prev:d.checkNode=d.checkNode.prev,d.dist=(d.checkNode.p.x-h)*(d.checkNode.p.x-h)+(d.checkNode.p.z-s)*(d.checkNode.p.z-s),d.dist<d.closestDist)d.lastChance=!1,d.closestDist=d.dist,d.closestRearDist=d.closestDist,d.closestRearNode=d.checkNode;else if(d.dist<d.closestDist*d.checkMargin)d.lastChance=!1;else if(!d.lastChance)d.lastChance=!0;else break;d.checkCount++}d.closestFwdDist<d.closestRearDist?d.closestNode=d.closestFwdNode:d.closestNode=d.closestRearNode}return{n:d.closestNode,d2:d.closestDist}},ua=(h,s,e)=>{for(d.n=e,d.n0=e,d.fine=!1;d.n;)if(d.t=d.n.n.x*(s-d.n.p.z)-d.n.n.z*(h-d.n.p.x),d.t<0&&d.n.nextFine)if(d.fine){if(d.t1=d.n.nextFine.n.x*(s-d.n.nextFine.p.z)-d.n.nextFine.n.z*(h-d.n.nextFine.p.x),d.t1>0)break;d.n=d.n.nextFine}else{if(d.t1=d.n.next.n.x*(s-d.n.next.p.z)-d.n.next.n.z*(h-d.n.next.p.x),d.t1>0){d.n0=d.n,d.fine=!0;continue}if(!d.n.next){d.n0=d.n.prev;break}d.n=d.n.next}else if(d.t>0&&d.n.prevFine)if(d.fine)d.n=d.n.prevFine;else{if(d.t1=d.n.prev.n.x*(s-d.n.prev.p.z)-d.n.prev.n.z*(h-d.n.prev.p.x),d.t1<0){d.n0=d.n.prev,d.fine=!0;continue}d.n=d.n.prev}else{d.n.i?d.n0=d.n:d.n0=d.n.prev;break}if(d.n0.next||(d.n0=e.prev.prev,d.n=e.prev.prev),d.x1=d.n0.p.x,d.z1=d.n0.p.z,d.x2=d.n0.next.p.x,d.z2=d.n0.next.p.z,d.len=(d.x2-d.x1)*(d.x2-d.x1)+(d.z2-d.z1)*(d.z2-d.z1),d.t0=((h-d.x1)*(d.x2-d.x1)+(s-d.z1)*(d.z2-d.z1))/d.len,d.t0>1?d.t0=1:d.t0<0&&(d.t0=0),d.x1=d.n.p.x,d.z1=d.n.p.z,d.nf=d.n.next,d.n.nextFine)d.nf=d.n.nextFine;else{if(Math.floor(Math.sqrt((d.n.p.x-h)**2+(d.n.p.z-s)**2))<100)throw new Error("Midline failed to generate beyond tail "+p.tail.i+" with vehicle/head "+p.vehicleIndex+"/"+p.head.i);if(!d.nf)return d.x1=d.x1-h,d.z1=d.z1-s,{d:Math.sqrt(d.x1*d.x1+d.z1*d.z1),y:d.n.p.y,da:d.n.da,s:d.side<0?-1:1,g:d.n.g,t:0,n:d.n,nf:d.n,t1:0}}return d.x2=d.nf.p.x,d.z2=d.nf.p.z,d.len=(d.x2-d.x1)*(d.x2-d.x1)+(d.z2-d.z1)*(d.z2-d.z1),d.t1=((h-d.x1)*(d.x2-d.x1)+(s-d.z1)*(d.z2-d.z1))/d.len,d.t1>1?d.t1=1:d.t1<0&&(d.t1=0),d.x3=d.x1+d.t1*(d.x2-d.x1),d.z3=d.z1+d.t1*(d.z2-d.z1),d.x1=d.x3-h,d.z1=d.z3-s,d.side=d.x1*d.n.n.x+d.z1*d.n.n.z,{d:Math.sqrt(d.x1*d.x1+d.z1*d.z1),y:d.n.p.y+d.t1*(d.nf.p.y-d.n.p.y),da:d.n0.da+d.t0*(d.n0.next.da-d.n0.da),s:d.side<0?-1:1,g:d.n0.g+d.t0*(d.n0.next.g-d.n0.g),t:d.t0,n:d.n0,nf:d.nf,t1:d.t1}},Lg=(h,s,e)=>{var i;for(d.n=e;d.n;)if(d.t=d.n.n.x*(s-d.n.p.z)-d.n.n.z*(h-d.n.p.x),d.t<0&&d.n.next){if(d.t1=d.n.next.n.x*(s-d.n.next.p.z)-d.n.next.n.z*(h-d.n.next.p.x),d.t1>0)break;d.n=d.n.next}else if(d.t>0&&d.n.prev)d.n=d.n.prev;else break;return(i=d.n)!=null&&i.next||(d.n=e.prev.prev),d.x1=d.n.p.x,d.z1=d.n.p.z,d.x2=d.n.next.p.x,d.z2=d.n.next.p.z,d.len=(d.x2-d.x1)*(d.x2-d.x1)+(d.z2-d.z1)*(d.z2-d.z1),d.t=((h-d.x1)*(d.x2-d.x1)+(s-d.z1)*(d.z2-d.z1))/d.len,d.t>1?d.t=1:d.t<0&&(d.t=0),d.x3=d.x1+d.t*(d.x2-d.x1),d.z3=d.z1+d.t*(d.z2-d.z1),d.x1=d.x3-h,d.z1=d.z3-s,d.side=d.x1*d.n.n.x+d.z1*d.n.n.z,{d:Math.sqrt(d.x1*d.x1+d.z1*d.z1),y:d.n.p.y+d.t*(d.n.next.p.y-d.n.p.y),da:d.n.da+d.t*(d.n.next.da-d.n.da),s:d.side<0?-1:1,g:d.n.g+d.t*(d.n.next.g-d.n.g),t:d.t,n:d.n}},Mg=(h,s,e)=>{let i,n,t,c,m,w;return t=e.p.x,c=e.p.z,m=e.next.p.x,w=e.next.p.z,i=(m-t)*(m-t)+(w-c)*(w-c),n=((h-t)*(m-t)+(s-c)*(w-c))/i,isNaN(n)?0:Math.max(Math.min(n,1),0)},Rg=(h,s,e)=>(e.p.x-h)*e.n.x+(e.p.z-s)*e.n.z<0?-1:1;class $o{constructor(){a(this,"seaLevel",0)}getXZ(s,e){return 0}lookupXZ(s,e){return this.getXZ(s,e)}getGroundState(s,e,i,n,t=!1){return{h:0,f:1,r:!0}}getRoadsideHeight(s,e,i){return 0}}const ee=new $o,Ie={AWD:0,FWD:1,RWD:2},en={Driver:0,P1:1,P2:2,P3:3},tn={Cruise:0,Max:1},Fg=()=>{let h=Xe.speedControlTarget;Xe.set("speedControlTarget",Math.max(Math.min(r.tuning.topSpeed*3.6,h+5/Ls[L.units]),5))},Cg=()=>{let h=Xe.speedControlTarget;Xe.set("speedControlTarget",Math.max(Math.min(r.tuning.topSpeed*3.6,h-5/Ls[L.units]),5))},sn={type:0,mode:Ie.AWD,seat:en.Driver,steerRotationIndex:2,steerRotation:450,speedFactor:1,showWheel:!0,seatAdjustment:0,seatHeight:0,autodriveSide:-1,autodriveSideIndex:0,steerSpeedFactor:.75,speedControl:!1,speedControlMode:tn.Cruise,speedControlTarget:60,tuningConfig:null,tuningConfigMeta:null},Xe=new Me("Vehicle",sn,(h,s)=>!(h=="type"&&r.isLoading),(h,s)=>s),an={type:{readable:"Vehicle type",label:"TYPE",type:M.Enum,default:0,options:[]},mode:{readable:"Drive mode",label:"DRIVE MODE",type:M.Enum,default:Ie.AWD,options:[{readable:"AWD",label:"AWD"},{readable:"FWD",label:"FWD"},{readable:"RWD",label:"RWD"}],disabledForBike:!0}},Fs={Forward:"KeyW",Backward:"KeyS",Left:"KeyA",Right:"KeyD",Boost:"ShiftLeft",Reset:"KeyR",CameraMode:"KeyC",NextScene:"KeyE",PrevScene:"KeyQ",Autodrive:"KeyF",Handbrake:"Space",ToggleHandbrake:"KeyB",Headlights:"KeyH",StickySteer:"KeyV",Mute:"KeyM",Pause:"KeyP",ToggleUI:"KeyU",ToggleSpeedControl:"KeyJ",IncSpeedControl:"KeyI",DecSpeedControl:"KeyK",ToggleCinecam:"KeyT",ToggleDebug:"F4",CameraLeft:"Numpad4",CameraRight:"Numpad6",CameraUp:"Numpad8",CameraDown:"Numpad2"},it={toggleBoost:0,doubleTapBoost:!0,softSteer:1,steerSpeed:1,recenterSpeed:1.2,lockedSteerMode:0,lockedSteerSpeed:.6,accelFactor:.8,mapping:{...Fs}},He={settings:{accelFactor:{readable:"Acceleration power",desc:"Alters the maximum acceleration of the vehicle",type:M.Range,default:it.accelFactor,min:.1,max:1,precision:1},softSteer:{readable:"Steer style",desc:"Soft steering is more gentle; Quick steering is more direct",type:M.Enum,default:it.softSteer,labels:["Quick","Soft"]},steerSpeed:{readable:"Steer sensitivity",desc:"How quickly the wheels turn under input",type:M.Range,default:it.steerSpeed,min:.2,max:3,precision:1},recenterSpeed:{readable:"Re-center sensitivity",desc:"How quickly the wheels recenter when input is released",type:M.Range,default:it.recenterSpeed,min:.2,max:3,precision:1},lockedSteerMode:{readable:"Steer lock mode",desc:"When active, prevents the steer from re-centering",type:M.Enum,default:it.lockedSteerMode,labels:["Hold","Toggle"]},lockedSteerSpeed:{readable:"Locked steer sensitivity",desc:"Steer sensitivity when using steer lock",type:M.Range,default:it.lockedSteerSpeed,min:.2,max:1,precision:2},toggleBoost:{readable:"Boost mode",type:M.Enum,default:it.toggleBoost,labels:["Hold","Toggle"]},doubleTapBoost:{readable:"Double-tap to boost",desc:"Engage boost by double-tapping forwards",type:M.Boolean,default:it.doubleTapBoost}}},fe=new Me("Keys",it,(h,s)=>h=="mapping"?!0:h in He.settings?He.settings[h].type==M.Range?Na(s,He.settings[h].min,He.settings[h].max):He.settings[h].type==M.Enum?Oa(s,He.settings[h].labels.length):!0:!1,(h,s)=>h=="mapping"?s:h in He.settings?He.settings[h].type==M.Range?za(s,He.settings[h].precision):He.settings[h].enum==M.Enum?Ha(s):s:null);fe.updateMapping=()=>{fe.set("mapping",{...Fs,...fe.mapping},!0)};const rn={Keyboard:0,Mouse:1,Mobile:2,Gamepad:3},on=new Ms(rn.Keyboard),nn=ye(!1),ln=ye(0),hn=ye(0),dn=ye(0),cn=ye(0),_g=ye(0),gn=ye(0),fa=new Me("CompTracker",{time:0,startTime:0,progress:0,split1:0,split2:0,split3:0,split4:0,final:0,running:!1,finished:!1,isPersonalBest:!1,saving:!1,saved:!1,ghost:[],lines:[],checkpoints:[],skippedNodes:!1,frames:0,cumulativeTime:0,resolution:0,browser:0,offroad:!1,isPlayback:!1,playbackFinished:!1,realtime:0,uniqueID:null,usedController:!1,usedKeys:!1,usedMouse:!1,usedTouch:!1,pauseTime:0,restart:0,restartTimer:0,invalid:!1}),we={Button:0,Axis:1},Cs={Forward:{type:we.Button,index:7},Backward:{type:we.Button,index:6},Left:{type:we.Axis,index:0,sign:-1,max:1},Right:{type:we.Axis,index:0,sign:1,max:1},Boost:{type:we.Button,index:1},Reset:{type:we.Button,index:3},CameraMode:{type:we.Button,index:12},NextScene:{type:we.Button,index:15},PrevScene:{type:we.Button,index:14},Autodrive:{type:we.Button,index:0},Handbrake:{type:we.Button,index:5},ToggleHandbrake:{type:we.Button,index:4},Headlights:{type:we.Button,index:13},IncSpeedControl:null,DecSpeedControl:null,Mute:null,Pause:null,ToggleUI:null,ToggleSpeedControl:null,CameraLeft:null,CameraRight:null,CameraUp:null,CameraDown:null},st={steerSmoothing:.3,linearity:.25,deadzone:5,autoBoost:!1,controllerIndex:0,steerRange:.8,directSteer:!1,brakeSense:2,mapping:{...Cs}},Ue={settings:{directSteer:{readable:"Wheel mode",desc:"For wheel controllers - disables all steer input filtering",type:M.Boolean,default:st.directSteer,overrides:["steerSmoothing","steerRange","speedSteerFactor","linearity","deadzone"]},autoBoost:{readable:"Auto-boost at max throttle",desc:"Applies boost when at max throttle",type:M.Boolean,default:st.autoBoost},brakeSense:{readable:"Brake sensitivity",desc:"Controls how strongly the brake responds to input",type:M.Range,default:st.steerSmoothing,min:1,max:10,precision:0},steerSmoothing:{readable:"Steer smoothing",desc:"Applies gentle smoothing to the steering input",type:M.Range,default:st.steerSmoothing,min:0,max:1,precision:2},steerRange:{readable:"Steer range",desc:"Limits the maximum steering range",type:M.Range,default:st.steerRange,min:0,max:1,precision:2},linearity:{readable:"Steer linearity",desc:"Less linearity means more precision at small steer angles",type:M.Range,default:st.linearity,min:0,max:1,precision:2},deadzone:{readable:"Axis Deadzone %",desc:"Width of deadzone as a percentage",default:st.deadzone,type:M.Range,min:0,max:15,precision:1},controllerIndex:{readable:"Controller to use",default:st.controllerIndex,type:M.Enum,labels:["Controller 1","Controller 2","Controller 3","Controller 4"]}}},X=new Me("Gamepad",st,(h,s)=>h=="mapping"?!0:h in Ue.settings?Ue.settings[h].type==M.Range?Na(s,Ue.settings[h].min,Ue.settings[h].max):Ue.settings[h].type==M.Enum?Oa(s,Ue.settings[h].labels.length):!0:!1,(h,s)=>h=="mapping"?s:h in Ue.settings?Ue.settings[h].type==M.Range?za(s,Ue.settings[h].precision):Ue.settings[h].enum==M.Enum?Ha(s):s:!1);X.updateMapping=()=>{X.set("mapping",{...Cs,...X.mapping},!0)};const un={smoothing:.3,near:.35,fov:75,mode:0,isCinecam:!1,isInterior:!1},ke=new Me("Camera",un),fn={Forward:"Forward",Left:"Left",Right:"Right",Backward:"Backward",Handbrake:"Handbrake",ToggleHandbrake:"ToggleHandbrake",Boost:"Boost",Autodrive:"Autodrive",Reset:"Reset",NextScene:"NextScene",PrevScene:"PrevScene",StickySteer:"StickySteer",Headlights:"Headlights",CameraMode:"CameraMode",ToggleUI:"ToggleUI",ToggleDebug:"ToggleDebug",ToggleCinecam:"ToggleCinecam",ToggleSpeedControl:"ToggleSpeedControl",IncSpeedControl:"IncSpeedControl",DecSpeedControl:"DecSpeedControl",Mute:"Mute",Pause:"Pause",CinecamUp:"CinecamUp",CinecamDown:"CinecamDown",CinecamZoom:"CinecamZoom",CameraLeft:"CameraLeft",CameraRight:"CameraRight",CameraUp:"CameraUp",CameraDown:"CameraDown"},pa={Handbrake:!0,Autodrive:!0,Headlights:!0,StickySteer:!0,Boost:!1,CameraMode:!0,NextScene:!0,PrevScene:!0,ToggleUI:!0,ToggleDebug:!0,ToggleCinecam:!0,ToggleHandbrake:!0,ToggleSpeedControl:!0,Reset:!0,Mute:!0,Pause:!0},ma={Autodrive:!0,Headlights:!0,CameraMode:!0,NextScene:!0,PrevScene:!0,ToggleUI:!0,ToggleDebug:!0,ToggleCinecam:!0,ToggleSpeedControl:!0,Reset:!0,IncSpeedControl:!0,DecSpeedControl:!0,Mute:!0,Pause:!0,ToggleHandbrake:!0};let be,ji,oi,Mt;class pn{constructor(){a(this,"signal",{});a(this,"gamepadSignal",{});a(this,"filtered",{steer:0,brake:0,accel:0});a(this,"smooth",{keySteer:0,keyAccel:0,keyBrake:0,mouseSteer:0,gamepadSteer:0});a(this,"keySteerSmoother");a(this,"mouseSteerSmoother");a(this,"gamepadSteerSmoother");a(this,"keyState",{lastAccel:0,hasAccel:!1,hasBoost:!1});a(this,"held",{Autodrive:!1,Headlights:!1,Reset:!1});a(this,"toggled",{Handbrake:!1,Boost:!1});a(this,"listeners",{});a(this,"mouseLockCounter",0);a(this,"hasScreenInput",!1);a(this,"hasScreenSteer",!1);a(this,"hasScreenAccel",!1);a(this,"screenInput",{listeners:[],accel:0,brake:0,steer:0,reset:0});a(this,"hasGamepadInput",!1);a(this,"gamepadCheckTimer",1);a(this,"gamepadHeld",{});a(this,"deadzoneMin",.05);a(this,"deadzoneFactor",1.05);a(this,"gamepadLocked",!1);a(this,"updateDeadzoneBound",this.updateDeadzone.bind(this));a(this,"updateKeySteerSmootherBound",this.updateKeySteerSmoother.bind(this));a(this,"updateMouseSteerSmootherBound",this.updateMouseSteerSmoother.bind(this));a(this,"onToggleUseMouseBound",this.onToggleUseMouse.bind(this));a(this,"updateGamepadSteerSmootherBound",this.updateGamepadSteerSmoother.bind(this));a(this,"mouseReset",!1);a(this,"mouseToggles",[]);a(this,"mouseHasAccel",!1);a(this,"mouseHasBoost",!1);a(this,"mouseLastAccel",0);a(this,"v");a(this,"c");a(this,"onControllerChangedBound",this.onControllerChanged.bind(this));for(let s in fn)this.signal[s]=0,this.gamepadSignal[s]=0,this.listeners[s]=[];this.keySteerSmoother=new va,this.keyAccelSmoother=new Wt(.5),this.keyBrakeSmoother=new Wt(.5),this.mouseSteerSmoother=new Wt,this.gamepadSteerSmoother=new Wt,nn.subscribe(this.onScreenInputEnabled.bind(this))}updateDeadzone(){X.directSteer?this.deadzoneMin=0:this.deadzoneMin=X.deadzone/100,this.deadzoneFactor=1/(1-this.deadzoneMin)}initialise(){on.addListener(this.onControllerChangedBound),X.addListener("deadzone",this.updateDeadzoneBound),X.addListener("directSteer",this.updateDeadzoneBound),fe.addListener("any",this.updateKeySteerSmootherBound),te.addListener("useMouse",this.onToggleUseMouseBound),te.addListener("smoothing",this.updateMouseSteerSmootherBound),X.addListener("steerSmoothing",this.updateGamepadSteerSmootherBound),r.addListener("modelChanged",this.updateKeySteerSmootherBound)}onScreenInputEnabled(s){if(this.hasScreenInput=s,this.hasScreenSteer=!1,this.hasScreenAccel=!1,s)this.screenInput.listeners.push(ln.subscribe(e=>this.screenInput.accel=e)),this.screenInput.listeners.push(hn.subscribe(e=>this.screenInput.brake=e)),this.screenInput.listeners.push(gn.subscribe(e=>this.screenInput.boost=e)),this.screenInput.listeners.push(dn.subscribe(e=>this.screenInput.steer=e)),this.screenInput.listeners.push(cn.subscribe(e=>this.screenInput.reset=e));else for(;this.screenInput.listeners.length;)this.screenInput.listeners.pop()()}lockMouse(){this.mouseLockCounter++,te.useMouse&&(this.gamepadSignal.Left=0,this.gamepadSignal.Right=0)}unlockMouse(s=!1){s&&(this.mouseLockCounter=0),this.mouseLockCounter>0&&this.mouseLockCounter--}updateKeySteerSmoother(){this.keySteerSmoother.type!=fe.softSteer&&(fe.softSteer?this.keySteerSmoother=new va:this.keySteerSmoother=new Wt),this.keySteerSmoother.baseInterval=r.tuning.steerInterval,this.keySteerSmoother.sensitivity=fe.steerSpeed**2,this.keySteerSmoother.recenterSensitivity=fe.recenterSpeed**2}updateMouseSteerSmoother(){this.mouseSteerSmoother.baseInterval=(te.smoothing*2)**2}onToggleUseMouse(s){s||(this.gamepadSignal.Left=0,this.gamepadSignal.Right=0,this.smooth.mouseSteer=0)}updateGamepadSteerSmoother(){this.gamepadSteerSmoother.baseInterval=(X.steerSmoothing*2)**2}update(s){var e;if(this.updateKeys(s),ke.isCinecam&&this.updateCinecam(),this.hasScreenInput&&this.updateScreen(s),this.hasGamepadInput)this.updateGamepad(s),this.signal.Forward=Math.min(1,this.signal.Forward+this.gamepadSignal.Forward),this.signal.Backward=Math.min(1,this.signal.Backward+this.gamepadSignal.Backward),this.signal.CameraLeft=Math.min(1,this.signal.CameraLeft+this.gamepadSignal.CameraLeft),this.signal.CameraRight=Math.min(1,this.signal.CameraRight+this.gamepadSignal.CameraRight),this.signal.CameraUp=Math.min(1,this.signal.CameraUp+this.gamepadSignal.CameraUp),this.signal.CameraDown=Math.min(1,this.signal.CameraDown+this.gamepadSignal.CameraDown);else{if(this.signal.Forward==0&&r.speed<5&&(this.gamepadCheckTimer-=s,this.gamepadCheckTimer<=0&&(this.gamepadCheckTimer=1,(e=navigator.getGamepads)!=null&&e.call(navigator)))){let i=navigator.getGamepads()[X.controllerIndex]!=null;!this.hasGamepadInput&&i&&L.set("touchscreen",!1),this.hasGamepadInput=i}te.useMouse&&(this.updateMouse(s),this.signal.Forward=Math.min(1,this.signal.Forward+this.gamepadSignal.Forward),this.signal.Backward=Math.min(1,this.signal.Backward+this.gamepadSignal.Backward))}this.signal.ToggleHandbrake?(this.toggled.Handbrake=!this.toggled.Handbrake,this.on("ToggleHandbrake",this.toggled.Handbrake)):this.toggled.Handbrake&&this.signal.Handbrake&&(this.toggled.Handbrake=!1,this.on("ToggleHandbrake",!1)),this.signal.Handbrake=this.toggled.Handbrake||this.signal.Handbrake>0?1:0,this.filtered.steer=Math.min(Math.max(-1,this.smooth.keySteer+this.smooth.mouseSteer+this.smooth.gamepadSteer),1),this.hasScreenAccel||(this.signal.Forward=this.signal.Forward**2,this.signal.Backward=this.signal.Backward**2)}updateKeys(s){if(be=fe.mapping,this.signal.Forward=0,B.key[be.Forward]||B.key.ArrowUp?(this.hasScreenInput&&L.set("touchscreen",!1),!this.keyState.hasAccel&&fe.doubleTapBoost&&(!this.keyState.hasAccel&&je.appTime-this.keyState.lastAccel<.2&&(fe.toggleBoost?(this.toggled.Boost=!this.toggled.Boost,this.keyState.boostFromTap=this.toggled.Boost):this.keyState.boostFromTap=!0),this.keyState.lastAccel=je.appTime),this.signal.Forward=1,this.signal.Forward*=fe.accelFactor,this.keyState.hasAccel=!0):(this.keyState.hasAccel=!1,this.keyState.boostFromTap=!1),this.signal.Backward=0,(B.key[be.Backward]||B.key.ArrowDown)&&(this.signal.Backward=1),fe.lockedSteerMode==0?(this.signal.StickySteer=B.key[be.StickySteer]?1:0,this.toggled.StickySteer=!1):this.checkToggleKey("StickySteer",!1),this.signal.Left=0,(B.key[be.Left]||B.key.ArrowLeft)&&(this.signal.Left=1),this.signal.Right=0,(B.key[be.Right]||B.key.ArrowRight)&&(this.signal.Right=1),this.signal.StickySteer){let e=this.signal.Left-this.signal.Right;e&&(this.smooth.keySteer=this.keySteerSmoother.update(e,s*fe.lockedSteerSpeed*fe.lockedSteerSpeed))}else this.smooth.keySteer=this.keySteerSmoother.update(this.signal.Left-this.signal.Right,s);this.signal.Handbrake=B.key[be.Handbrake]?1:0,this.signal.CameraLeft=B.key[be.CameraLeft]?1:0,this.signal.CameraRight=B.key[be.CameraRight]?1:0,this.signal.CameraUp=B.key[be.CameraUp]?1:0,this.signal.CameraDown=B.key[be.CameraDown]?1:0,this.checkDebouncedKey("ToggleHandbrake",!1),this.keyState.boostFromTap?this.signal.Boost=1:fe.toggleBoost?(this.checkDebouncedKey("Boost",!1),this.signal.Boost&&(this.toggled.Boost=!this.toggled.Boost,this.keyState.boostFromTap=!1),this.signal.Boost=this.toggled.Boost):this.signal.Boost=B.key[be.Boost]?1:0,this.checkDebouncedKey("Reset"),this.checkDebouncedKey("Autodrive"),this.checkDebouncedKey("Headlights"),this.checkDebouncedKey("CameraMode"),this.checkDebouncedKey("NextScene"),this.checkDebouncedKey("PrevScene"),this.checkDebouncedKey("ToggleUI"),this.checkDebouncedKey("ToggleDebug"),this.checkDebouncedKey("ToggleCinecam"),this.checkDebouncedKey("ToggleSpeedControl"),this.checkDebouncedKey("IncSpeedControl"),this.checkDebouncedKey("DecSpeedControl"),this.checkDebouncedKey("Mute"),this.checkDebouncedKey("Pause")}updateCinecam(){this.signal.CinecamUp=B.mouseDown[0],this.signal.CinecamDown=B.mouseDown[2],this.signal.CinecamZoom=B.scrollDelta,B.scrollDelta=0}updateScreen(s){this.keyState.hasAccel||(this.screenInput.accel<0?this.signal.Backward=-this.screenInput.accel:this.signal.Forward=this.screenInput.accel),this.signal.Left=Math.min(0,Math.min(-this.signal.Left,this.screenInput.steer))*-1,this.signal.Right=Math.max(0,Math.max(this.signal.Right,this.screenInput.steer)),this.smooth.gamepadSteer=this.signal.Left-this.signal.Right,this.hasScreenSteer=this.smooth.gamepadSteer!=0,this.hasScreenAccel=this.screenInput.accel!=0,this.signal.Boost=this.screenInput.boost,this.signal.Boost&&(this.signal.Forward=Math.min(1,.5+this.signal.Forward)),this.screenInput.brake>0&&(r.direction>0?(this.signal.Backward=Math.min(Math.max(.5,r.speed/r.tuning.topSpeed*2),1),this.signal.Forward=0):(this.signal.Forward=Math.min(Math.max(.5,r.speed/r.tuning.topSpeed*2),1),this.signal.Backward=0)),this.screenInput.reset&&(this.screenInput.reset=0,this.signal.Reset=1)}resetByMouse(){this.mouseReset=!0}updateMouse(s){oi=te.mapping;let e,i;if(this.mouseLockCounter<=0)for(e in oi)te.clickInputMode==0&&(this.gamepadSignal[e]=0),oi[e]!=null&&(i=oi[e],te.clickInputMode==0&&te.doubleClickBoost&&e=="Forward"&&!this.mouseHasAccel&&B.mouseDown[i]&&je.appTime-this.mouseLastAccel<te.doubleClickInterval*1&&(this.mouseHasBoost=!0),ma[e]?B.mouseClick[i]&&(pa[e]&&(this.signal[e]=1),this.on(e,1)):te.clickInputMode==1?(B.mouseClick[i]&&(this.gamepadSignal[e]=!this.gamepadSignal[e]),e=="Forward"&&!Tt&&(this.gamepadSignal[e]*=te.accelFactor),this.signal[e]=this.signal[e]||this.gamepadSignal[e]):(this.gamepadSignal[e]=B.mouseDown[i]?1:0,e=="Forward"&&!Tt&&(this.gamepadSignal[e]*=te.accelFactor),this.signal[e]=Math.min(1,this.signal[e]+this.gamepadSignal[e])));this.gamepadSignal.Forward?this.mouseHasAccel=!0:this.mouseHasAccel&&(this.mouseHasAccel=!1,this.mouseHasBoost=!1,this.mouseLastAccel=je.appTime),this.mouseHasBoost&&(this.gamepadSignal.Boost=1,this.signal.Boost=1),this.mouseReset&&(this.mouseReset=!1,this.signal.Reset=1,this.gamepadSignal.Reset=1),B.mouse.y>window.innerHeight-200?(this.gamepadSignal.Left=0,this.gamepadSignal.Right=0):(this.gamepadSignal.Left=Math.min(1,Math.max(0,-(B.mouseScreen.x/te.steerBarWidth))),this.gamepadSignal.Right=Math.min(1,Math.max(0,B.mouseScreen.x/te.steerBarWidth)));let n=this.gamepadSignal.Left-this.gamepadSignal.Right;n<0?n=n*te.linearity+n*n*(1-te.linearity)*-1:n=n*te.linearity+n*n*(1-te.linearity),te.smoothing>0?this.smooth.mouseSteer=this.mouseSteerSmoother.update(n,s):this.smooth.mouseSteer=n,n!=0&&Tt&&!fa.usedMouse&&(fa.usedMouse=!0,console.log("USED MOUSE"))}updateGamepad(s){var i;if(ji=X.mapping,Mt=(i=navigator.getGamepads)==null?void 0:i.call(navigator)[X.controllerIndex],!this.gamepadLocked)if(Mt){for(let n in ji)this.getGamepadValue(n);this.gamepadSignal.Forward*=1-this.gamepadSignal.Backward,X.autoBoost&&(this.signal.Boost=!!this.signal.Boost||this.gamepadSignal.Forward>.99)}else console.warn("Lost gamepad input"),this.hasGamepadInput=!1,this.gamepadSignal.Forward=0,this.gamepadSignal.Backward=0;let e=this.gamepadSignal.Left-this.gamepadSignal.Right;X.directSteer?this.smooth.gamepadSteer=e:(e*=X.steerRange,e<0?e=e*X.linearity+e*e*(1-X.linearity)*-1:e=e*X.linearity+e*e*(1-X.linearity),X.steerSmoothing>0?this.smooth.gamepadSteer=this.gamepadSteerSmoother.update(e,s,!0):this.smooth.gamepadSteer=e)}checkDebouncedKey(s,e=!0){this.signal[s]=0,B.key[be[s]]?this.held[s]||(this.signal[s]=1,this.held[s]=!0,e&&this.on(s)):this.held[s]=!1}checkToggleKey(s,e=!0){this.checkDebouncedKey(s,e),this.signal[s]&&(this.toggled[s]=!this.toggled[s]),this.signal[s]=this.toggled[s]}getGamepadValue(s,e=!1){if(this.gamepadSignal[s]=0,this.c=ji[s],this.c)if(this.c.type==we.Button&&Mt.buttons[this.c.index])this.v=Math.abs(Mt.buttons[this.c.index].value)||0,this.v==0&&Mt.buttons[this.c.index].pressed&&(this.v=1),this.v>.5?ma[s]?this.gamepadHeld[s]||(this.gamepadHeld[s]=!0,pa[s]&&(this.signal[s]=1),this.on(s,1)):this.signal[s]=this.v:this.gamepadHeld[s]=!1,this.gamepadSignal[s]=this.v;else{let i=Mt.axes[this.c.index]||0;this.c.sign<0?this.c.mode==2?i=1-Math.max(0,i):this.c.mode==1?i=1-(i+1)/2:i=-i:this.c.mode==2?i=Math.max(0,-i):this.c.mode==1&&(i=(i+1)/2),i=Math.max(0,Math.min(1,(i-this.deadzoneMin)*this.deadzoneFactor)),X.directSteer&&s=="Backward"&&(i=Math.min(1,i*X.brakeSense)),this.gamepadSignal[s]=i}}onControllerChanged(s){}addListener(s,e){typeof e=="function"&&(this.listeners[s].includes(e)||this.listeners[s].push(e))}removeListener(s,e){if(!(s in this.listeners))return;let i=this.listeners[s].indexOf(e);i>=0&&this.listeners[s].splice(i,1)}on(s,e=null){for(let i of this.listeners[s])i(e)}lockGamepad(){this.gamepadLocked=!0}unlockGamepad(){this.gamepadLocked=!1}}class va{constructor(s=1){a(this,"type",1);a(this,"interval",1);a(this,"baseInterval",1);a(this,"sensitivity",1);a(this,"recenterSensitivity",1);a(this,"current",0);a(this,"timer",0);a(this,"origin",0);a(this,"target",0);a(this,"hasInput",!1);this.baseInterval=s}update(s,e){return s!=0&&(!this.hasInput||s!=this.target)?(this.hasInput=!0,this.origin=this.current,this.target=s,this.interval=Math.min(1,Math.abs(this.current-this.target))*this.baseInterval,Math.sign(s)!==Math.sign(this.current)&&(this.interval*=1/Math.abs(s-this.current)),this.timer=0,this.timeLerp=0):this.hasInput&&s==0&&(this.timer=0,this.hasInput=!1,this.origin=this.current,this.target=0,this.interval=Math.abs(this.current-this.target)*this.baseInterval,this.timeLerp=0),this.hasInput?e*=this.sensitivity:e*=this.recenterSensitivity,e*=.75,this.timeLerp<1&&(this.timer+=e,this.timeLerp=Math.min(1,this.timer/this.interval),this.squareLerp=Math.sqrt(this.timeLerp),this.lerp=this.smoothLerp(this.squareLerp),this.current=this.origin*this.lerp+this.target*(1-this.lerp)),this.current}smoothLerp(s){return s=Math.min(1,s),-1*(3-s*2)*s*s+1}}class Wt{constructor(s=1){a(this,"type",0);a(this,"interval",1);a(this,"baseInterval",1);a(this,"sensitivity",1);a(this,"recenterSensitivity",1);a(this,"current",0);a(this,"dir");a(this,"a");this.baseInterval=s}update(s,e){return this.dir=s<0?-1:1,this.temper=1-Math.abs(this.current),(this.dir<0&&this.current>0||this.dir>0&&this.current<0)&&(this.temper=1),s==0?(this.interval=this.baseInterval,this.temper=1,e*=this.recenterSensitivity):(e*=this.sensitivity*.4,this.interval=this.baseInterval),this.temper==0?this.a=0:this.a=Math.min(1,e*6/this.interval)*this.temper,this.current=this.current*(1-this.a)+s*this.a,this.current}}const R=new pn;let ne=-9.81;const wt={Tarmac:0,Gravel:1,Ice:2},yi=["tarmac","gravel","ice"],Ye=""+new URL("../assets/motor_01.5c7ff2f7.mp3",import.meta.url).href,Ba=""+new URL("../assets/brake.fe62943d.mp3",import.meta.url).href,Va=""+new URL("../assets/suspension.1c4c4b73.mp3",import.meta.url).href,Ga=""+new URL("../assets/roll_tarmac_01.946ae363.mp3",import.meta.url).href,ja=""+new URL("../assets/roll_tarmac_int.e8cc8d26.mp3",import.meta.url).href,$t=""+new URL("../assets/roll_gravel.81af40f4.mp3",import.meta.url).href,ei=""+new URL("../assets/roll_gravel_int.c7b362d0.mp3",import.meta.url).href,mn=""+new URL("../assets/roll_ice.e358f630.mp3",import.meta.url).href,vn=""+new URL("../assets/roll_ice_int.66845f3c.mp3",import.meta.url).href,Xa=""+new URL("../assets/skid_tarmac.2e809198.mp3",import.meta.url).href,Za=""+new URL("../assets/skid_tarmac_int.98007200.mp3",import.meta.url).href,Ya=""+new URL("../assets/skid_wet.b41804bd.mp3",import.meta.url).href,qa=""+new URL("../assets/skid_wet_int.2f3a8990.mp3",import.meta.url).href,Ka=""+new URL("../assets/hit_01.9e9c259f.mp3",import.meta.url).href,Qa=""+new URL("../assets/hit_01_int.c2f91a7b.mp3",import.meta.url).href,Ja=""+new URL("../assets/hit_02.69c75a35.mp3",import.meta.url).href,$a=""+new URL("../assets/hit_02_int.44f13e76.mp3",import.meta.url).href,er=""+new URL("../assets/hit_03.28674fc6.mp3",import.meta.url).href,tr=""+new URL("../assets/hit_03_int.00b2a132.mp3",import.meta.url).href,ir=""+new URL("../assets/scrape_metal.417cfe49.mp3",import.meta.url).href,sr=""+new URL("../assets/scrape_metal_int.76a3645c.mp3",import.meta.url).href,Xi={engine:Ye,boost:Ye,brake:Ba,roll:{tarmac:{ext:Ga,int:ja},gravel:{ext:$t,int:ei},ice:{ext:mn,int:vn}},skid:{tarmac:{ext:Xa,int:Za},gravel:{ext:$t,int:ei},ice:{ext:Ya,int:qa}},hit:[{ext:Ka,int:Qa},{ext:Ja,int:$a},{ext:er,int:tr}],scrape:{ext:ir,int:sr},suspension:Va},ct=2,wa=.6,wn=.15,xn=.7,yn=.2;let Sn=.5;const bn=.3;class _s{constructor(s,e={}){a(this,"sounds",{engine:null,boost:null,brake:null,wheels:[{roll:[],skid:[],sus:null}],hits:[],scrape:null});a(this,"interiorSounds",{engine:null,boost:null,brake:null,wheels:[],hits:[],scrape:null});a(this,"exteriorSounds",{engine:null,boost:null,brake:null,wheels:[],hits:[],scrape:null});a(this,"interiorVol",1);a(this,"ready",!1);a(this,"vc");a(this,"inputs");a(this,"vol",0);a(this,"decel",!1);a(this,"lerpTarget",2);a(this,"speedTarget",0);a(this,"t1");a(this,"accelPower",0);a(this,"update");a(this,"boostT",0);a(this,"brakeT",0);a(this,"tls",[0,0,0,0]);a(this,"tss",[0,0,0,0]);a(this,"surfaces",[0,0,0,0]);a(this,"tl");a(this,"maxAud");a(this,"stopNextFrame",[]);a(this,"coll",!1);a(this,"hitIndex",0);a(this,"hitSound");a(this,"lastScrape",0);a(this,"loadStatus",{count:0,loaded:0});a(this,"positions",{wheelBase:0,axleWidth:0});a(this,"loadIndex",0);a(this,"onInteriorChangedBound",this.onInteriorChanged.bind(this));for(let i in e){if(!(i in Xi)){console.warn("VEHICLE AUDIO: Invalid audio key ",i);continue}Xi[i]}this.vc=s,this.inputs=this.vc.inputs,ke.addListener("isInterior",this.onInteriorChangedBound),this.update=this.updateNull}reset(){this.vol=0,this.lerpTarget=2}destroy(){ke.removeListener("isInterior",this.onInteriorChangedBound);for(let s of this.container.children)s.type=="Audio"&&s.setVolumeStoppable(0);this.container.clear()}updateNull(){}updateLive(s){this.updateEngine(s,this.vc.inputs),this.updateBoost(),this.updateBrakes(),this.updateWheels(s,this.vc.wheels),this.updateCollisions()}updateEngine(s,e){let i=this.sounds.engine;i&&(this.vc.powerLerp*.8,e.accel<0&&r.direction>0,this.accelPower=.4+Math.abs(e.accel)/(this.vc.tuning.speedFactor*this.vc.tuning.accel)*.6,e.accel!=0?(this.decel&&(this.vol+=.2,this.decel=!1),this.vol+=s*2,this.vol=Math.min(1,this.vol,this.accelPower),this.speedTarget=Math.min(r.speed,this.vc.tuning.topSpeed+10)/15+2,this.lerpTarget=this.lerpTarget*.95+this.speedTarget*.05,i.setPlaybackRate(this.lerpTarget*4),this.t1=(1-this.smoothstep(this.vol))*wa,i.setVolume(this.t1*this.interiorVol*ce.engine)):this.vol>0?(this.decel==!1&&(this.lerpTarget-=.05),this.decel=!0,this.vol-=s,this.vol=Math.max(0,this.vol),this.t1=this.vol*wa,i.setVolume(this.t1*this.interiorVol*ce.engine)):i.setVolume(0))}updateBoost(){if(this.boostV=0,r.hasAccel&&r.hasBoost){let s=1-this.vc.powerLerp;this.boostV=.5+this.vc.powerLerp/2,this.boostT=this.boostT*.9+.1*s,s=1+(1-s)/2,this.sounds.boost.setPlaybackRate(1+s*5)}else this.boostT*=.95;this.boostV=this.boostV*xn*this.accelPower*this.interiorVol*ce.engine,this.boostV>1&&(this.boostV=1),this.sounds.boost.setVolumeStoppable(this.boostV)}updateBrakes(){if(!this.vc.braking||r.isAirborne||this.vc.softBraking){this.sounds.brake.setVolumeStoppable(0);return}let s=(this.vc.wheels[2].downforce+this.vc.wheels[3].downforce)/2;this.brakeT=this.brakeT*.9+.1*Math.min(s,Math.max(0,(r.speed-20)/20)),this.sounds.brake.setPlaybackRate(1),this.sounds.brake.setVolumeStoppable(this.brakeT*wn*this.vc.brakeLerp*this.interiorVol*ce.brakes)}updateWheels(s,e){let i=Math.max(0,Math.min(1,this.vc.speedLerp-.01))*Sn*ce.roll,n;for(let t of e){if(t.i>=this.sounds.wheels.length)break;n=this.sounds.wheels[t.i],this.maxAud=0;let c=.05;t.slip>c&&(this.maxAud=(Math.abs(t.latDirDot)-c)/(1-c)),t.locked&&(this.maxAud=Math.max(this.maxAud,Math.min(1,(Math.abs(t.lonDirDot*t.speed)-2)/4))),t.shockFactor==0&&(this.maxAud=0),this.tl=this.tls[t.i],this.maxAud>0?this.tl=this.tl*.95+.05*this.maxAud:this.tl=this.tl*.8,t.shockFactor<.25&&(this.tl*=t.shockFactor*4),this.surfaces[t.i]!=t.groundState.s&&(n.skid[this.surfaces[t.i]].setVolumeStoppable(0),n.roll[this.surfaces[t.i]].setVolumeStoppable(0),this.surfaces[t.i]=t.groundState.s),t.shockFactor==0?n.roll[t.groundState.s].setVolumeStoppable(.01):n.roll[t.groundState.s].setVolumeStoppable(i),n.roll[t.groundState.s].setPlaybackRate(.6+this.vc.speedLerp*.4),n.skid[t.groundState.s].setVolumeStoppable(bn*this.tl*ce.skid),this.tls[t.i]=this.tl;let m=this.tss[t.i],w=-t.shockVel;w<1.5?this.tl=0:(w=(w-1.5)**2,this.tl=Math.max(Math.min(1,w),m)),this.tl>m?m=this.tl:m=m*.8,this.tss[t.i]=m,t.i<2?n.sus.setVolumeStoppable(m*yn*this.interiorVol*ce.roll):n.sus.setVolumeStoppable(0)}}updateCollisions(){this.vc.didCollide&&!this.vc.collisionsDisabled?this.coll?(this.sounds.scrape.position.copy(this.vc.collisionPos),r.speed>1?this.sounds.scrape.setVolumeStoppable(Math.min(1,this.vc.collisionStrength*2)*ce.collisions):this.sounds.scrape.setVolumeStoppable(Math.min(1,this.vc.collisionStrength*2*r.speed)*ce.collisions),this.sounds.scrape.isPlaying||this.sounds.scrape.play(),this.lastScrape=je.appTime):(this.coll=!0,this.hitSound=this.sounds.hits[this.hitIndex],this.hitSound.isPlaying||(this.hitSound.position.copy(this.vc.collisionPos),this.hitSound.detune=Math.random()*-1200+600,this.hitSound.setVolume(Math.min(1,this.vc.collisionStrength*.3)*ce.collisions),this.hitSound.play()),this.hitIndex=(this.hitIndex+1)%2):this.coll&&je.appTime-this.lastScrape>.1&&(this.coll=!1,this.sounds.scrape.setVolumeStoppable(0))}init(){this.loadIndex++,this.update=this.updateNull,this.ready=!1,this.loadStatus={count:0,loaded:0},this.positions.wheelBase=this.vc.metrics.wheelBase,this.positions.axleWidth=this.vc.metrics.axleWidth,this.positions.wheels=this.vc.layout.wheels,this.container=r.audioObj;let s=Xi;this.loadSound(s.engine,"engine",this.vc.name),this.loadSound(s.boost,"boost",this.vc.name),this.loadSound(s.brake,"brake",this.vc.name),this.loadWorldSounds(s.hit,s.scrape,this.vc.name);for(let e of this.exteriorSounds.wheels)for(let i in e)if(e[i].length)for(let n of e[i])n&&(n.stop(),n.removeFromParent());else e[i].stop(),e[i].removeFromParent();this.exteriorSounds.wheels.length=0;for(let e of this.interiorSounds.wheels)for(let i in e)if(e[i].length)for(let n of e[i])n&&(n.stop(),n.removeFromParent());else e[i].stop(),e[i].removeFromParent();this.interiorSounds.wheels.length=0;for(let e=0;e<this.positions.wheels.length;e++)this.loadWheelSounds(e,this.positions.wheels[e],{roll:s.roll,skid:s.skid,sus:s.suspension},this.vc.name+"_wheel_"+e);this.lerpTarget=0,this.speedTarget=0}loadSound(s,e,i){this.loadStatus.count++;let n=this.loadIndex;de.getPositionalAudio(s,t=>{n===this.loadIndex&&(this.sounds[e]&&(this.interiorSounds[e].stop(),this.interiorSounds[e].removeFromParent(),this.exteriorSounds[e].stop(),this.exteriorSounds[e].removeFromParent()),this.interiorSounds[e]=t,this.exteriorSounds[e]=t,(e=="engine"||e=="engine2")&&(t.setLoop(!0),t.setLoopStart(.1),t.setLoopEnd(t.buffer.duration-.1),t.setRefDistance(this.positions.wheelBase*2),t.setRolloffFactor(ct),t.position.set(this.positions.wheelBase,.4,0),t.setVolume(0),t.play()),(e=="brake"||e=="boost")&&(t.setLoop(!0),t.setLoopStart(.1),t.setLoopEnd(t.buffer.duration-.1),t.setRefDistance(this.positions.wheelBase*2),t.setRolloffFactor(ct),t.position.set(this.positions.wheelBase/2,.4,0),t.setVolumeStoppable(0)),t.name=e,this.container.add(t),this.onSoundLoaded())},this.sounds[e],i)}loadWorldSounds(s,e,i){for(let t=0;t<s.length;t++)this.loadHit(s[t],t,i);let n=this.loadIndex;this.loadStatus.count++,de.getPositionalAudio(e.ext,t=>{n===this.loadIndex&&(this.exteriorSounds.scrape&&(this.exteriorSounds.scrape.stop(),this.container.remove(this.exteriorSounds.scrape)),this.exteriorSounds.scrape=t,t.setLoop(!0),t.setLoopStart(.1),t.setLoopEnd(t.buffer.duration-.1),t.setVolumeStoppable(0),t.setRefDistance(8),t.setRolloffFactor(ct),t.name="scrape_ext",t.position.set(2,.5,0),this.container.add(this.exteriorSounds.scrape),this.onSoundLoaded())},this.exteriorSounds.scrape,i),this.loadStatus.count++,de.getPositionalAudio(e.int,t=>{n===this.loadIndex&&(this.interiorSounds.scrape&&(this.interiorSounds.scrape.stop(),this.container.remove(this.interiorSounds.scrape)),this.interiorSounds.scrape=t,t.setLoop(!0),t.setLoopStart(.1),t.setLoopEnd(t.buffer.duration-.1),t.setVolumeStoppable(0),t.setRefDistance(8),t.setRolloffFactor(ct),t.name="scrape_int",t.position.set(2,.5,0),this.container.add(this.interiorSounds.scrape),this.onSoundLoaded())},this.interiorSounds.scrape,i)}loadHit(s,e,i){let n=this.loadIndex;this.loadStatus.count++,de.getPositionalAudio(s.ext,t=>{n===this.loadIndex&&(this.exteriorSounds.hits[e]=t,t.setRefDistance(5),t.setRolloffFactor(ct*3),t.setVolumeStoppable(0),this.container.add(t),t.onEnded=()=>{t.stop()},t.name="hit_ext_"+e,this.onSoundLoaded())},this.exteriorSounds.hits[e],i),this.loadStatus.count++,de.getPositionalAudio(s.int,t=>{n===this.loadIndex&&(this.interiorSounds.hits[e]=t,t.setRefDistance(5),t.setRolloffFactor(ct*3),t.setVolumeStoppable(0),this.container.add(t),t.onEnded=()=>{t.stop()},t.name="hit_int_"+e,this.onSoundLoaded())},this.interiorSounds.hits[e],i)}loadWheelSounds(s,e,i,n){var S,C,F,_;let t=this.loadIndex,c=Math.random()*.15+.2*s,m=this.exteriorSounds.wheels[s]??{},w=this.interiorSounds.wheels[s]??{};for(let T=0;T<yi.length;T++){let U=yi[T];this.loadStatus.count++,de.getPositionalAudio(i.roll[U].ext,ie=>{t===this.loadIndex&&this.onWheelSoundLoaded(ie,m,"roll",T,e,c)},(S=m.roll)==null?void 0:S[T],n+"_roll_ext_"+U),this.loadStatus.count++,de.getPositionalAudio(i.roll[U].int,ie=>{t===this.loadIndex&&this.onWheelSoundLoaded(ie,w,"roll",T,e,c)},(C=w.roll)==null?void 0:C[T],n+"_roll_int_"+U),this.loadStatus.count++,de.getPositionalAudio(i.skid[U].ext,ie=>{t===this.loadIndex&&this.onWheelSoundLoaded(ie,m,"skid",T,e,c)},(F=m.roll)==null?void 0:F[T],n+"_skid_ext_"+U),this.loadStatus.count++,de.getPositionalAudio(i.skid[U].int,ie=>{t===this.loadIndex&&this.onWheelSoundLoaded(ie,w,"skid",T,e,c)},(_=w.roll)==null?void 0:_[T],n+"_skid_int_"+U)}this.loadStatus.count++,de.getPositionalAudio(i.sus,T=>{t===this.loadIndex&&(m.sus&&(m.sus.stop(),m.sus.removeFromParent(),delete m.sus),m.sus=T,w.sus=T,T.setLoop(!0),T.setLoopStart(.1),T.setLoopEnd(T.buffer.duration-.1),T.setRefDistance(this.positions.axleWidth*.64),T.setRolloffFactor(ct),T.setVolumeStoppable(0),T.offset=c*T.buffer.duration,T.detune=Math.random()*-400,T.name="sus",T.position.x=e.x,T.position.z=e.z,this.container.add(T),this.onSoundLoaded())},m.sus,n),this.exteriorSounds.wheels[s]=m,this.interiorSounds.wheels[s]=w}onWheelSoundLoaded(s,e,i,n,t,c=0){e[i]||(e[i]=[]),e[i][n]&&(e[i][n].stop(),e[i][n].removeFromParent(),delete e[i][n]),s.setLoop(!0),s.setLoopStart(.1),s.setLoopEnd(s.buffer.duration-.1),s.setVolumeStoppable(0),s.setRefDistance(this.positions.wheelBase*2),s.setRolloffFactor(ct),s.offset=c*s.buffer.duration,s.name=i+"_"+n,s.position.x=t.x,s.position.z=t.z,this.container.add(s),e[i][n]=s,this.onSoundLoaded()}onSoundLoaded(){this.ready||(this.loadStatus.loaded++,this.loadStatus.loaded>=this.loadStatus.count&&(this.ready=!0,ke.isInterior?this.sounds=this.interiorSounds:this.sounds=this.exteriorSounds,de.hasInit?this.update=this.updateLive:de.addInitListener(()=>{this.update=this.updateLive})))}onInteriorChanged(s){this.interiorVol=s?.5:1,this.ready&&(this.suspendInteriorExterior(),s?this.sounds=this.interiorSounds:this.sounds=this.exteriorSounds)}suspend(){this.ready&&(this.suspendInteriorExterior(),this.sounds.engine.setVolumeStoppable(0),this.sounds.boost.setVolumeStoppable(0),this.sounds.brake.setVolumeStoppable(0))}suspendInteriorExterior(){for(let s of this.sounds.hits)s.setVolumeStoppable(0);this.sounds.scrape.setVolumeStoppable(0);for(let s of this.sounds.wheels){for(let e in s.roll)s.roll[e].setVolumeStoppable(0);for(let e in s.skid)s.skid[e].setVolumeStoppable(0);s.sus&&s.sus.setVolumeStoppable(0)}}smoothstep(s){return-1*(3-s*2)*s*s+1}}const ni=new Ms(0),Zi=new Ms(null),$i=.033,xa=1-$i;class An{constructor(){a(this,"urgent",[]);a(this,"priority",[]);a(this,"queue",[]);a(this,"noneQueued",!0);a(this,"distribute",!1);a(this,"startTime");a(this,"maxTime");a(this,"timer");a(this,"hasLoaded");a(this,"frameFraction",2);a(this,"frameFraction2",4);a(this,"noneQueuedTime",0);a(this,"hasInit",!1);a(this,"backedUp",!1);a(this,"debugCounter",0);a(this,"smoothDT",16);a(this,"smoothMaxTime",3);a(this,"maxUrgent",0);a(this,"maxPriority",0);a(this,"latestProg",0);a(this,"extraPriority",10)}update(s){}updateLive(s){if(!this.noneQueued)if(this.smoothDT=s*$i+this.smoothDT*xa,this.smoothDT>100&&(this.smoothDT=100),this.distribute?this.queue.length<2?this.maxTime=this.smoothDT/5:this.queue.length<4?this.maxTime=this.smoothDT/4:this.queue.length<7?this.maxTime=this.smoothDT/3:this.queue.length<18?this.maxTime=this.smoothDT/2:this.queue.length<30?this.maxTime=this.smoothDT*.75:this.maxTime=this.smoothDT:(this.maxTime=this.smoothDT/2,this.smoothMaxTime=this.maxTime),this.maxTime<1&&(this.maxTime=1),this.smoothMaxTime=this.maxTime*$i+this.smoothMaxTime*xa,this.maxMaxTime=this.smoothMaxTime*2,this.curTime=0,this.urgent.length){this.startTime=Date.now();do this.urgent[0].load()&&this.urgent.shift();while(this.urgent.length&&Date.now()-this.startTime<this.smoothMaxTime)}else if(this.priority.length){this.startTime=Date.now();do this.priority[0].load()&&this.priority.shift();while(this.priority.length&&Date.now()-this.startTime<this.smoothMaxTime)}else if(this.queue.length){this.startTime=Date.now(),this.testTimer=0;do{if(this.distribute&&this.queue[0].deadline<=p.vehicleIndex&&this.curTime<this.maxMaxTime&&!this.queue[0].didPrint){let e=this.queue[0];e.didPrint=!0,G.add("LOAD QUEUE: Job exceeded deadline: "+e.label+", "+e.deadline+" @ "+p.vehicleIndex)}this.hasLoaded=this.queue[0].load(),this.hasLoaded==!0?(this.curTime>this.maxMaxTime&&console.warn("LOAD QUEUE: Overran with process",this.queue[0].label,"by",this.curTime-this.maxMaxTime,this.testTimer),this.testTimer=0,this.queue.shift()):this.hasLoaded==null&&this.queue.push(this.queue.shift()),this.testTimer++,this.curTime=Date.now()-this.startTime}while(this.queue.length&&(this.curTime<this.smoothMaxTime||this.distribute&&this.queue[0].deadline<=p.vehicleIndex&&this.curTime<this.maxMaxTime))}else this.noneQueued=!0}updateInitialise(s){if(this.maxTime=s>17?17:s,this.maxMaxTime=this.maxTime*2,this.curTime=0,this.urgent.length){this.startTime=Date.now();do this.urgent[0].load()&&this.urgent.shift();while(this.urgent.length&&Date.now()-this.startTime<this.maxTime);this.urgent.length&&Zi.set(this.urgent[0].stage),this.maxUrgent=Math.max(this.urgent.length,this.maxUrgent),this.maxPriority=Math.max(this.priority.length,this.maxPriority),this.maxUrgent+this.maxPriority>0&&(this.latestProg=Math.max(this.latestProg,1-(this.urgent.length+this.priority.length)/(this.maxUrgent+this.maxPriority)),this.latestProg<1&&ni.set(this.latestProg))}else if(this.priority.length){this.startTime=Date.now();do this.priority[0].load()&&this.priority.shift();while(this.priority.length&&Date.now()-this.startTime<this.maxTime);this.priority.length?Zi.set(this.priority[0].stage):Zi.set("Rendering"),this.maxUrgent=Math.max(this.urgent.length,this.maxUrgent),this.maxPriority=Math.max(this.priority.length,this.maxPriority),this.maxUrgent+this.maxPriority>0&&(this.latestProg=Math.max(this.latestProg,1-(this.urgent.length+this.priority.length)/(this.maxUrgent+this.maxPriority)),this.latestProg<1&&ni.set(this.latestProg))}else G.add("LoadQueue: Initialised in "+(je.appTime-this.resetTime).toFixed(3)),this.onInitialiseFinished(),ni.set(1),this.hasInit=!0,this.update=this.updateLive}onInitialiseFinished(){}updateUrgently(s){}clear(){this.queue.length=0,this.priority.length=0,this.urgent.length=0,this.noneQueued=!0}reset(){this.resetTime=je.appTime,this.clear(),ni.set(0),this.hasInit=!1,this.backedUp=!1,this.extraPriority=10,this.maxUrgent=0,this.maxPriority=0,this.latestProg=0,this.update=this.updateInitialise}updateFrameFraction(){}addJob(s,e=p.tail.i,i="",n="",t=!1,c=!1){t?c?(this.urgent.push({load:s,deadline:e,label:i,stage:n}),this.maxUrgent=Math.max(this.urgent.length,this.maxUrgent)):(this.priority.push({load:s,deadline:e,label:i,stage:n}),this.maxPriority=Math.max(this.priority.length,this.maxPriority)):this.queue.push({load:s,deadline:e,label:i,stage:n}),this.noneQueued=!1,this.hasInit&&(this.queue.length>30?this.backedUp||(G.add("LOAD: Queue is backed up: "+this.queue.length),this.backedUp=!0):this.backedUp&&this.queue.length<21&&(G.add("LOAD: Queue clearing: "+this.queue.length),this.backedUp=!1))}}const Is=new An;class Dn{constructor(s,e=null,i=(n,t)=>t){a(this,"listeners",{any:[]});a(this,"value",{});a(this,"default",{});a(this,"storageKey",null);for(let t in s)this.default[t]=JSON.parse(JSON.stringify(s[t]));this.storageKey=e;let n=!1;if(e&&localStorage.getItem(e))try{let t=i(e,JSON.parse(localStorage.getItem(e)));if(s)for(let c in s)c in t?(this.value[c]=t[c],this[c]=t[c]):(this.value[c]=s[c],this[c]=s[c]);else for(let c in t)this.value[c]=t[c],this[c]=t[c];n=!0}catch{console.warn("Failed to load saved value for ",e)}if(!n&&s)for(let t in s)this.value[t]=s[t],this[t]=s[t]}reset(){this.setMany(this.default)}setMany(s){for(let e in s)this.set(e,s[e],!0);for(let e in s)this.onChanged(e,this.value[e])}set(s,e,i=!1){!(s in this.value)||this.value[s]===e||(this.value[s]=e,this[s]=e,i||this.onChanged(s,this.value[s]),this.storageKey&&localStorage.setItem(this.storageKey,JSON.stringify(this.value)))}onChanged(s,e){for(let i of this.listeners[s]||[])i(e);for(let i of this.listeners.any||[])i(s)}addListener(s,e,i=!1){typeof e=="function"&&(s in this.listeners||(this.listeners[s]=[]),this.listeners[s].push(e),i||(s=="any"?e(this):e(this[s])))}removeListener(s,e){if(!(s in this.listeners))return;let i=this.listeners[s].indexOf(e);i>=0&&this.listeners[s].splice(i,1)}}const Ln={width:3,lanes:2,friction:1},Ae=new Dn(Ln);function ks(){return Math.floor(Date.now()/(Math.random()+.5)).toString(16).substring(3)}class Mn{constructor(){a(this,"actions",[])}onMount(){window.onbeforeunload=this.executeActions.bind(this)}registerAction(s){this.actions.push(s)}executeActions(){for(let s of this.actions)s()}}const Rn=new Mn,Fn={name:"Profile 1",totalTime:0,totalDist:0,manualTime:0,manualDist:0,autodriveTime:0,autodriveDist:0,totalVisits:0,firstVisit:Date.now(),longestDrive:0,furthestDrive:0,achievements:{},sr1Distance:0};function li(h){let s=Math.floor(h/6e4),e=Math.floor(s/60),i=Math.floor(e/24);e%=24,s%=60;let n="";return i>0&&(i==1?n+=i+" day":n+=i+" days",e==0&&s==0)||(n+=" ",e>0&&(e==1?n+=e+" hour":n+=e+" hours",s==0))||(n+=" ",s==1?n+=s+" min":n+=s+" mins"),n}const Cn={totalDist:{readable:"Total travel distance",convert:jt},manualDist:{readable:" - Driven distance",convert:jt},autodriveDist:{readable:" - Autodrive distance",convert:jt},totalTime:{readable:"Total travel time",convert:li},manualTime:{readable:" - Drive time",convert:li},autodriveTime:{readable:" - Autodrive time",convert:li},longestDrive:{readable:"Longest single journey",convert:li},furthestDrive:{readable:"Furthest single journey",convert:jt},totalVisits:{readable:"Total visits",convert:h=>h}},ar=()=>{Cn.sr1Distance={readable:"SR1 distance",convert:jt}};localStorage.getItem("has-sr1-distance")&&ar();const Ig=new Me("Profile",Fn),Si="2.3.3",kg=[{version:"2.3.3",date:"22nd February 2026",permalink:"",quickChanges:["Patch: Fixed various loading crashes","Patch: Fixed asset caching issue"],changes:["Patch: Fixed graphics settings not applying correctly","Patch: Fixed crash when switching road width setting","Patch: Fixed caching to avoid reloading textures between sessions"]},{version:"2.3.2",date:"22nd February 2026",permalink:"https://276ddbc9.slowroads-io.pages.dev",quickChanges:["Profile system added for saving/loading progress and settings","Minor bug fixes"],changes:["Hills: Fixed an issue with the roadside ground shader on winter","Hills: Fixed an issue causing occasional spikes in drystone wall position","Hills: Fixed floating walls perpendicular to the road","Hills: Added extra caution to autodrive when approaching bridge","Hills: Fixed road markings sometimes being only half-shown","Off-World: Fixed bug causing discontinuities in barriers","Fixed bug preventing N key from being mappable","Pressing enter in the world hash input box now triggers world generation","Disabled settings page access during scene load to prevent load conflict bugs"]},{version:"2.3.1",date:"16th February 2026",permalink:"https://39691564.slowroads-io.pages.dev",quickChanges:["Patch: Fixing autosteer and autospeed modes","Patch: Minor fixes and error handling"],changes:["Hills: Tweaking road shader parameters to reduce visible seams","Off-World: Dust spray disabled in Low/Medium detail settings","Fixed autosteer and autodrive modes after bug in 2.3.0","Fixed various bugs causing fatal errors"]},{version:"2.3.0",date:"15th February 2026",permalink:"https://0fa1425b.slowroads-io.pages.dev",quickChanges:["Upgraded road textures with added paint markings","Upgrades and optimisations for trees and forests","Upgrades to Off-World location"],changes:["Hills: Road textures improved and a range of paint markings added","Hills: Improved LoD system for trees and environment chunks","Hills: Small improvements to tree shading","Hills: Fixed missing shadows on walls under trees","Off-World: Upgraded ground shader and improved colours","Off-World: Improved geometry for road and terrain","Off-World: Added dust spray from wheels (on detail settings above Medium)","Enabled shadow casting on off-road environment chunks","Restored ability to set driver seat position on mobile (gameplay settings)","Fixed bug allowing for manual acceleration override when entering autodrive","Fixed setting for enabling/disabling steering wheel visibility","Fixed environment loading issue that left some roadside chunks at low-quality"]},{version:"2.2.0",date:"7th February 2026",permalink:"https://6f2ce0a5.slowroads-io.pages.dev",quickChanges:["Improved environmental detail for Hills","Tweaked steering responsiveness and handling","Added center driving option for autodrive"],changes:["Hills: Added extra layers of detail to the ground shaders","Hills: Altered colours and lighting for all seasons/weathers","Hills: Improved roadside ground geometry","Hills: Resolved texture scale issues for rocky outcrops","Hills: General texture and detail upgrades","Added extra lateral smoothing to road generator","Altered steering input to be snappier","Added center driving option for autodrive","Fixed bug causing large spikes in the first section of road geometry","Fixed minor UI bugs in controller mapping flow","Fixed physics bug causing flinging when crashing into bridge walls","Fixed issue causing empty grey bars in the sky at high FoV"]},{version:"2.1.1",date:"16th November 2025",permalink:"https://88ec82eb.slowroads-io.pages.dev/",quickChanges:["Minor QoL and bug fixes","Bike speed factor can now be reduced","Grip factor can now be reduced to 0.2"],changes:["Fixed occasional instant crash when changing road style or graphics settings","Lowered minimum grip factor to 0.2","Altered turn sign spawn logic for the differences in casual/winding roads","Giving steer input now disables autosteer","Fixed inability to brake in autospeed mode","Fixed chevron sign spawn thresholds to have them return","Fixed minor floating-pixels issue with deciduous tree textures","Fixed issue preventing reversing in cruise control","Fixed minor shimmering pixels issue around signs","Fixed wall collision glitch caused by driving too far backwards","Fixed initial section of road sometimes sticking high into the air","Fixed brake audio running when airborne","Reduced suspension audio effects on bike"]},{version:"2.1.0",date:"1st November 2025",permalink:"https://9807d9f6.slowroads-io.pages.dev",quickChanges:["Improved physics for all vehicles","Added autosteer and autospeed modes","Added one-pedal drive setting","Added controls for moving the camera","Various fixes and upgrades"],changes:["Rewrote and improved physics for all vehicles","Overhauled vehicle architecture in preparation for more vehicles, and vehicle configuration","Fixed feel of RWD and FWD","Added autosteer and autospeed modes to the autodrive","Added one-pedal drive setting to gently brake whenever you stop accelerating","Added camera controls for orbit/zoom in chase, and look-around in first-person","Added speed-relative FoV effects to the chase camera","Added toggle mode for steer lock","Added configurable axis range setting for gamepad inputs","Added brake sensitivity setting for controllers","Improved touchscreen control feel","Fixed rendering issues on mobile","Fixed rendering issues on Firefox","Fixed an audio bug where the boost volume was unlimited, causing issues at high speed factors","Fixed various memory leaks in the scene regeneration process"]},{version:"2.0.3",date:"28th February 2025",permalink:"https://96924af9.slowroads-io.pages.dev/",quickChanges:["Fixed more walls/trees overlapping the road","Fixed bridge geometry bug"],changes:["Fixed all currently known cases of walls/trees overlapping the road","Added logic to rebuild fields in certain circumstances when a long-lived environment tile is revisited","Fixed issue of bridge geometry exceeding the end of the bridge, intersecting the ground","Slightly increased the chance of gorse spawning high up on Hills","Added permalinks to prior versions in the changelog (click the version number)"]},{version:"2.0.2",date:"24th February 2025",permalink:"https://2b2e9f18.slowroads-io.pages.dev/",quickChanges:["Added a max framerate setting","Fixed bugs with deadzone setting","Fixed some ultra view distance issues"],changes:["Added a max framerate setting","Reworked render scale to use virtual pixel resolution by default with a native override toggle","Fixed issue in ultra view distance where winter trees suddenly pop in on the horizon","Fixed a fog distance issue with very high+ detail settings","Fixed deadzone settings not being saved on refresh","Fixed deadzone setting being ignored by raw steer override","Fixed rare issue where the ground sticks up through bridges","Fixed the app's icon for Apple devices"]},{version:"2.0.1",date:"23rd February 2025",permalink:"https://0df09d99.slowroads-io.pages.dev/",quickChanges:["Fixed walls overlapping the road","Improved skid-correction steering","Improved support for controllers/wheels","Reset-to-default added to settings","Various minor fixes"],changes:["Fixed many (probably not all) instances of walls crossing the road","Altered parameters for skid-correction steering to reduce overcorrection","Added a raw-input override for controllers, which disables all steer smoothing effects (useful for wheels)","Steering wheel rotation setting now defines the full range of rotation, not half","Moved simulation speed controls to debug mode only","Render scales are now relative to device pixel ratio, not resolution","Added error handling to catch roads that fail to generate","Added reset-to-defaults for all settings and control mappings","Move speed-relative steer limiter setting into the Controls settings","Removed backdrop blur from touch controls for performance reasons","Smoothed autodrive steering","Increased anisotropy on road texture","Slightly reduced silliness of the bike lean behaviour","Slightly reduced volume of autodrive sound","Longest/furthest journey stats now update live in your profile","Fixed bug where needless concrete walls spawn nowhere near water","Fixed bug allowing the road to rarely loop back on itself","Fixed hard braking when enabling speed control at high speed","Fixed UI being hidden when loading the game","Fixed boost icon being stuck enabled in autodrive","Fixed mouse input causing issues in free cam","Fixed issue with decimal commas in numeric settings","Fixed scrolling issue on Firefox","Replaced missing app icons"]},{version:"2.0.0",date:"22nd January 2025",permalink:"https://df8e1b8c.slowroads-io.pages.dev/",quickChanges:[],changes:["Overhauled engine for major performance and visual upgrades","Added mobile and touchscreen support","Added road width setting"]}],ya=h=>{let s={major:0,minor:0,patch:0,release:10,releaseVersion:10},e=h,i=null;if(h.indexOf("-")>0&&(h=h.split("-"),e=h[0],i=h[1]),e=e.split("."),s.major=Yt(e[0]),s.minor=Yt(e[1]),s.patch=Yt(e[2]),i){i=i.split(".");let n=i[0];n=="alpha"?s.release=0:n=="beta"?s.release=1:s.release=2,s.releaseVersion=Yt(i[1])}return s},Pi=(h,s)=>{if(h===s)return 0;if(!s)return 1;let e=ya(s),i=ya(h),n=i.major*1e5+i.minor*1e4+i.patch*1e3+i.release*10+i.releaseVersion,t=e.major*1e5+e.minor*1e4+e.patch*1e3+e.release*10+e.releaseVersion;return n>t?1:-1};function Yt(h){if(!h)return 0;try{return h=Number.parseInt(h),isNaN(h)?0:h}catch{return 0}}let le=localStorage.getItem("seen-version");const Tg=le??Si;if(le&&le[0]=="1"){console.log("Migrating localStorage from version 1 to version 2");let h=Object.entries(localStorage),s=0;for(let w of h){let S=w[0].indexOf("_Hills_"),C=w[0].indexOf("_Planet_");if(S>=0||C>=0){let F=0;try{F=Number.parseInt(w[1])}catch{F=0}F&&!isNaN(F)&&F<1e6&&(s+=F)}}localStorage.setItem("profile",JSON.stringify({sr1Distance:s*10})),localStorage.setItem("has-sr1-distance",!0),ar(),localStorage.setItem("settings_Gameplay",JSON.stringify({units:(Yt(localStorage.getItem("Units"))+1)%2}));let e=null;try{e=JSON.parse(localStorage.getItem("controls_keys")),e||(e=null)}catch{e=null}let i={};try{i=JSON.parse(localStorage.getItem("controls_keys_settings")),i||(i={})}catch{i={}}let n={...i};if(e){let w={...Fs};for(let S in e)S in w&&(w[S]=e[S]);n.mapping=w}localStorage.setItem("settings_Keys",JSON.stringify(n));let t=null;try{t=JSON.parse(localStorage.getItem("controls_gamepad")),t||(t=null)}catch{t=null}let c={};try{c=JSON.parse(localStorage.getItem("controls_gamepad_settings")),c||(c={})}catch{c={}}let m={...c};if(t){let w={...Cs};for(let S in t)S in w&&(w[S]=t[S]);m.mapping=w}localStorage.setItem("settings_Gamepad",JSON.stringify(m)),le="2.0.0"}if(le&&le[0]=="2"&&Pi("2.0.1",le)>0){G.add("Upgrading to version 2.0.1 from "+le);try{let s=JSON.parse(localStorage.getItem("settings_Gameplay")).steerSpeedFactor,e=JSON.parse(localStorage.getItem("settings_Keys"));e.speedSteerFactor=s,localStorage.setItem("settings_Keys",JSON.stringify(e));let i=JSON.parse(localStorage.getItem("settings_Mouse"));i.speedSteerFactor=s,localStorage.setItem("settings_Mouse",JSON.stringify(i));let n=JSON.parse(localStorage.getItem("settings_Gamepad"));n.speedSteerFactor=s,localStorage.setItem("settings_Gamepad",JSON.stringify(n));let t=JSON.parse(localStorage.getItem("settings_Touch"));t.speedSteerFactor=s,localStorage.setItem("settings_Touch",JSON.stringify(t))}catch(h){G.add(" - Failed to upgrade"),G.add(h)}le="2.0.1"}if(le&&le[0]=="2"&&Pi("2.1.0",le)>0){G.add("Upgrading to version 2.1.0 from "+le);try{let h=JSON.parse(localStorage.getItem("settings_Keys"));h.accelFactor=1,h.steerSpeed>1?h.steerSpeed=1+(h.steerSpeed-1)/2:h.steerSpeed=(h.steerSpeed-.5)*2*.8+.2,h.recenterSpeed>1?h.recenterSpeed=1+(h.recenterSpeed-1)/2:h.recenterSpeed=(h.recenterSpeed-.5)*2*.8+.2,localStorage.setItem("settings_Keys",JSON.stringify(h));let s=JSON.parse(localStorage.getItem("settings_Gameplay"));h.speedSteerFactor!=.75&&(s.steerAssist=h.speedSteerFactor);let e=JSON.parse(localStorage.getItem("settings_Vehicle"));s.driverSide=e.driverSide,e.mode==Ie.FWD?e.mode=Ie.RWD:e.mode==Ie.RWD&&(e.mode=Ie.FWD),localStorage.setItem("settings_Gameplay",JSON.stringify(s)),localStorage.setItem("settings_Vehicle",JSON.stringify(e));let i=JSON.parse(localStorage.getItem("settings_Mouse"));i.linearity==.35&&(i.linearity=.5),localStorage.setItem("settings_Mouse",JSON.stringify(i));let n=JSON.parse(localStorage.getItem("settings_Gamepad"));n.steerSmoothing/=2,localStorage.setItem("settings_Gamepad",JSON.stringify(n))}catch(h){G.add(" - Failed to upgrade"),G.add(h)}}Pi(Si,le)>=0&&window.localStorage.setItem("seen-version",Si);const Pg=le!==null&&le[0]==="1",_n=le!==null&&Pi(Si,le)>0,es={username:localStorage.getItem("username"),personalBest:null,bestSplits:[],runHistory:[],runCount:0,startCount:0,currentPosition:null,highestPosition:null,leaderboard:[],showGhost:!0,currentGhost:null,showGhostLine:!1,showLeaderLines:!1,localPersonalBest:null,personalGhostData:null,resets:[],restarts:[],showResets:!1,showRestarts:!1,leaderboardMode:0,hash:ks()};es.showGhost,M.Boolean,es.showGhostLine,M.Boolean;const Eg=new Me("Comp",es,(h,s)=>!0,(h,s)=>h=="username"?s&&s.toString().slice(0,20):s);let bi=location.hash.length==0,rr=!1;if(localStorage.getItem("last-visit"))try{bi=Date.now()-JSON.parse(localStorage.getItem("last-visit"))>3e5}catch{console.warn("Failed to restore 'last-visit' state")}else rr=!0;bi=rr||bi||_n||Co.value||Tt;const Ng=new ye(bi),Og=new ye(L.touchscreen),zg=new ye(!1),Hg=new ye({}),Ug=new ye({}),Ts=new ye(!!localStorage.getItem("enableDriftmasScene")),Wg=new ye(!0);Ts.subscribe(h=>{h&&localStorage.setItem("enableDriftmasScene",!0)});Rn.registerAction(()=>{localStorage.setItem("last-visit",Date.now())});const In={Hills:0,OffWorld:1,Driftmas:2},Sa=["HILLS","OFF-WORLD","DRIFTMAS"],or={Straight:0,Casual:1,Normal:2,Winding:3,Dev:4},kn=or.Dev,ts=["STRAIGHT","CASUAL","NORMAL","WINDING"],Tn={seed:ks(),scene:In.Hills,roadStyle:or.Normal,startNode:0,accumulatedDistance:0},Nt=["A","O","D"],Bg=Pn(window.location.hash),Vg=En();function Pn(h){if(!h.length)return null;if(h[0]=="#"&&(h=h.slice(1)),h.length<4)return console.warn("Failed to load from hash: Invalid",h),null;let s=Nt.indexOf(h[0].toUpperCase());if(s<0)return console.warn("Failed to load from hash: Unrecognised location",s),null;let e;try{if(e=parseInt(h[1]),e<0||e>kn)throw new Error}catch{return console.warn("Failed to load from hash: Unrecognised road style",h[1]),null}if(h=h.slice(2),h[0]!=="-")return console.warn("Failed to load from hash: No seed delimiter",h),null;h=h.slice(1);let i=h.lastIndexOf("@"),n=0,t=na.KILOMETERS;if(i>0&&i<h.length-1)try{if(n=h.slice(i+1),n.indexOf("km")>0?n.substring(0,n.indexOf("km")):n.indexOf("mi")>0&&(t=na.MILES,n.substring(0,n.indexOf("mi"))),n=parseFloat(n),isNaN(n))throw new Error}catch{return console.warn("Failed to load from hash: Error parsing start distance"),null}let c=Math.floor(n*100/Ls[t]);if(isNaN(c)||c<0)return console.warn("Failed to load from hash: Invalid start distance",n),null;let m=i>0?h.substring(0,i):h;return m.length?{seed:m,scene:s,roadStyle:e,startNode:c,accumulatedDistance:0}:(console.warn("Failed to load from hash: No seed found"),null)}function En(){return{}}const ue=new Me("World",Tn,(h,s)=>h=="seed"?(s=""+s,s.length>0&&s.length<=24&&!/\?|\!/.test(s)):!(h=="startNode"&&s<0),(h,s)=>{if(h=="seed")return s.toString();if(h=="scene")s%=Sa.length,s<0&&(s=Sa.length-1);else if(h=="startNode"){if(s<0)return 0}else h=="roadStyle"&&(s%=ts.length,s<0&&(s=ts.length-1));return s}),ba=new Me("WorldHistory",{history:{}});let vi="";ue.addListener("any",()=>{vi=Nt[ue.scene]+ue.roadStyle+"-"+ue.seed});let Aa=-1,Da=null;const Gg=(h,s=!1)=>{let e="#"+vi+"@",i="";s?i=(h*10/1e3).toFixed(2):i=Math.floor(h*10/1e3),!(i==Aa&&vi==Da)&&(e+=i,Aa=i,Da=vi,_o.set(e),history.replaceState(null,null,location.origin+"/"+e))},La=()=>""+Nt[ue.scene]+ue.roadStyle+"-"+ue.seed+"@"+(ue.startNode/100).toFixed(2),jg=(h,s,e,i=0)=>i>0?Nt[h]+s+"-"+e+"@"+(i/100).toFixed(2):Nt[h]+s+"-"+e,Xg=h=>{if(h[0]=="#"&&(h=h.slice(1)),h.length<3)return!1;let s=h[0].toUpperCase();if(!Nt.includes(s)||!Go(Ts)&&s=="D")return!1;let e;try{e=parseInt(h[1])}catch{return!1}if(e<0||e>=ts.length||h[2]!=="-")return!1;let i=h.slice(3),n=h.indexOf("@"),t=0;if(n>0){t=h.slice(n+1),i=h.slice(3,n);try{t=parseFloat(t)}catch{return!1}}return/^[a-z0-9]+$/gi.test(i)},Zg=()=>{let h=ue.scene,s=ue.seed,e=ue.roadStyle,i={...ba.history};i[h]||(i[h]={}),i[h][e]||(i[h][e]={}),i[h][e][s]?(i[h][e][s].ts=Date.now(),i[h][e][s].startNode=Math.max(0,p.vehicleIndex)):i[h][e][s]={ts:Date.now(),startNode:Math.max(0,p.vehicleIndex),accumulatedDistance:ue.accumulatedDistance},ba.set("history",i,!1,!0)},Ve=new pe;function nr(h){for(let s of h.children)nr(s);h.mesh&&Nn(h.mesh),h.geometry&&lr(h.geometry),h.clear()}function Nn(h){h.geometry&&lr(h.geometry)}function lr(h){h.dispose();let s=Object.keys(h.attributes);for(let e of s)h.deleteAttribute(e);h.index&&delete h.index}function Yg(h,s,e){return(h-e.p.x)*(h-e.p.x)+(s-e.p.z)*(s-e.p.z)}const he={};function qg(h,s,e,i,n,t){return he.l2=(n-e)*(n-e)+(t-i)*(t-i),he.l2==0?{t:0,dSq:(n-h)*(n-h)+(t-s)*(t-s)}:(he.t=((h-e)*(n-e)+(s-i)*(t-i))/he.l2,he.t>1?he.t=1:he.t<0&&(he.t=0),he.x=e+he.t*(n-e),he.z=i+he.t*(t-i),{t:he.t,dSq:(he.x-h)*(he.x-h)+(he.z-s)*(he.z-s)})}const We=Math.PI*2,v={vecA:new f,vecB:new f},On=10,Ma=5;class Ps{constructor(s,e){a(this,"inputs",{accel:0,steer:0,brake:0,boost:0});a(this,"targetNode",null);a(this,"targetFineIndex",0);a(this,"targetPos",new f);a(this,"targetHeading",0);a(this,"targetSpeed",0);a(this,"dH",0);a(this,"pSpeed",0);a(this,"angleDif",0);a(this,"angleDifAbs",0);a(this,"curvature",0);a(this,"bendyFactor",1);a(this,"bendinessVal",0);a(this,"brakeThreshold",0);a(this,"beelineFactor",0);a(this,"cautionFactor",1);a(this,"topSpeedFactor",.65);a(this,"minTargetDist",0);a(this,"minTargetSpeed",10);a(this,"driveLaneOffsetTarget",0);a(this,"driveLaneOffset",0);a(this,"offroadFactor",0);a(this,"targetPosShape",null);a(this,"container",new pe);a(this,"vc",{});a(this,"onDriveLaneChangedBound",this.onDriveLaneChanged.bind(this));a(this,"nominalDriveLaneOffset",0);a(this,"updateCautionParametersBound",this.updateCautionParameters.bind(this));a(this,"roadCautionFactor",1);a(this,"doNotResetIfOffroad",!1);a(this,"driveLaneCorrection",0);a(this,"updateIndex",0);a(this,"offRoadTime");a(this,"vehicleIndex",0);a(this,"vehicleAccel",0);a(this,"pVehicleSpeed",0);a(this,"vehicleFrontAxel",new f);a(this,"pRoadEdgeProximity",0);a(this,"dRoadEdgeProximity",0);a(this,"midlineLookup");a(this,"offroadFactor",0);a(this,"midlaneOffset",0);a(this,"speedAnnotationNode",null);a(this,"bridgeLookaheadNode",null);a(this,"nextBridgeIndex",-5);this.resetVehicle=s||(()=>{}),this.vc=e,this.targetPosShape=new kt(new mi(.5,32,16),new Ze({color:16711935})),L.addListener("driveLane",this.onDriveLaneChangedBound,!0),Ae.addListener("any",this.onDriveLaneChangedBound,!0),ue.addListener("any",this.updateCautionParametersBound,!0),v.vecA=new f,v.vecB=new f}destroy(){nr(this.container),Ve.remove(this.container),delete this.speedAnnotationNode,delete this.targetNode;for(let s in v)delete v[s];L.removeListener("driveLane",this.onDriveLaneChangedBound),Ae.removeListener("any",this.onDriveLaneChangedBound),ue.removeListener("any",this.updateCautionParametersBound)}onDriveLaneChanged(){Ae.lanes<=1||L.driveLane==la.CENTER?this.nominalDriveLaneOffset=0:L.driveLane==la.LEFT?this.nominalDriveLaneOffset=Ae.width/2*-1:this.nominalDriveLaneOffset=Ae.width/2,this.driveLaneOffsetTarget=this.nominalDriveLaneOffset,this.driveLaneOffset=this.driveLaneOffsetTarget,this.driveLaneCorrection=0,this.nominalDriveLaneOffset*=.97,this.updateCautionParameters()}updateCautionParameters(){let s=this.cautionFactor;if(this.cautionFactor=1,ue.roadStyle>0){this.cautionFactor=1;let e=Ae.width;(Ae.lanes<=1||this.nominalDriveLaneOffset==0)&&(e*=2);let i=(e-this.vc.metrics.boxWidth)/2;if(i<1.5)if(i<.25)this.cautionFactor=0;else{let n=(i-.25)/1.25;this.cautionFactor*=n}this.cautionFactor/=2-Ae.friction,this.cautionFactor=Math.min(Math.max(0,this.cautionFactor),1)}this.cautionFactor*=this.vc.tuning.cautionFactor,this.cautionFactor=1-this.cautionFactor,this.cautionFactor=Math.max(this.vc.tuning.minCautionFactor,this.cautionFactor),isNaN(this.cautionFactor)&&(this.cautionFactor=.25),s!==this.cautionFactor&&G.add("AUTODRIVE: Setting caution factor "+this.cautionFactor.toFixed(2)),this.topSpeedFactor=.8-this.cautionFactor*.3}initialise(){this.doNotResetIfOffroad=!r.onRoad,this.vehicleIndex=p.vehicleIndex,this.targetNode=p.vehicleNode,this.targetSpeed=20,this.pSpeed=r.speed,this.onDriveLaneChanged(),this.updateCautionParameters(),this.reset()}reset(){this.pDeltaSteer=0,this.pSteer=0,this.steerSpeed=0,this.midlineLookup=ua(r.position.x,r.position.z,p.vehicleNode),this.driveLaneCorrection=Math.min(Ae.width,this.midlineLookup.d)*-this.midlineLookup.s-this.nominalDriveLaneOffset,this.driveLaneOffset=Math.min(Ae.width,this.midlineLookup.d)*-this.midlineLookup.s,this.beelineFactor=0,this.updateTarget(!0)}update(s){if(this.vehicleAccel=(r.speed-this.pVehicleSpeed)/s,this.pVehicleSpeed=r.speed,this.midlineLookup=ua(r.position.x,r.position.z,p.vehicleNode),this.midlaneOffset=Math.abs(this.midlineLookup.d-this.driveLaneOffset),this.offroadFactor=0,this.midlineLookup.d>Ae.width&&(this.offroadFactor=Math.min(1,(this.midlineLookup.d-Ae.width)/2)),this.roadEdgeProximity=this.midlineLookup.d/(Ae.width-this.vc.metrics.boxWidth/2)*this.midlineLookup.s,this.roadEdgeProximity<0?this.roadEdgeProximity=Math.max(-1,Math.min(0,(this.roadEdgeProximity+.5)*2)):this.roadEdgeProximity=Math.min(1,Math.max(0,(this.roadEdgeProximity-.5)*2)),this.roadEdgeProximityAbs=Math.abs(this.roadEdgeProximity),this.dRoadEdgeProximity=this.roadEdgeProximityAbs-this.pRoadEdgeProximity,this.pRoadEdgeProximity=this.roadEdgeProximityAbs,!r.onRoad&&!this.hasSnow){if(!this.doNotResetIfOffroad){if(this.offRoadTime==null)this.offRoadTime=Date.now(),this.offRoadMidlineDist=this.midlineLookup.d;else if(Date.now()-this.offRoadTime>5e3)if(this.midlineLookup.d>this.offRoadMidlineDist-5){this.resetVehicle();return}else this.offRoadTime=Date.now()}}else this.offRoadTime!=null&&(this.offRoadTime=null),this.doNotResetIfOffroad=!1;if(r.speed<1&&L.autodriveMode!==ge.STEER){if(this.stuckTime==null)this.stuckTime=Date.now();else if(Date.now()-this.stuckTime>3e3){G.add("Autodrive stuck; forcing a reset"),this.stuckTime=null,this.resetVehicle();return}}else this.stuckTime!==null&&(this.stuckTime=null);this.updateTarget(),this.targetPosShape.position.copy(this.targetPos),this.angleDif=r.heading-Math.atan2(r.position.z-this.targetPos.z,this.targetPos.x-r.position.x),L.autodriveMode==ge.SPEED&&(this.angleDif=r.heading-this.targetHeading),this.angleDif>Math.PI?this.angleDif-=We:this.angleDif<-Math.PI&&(this.angleDif+=We),this.angleDifAbs=Math.abs(this.angleDif),v.dist=Math.sqrt((this.targetPos.x-r.position.x)**2+(this.targetPos.z-r.position.z)**2),v.steerRadius=v.dist/2/Math.sin(this.angleDifAbs),this.inputs.steer=Math.atan(this.vc.metrics.wheelBase/v.steerRadius),this.angleDif>0&&(this.inputs.steer*=-1),v.angleOfArrival=this.angleDif*-2+r.heading,v.targetArrivalDif=this.targetHeading-v.angleOfArrival,v.targetArrivalDif>3?v.targetArrivalDif-=We:v.targetArrivalDif<-3&&(v.targetArrivalDif+=We),v.targetArrivalDif=Math.abs(v.targetArrivalDif),this.offroadFactor>0?(v.targetArrivalDif>.3?this.targetSpeed*=1-this.offroadFactor*.8:this.targetSpeed*=Math.max(.5,1-this.offroadFactor*.8*(v.targetArrivalDif/.3)),this.targetSpeed=Math.max(5,this.targetSpeed)):v.targetArrivalDif>.25&&(this.targetSpeed*=Math.max(.4,1.25-v.targetArrivalDif)),v.da=this.midlineLookup.n.next.a-this.midlineLookup.n.a,v.da>3?v.da-=We:v.da<-3&&(v.da+=We),v.vnHeading=this.midlineLookup.n.a+this.midlineLookup.t*v.da,v.vnHeadingDif=r.heading+v.vnHeading,v.vnHeadingDif>3?v.vnHeadingDif-=We:v.vnHeadingDif<-3&&(v.vnHeadingDif+=We),v.vnHeadingDif=Math.abs(v.vnHeadingDif),v.beelineAssessment=v.targetArrivalDif*2,v.beelineAssessment+=v.vnHeadingDif,v.beelineAssessment+=Math.abs(this.vc.slip),this.beelineFactor=1-Math.max(0,Math.min(1,Math.cos(v.beelineAssessment))),this.beelineSteer=-this.angleDif,this.newSteer=this.inputs.steer*(1-this.beelineFactor)+this.beelineSteer*this.beelineFactor,this.newSteer=Math.min(Math.max(-r.tuning.maxSteer,this.newSteer),r.tuning.maxSteer),this.newSteer*=r.direction,r.onRoad||(v.maxSteer=1-this.offroadFactor,this.offroadFactor>=1&&(v.maxSteer=0,r.speed>this.targetSpeed*2?v.maxSteer=0:r.speed>this.targetSpeed?v.maxSteer=1-(r.speed-this.targetSpeed)/this.targetSpeed:v.maxSteer=1),v.maxSteer*=r.tuning.maxSteer,this.newSteer=Math.min(Math.max(-v.maxSteer,this.newSteer),v.maxSteer)),this.inputs.steer=this.newSteer,r.speed<1&&(this.inputs.steer*=r.speed),v.accel=(r.speed-this.pSpeed)/s,this.pSpeed=r.speed,v.tSpeed=r.speed+v.accel,v.tAccel=0,v.tBrake=0,r.speed>this.targetSpeed?(v.tAccel=0,this.brakeThreshold=1.2-this.cautionFactor*.1,this.inputs.brake>0&&(this.brakeThreshold*=.95),this.brakeFactor=1,r.speed/this.targetSpeed>this.brakeThreshold?(v.tBrake=r.speed/this.targetSpeed-this.brakeThreshold,v.tBrake*=2,r.onRoad?(v.tBrake*=this.brakeFactor,v.tBrake=Math.min(.5,v.tBrake)):v.tBrake=Math.min(1,v.tBrake)):v.tBrake=0):r.speed>this.targetSpeed*.98?(v.tAccel=this.inputs.accel*.9,v.tBrake=this.inputs.brake*.9):(v.speedBlend=.7+r.speedLerp*.2,r.speed>this.targetSpeed*v.speedBlend?v.tAccel=1-Math.max(.1,((r.speed-this.targetSpeed*v.speedBlend)/(this.targetSpeed*(1-v.speedBlend)))**2):r.speed<this.targetSpeed*.5?v.tAccel=2-r.speed/(this.targetSpeed*.5):v.tAccel=1,v.tBrake=0),v.tAccel=Math.min(1,v.tAccel),v.tAccel*=v.tAccel,v.tAccel*=r.tuning.accel,v.tAccel>this.inputs.accel?this.inputs.accel=this.inputs.accel*.975+v.tAccel*.025:(this.inputs.accel=this.inputs.accel*.95+v.tAccel*.05,this.inputs.accel<.1&&(this.inputs.accel=0)),this.inputs.brake=this.inputs.brake*.8+v.tBrake*.2,v.tBrake<this.inputs.brake&&this.inputs.brake<.1&&(this.inputs.brake=0)}annotateSpeedLimit(s){let e=-r.tuning.corneringFactor*ne*(1-this.cautionFactor*.2);v.max=r.tuning.topSpeed*this.topSpeedFactor;let i=1.75-this.cautionFactor*.5,n=s.da+s.next.da;if(n==0)s.maxSpeed=v.max;else{let t=Math.abs(n)/2,c=20*Math.cos(t)/Math.sin(t);v.maxCornerSpeed=Math.sqrt(c*e);let m=1;if(s.prev){let C=(s.p.y-s.prev.p.y)/10;C>0?m=1+Math.min(.2,C):m=1+Math.max(-.2,C)}if(s.maxSpeed=Math.min(v.max,v.maxCornerSpeed*m),!s.prev||!s.prev.maxSpeed||s.prev.maxSpeed<s.maxSpeed)return;let w=s,S=s.prev;for(;S&&S.maxSpeed;){let C=w.maxSpeed+i;if(S.maxSpeed>C)S.maxSpeed=C,S=S.prev,w=w.prev;else break}}}updateTarget(s=!1){for(s&&(this.speedAnnotationNode=this.midlineLookup.n,this.bridgeLookaheadNode=this.midlineLookup.n);this.speedAnnotationNode.i<this.midlineLookup.n.i+On;)this.speedAnnotationNode=this.speedAnnotationNode.next,this.annotateSpeedLimit(this.speedAnnotationNode);for(;this.bridgeLookaheadNode.i<this.midlineLookup.n.i+Ma;)this.bridgeLookaheadNode=this.bridgeLookaheadNode.next;if(v.n=this.midlineLookup.n,v.targetDist=this.vc.metrics.wheelBase+1+r.speed*(1-this.cautionFactor)*r.tuning.targetDistFactor,r.onRoad||(v.targetDist+=this.offroadFactor*10),this.bridgeLookaheadNode.bridge&&!this.midlineLookup.n.bridge){this.nextBridgeIndex<this.midlineLookup.n.i&&(this.nextBridgeIndex=this.bridgeLookaheadNode.i);let e=(this.nextBridgeIndex-this.midlineLookup.n.i)/Ma;e=Math.max(e,.2),v.targetDist*=e,v.targetDist=Math.max(this.vc.metrics.wheelBase+1,v.targetDist)}if(v.td=0,v.targetNodeLerp=this.midlineLookup.t+v.targetDist/10,v.targetNodeLerp>1)for(;v.targetNodeLerp>1;)v.n=v.n.next,v.targetNodeLerp-=1;for(v.fineIndex=Math.floor(v.targetNodeLerp/(1/v.n.fs)),v.fineLerp=(v.targetNodeLerp-v.fineIndex/v.n.fs)*v.n.fs,v.nf=v.n;v.fineIndex>0;)v.nf=v.nf.nextFine,v.fineIndex--;this.targetPos.copy(v.nf.p).lerp(v.nf.nextFine.p,v.fineLerp),v.nx=v.nf.n.x*(1-v.fineLerp)+v.nf.nextFine.n.x*v.fineLerp,v.nz=v.nf.n.z*(1-v.fineLerp)+v.nf.nextFine.n.z*v.fineLerp,v.cornerCaution=v.n.next.da*(1-v.targetNodeLerp)+v.n.next.next.da*v.targetNodeLerp,r.speedLerp<.1&&(v.cornerCaution*=r.speedLerp*10),this.driveLaneOffsetTarget=this.nominalDriveLaneOffset+v.cornerCaution*r.tuning.corneringCaution,this.driveLaneCorrection=this.driveLaneCorrection*.99,this.driveLaneOffsetTarget+=this.driveLaneCorrection,this.driveLaneOffset=this.driveLaneOffset*.9+this.driveLaneOffsetTarget*.1,this.targetPos.x+=v.nx*this.driveLaneOffset,this.targetPos.z+=v.nz*this.driveLaneOffset,v.da=v.n.next.a-v.n.a,v.da>3?v.da-=We:v.da<-3&&(v.da+=We),this.targetHeading=v.n.a+v.targetNodeLerp*v.da,this.targetHeading*=-1,v.n=this.midlineLookup.n.next.next,v.t=this.midlineLookup.t,v.targetSpeed=v.n.maxSpeed*(1-v.t)+v.n.next.maxSpeed*v.t,v.targetSpeed*=L.autodriveSpeedFactor,this.targetSpeed=this.targetSpeed*.9+v.targetSpeed*.1}}const l={vecA:new f,vecB:new f,vecC:new f,axleFPos:new f,axleFDir:new f,axleRPos:new f,axleRDir:new f,chassisDir:new f,fRightAuthorityS:.5,rRightAuthorityS:.5,frontAuthorityS:.5,maxSteer:.68,weightStability:1},Yi=new f(0,1,0),Re=Math.PI*2;class ti extends _e{constructor(){super();a(this,"name","classicV3");a(this,"metrics",{axleWidth:1.42,wheelBase:2.75,wheelWidth:.2,wheelRadius:.342665,wheelMass:20,collisionMargin:.2,comHeight:.5,boxWidth:1.42,boxLength:2.75});a(this,"audio",{motor:Ye,boost:Ye});a(this,"tuning",{accel:8,topSpeed:40,reverse:5,brake:9,jerk:200,brakeResponse:.3,boostFactor:1,speedFactor:1,rearStability:.5,corneringFactor:.3,corneringCaution:-1.4,targetDistFactor:1.1,cautionFactor:.9,minCautionFactor:.15,peakSlipAngle:.14,steerInterval:1.6,maxSteer:.68,shockTravel:.12,shockForce:10,damping:10,rockInertia:.05,wheelMassFactor:.1,weightFactor:.2,maxLinearAccel:50,maxRotAccel:3,rockFactorFront:.5,rockFactorRear:1,aeroFactor:.002,drag:.0018,rollResistance:.25,tyreFriction:1.6,kineticFrictionFactor:.8,lonFrictionFactor:.5,tyreStiffness:.8,lockDiff:!0,lockDiffOnlyRear:!0,steerAssist:1,counterSteerAssist:0});a(this,"layout",{headlightPos:{x:3.1,y:.7,z:.64},headlightTarget:{x:4.1,y:.55,z:.74},steeringPos:{x:1.75,y:.82,z:.32},steeringWheelAngle:.3});a(this,"wheelObj");a(this,"meshes",{});a(this,"forward",new f);a(this,"up",new f);a(this,"down",new f);a(this,"right",new f);a(this,"comPos",new f);a(this,"comPosLerped",new f);a(this,"groundAngle",0);a(this,"groundOrientation",new E(0,0,0,"YZX"));a(this,"groundUp",new f);a(this,"groundDown",new f);a(this,"contactUp",new f);a(this,"contactDown",new f);a(this,"boostFactor",0);a(this,"collisionStrength",0);a(this,"collisionPoint",new f);a(this,"collidingGround",0);a(this,"collidingGroundBounce",1);a(this,"chassisPComPos",new f);a(this,"chassisPRot",new E(0,0,0,"YZX"));a(this,"chassisVel",new f);a(this,"chassisRotVel",new f);a(this,"chassisPRotVel",new f);a(this,"chassisCandidatePos",new f);a(this,"chassisCandidateComPos",new f);a(this,"chassisCandidateRot",new E(0,0,0,"YZX"));a(this,"wheelsCandidatePos",new f);a(this,"wheelsCandidateRot",new E(0,0,0,"YZX"));a(this,"peakSlipAngle",.1);a(this,"inputs",{accel:0,steer:0,gamepadSteer:0,brake:0,handbrake:0,stiffSteer:0});a(this,"fly",{up:0,right:0,back:0});a(this,"autodriver");a(this,"drive",0);a(this,"steer",0);a(this,"effectiveSteer",0);a(this,"effectiveSteerL",0);a(this,"effectiveSteerR",0);a(this,"steerL",0);a(this,"steerR",0);a(this,"steerDifferential",1);a(this,"rearSteerDifferential",1);a(this,"slip",0);a(this,"frontSlip",0);a(this,"spin",0);a(this,"speedLerp",0);a(this,"powerLerp",0);a(this,"downforce",0);a(this,"holdHandbrake",!1);a(this,"pdT",.0167);a(this,"orientation",new E(0,0,0,"YZX"));a(this,"orientationFlat",new E(0,0,"YZX"));a(this,"steerOrientation",new E(0,0,0,"YZX"));a(this,"steerOrientationFlat",new E(0,0,"YZX"));a(this,"chassisAccel",new f(0,0,0));a(this,"wheelDown",new f);a(this,"didCollide",!1);a(this,"didCollidePoint",!1);a(this,"fCollision",!1);a(this,"collisionSide",0);a(this,"collisionsDisabled",!1);a(this,"wheelsInside",{});a(this,"collisionPos",new f);a(this,"braking",!1);a(this,"brakeLerp",0);a(this,"brakeForce",0);a(this,"rockLatTarget",0);a(this,"rockLat",0);a(this,"rockLonTarget",0);a(this,"rockLon",0);a(this,"prevDriveDir",1);a(this,"driveMode",0);a(this,"driveModeFactor",.5);a(this,"isDriven",!1);a(this,"slipBase",.2);a(this,"slipMod",.1);a(this,"wheels",[]);a(this,"wheelFL");a(this,"wheelFR");a(this,"wheelRL");a(this,"wheelRR");a(this,"elementsToLoad",0);a(this,"live",!1);a(this,"wasLive",!1);a(this,"processTime",0);a(this,"processSecs",0);a(this,"update",this.updateLoad);a(this,"vecs",{p:new f,pw:new f,pl:new f,wUp:new f,wLat:new f,wLon:new f,wLatNorm:new f,wLonNorm:new f,cumPos:new f,cumRot:new f,cPos:new f,cRot:new f});a(this,"chassisAccelA",new f);a(this,"reboundVec",new f);a(this,"reboundDir",new f);a(this,"comVec",new f);a(this,"posVec",new f);a(this,"comDir",new f);a(this,"velDir",new f);a(this,"velDirOrth",new f);a(this,"posDir",new f);a(this,"rotVec",new f);a(this,"comOrth",new f);a(this,"preColA",new f);a(this,"preColB",new f);a(this,"preVec",new f);a(this,"postVec",new f);a(this,"preVecDir",new f);a(this,"postVecDir",new f);a(this,"comVel",new f);a(this,"comAcc",new f);a(this,"autoSteer",0);this.prepMetrics(),this.audioController=new _s(this),this.autodriver=new Ps(()=>this.reset(),this)}prepMetrics(){this.metrics.wheelCircumference=this.metrics.wheelRadius*2*Math.PI,this.layout.wheels=[{x:this.metrics.wheelBase,z:-this.metrics.axleWidth/2},{x:this.metrics.wheelBase,z:this.metrics.axleWidth/2},{x:0,z:-this.metrics.axleWidth/2},{x:0,z:this.metrics.axleWidth/2}],this.metrics.shadowMapSize=this.metrics.wheelBase*1.5,r.shadowMapSize=this.metrics.shadowMapSize,r.lights.left.light.position.copy(this.layout.headlightPos),r.lights.left.target.position.copy(this.layout.headlightTarget),r.lights.right.light.position.copy(this.layout.headlightPos),r.lights.right.light.position.z*=-1,r.lights.right.target.position.copy(this.layout.headlightTarget),r.lights.right.target.position.z*=-1}init(){this.update=this.updateLoad,this.elementsToLoad=0,this.wheelObj=new pe,this.onInit()}onInit(){Is.addJob(this.load.bind(this),-1,"vehicle","vehicle",!0)}load(){return this.elementsToLoad?!1:(this.onReady(),!0)}onElementLoaded(){this.elementsToLoad--}onReady(){this.elementsToLoad=0,this.initWheels(),this.setDriveMode(Xe.mode),this.setDriverSide(L.driverSide),this.updatePeakSlipAngle(),this.reset(),this.update=this.updateStationed,this.audioController.init(),this.setAutodrive(r.inAutodrive),r.onReady()}initWheels(){let e=Math.PI,i=0,n=this.metrics.comHeight/(this.metrics.wheelBase/2),t=this.metrics.comHeight/(this.metrics.axleWidth/2)*.75,c=this.prepWheel();c.i=0,c.front=!0,c.relPos.set(this.metrics.wheelBase,0,-this.metrics.axleWidth/2),c.comPos.set(this.metrics.wheelBase/2,0,-this.metrics.axleWidth/2),c.comFactor.set(n,0,-t),c.axlePos.set(this.metrics.wheelBase,this.metrics.wheelRadius,-this.metrics.axleWidth/2),c.steerOrientation=new E(0,0,0,"YZX"),c.position.copy(c.axlePos),c.euler.y=e,c.baseRotation.y=e,c.rotation.y=e,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelFL=c,c=this.prepWheel(),c.i=1,c.front=!0,c.relPos.set(this.metrics.wheelBase,0,this.metrics.axleWidth/2),c.comPos.set(this.metrics.wheelBase/2,0,this.metrics.axleWidth/2),c.comFactor.set(n,0,t),c.axlePos.set(this.metrics.wheelBase,this.metrics.wheelRadius,this.metrics.axleWidth/2),c.steerOrientation=new E(0,0,0,"YZX"),c.position.copy(c.axlePos),c.baseRotation.y=i,c.euler.y=i,c.rotation.y=i,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelFR=c,c=this.prepWheel(),c.i=2,c.relPos.set(0,0,-this.metrics.axleWidth/2),c.comPos.set(-this.metrics.wheelBase/2,0,-this.metrics.axleWidth/2),c.comFactor.set(-n,0,-t),c.axlePos.set(0,this.metrics.wheelRadius,-this.metrics.axleWidth/2),c.position.copy(c.axlePos),c.euler.y=e,c.baseRotation.y=e,c.rotation.y=e,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelRL=c,c=this.prepWheel(),c.i=3,c.relPos.set(0,0,this.metrics.axleWidth/2),c.comPos.set(-this.metrics.wheelBase/2,0,this.metrics.axleWidth/2),c.comFactor.set(-n,0,t),c.axlePos.set(0,this.metrics.wheelRadius,this.metrics.axleWidth/2),c.position.copy(c.axlePos),c.euler.y=i,c.baseRotation.y=i,c.rotation.y=i,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelRR=c}prepWheel(){let e=this.wheelObj.clone();return e.worldPos=new f,e.pWorldPos=new f,e.relPos=new f,e.comPos=new f,e.comFactor=new f,e.axlePos=new f,e.tPos=new f,e.collisionVector=new f,e.contactPoint=new f,e.groundPoint=new f,e.euler=new E(0,0,0,"YXZ"),e.baseRotation=new E(0,0,0,"YXZ"),e.groundOrientation=new E(0,0,0,"YXZ"),e.accel=new f,e.velocity=new f,e.velocityDir=new f,e.groundNorm=new f,e.groundState={n:new f,f:1,s:0,b:1},e.radius=this.metrics.wheelRadius,e.travel=this.tuning.shockTravel,e.hasDrive=!0,this.resetWheelState(e),e}resetWheelState(e){e.speed=0,e.lonDirDot=1,e.latDirDot=0,e.direction=1,e.traction=1,e.downforce=.95,e.dS=0,e.onRoad=!0,e.latForce=0,e.pLat=0,e.maxLat=0,e.slip=0,e.drive=0,e.kineticBlend=0,e.rollVelocity=0,e.collisionFactor=0,e.insideWall=!0,e.wd=0,e.shockFactor=.25,e.shockForce=1,e.shockExcess=0,e.shockVel=0,e.pShockVel=0,e.shockAcc=0,e.shockCompression=e.shockFactor*e.travel,e.pShockCompresion=e.shockCompression,e.height=0,e.groundHeight=0,e.pGroundHeight=0,e.groundHeightLateral=0,e.lonGroundAngle=0,e.latGroundAngle=0,e.cosLonGroundAngle=1,e.cosLatGroundAngle=1,e.sinLonGroundAngle=0,e.sinLatGroundAngle=0,e.velocity.set(0,0,0),e.velocityDir.set(0,0,0),e.accel.set(0,0,0),e.tPos.set(0,0,0),e.rotation.copy(e.baseRotation),e.euler.copy(e.baseRotation)}initWheelState(e){}setPose(e,i,n,t){t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),this.orientation.x=0,this.orientation.y=-t,this.orientation.z=0,i=ee.getRoadsideHeight(e,n,p.vehicleNode),l.vecA.set(e+Math.cos(t)*this.metrics.wheelBase,i,n+Math.sin(t)*this.metrics.wheelBase);let c=ee.getRoadsideHeight(l.vecA.x,l.vecA.z,p.vehicleNode);c||(c=i),this.orientation.z=Math.tan((c-i)/this.metrics.wheelBase),this.tiltZ=this.orientation.z,r.pitch=this.tiltZ,this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),this.tiltX=this.orientation.x,r.roll=this.tiltX,this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),this.up.set(0,1,0).applyEuler(this.orientation),this.down.copy(this.up).negate(),this.forward.set(1,0,0).applyEuler(this.orientation),r.forwardDir.copy(this.forward),this.orientationFlat.copy(this.orientation),this.steerOrientationFlat.copy(this.orientation),l.vecA.set(e,i,n);for(let m of this.wheels)this.resetWheelState(m),m.contactPoint.copy(m.relPos).add(l.vecA),m.groundPoint.copy(m.contactPoint),m.groundHeight=m.groundPoint.y,m.pGroundHeight=m.groundHeight,m.latGroundAngle=0,m.lonGroundAngle=this.tiltZ,m.cosLonGroundAngle=Math.cos(this.tiltZ);l.frontGroundHeight=(this.wheelFL.groundHeight+this.wheelFR.groundHeight)/2,l.rearGroundHeight=(this.wheelRL.groundHeight+this.wheelRR.groundHeight)/2,this.groundAngle=Math.asin((l.frontGroundHeight-l.rearGroundHeight)/this.wheelFL.groundPoint.distanceTo(this.wheelRL.groundPoint)),this.groundOrientation.x=0,this.groundOrientation.y=this.orientation.y,this.groundOrientation.z=this.groundAngle,this.groundUp.set(0,1,0).applyEuler(this.groundOrientation),this.groundDown.copy(this.groundUp).negate(),this.contactUp.copy(this.groundUp).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),r.position.set(e,i,n),r.pPosition.copy(r.position),r.heading=this.orientation.y,r.motionHeading=r.heading,r.setRotationFromEuler(this.orientation),r.updateMatrix(),r.updateMatrixWorld(!0),r.com.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase/2).add(r.position),l.vecA.copy(this.up).multiplyScalar(this.metrics.comHeight),r.com.add(l.vecA),this.comPosLerped.copy(r.com),this.comVel.set(0,0,0),this.comAcc.set(0,0,0);for(let m of this.wheels)this.updateWheelWorldPos(m),m.pWorldPos.copy(m.worldPos);this.chassisPComPos.copy(r.com),this.chassisPRot.copy(this.orientation)}reset(){let e=p.vehicleNode;this.setPose(e.p.x+e.n.x*r.driveLaneOffset,e.p.y,e.p.z+e.n.z*r.driveLaneOffset,e.next.a),this.chassisAccel.set(0,0,0),this.chassisVel.set(0,0,0),this.chassisRotVel.set(0,0,0),this.chassisPRotVel.copy(this.chassisRotVel),this.steerOrientation.copy(this.orientation),this.didCollide=!1,this.didCollidePoint=!1,this.fCollision=!1,this.collisionSide=0,this.collisionsDisabled=!1,this.inputs.accel=0,this.inputs.steer=0,this.inputs.brake=0,this.inputs.handbrake=0,this.inputs.stickySteer=0,this.autodriver.reset(),this.audioController.reset(),this.update=this.updateStationed,this.processTime=0,this.processSecs=0,r.hasBoost=!1,r.onReset()}destroy(){this.audioController.destroy(),this.autodriver.destroy()}updateStationed(e){if(R.signal.Handbrake=1,r.hasHandbrake=!0,l.debugObj={},this.handleInput(e),!ke.isCinecam&&R.signal.Backward+R.signal.Forward>0||this.autodrive||R.signal.Autodrive||r.hasCruiseTarget){r.hasHandbrake=!1,this.holdHandbrake=!r.hasCruiseTarget&&!this.autodrive,this.update=this.updateLive;return}this.updatePhysics(e),this.updateAudio(e),this.updateVisuals(e),this.pdT=e}updateLive(e){l.debugObj={},this.handleInput(e);let i=e;for(;!je.stepping&&i>.012;)this.updatePhysics(.01),this.pdT=.01,i-=.01;this.updatePhysics(i),this.updateAudio(e),this.updateVisuals(e),this.pdT=i}updatePhysics(e){this.updateNew(e),this.updateChassisState(e),this.updateWheelsPost(e)}updateVisuals(e){}updateLoad(){}updateNew(e){this.steerOrientation.copy(this.orientation),this.steerOrientation.y+=this.effectiveSteer,l.frontSlip=(this.wheelFL.slip+this.wheelFR.slip)/2,l.rearSlip=(this.wheelRL.slip+this.wheelRR.slip)/2,l.frontRearSlipRatio=0,l.stabilityFactor=1,l.frontSlip>0&&l.rearSlip>l.frontSlip&&(l.frontRearSlipRatio=Math.min(l.rearSlip,Math.min(2,l.rearSlip/l.frontSlip)-1),l.stabilityFactor=1+l.frontRearSlipRatio*this.tuning.rearStability),l.stabilityFactor*=1-this.inputs.brake*.25,l.vecA.set(r.direction,0,0).applyEuler(this.steerOrientation),l.driftAlignment=Math.abs(r.motionDir.dot(l.vecA));for(let t of this.wheels){t.velocity.subVectors(t.worldPos,t.pWorldPos).divideScalar(this.pdT),t.velocityDir.copy(t.velocity).normalize();let c=t.velocity.length();c>t.speed&&(c-t.speed)/e>25&&t.velocity.copy(t.velocityDir).multiplyScalar(25*e+t.speed),t.pWorldPos.copy(t.worldPos),t.speed=t.velocity.length(),t.dS=t.speed*e*Math.abs(t.lonDirDot),t.accel.set(0,0,0),t.shockForce<=1?t.downforce=t.shockForce*.9:t.downforce=.9+.1*Math.sqrt((t.shockForce-1)/(this.tuning.shockForce-1)),t.groundTraction=(Math.max(0,t.groundNorm.dot(Yi)-.5)*2)**2,t.groundTraction*=t.groundNorm.dot(this.up)**2,t.groundImpact=-t.groundNorm.dot(r.motionDir)*t.downforce,(t.groundImpact<0||t.velocityDir.y<0)&&(t.groundImpact=0),t.groundImpactFactor=1+t.groundImpact,t.traction=t.downforce*Math.min(1,t.groundState.f*this.tuning.tyreFriction*t.groundTraction),t.front?(t.steerOrientation.copy(this.orientation),t.i==0?t.steerOrientation.y+=this.effectiveSteerL:t.steerOrientation.y+=this.effectiveSteerR,l.vecA.set(1,0,0).applyEuler(t.steerOrientation),t.lonDirDot=t.velocityDir.dot(l.vecA),t.direction=t.lonDirDot<0?-1:1,l.vecA.set(0,0,1).applyEuler(t.steerOrientation),t.latDirDot=t.velocityDir.dot(l.vecA)):(l.vecA.set(1,0,0).applyEuler(this.orientation),t.lonDirDot=t.velocityDir.dot(l.vecA),t.direction=t.lonDirDot<0?-1:1,l.vecA.set(0,0,1).applyEuler(this.orientation),t.latDirDot=t.velocityDir.dot(l.vecA)),t.locked=!t.front&&r.hasHandbrake,t.locked?(l.maxLon=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction*t.cosLonGroundAngle,l.lon=t.lonDirDot*t.speed/e,l.lonAbs=Math.abs(l.lon),t.lonSlip=0,l.lonAbs>l.maxLon&&(l.maxLon=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*this.tuning.kineticFrictionFactor*t.cosLonGroundAngle*.75,l.lon<0?l.lon=Math.max(l.lon,-l.maxLon):l.lon=Math.min(l.lon,l.maxLon),t.lonSlip=Math.abs(t.lonDirDot)),t.static=t.speed<.2,t.accel.x-=l.lon):r.hasHandbrake&&t.speed<.1?t.static=!0:(t.static=!1,t.accel.x-=Math.min(this.tuning.rollResistance,t.speed/e)*t.shockForce*t.lonDirDot),l.lat=t.latDirDot*t.speed/e,t.pLat=l.lat,t.slipAngle=Math.acos(t.lonDirDot),t.slipAngleFactor=0,l.slipAngleLerp=Math.max(0,t.slipAngle/this.peakSlipAngle),l.slipAngleLerp<=1?t.slipAngleFactor=-((l.slipAngleLerp-1)**2)+1:l.slipAngleLerp>10?t.slipAngleFactor=.75:t.slipAngleFactor=1+(1-l.slipAngleLerp)*.025,l.wl=1,t.groundImpact<=0?l.wl=t.cosLatGroundAngle**3:l.wl=t.groundImpactFactor,L.gripFactor<1?l.wl*=.8+L.gripFactor*.2:l.wl*=L.gripFactor,l.maxLat=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction*t.slipAngleFactor*l.wl,t.front||(l.maxLat*=l.stabilityFactor),l.latAbs=Math.abs(l.lat),t.kineticBlend=0,l.latAbs>l.maxLat?(t.kineticBlend=1,l.kineticForceLimit=t.groundState.f*50,l.latAbs<l.kineticForceLimit&&(t.kineticBlend=this.smoothLerp(l.latAbs/l.kineticForceLimit)),l.frictionFactor=1-t.kineticBlend+t.kineticBlend*this.tuning.kineticFrictionFactor,l.maxLat=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*l.frictionFactor*t.slipAngleFactor*l.wl,t.front||(l.maxLat*=l.stabilityFactor),t.drive>0&&(this.driveMode==Ie.RWD?l.maxLat*=1-t.drive*.08*t.kineticBlend:l.maxLat*=1-t.drive*.04*t.kineticBlend),t.locked&&(l.maxLat*=.7),l.lat<-l.maxLat?(t.slip=Math.min(1,-(l.lat-l.maxLat)/(l.maxLat*100)),l.lat=Math.max(l.lat,-l.maxLat)):l.lat>l.maxLat&&(t.slip=Math.min(1,(l.lat-l.maxLat)/(l.maxLat*100)),l.lat=l.maxLat)):t.slip=0,t.maxLat=l.maxLat,t.latForce=l.lat,t.accel.z-=t.latForce,this.braking&&!t.locked&&(t.accel.x=-t.lonDirDot*this.brakeForce*t.traction),t.drive=0,t.hasDrive&&!t.locked&&(l.drive=this.drive*this.driveModeFactor*t.traction,t.drive=this.drive/this.tuning.accel*this.driveModeFactor,t.i==0?(l.drive*=this.steerDifferential,t.drive*=this.steerDifferential):t.i==1?(l.drive/=this.steerDifferential,t.drive/=this.steerDifferential):t.i==2?(l.drive*=this.rearSteerDifferential,t.drive*=this.rearSteerDifferential):(l.drive/=this.rearSteerDifferential,t.drive/=this.rearSteerDifferential),t.accel.x+=l.drive),t.accel.y-=t.shockForce*ne,t.shockVel=(t.shockCompression-t.pShockCompresion)/e,t.pShockCompresion=t.shockCompression,t.accel.y+=this.tuning.damping*t.shockVel,t.accel.y+=t.downforce*(this.sinTiltZ*-t.comFactor.x*ne+this.sinTiltX*t.comFactor.z*ne),t.accel.y+=t.downforce*(this.chassisAccel.x*t.comFactor.x+this.chassisAccel.z*t.comFactor.z),L.gripFactor>1?t.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ:t.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ*L.gripFactor,t.front?t.accel.applyEuler(t.steerOrientation):t.accel.applyEuler(this.orientation),t.accel.y+=ne,l.vecA.copy(t.velocityDir).negate().multiplyScalar(this.tuning.drag*t.speed*t.speed),t.contactPoint.y<ee.seaLevel&&(l.s=ee.seaLevel-this.metrics.wheelRadius,t.contactPoint.y<l.s?l.vecA.multiplyScalar(100):l.vecA.multiplyScalar((1-(t.contactPoint.y-l.s)/this.metrics.wheelRadius)*100)),t.accel.add(l.vecA),t.wheelImpact=-t.groundNorm.dot(t.velocityDir)*t.downforce,(t.wheelImpact<0||t.velocityDir.y<0)&&(t.wheelImpact=0),t.wheelImpact>.01&&(l.vecA.normalize().multiplyScalar(t.wheelImpact*(t.speed/e)*.05*Math.max(Math.abs(t.lonDirDot/4),Math.abs(t.latDirDot))),t.accel.add(l.vecA),l.vecA.copy(t.groundNorm),l.vecA.y*=0,l.vecA.multiplyScalar(t.speed/e*t.wheelImpact*.003),l.vecA.divideScalar(e),t.accel.add(l.vecA)),t.accel.multiplyScalar(e),t.velocity.add(t.accel),t.static&&(t.velocity.x=0,t.velocity.z=0),t.worldPos.copy(t.velocity).multiplyScalar(e).add(t.pWorldPos)}this.resolveChassisTransformNew(e),this.applyChassisUpdate(e);let i=(this.wheelFR.slip+this.wheelFL.slip)/2,n=(this.wheelRR.slip+this.wheelRL.slip)/2;this.slip=n,this.frontSlip=i,this.spin=Math.abs(n-i),this.collisionsDisabled=this.collisionsDisabled&&this.collidingWall,this.collidingWall=!1,r.isAirborne=!0,this.contactUp.copy(this.up).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),this.wheelsInside={},r.onRoad=!1,this.fCollision=!1,this.didCollidePoint=!1,this.collidingGround=0,this.collidingGroundBounce=0,this.collidingWheels=[];for(let t of this.wheels)this.updateWheelWorldPos(t),this.updateWheelContact(t,e),r.onRoad=r.onRoad||t.onRoad;if(this.fCollision)this.resolveCollisions(e)&&(this.chassisVel.copy(r.com).sub(this.chassisPComPos).divideScalar(e),this.chassisVel.multiplyScalar(.98),l.vecA.copy(this.orientation).sub(this.chassisPRot),l.vecA.y>Math.PI?l.vecA.y-=Math.TAU:l.vecA.y<-Math.PI&&(l.vecA.y+=Math.TAU),l.vecA.divideScalar(e),Math.abs(l.vecA.x)>this.tuning.maxRotAccel&&(l.vecA.x=Math.sign(l.vecA.x)*this.tuning.maxRotAccel),Math.abs(l.vecA.z)>this.tuning.maxRotAccel&&(l.vecA.z=Math.sign(l.vecA.z)*this.tuning.maxRotAccel),Math.abs(l.vecA.y)>this.tuning.maxRotAccel&&(l.vecA.y=Math.sign(l.vecA.y)*this.tuning.maxRotAccel),this.chassisRotVel.lerp(l.vecA,1-this.tuning.weightFactor));else if(this.collidingGround>0){l.vecA.copy(r.com).sub(this.chassisPComPos).divideScalar(e),l.vecB.copy(l.vecA).normalize(),l.vecC.copy(this.chassisVel).normalize();let t=l.vecB.dot(l.vecC),c=this.collidingGroundBounce/this.collidingGround;l.vecA.multiplyScalar(this.chassisVel.length()/l.vecA.length()),this.chassisVel.lerp(l.vecA,this.collidingGround/4*c),this.chassisVel.multiplyScalar(Math.max(0,t)),l.vecA.copy(this.orientation).sub(this.chassisPRot),l.vecA.y>Math.PI?l.vecA.y-=Math.TAU:l.vecA.y<-Math.PI&&(l.vecA.y+=Math.TAU),l.vecA.divideScalar(this.pdT),Math.abs(l.vecA.x)>this.tuning.maxRotAccel&&(l.vecA.x=Math.sign(l.vecA.x)*this.tuning.maxRotAccel),Math.abs(l.vecA.z)>this.tuning.maxRotAccel&&(l.vecA.z=Math.sign(l.vecA.z)*this.tuning.maxRotAccel),Math.abs(l.vecA.y)>this.tuning.maxRotAccel&&(l.vecA.y=Math.sign(l.vecA.y)*this.tuning.maxRotAccel),this.chassisRotVel.lerp(l.vecA,(1-this.tuning.weightFactor)*(this.collidingGround/4)*c)}(isNaN(r.position.x)||isNaN(this.orientation.z))&&this.reset()}resolveChassisTransformNew(e){let i,n=this.vecs.p,t=this.vecs.pw,c=this.vecs.pl,m=this.vecs.wUp,w=this.vecs.wLat,S=this.vecs.wLon,C=this.vecs.wLatNorm,F=this.vecs.wLonNorm,_,T,U,ie,qe,St=0,Te=this.vecs.cumPos,z=this.vecs.cumRot,Ke=0,Qe=0,Je=this.vecs.cPos,j=this.vecs.cRot;Te.set(0,0,0),z.set(0,0,0),Je.set(0,0,0),j.set(0,0,0);let bt=null;for(let Se=0;Se<4;Se++)i=this.wheels[Se],n.copy(i.worldPos),Se==0?(t.copy(this.wheelFR.worldPos),c.copy(this.wheelRL.worldPos),w.subVectors(t,n),S.subVectors(n,c)):Se==1?(t.copy(this.wheelFL.worldPos),c.copy(this.wheelRR.worldPos),w.subVectors(n,t),S.subVectors(n,c)):Se==2?(t.copy(this.wheelRR.worldPos),c.copy(this.wheelFL.worldPos),w.subVectors(t,n),S.subVectors(c,n)):(t.copy(this.wheelRL.worldPos),c.copy(this.wheelFR.worldPos),w.subVectors(n,t),S.subVectors(c,n)),m.crossVectors(w,S).normalize(),C.copy(w).normalize(),F.copy(S).normalize(),_=C.dot(F),T=Math.acos(_)-Math.PI/2,U=w.length(),ie=S.length(),qe=U/(ie+U),S.applyAxisAngle(m,-T*qe),w.applyAxisAngle(m,T*(1-qe)),S.normalize(),w.normalize(),j.y=-Math.atan2(S.z,S.x),i.i==0?bt=j.y:j.y-bt<-Math.PI?j.y+=Re:j.y-bt>Math.PI&&(j.y-=Re),j.z=Math.asin(S.y),j.x=-Math.asin(w.y/Math.cos(j.z)),S.multiplyScalar(-i.relPos.x),w.multiplyScalar(-i.relPos.z),Je.copy(n).add(S).add(w),Ke=this.tuning.wheelMassFactor+i.downforce,Qe+=i.shockFactor,Je.multiplyScalar(Ke),j.multiplyScalar(Ke),Te.add(Je),z.add(j),St+=Ke;Te.divideScalar(St),z.divideScalar(St),z.x=Math.min(Math.max(-1.4,z.x),1.4),z.z=Math.min(Math.max(-1.4,z.z),1.4),z.y>Math.PI?z.y-=Re:z.y<-Math.PI&&(z.y+=Re),l.vecA.copy(r.com).sub(this.chassisPComPos).divideScalar(this.pdT),l.vecB.copy(l.vecA).sub(this.chassisVel).divideScalar(e),Qe>0&&l.vecB.length()>this.tuning.maxLinearAccel&&l.vecB.normalize().multiplyScalar(this.tuning.maxLinearAccel),l.vecB.multiplyScalar(e),this.chassisVel.add(l.vecB),l.vecA.copy(this.orientation).sub(this.chassisPRot),l.vecA.y>Math.PI?l.vecA.y-=Math.TAU:l.vecA.y<-Math.PI&&(l.vecA.y+=Math.TAU),l.vecA.divideScalar(this.pdT),Qe>0&&(Math.abs(l.vecA.x)>this.tuning.maxRotAccel&&(l.vecA.x=Math.sign(l.vecA.x)*this.tuning.maxRotAccel),Math.abs(l.vecA.z)>this.tuning.maxRotAccel&&(l.vecA.z=Math.sign(l.vecA.z)*this.tuning.maxRotAccel),Math.abs(l.vecA.y)>this.tuning.maxRotAccel&&(l.vecA.y=Math.sign(l.vecA.y)*this.tuning.maxRotAccel)),l.vecB.copy(l.vecA).sub(this.chassisRotVel),this.chassisRotVel.add(l.vecB),this.chassisRotVel.y<-Math.PI?this.chassisRotVel.y+=Re:this.chassisRotVel.y>Math.PI&&(this.chassisRotVel.y-=Re),this.chassisPComPos.copy(r.com),this.chassisPRot.copy(this.orientation);let Pe=Qe/4*this.tuning.shockForce,Vi=1-Math.min(1,Pe),W=.25*e;this.chassisRotVel.x>W?this.chassisRotVel.x-=W:this.chassisRotVel.x<-W&&(this.chassisRotVel.x+=W),this.chassisRotVel.z>W?this.chassisRotVel.z-=W:this.chassisRotVel.z<-W&&(this.chassisRotVel.z+=W),W=.2*e,this.chassisRotVel.y>W?this.chassisRotVel.y-=W:this.chassisRotVel.y<-W&&(this.chassisRotVel.y+=W),this.chassisCandidateRot.copy(this.orientation),this.chassisCandidateRot.x+=this.chassisRotVel.x*e,this.chassisCandidateRot.y+=this.chassisRotVel.y*e,this.chassisCandidateRot.z+=this.chassisRotVel.z*e;let zt=this.chassisCandidateRot.y-z.y;zt<-Math.PI?this.chassisCandidateRot.y+=Re:zt>Math.PI&&(this.chassisCandidateRot.y-=Re),this.chassisCandidateComPos.copy(this.chassisVel).multiplyScalar(e).add(r.com),l.vecA.set(-this.metrics.wheelBase/2,-this.metrics.comHeight,0).applyEuler(this.chassisCandidateRot),this.chassisCandidatePos.copy(this.chassisCandidateComPos).add(l.vecA),this.chassisCandidatePos.y+=ne*e*e*Vi,this.chassisCandidatePos.y+=this.fly.up,this.chassisCandidatePos.x+=this.right.x*this.fly.right,this.chassisCandidatePos.z+=this.right.z*this.fly.right,l.vecA.copy(this.chassisVel).multiplyScalar(-this.fly.back),this.chassisCandidatePos.add(l.vecA),this.fly.up=0,this.fly.right=0,this.fly.back=0;let K=.5;K=this.tuning.weightFactor,Pe>1?K*=Math.max(1-this.tuning.weightFactor,2-Pe):(Pe==0&&(K=1),K=this.tuning.weightFactor+(1-Pe)*(1-this.tuning.weightFactor)),this.orientation.x=z.x*(1-K)+K*this.chassisCandidateRot.x,this.orientation.y=z.y*(1-K)+K*this.chassisCandidateRot.y,this.orientation.z=z.z*(1-K)+K*this.chassisCandidateRot.z,this.orientation.x=Math.min(Math.max(-1.2,this.orientation.x),1.2),this.orientation.z=Math.min(Math.max(-1.2,this.orientation.z),1.2),Te.lerp(this.chassisCandidatePos,K),this.tiltZ=this.orientation.z,this.cosTiltZ=Math.cos(this.tiltZ),this.sinTiltZ=Math.sin(this.tiltZ),r.pitch=this.tiltZ,this.tiltX=this.orientation.x,this.cosTiltX=Math.cos(this.tiltX),this.sinTiltX=Math.sin(this.tiltX),r.roll=this.tiltX,r.heading=this.orientation.y,r.position.copy(Te),r.direction=Math.min(this.wheelRL.direction,this.wheelRR.direction),r.forwardDir.set(1,0,0).applyEuler(this.orientation),r.right.set(0,0,1).applyEuler(this.orientation),r.up.set(0,1,0).applyEuler(this.orientation),r.forwardPosition.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase).add(r.position),r.midPosition.set((r.position.x+r.forwardPosition.x)/2,(r.position.y+r.forwardPosition.y)/2,(r.position.z+r.forwardPosition.z)/2)}resolveChassisTransform(){l.inertia=0,l.authMin=.2,l.authRange=(.5-l.authMin)*2,l.fCollDenom=this.wheelFL.downforce+this.wheelFL.collisionFactor+this.wheelFR.downforce+this.wheelFR.collisionFactor,l.fCollDenom>0?l.fRightAuthority=(this.wheelFR.downforce+this.wheelFR.collisionFactor)/l.fCollDenom:l.fRightAuthority=.5,l.fCollisionFactor=this.wheelFL.collisionFactor+this.wheelFR.collisionFactor,l.fCollisionFactor==0&&(l.fRightAuthority=l.authMin+l.authRange*l.fRightAuthority),l.fRightAuthorityS=l.fRightAuthorityS*l.inertia+(1-l.inertia)*l.fRightAuthority,l.vecA.copy(this.wheelFR.worldPos).sub(this.wheelFL.worldPos),l.offset=l.vecA.length()-this.metrics.axleWidth,l.vecB.copy(l.vecA).normalize().multiplyScalar(l.offset*l.fRightAuthorityS),this.wheelFL.worldPos.add(l.vecB),l.vecA.normalize().multiplyScalar(this.metrics.axleWidth),this.wheelFR.worldPos.copy(l.vecA).add(this.wheelFL.worldPos),l.rCollDenom=this.wheelRL.downforce+this.wheelRL.collisionFactor+this.wheelRR.downforce+this.wheelRR.collisionFactor,l.rCollDenom>0?l.rRightAuthority=(this.wheelRR.downforce+this.wheelRR.collisionFactor)/l.rCollDenom:l.rRightAuthority=.5,l.rCollisionFactor=this.wheelRL.collisionFactor+this.wheelRR.collisionFactor,l.rCollisionFactor==0&&(l.rRightAuthority=l.authMin+l.authRange*l.rRightAuthority),l.rRightAuthorityS=l.rRightAuthorityS*l.inertia+(1-l.inertia)*l.rRightAuthority,l.vecA.copy(this.wheelRR.worldPos).sub(this.wheelRL.worldPos),l.offset=l.vecA.length()-this.metrics.axleWidth,l.vecB.copy(l.vecA).normalize().multiplyScalar(l.offset*l.rRightAuthorityS),this.wheelRL.worldPos.add(l.vecB),l.vecA.normalize().multiplyScalar(this.metrics.axleWidth),this.wheelRR.worldPos.copy(l.vecA).add(this.wheelRL.worldPos),l.axleFPos.addVectors(this.wheelFL.worldPos,this.wheelFR.worldPos).multiplyScalar(.5),l.axleRPos.addVectors(this.wheelRL.worldPos,this.wheelRR.worldPos).multiplyScalar(.5),l.collDenom=l.fCollDenom+l.rCollDenom,l.collDenom>0?l.frontAuthority=l.fCollDenom/l.collDenom:l.frontAuthority=.5,l.fCollisionFactor==0&&l.rCollisionFactor==0&&(l.frontAuthority=l.authMin+l.authRange*l.frontAuthority),l.frontAuthorityS=l.frontAuthorityS*l.inertia+(1-l.inertia)*l.frontAuthority,l.vecA.copy(l.axleFPos).sub(l.axleRPos),l.offset=l.vecA.length()-this.metrics.wheelBase,l.vecB.copy(l.vecA).normalize().multiplyScalar(l.offset*l.frontAuthorityS),l.axleRPos.add(l.vecB),l.vecA.normalize().multiplyScalar(this.metrics.wheelBase),l.axleFPos.copy(l.axleRPos).add(l.vecA),r.position.copy(l.axleRPos),r.forwardPosition.copy(l.axleFPos),r.midPosition.set((r.position.x+r.forwardPosition.x)/2,(r.position.y+r.forwardPosition.y)/2,(r.position.z+r.forwardPosition.z)/2),l.vecA.normalize(),this.orientation.y=-Math.atan2(l.vecA.z,l.vecA.x),this.orientation.y>Math.PI?this.orientation.y-=Math.TAU:this.orientation.y<-Math.PI&&(this.orientation.y+=Math.TAU),r.heading=this.orientation.y,r.direction=Math.min(this.wheelRL.direction,this.wheelRR.direction),this.wheelRR.speed+this.wheelRL.speed<.1&&(r.direction=0),l.d1=this.wheelFL.worldPos.distanceTo(this.wheelRL.worldPos),l.d2=this.wheelFR.worldPos.distanceTo(this.wheelRR.worldPos),l.r1=Math.asin((this.wheelFL.worldPos.y-this.wheelRL.worldPos.y)/l.d1),l.r2=Math.asin((this.wheelFR.worldPos.y-this.wheelRR.worldPos.y)/l.d2),l.tiltLerpDenom=this.wheelFL.downforce+this.wheelRL.downforce+this.wheelFR.downforce+this.wheelRR.downforce,l.tiltLerpDenom>0?l.tiltLerp=(this.wheelFL.downforce+this.wheelRL.downforce)/l.tiltLerpDenom:l.tiltLerp=.5,l.tiltZ=l.r1*l.tiltLerp+l.r2*(1-l.tiltLerp),isNaN(l.tiltZ)&&(l.tiltZ=0),l.dTiltZ=l.tiltZ-this.tiltZ,l.tiltZ>this.tiltZ&&this.tiltZ>1?l.dTiltZ*=1-(this.tiltZ-1)/.4:l.tiltZ<this.tiltZ&&this.tiltZ<-1&&(l.dTiltZ*=(1+this.tiltZ)/-.4),this.tiltZ+=l.dTiltZ,this.tiltZ=Math.min(Math.max(-1.4,this.tiltZ),1.4),this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),r.pitch=this.tiltZ,this.orientation.z=this.tiltZ,l.d2=this.wheelFR.worldPos.distanceTo(this.wheelFL.worldPos)*this.cosTiltZ,l.d1=this.wheelFL.worldPos.y-this.wheelFR.worldPos.y,l.r1=Math.asin(l.d1/l.d2),l.d2=this.wheelRR.worldPos.distanceTo(this.wheelRL.worldPos)*this.cosTiltZ,l.d1=this.wheelRL.worldPos.y-this.wheelRR.worldPos.y,l.r2=Math.asin(l.d1/l.d2),l.tiltLerpDenom>0?l.tiltLerp=(this.wheelFL.downforce+this.wheelFR.downforce)/l.tiltLerpDenom:l.tiltLerp=.5,l.tiltX=l.r1*l.tiltLerp+l.r2*(1-l.tiltLerp),l.dTiltX=l.tiltX-this.tiltX,l.tiltX>this.tiltX&&this.tiltX>1?l.dTiltX*=1-(this.tiltX-1)/.4:l.tiltX<this.tiltX&&this.tiltX<-1&&(l.dTiltX*=(1+this.tiltX)/-.4),this.tiltX+=l.dTiltX,this.tiltX=Math.min(Math.max(-1.4,this.tiltX),1.4),this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),this.orientation.x=this.tiltX,r.roll=this.tiltX}updateWheelsPost(e){l.wheelCirc=this.metrics.wheelCircumference,l.r=0,this.wheelFL.shockFactor==0?(this.wheelFL.rollVelocity*=.995,l.r=this.wheelFL.rollVelocity*e):(l.r=this.wheelFL.dS/l.wheelCirc*Re*this.wheelFL.direction,this.wheelFL.rollVelocity=l.r/e),this.wheelFL.euler.z+=l.r,this.wheelFL.euler.y=this.steerL+Math.PI,this.wheelFL.setRotationFromEuler(this.wheelFL.euler),this.wheelFR.shockFactor==0?(this.wheelFR.rollVelocity*=.995,l.r=this.wheelFR.rollVelocity*e):(l.r=this.wheelFR.dS/l.wheelCirc*Re*this.wheelFR.direction,this.wheelFR.rollVelocity=l.r/e),this.wheelFR.euler.z-=l.r,this.wheelFR.euler.y=this.steerR,this.wheelFR.setRotationFromEuler(this.wheelFR.euler),r.hasHandbrake||(this.wheelRL.shockFactor==0?(this.wheelRL.rollVelocity*=.995,l.r=this.wheelRL.rollVelocity*e):(l.r=this.wheelRL.dS/l.wheelCirc*Re*this.wheelRL.direction,this.wheelRL.rollVelocity=l.r/e),this.wheelRL.rotation.z=this.wheelRL.rotation.z+l.r,this.wheelRR.shockFactor==0?(this.wheelRR.rollVelocity*=.995,l.r=this.wheelRR.rollVelocity*e):(l.r=this.wheelRR.dS/l.wheelCirc*Re*this.wheelRR.direction,this.wheelRR.rollVelocity=l.r/e),this.wheelRR.rotation.z=this.wheelRR.rotation.z-l.r)}updateChassisState(e){l.vecA.copy(r.accel),l.vecA.applyAxisAngle(Yi,-this.orientation.y);let i=e*2e3;l.vecA.x=Math.min(Math.max(-i,l.vecA.x),i),l.vecA.z=Math.min(Math.max(-i,l.vecA.z),i),this.chassisAccel.copy(l.vecA),L.speedFactor>1?this.speedLerp=Math.min(1,r.speed/(this.tuning.topSpeed*Math.sqrt(L.speedFactor))):this.speedLerp=Math.min(1,r.speed/this.tuning.topSpeed),r.speedLerp=this.speedLerp}updateAudio(e){this.audioController.update(e),this.collisionStrength*=.9,this.didCollide=!1}updateWheelWorldPos(e){e.position.y=e.axlePos.y+e.shockCompression,e.worldPos.copy(e.relPos),e.worldPos.applyMatrix4(r.matrixWorld),e.height=e.worldPos.y}updateWheelContact(e){e.contactPoint.copy(this.up).multiplyScalar(e.shockCompression+this.metrics.wheelRadius).add(this.contactDown).add(e.worldPos),ee.getGroundState(e.contactPoint.x,e.contactPoint.z,p.vehicleNode,e.groundState,!0),l.ground=e.groundState,e.pGroundHeight=e.groundHeight,e.groundHeight=l.ground.h,e.groundPoint.copy(e.contactPoint),e.groundPoint.y=l.ground.h,e.onRoad=l.ground.r,l.vecA.copy(this.right),l.vecA.y=0,l.vecA.normalize(),l.sideFactor=1,e.i%2==0&&(l.vecA.negate(),l.sideFactor=-1),e.groundHeightLateral=ee.getRoadsideHeight(e.contactPoint.x+this.metrics.wheelWidth*l.vecA.x,e.contactPoint.z+this.metrics.wheelWidth*l.vecA.z,p.vehicleNode),e.onRoad&&p.vehicleNode.bridge&&e.groundHeightLateral<e.groundHeight-.1&&(e.groundHeightLateral=e.groundHeight),e.latGroundAngle=Math.atan((e.groundHeight-e.groundHeightLateral)/this.metrics.wheelWidth),e.latGroundAngle*=l.sideFactor,e.sinLatGroundAngle=Math.sin(e.latGroundAngle),e.cosLatGroundAngle=Math.cos(e.latGroundAngle),l.vecA.copy(this.forward),l.vecA.y=0,l.vecA.normalize(),e.groundHeightLongitudinal=ee.getRoadsideHeight(e.contactPoint.x+this.metrics.wheelWidth*l.vecA.x,e.contactPoint.z+this.metrics.wheelWidth*l.vecA.z,p.vehicleNode),e.onRoad&&p.vehicleNode.bridge&&e.groundHeightLongitudinal<e.groundHeight-.1&&(e.groundHeightLongitudinal=e.groundHeight),e.lonGroundAngle=Math.atan((e.groundHeightLongitudinal-e.groundHeight)/this.metrics.wheelWidth),e.cosLonGroundAngle=Math.cos(e.lonGroundAngle),e.sinLonGroundAngle=Math.sin(e.lonGroundAngle),e.groundOrientation.x=e.latGroundAngle,e.groundOrientation.y=this.orientation.y,e.groundOrientation.z=e.lonGroundAngle,e.groundNorm.set(0,1,0).applyEuler(e.groundOrientation),l.deltaCompression=e.groundPoint.y-e.contactPoint.y,e.shockCompression+=l.deltaCompression,e.shockExcess>0,e.shockExcess=0,e.collisionFactor=0,e.shockCompression<0?e.shockCompression=0:e.shockCompression>e.travel&&(e.shockExcess=e.shockCompression-e.travel,e.shockCompression=e.travel,this.collidingGround++,this.collidingGroundBounce+=e.groundState.b,l.vecA.copy(e.groundNorm).multiplyScalar(e.shockExcess*e.groundNorm.dot(this.up)),e.shockExcess<e.travel&&l.vecA.multiplyScalar(e.groundState.b),e.worldPos.add(l.vecA)),e.contactPoint.y>e.groundHeight+1&&(this.collisionsDisabled=!0),r.isAirborne=r.isAirborne&&e.contactPoint.y>e.groundHeight+.1,e.shockFactor=e.shockCompression/e.travel,e.shockForce=e.shockFactor*this.tuning.shockForce,l.ground.w?(e.wd=l.ground.wd,e.wn=l.ground.wn,e.ws=l.ground.ws,e.wasInsideWall=e.insideWall,e.insideWall=e.wd<0,this.collisionsDisabled&&(e.wasInsideWall=e.insideWall),e.wi==null||e.wi!==l.ground.wi||e.collidingWallEnd?(e.wi=l.ground.wi,e.mayCollide=!0,this.wheelsInside[l.ground.wi]==null&&(this.wheelsInside[l.ground.wi]=e.insideWall),this.wheelsInside[e.wi]!==e.insideWall||e.wd>-this.metrics.collisionMargin&&e.wd<this.metrics.collisionMargin?this.collideWallEnd(e):e.collidingWallEnd=!1):(this.wheelsInside[l.ground.wi]==null&&(this.wheelsInside[l.ground.wi]=e.insideWall),e.collidingWallEnd=!1,this.wheelsInside[e.wi]!==e.insideWall&&(this.collidingWall=!0,this.collideWallEnd(e)),e.collidingWallEnd||(e.wasInsideWall==!1?e.insideWall=e.wd-this.metrics.collisionMargin<0:e.insideWall=e.wd+this.metrics.collisionMargin<0,e.insideWall!==e.wasInsideWall&&(this.collisionsDisabled||(e.insideWall=e.wasInsideWall),e.insideWall?(e.wcd=e.wd+this.metrics.collisionMargin,e.wcd>0&&(this.collidingWall=!0,this.collidingWallSide=e.ws,this.collideWallEdge(e))):(e.wcd=e.wd-this.metrics.collisionMargin,e.wcd<0&&(this.collidingWall=!0,this.collidingWallSide=-e.ws,this.collideWallEdge(e))))),e.collidingWallEnd=!1,e.insideWall=e.wasInsideWall),e.wi=l.ground.wi):(e.wi=null,e.insideWall=null,e.collidingWallEnd=!1)}resolveCollisions(e){if(this.didCollidePoint){let i,n;for(let S of this.wheels)if(S.wi&&S.wi==this.didCollidePointIndex){if(i){if(S.insideWall!==i.insideWall){n=S;break}continue}i=S}if(!n)return!1;let t=Math.abs(i.wd/(Math.abs(i.wd)+Math.abs(n.wd)));if(this.collisionPos.copy(i.pWorldPos).lerp(n.pWorldPos,t),l.vecA.copy(i.worldPos).lerp(n.worldPos,t),this.reboundVec.copy(this.collisionPos).sub(l.vecA),this.reboundDir.copy(this.reboundVec).normalize(),this.reboundDir.dot(r.motionDir)>0)return!1;this.comVec.copy(r.midPosition).sub(this.collisionPos),this.posVec.copy(r.position).sub(this.collisionPos),this.comDir.copy(this.comVec).normalize(),this.posDir.copy(this.posVec).normalize(),this.velDirOrth.copy(r.motionDir),this.velDirOrth.x=-r.motionDir.z,this.velDirOrth.z=r.motionDir.x;let c=Math.sign(this.comDir.dot(this.velDirOrth))*-1,m=this.comDir.dot(r.motionDir),w=Math.acos(m)*c*e*this.speedLerp;this.posDir.applyAxisAngle(Yi,-w),this.reboundVec.multiplyScalar(1.5-this.speedLerp*.5),this.reboundVec.length()<e&&this.reboundVec.copy(this.reboundDir).multiplyScalar(e),r.position.copy(this.posDir).multiplyScalar(this.posVec.length()).add(this.collisionPos).add(this.reboundVec),this.orientation.y-=w,this.collisionPos.copy(i.relPos).lerp(n.relPos,t),this.applyChassisUpdate(e);for(let S of this.wheels)this.updateWheelWorldPos(S);return!0}if(this.collidingWheels.length==1){let i=this.collidingWheels[0];this.comVec.copy(i.worldPos).sub(i.collisionVector).sub(r.com).normalize(),this.rotVec.copy(i.worldPos).sub(r.com).normalize(),this.collisionPos.copy(i.relPos);let n=Math.acos(this.comVec.dot(this.rotVec));n*=.5,this.comOrth.set(-this.comVec.z,this.comVec.y,this.comVec.x);let t=Math.sign(this.comOrth.dot(i.collisionVector));this.orientation.y-=t*n,r.position.copy(i.relPos).negate().applyEuler(this.orientation).add(i.worldPos),this.applyChassisUpdate(e);for(let c of this.wheels)this.updateWheelWorldPos(c);return!0}else if(this.collidingWheels.length==2){let i=this.collidingWheels[0],n=this.collidingWheels[1];this.preColA.copy(i.worldPos).sub(i.collisionVector),this.preColB.copy(n.worldPos).sub(n.collisionVector),this.preVec.copy(this.preColA).sub(this.preColB),this.postVec.copy(i.worldPos).sub(n.worldPos),this.preVecDir.copy(this.preVec).normalize(),this.postVecDir.copy(this.postVec).normalize();let t=this.preVecDir.dot(this.postVecDir),c=Math.acos(t),m=1;i.comPos.z<0&&n.comPos.z<0?m*=-1:i.comPos.z>0&&n.comPos.z>0||i.comPos.x<0&&n.comPos.x<0&&(m*=-1);let w=(.5+i.downforce)/(1+i.downforce+n.downforce),S=(this.preVec.length()-this.postVec.length())*w;this.postVecDir.multiplyScalar(S),i.worldPos.sub(this.postVecDir),this.orientation.y-=m*c,r.position.copy(i.relPos).negate().applyEuler(this.orientation).add(i.worldPos),this.collisionPos.copy(i.relPos),this.applyChassisUpdate(e);for(let C of this.wheels)this.updateWheelWorldPos(C);return!0}else return console.warn(this.collidingWheels.length+" colliding wheels"),this.reset(),!1}applyChassisUpdate(e){r.setRotationFromEuler(this.orientation);try{r.updateMatrix(),r.updateMatrixWorld(),this.didCrash=!1}catch(i){if(this.didCrash)throw i.cause="vehicle_matrix",i;G.add("VEHICLE: Experienced update error"),this.reset(),this.didCrash=!0}this.up.set(0,1,0).applyEuler(this.orientation),this.forward.set(1,0,0).applyEuler(this.orientation),this.right.set(0,0,1).applyEuler(this.orientation),r.forwardDir.copy(this.forward),r.com.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase/2).add(r.position),l.vecA.copy(this.up).multiplyScalar(this.metrics.comHeight),r.com.add(l.vecA)}handleInput(e){if(r.hasBoost=r.hasBoost&&(r.hasAccel||r.hasCruiseTarget)&&!this.autodrive,this.inputs.accel=0,this.inputs.drive=0,this.isDriven=this.autodrive&&L.autodriveMode!==ge.STEER||r.hasCruiseTarget,this.allowDrive=!this.autodrive||L.autodriveMode!=ge.FULL,this.hasManualAccel=!1,this.hasManualBrake=!1,this.steer=0,ke.isCinecam)this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake;else{if(r.hasBoost=!1,R.signal.Forward&&this.allowDrive?(r.hasBoost=!!R.signal.Boost,this.isDriven=!0,this.hasManualAccel=!0,r.direction>=0&&(this.hasForwardDrive=!0),r.hasAccel=!0,!r.hasBoost&&r.direction<0&&!this.hasForwardDrive&&!R.hasScreenAccel?(this.setBrake(!0,R.signal.Forward),this.hasManualBrake=!0):(this.inputs.accel=R.signal.Forward*this.tuning.accel,this.setBrake(!1),this.prevDriveDir=1),this.holdHandbrake=!1):this.hasForwardDrive=!1,R.signal.Backward&&this.allowDrive?(r.hasAccel=!1,r.direction<=0&&!this.braking&&(this.hasRearDrive=!0),this.isDriven=!0,(r.direction>0||this.braking&&r.speed>1)&&!this.hasRearDrive?(this.setBrake(!0,R.signal.Backward),this.hasManualBrake=!0):(this.setBrake(!1),this.inputs.accel=R.signal.Backward*-this.tuning.accel,this.prevDriveDir=-1),this.holdHandbrake=!1):this.hasRearDrive=!1,this.isDriven?this.softBraking&&this.setSoftBrake(!1):(r.hasAccel=!1,this.setBrake(!1),this.setSoftBrake(!0)),this.inputs.stickySteer=R.signal.StickySteer>0?1:0,this.inputs.stickySteer&&R.signal.Handbrake&&!this.inputs.handbrake&&(this.holdHandbrake=!0),this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake,r.hasBoost?(this.boostFactor=Math.max(0,1-this.speedLerp)*2,this.inputs.accel+=this.tuning.accel*this.tuning.boostFactor*this.boostFactor):this.inputs.accel>0&&this.speedLerp<.5&&(this.inputs.accel+=this.tuning.accel*Math.max(0,1-this.speedLerp*2)),l.vecA.set(r.direction,0,0).applyEuler(this.orientation),l.motionDot=r.motionDir.dot(l.vecA),l.motionDot>1&&(l.motionDot=1),l.slipAngle=Math.acos(l.motionDot),r.speed<1?l.slipAngle*=0:r.speed<2&&(l.slipAngle*=r.speed-1),!X.directSteer||!R.hasGamepadInput){l.sl=this.speedLerp*Math.sqrt(L.steerAssist);let i=this.slip*Math.abs(R.signal.Left-R.signal.Right)*L.steerAssist,n=Math.max(this.tuning.peakSlipAngle,this.tuning.maxSteer*(1-l.sl)*(1+i));l.maxSteer=l.maxSteer*.5+.5*n,l.counterSteerFactor=0,L.steerAssist>.8&&(l.counterSteerFactor=Math.min(1,Math.abs(l.slipAngle)/this.peakSlipAngle)*((L.steerAssist-.8)/.2)*(.5+this.spin*.5)),l.steerFactor=1,l.vecB.set(0,0,1).applyEuler(this.orientation),l.steer=l.steerFactor*R.filtered.steer*l.maxSteer-l.slipAngle*Math.sign(r.motionDir.dot(l.vecB))*l.counterSteerFactor,R.hasScreenSteer&&(l.steer*=.5),this.inputs.steer=Math.min(Math.max(-this.tuning.maxSteer,l.steer),this.tuning.maxSteer)}else this.inputs.steer=R.filtered.steer*this.tuning.maxSteer;this.inputs.accel>0&&(this.inputs.accel*=L.speedFactor)}this.autoSteer=0,this.autodrive&&(this.autodriver.update(e),L.autodriveMode!=ge.SPEED&&(this.autoSteer=this.autodriver.inputs.steer),L.autodriveMode!=ge.STEER&&!this.hasManualAccel&&!this.hasManualBrake&&(this.inputs.accel=this.autodriver.inputs.accel,this.inputs.boost=this.autodriver.inputs.boost,this.isDriven=!0,r.hasBoost=!!this.autodriver.hasBoost,r.hasBoost?this.inputs.accel+=this.tuning.accel*Math.max(0,(1-this.speedLerp)*2):this.inputs.accel>0&&r.speedLerp<.5&&(this.inputs.accel+=this.tuning.accel*Math.max(0,(1-this.speedLerp*2)*2)),this.prevDriveDir=1,this.autodriver.inputs.brake>0?this.setBrake(!0,this.autodriver.inputs.brake):this.setBrake(!1))),r.hasCruiseTarget&&R.signal.Backward==0&&r.direction>0&&!r.hasHandbrake&&(!this.hasManualAccel||this.useMouse)&&(this.prevDriveDir=1,this.inputs.accel=Math.min(this.tuning.accel,Math.max(-this.tuning.reverse,(r.speedControlTarget-r.speed)/e)),this.useMouse&&this.hasBoost&&(this.inputs.accel=this.tuning.accel),this.holdHandbrake=!1),r.hasSpeedLimit&&(this.hasAccel=this.inputs.accel>0,this.inputs.accel=Math.max(-this.tuning.reverse,Math.min(this.inputs.accel,(r.speedControlTarget-r.speed)/e))),!r.hasCruiseTarget&&(!this.autodrive||L.autodriveMode==ge.STEER)&&!this.isDriven&&r.direction!=this.prevDriveDir&&r.speed<.1&&(this.holdHandbrake=!0),this.updateSteerState(e),this.updateAccelState(e)}setSoftBrake(e){if(L.softBrakeForce==0){this.softBraking=!1;return}this.softBraking=e,e&&(this.braking=!0)}setBrake(e,i=0){e?(this.braking||(this.brakeLerp=0),this.braking=!0):this.braking=!1,this.inputs.brake=i}setGripFactor(e){this.updatePeakSlipAngle()}updatePeakSlipAngle(){L.gripFactor<0?this.peakSlipAngle=this.tuning.peakSlipAngle/L.gripFactor**2:this.peakSlipAngle=this.tuning.peakSlipAngle/L.gripFactor}setDriveMode(e){switch(this.driveModeFactor=.5,this.wheels[0].hasDrive=!0,this.wheels[1].hasDrive=!0,this.wheels[2].hasDrive=!0,this.wheels[3].hasDrive=!0,this.driveMode=e,e){case Ie.FWD:this.driveModeFactor=1,this.wheels[2].hasDrive=!1,this.wheels[3].hasDrive=!1;break;case Ie.RWD:this.driveModeFactor=1,this.wheels[0].hasDrive=!1,this.wheels[1].hasDrive=!1;break}}setDriverSide(e){}setAutodrive(e){this.autodrive=e,e&&(this.autodriver.initialise(),this.holdHandbrake=!1,r.hasHandbrake=!1)}collideWallEnd(e){this.collisionsDisabled||(this.didCollide=!0,this.fCollision=!0,e.collidingWallEnd=!0,e.collisionFactor=1+r.speed/2,this.collisionStrength=Math.max(this.collisionStrength,r.speed/10),this.didCollidePoint=!0,this.didCollidePointIndex=e.wi)}collideWallEdge(e){if(this.collisionsDisabled)return;this.didCollide=!0,this.fCollision=!0,e.collisionVector.copy(e.worldPos),l.vecA.set(e.wn.x,0,e.wn.z),e.worldPos.add(l.vecA.multiplyScalar(e.wcd*e.ws)),l.collDot=e.velocityDir.x*e.wn.z+e.velocityDir.z*-e.wn.x;let i=Math.acos(l.collDot),n=e.wcd/Math.tan(i);n*=.02*this.speedLerp,l.vecA.set(e.wn.z,0,-e.wn.x).multiplyScalar(n),e.worldPos.sub(l.vecA),e.collisionFactor=5+r.speed*5,this.collisionStrength=Math.min(1,Math.max(this.collisionStrength,Math.min(1,(1-Math.abs(l.collDot))*5)*e.collisionFactor/50)),this.collidingWheels.push(e),e.collisionVector.sub(e.worldPos).negate()}updateSteerState(e){if(this.steer=this.inputs.steer+this.autoSteer,this.steer=Math.min(Math.max(-r.tuning.maxSteer,this.steer),r.tuning.maxSteer),l.ts=Math.exp(-e/.1)*(1-this.tuning.tyreStiffness),this.effectiveSteer=this.effectiveSteer*l.ts+this.steer*(1-l.ts),l.sa=Math.sin(this.steer),l.ca=Math.cos(this.steer)*this.metrics.wheelBase*2,l.tl=this.metrics.wheelBase*2*l.sa/(l.ca-this.metrics.axleWidth*l.sa),l.tr=this.metrics.wheelBase*2*l.sa/(l.ca+this.metrics.axleWidth*l.sa),this.steerL=Math.atan(l.tl),this.steerR=Math.atan(l.tr),l.sa=Math.sin(this.effectiveSteer),l.ca=Math.cos(this.effectiveSteer)*this.metrics.wheelBase*2,l.tl=this.metrics.wheelBase*2*l.sa/(l.ca-this.metrics.axleWidth*l.sa),l.tr=this.metrics.wheelBase*2*l.sa/(l.ca+this.metrics.axleWidth*l.sa),l.steerL=Math.atan(l.tl),l.steerR=Math.atan(l.tr),this.effectiveSteerL=this.effectiveSteerL*l.ts+l.steerL*(1-l.ts),this.effectiveSteerR=this.effectiveSteerR*l.ts+l.steerR*(1-l.ts),this.steerDifferential=this.metrics.wheelBase/Math.sin(this.effectiveSteerL)/(this.metrics.wheelBase/Math.sin(this.effectiveSteerR))||1,this.rearSteerDifferential=this.metrics.wheelBase/l.tl/(this.metrics.wheelBase/l.tr)||1,this.tuning.lockDiff&&this.slip>0)if(this.slip>.2)this.lockDiffOnlyRear||(this.steerDifferential=1),this.rearSteerDifferential=1;else{let i=this.smoothLerp(this.slip/.2);this.lockDiffOnlyRear||(this.steerDifferential=this.steerDifferential*(1-i)+i),this.rearSteerDifferential=this.rearSteerDifferential*(1-i)+i}}updateAccelState(e){this.inputs.accel>0?this.drive<this.inputs.accel?(this.drive+=this.tuning.jerk*e,this.drive>this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel:this.drive>this.inputs.accel?(this.drive-=this.tuning.jerk*e*2,this.drive<this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel,this.braking&&(this.brakeLerp+=e/this.tuning.brakeResponse,this.brakeLerp>1&&(this.brakeLerp=1),this.inputs.brake==0&&this.softBraking&&(this.inputs.brake=L.softBrakeForce),this.brakeForce=this.inputs.brake*this.tuning.brake*this.brakeLerp),this.powerLerp=Math.min(1,r.speed/(this.tuning.topSpeed*L.speedFactor))}halfLerp(e){return e=e/2+.5,((3-e*2)*e*e-.5)*2}smoothLerp(e){return(3-e*2)*e*e}}a(ti,"key","classicV3"),a(ti,"name","ClassicV3");const se={},gt={steerAssist:.6,counterSteerAssist:0,rearStability:.4,tyreFriction:1.2,kineticFrictionFactor:.6,tyreStiffness:.7,lockDiff:!1,shockTravel:.2,shockForce:3,damping:5,weightFactor:.5},ot=class ot extends ti{constructor(){super();a(this,"name","Coach");a(this,"geometry",{body:Xo,wheel:jo,interior:Zo,dash:Yo,steer:qo});a(this,"maps",{windscreen:Ko});a(this,"metrics",{axleWidth:2.2,wheelBase:5.47,wheelWidth:.2,wheelRadius:.42,wheelMass:50,collisionMargin:.1,comHeight:1,boxWidth:2.24,boxLength:5.47});a(this,"tuning",{accel:8,topSpeed:32,reverse:5,brake:5,jerk:100,brakeResponse:.5,boostFactor:1,speedFactor:1,rearStability:.5,corneringFactor:.16,corneringCaution:-1.1,targetDistFactor:1.4,peakSlipAngle:.1,steerInterval:3.5,maxSteer:.65,shockTravel:.2,shockForce:4,damping:8,rockInertia:.1,rockFactorFront:.5,rockFactorRear:.5,aeroFactor:.001,drag:.0025,rollResistance:.4,wheelMassFactor:10,weightFactor:.5,maxLinearAccel:20,maxRotAccel:1,tyreFriction:1,kineticFrictionFactor:.4,tyreStiffness:.3,lockDiff:!0,lockDiffOnlyRear:!1,cautionFactor:1,minCautionFactor:.25,steerAssist:.8,counterSteerAssist:.5});a(this,"layout",{headlightPos:{x:7,y:.7,z:.84},headlightTarget:{x:8,y:.6,z:.84},steeringPos:{x:6.75,y:1.28,z:.7},steeringWheelAngle:1});a(this,"interiorObjects",{});a(this,"exteriorObjects",{});ot.tuningConfig.addListener("any",e=>{this.tuning={...this.tuning,...e};for(let i of this.wheels)i.travel=this.tuning.shockTravel}),this.prepMetrics()}init(){this.elementsToLoad>0&&G.add("VEHICLE: Attempting to load new vehicle before prev initialisation has completed");for(let i in this.maps)P.setMapForMaterial(i,this.maps[i]);P.windscreen.color.setHex(5596791),P.metal.color.setHex(16777215),P.metal.specular.setHex(16777215);const e=new ai;se.body?(r.container.add(se.body),this.exteriorObjects.body=se.body):(this.elementsToLoad++,e.load(this.geometry.body,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0,this.exteriorObjects.shadow=n))}),this.exteriorObjects.body=i,i.frustumCulled=!1,r.container.add(i),se.body=i,this.onElementLoaded()})),se.wheel?this.wheelObj=se.wheel:(this.elementsToLoad++,e.load(this.geometry.wheel,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0),n.position.z-=this.metrics.wheelWidth,n.scale.set(this.metrics.wheelRadius,this.metrics.wheelRadius,this.metrics.wheelRadius))}),this.wheelObj=i,i.frustumCulled=!1,se.wheel=i,this.onElementLoaded()})),se.interior?(r.container.add(se.interior),this.interiorObjects.interior=se.interior):(this.elementsToLoad++,e.load(this.geometry.interior,i=>{P.setOnObject(i),r.container.add(i),this.interiorObjects.interior=i,i.frustumCulled=!1,se.interior=i,this.onElementLoaded()})),se.dash?(r.container.add(se.dash),this.interiorObjects.dash=se.dash):(this.elementsToLoad++,e.load(this.geometry.dash,i=>{P.setOnObject(i),i.position.copy(this.layout.steeringPos),this.interiorObjects.dash=i,i.frustumCulled=!1,r.container.add(i),se.dash=i,this.onElementLoaded()})),se.steer?(r.container.add(se.steer),this.interiorObjects.steeringWheel=se.steer):(this.elementsToLoad++,e.load(this.geometry.steer,i=>{P.setOnObject(i),i.rotation.order="YZX",i.rotation.z=-this.layout.steeringWheelAngle,i.position.copy(this.layout.steeringPos),this.interiorObjects.steeringWheel=i,i.frustumCulled=!1,r.container.add(i),se.steer=i,this.onElementLoaded()})),this.onInit()}onReady(){super.onReady(),this.setDriverSide(r.driverSide),this.updateInteriorVisibility()}setShowWheel(e){this.updateInteriorVisibility()}setInterior(){this.updateInteriorVisibility()}setDriverSide(e){r.hasInit&&(e==Rs.LEFT?(this.interiorObjects.interior.scale.z=-1,this.interiorObjects.steeringWheel.position.z=-this.layout.steeringPos.z,this.interiorObjects.dash.position.z=-this.layout.steeringPos.z):(this.interiorObjects.interior.scale.z=1,this.interiorObjects.steeringWheel.position.z=this.layout.steeringPos.z,this.interiorObjects.dash.position.z=this.layout.steeringPos.z))}updateInteriorVisibility(){if(r.hasInit){for(let e in this.interiorObjects)this.interiorObjects[e].visible=r.isInterior;this.interiorObjects.steeringWheel.visible=this.interiorObjects.steeringWheel.visible&&r.showSteeringWheel;for(let e in this.exteriorObjects)this.exteriorObjects[e].visible=!r.isInterior}}updateVisuals(){r.hasInit&&(r.inAutodrive?this.interiorObjects.steeringWheel.rotation.x=this.interiorObjects.steeringWheel.rotation.x*.9+L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer)*.1:this.interiorObjects.steeringWheel.rotation.x=L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer),P.setBrakeLights(this.braking,this.softBraking))}};a(ot,"key","coach"),a(ot,"name","Coach"),a(ot,"icon","/img/ico_veh_coach.svg"),a(ot,"tuningConfigMeta",{steerAssist:{key:"steerAssist",readable:"Steer assist",label:"Steer assist",type:M.Range,default:gt.steerAssist,min:0,max:1,precision:1},counterSteerAssist:{key:"counterSteerAssist",readable:"Counter-steer assist",label:"Counter-steer assist",type:M.Range,default:gt.counterSteerAssist,min:0,max:1,precision:1},weightFactor:{key:"weightFactor",readable:"Weight factor",label:"Inertia factor",type:M.Range,default:.5,min:0,max:1,precision:2},rearStability:{key:"rearStability",readable:"Rear stability",label:"Rear stability",type:M.Range,default:gt.rearStability,min:0,max:1,precision:1},tyreFriction:{key:"tyreFriction",readable:"Tyre Grip",label:"Tyre Grip",type:M.Range,default:gt.tyreFriction,min:.2,max:4,precision:1},kineticFrictionFactor:{key:"kineticFrictionFactor",readable:"Tyre Slip Factor",label:"Tyre Slip Factor",type:M.Range,default:gt.kineticFrictionFactor,min:.1,max:1,precision:1},tyreStiffness:{key:"tyreStiffness",readable:"Tyre Stiffness",label:"Tyre Stiffness",type:M.Range,default:gt.tyreStiffness,min:.1,max:1,precision:1},lockDiff:{key:"lockDiff",readable:"Locked diff",label:"Locked diff",type:M.Boolean,default:gt.lockDiff}}),a(ot,"tuningConfig",new Me("Coach",gt)),a(ot,"cameras",{...H,Chase:{...H.Chase,pitch:{near:.45,far:.35},range:{min:-2,near:8,far:10,max:40},farSpeed:32},ChaseFar:{...H.ChaseFar,pitch:{near:.5,far:.4},range:{min:-10,near:16,far:19,max:31}},Bonnet:{...H.Bonnet,pitch:{near:.1,far:.1},yOffset:{near:1.5,far:1.5},posOffset:[7.2,.45,0],range:{min:0,near:0,far:0,max:0},farSpeed:32,smoothFactor:.3,hideVehicle:!0,yawLimit:1.2,minPitch:-.5,maxPitch:.5,static:!1,invertDrag:!0,firstPerson:!0},Bumper:{...H.Bumper,pitch:{near:-0,far:-0},yOffset:{near:.3,far:.3},posOffset:[7.2,.4,0],range:{min:0,near:0,far:0,max:0},farSpeed:32,smoothFactor:.3,hideVehicle:!0},FirstPerson:{...H.FirstPerson,yOffset:{near:.7,far:.7},posOffset:[6.3,1.56,.7],seatOffsets:[[1.9,2.1,.85],[-1.4,2.1,0],[5.5,2.1,-.85]],pitch:{near:0,far:0},firstPerson:!0}});let is=ot;const zn=""+new URL("../assets/coupe_wheel.a5e44cdf.obj",import.meta.url).href,Hn=""+new URL("../assets/coupe_main_new.f46f0cae.obj",import.meta.url).href,Un=""+new URL("../assets/coupe_interior.6ee6e82e.obj",import.meta.url).href,Wn=""+new URL("../assets/coupe_dash.c2d78df2.obj",import.meta.url).href,Bn=""+new URL("../assets/coupe_steering.4443a960.obj",import.meta.url).href,Vn=""+new URL("../assets/coupe_map.76d2e800.jpg",import.meta.url).href,Gn=""+new URL("../assets/coupe_window.f78ef1e7.webp",import.meta.url).href,ae={},hi={steerAssist:.8,counterSteerAssist:0,rearStability:.5,tyreFriction:1.6,kineticFrictionFactor:.85,tyreStiffness:1,lockDiff:!1,shockTravel:.12,shockForce:3,damping:8,weightFactor:.15,wheelMassFactor:.2},pt=class pt extends ti{constructor(){super();a(this,"name","Coupe");a(this,"geometry",{body:Hn,wheel:zn,interior:Un,dash:Wn,steer:Bn});a(this,"maps",{map:Vn,windscreen:Gn});a(this,"layout",{headlightPos:{x:3.1,y:.7,z:.64},headlightTarget:{x:4.1,y:.55,z:.74},steeringPos:{x:1.75,y:.82,z:.32},steeringWheelAngle:.3});a(this,"interiorObjects",{});a(this,"exteriorObjects",{});pt.tuningConfig.addListener("any",e=>{this.tuning={...this.tuning,...e};for(let i of this.wheels)i.travel=this.tuning.shockTravel}),this.prepMetrics()}init(){this.elementsToLoad>0&&G.add("VEHICLE: Attempting to load new vehicle before prev initialisation has completed");for(let i in this.maps)P.setMapForMaterial(i,this.maps[i]);P.windscreen.color.setHex(5596791),P.metal.color.setHex(16777215),P.metal.specular.setHex(16777215);const e=new ai;ae.body?(r.container.add(ae.body),this.exteriorObjects.body=ae.body):(this.elementsToLoad++,e.load(this.geometry.body,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0,this.exteriorObjects.shadow=n))}),this.exteriorObjects.body=i,i.frustumCulled=!1,i.position.y+=.02,r.container.add(i),ae.body=i,this.onElementLoaded()})),ae.wheel?this.wheelObj=ae.wheel:(this.elementsToLoad++,e.load(this.geometry.wheel,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0),n.position.z-=this.metrics.wheelWidth/2,n.scale.set(this.metrics.wheelRadius,this.metrics.wheelRadius,this.metrics.wheelRadius))}),this.wheelObj=i,i.frustumCulled=!1,ae.wheel=i,this.onElementLoaded()})),ae.interior?(r.container.add(ae.interior),this.interiorObjects.interior=ae.interior):(this.elementsToLoad++,e.load(this.geometry.interior,i=>{P.setOnObject(i),r.container.add(i),this.interiorObjects.interior=i,i.frustumCulled=!1,ae.interior=i,this.onElementLoaded()})),ae.dash?(r.container.add(ae.dash),this.interiorObjects.dash=ae.dash):(this.elementsToLoad++,e.load(this.geometry.dash,i=>{P.setOnObject(i),i.position.copy(this.layout.steeringPos),this.interiorObjects.dash=i,i.frustumCulled=!1,r.container.add(i),ae.dash=i,this.onElementLoaded()})),ae.steer?(r.container.add(ae.steer),this.interiorObjects.steeringWheel=ae.steer):(this.elementsToLoad++,e.load(this.geometry.steer,i=>{P.setOnObject(i),i.rotation.order="YZX",i.rotation.z=-this.layout.steeringWheelAngle,i.position.copy(this.layout.steeringPos),this.interiorObjects.steeringWheel=i,i.frustumCulled=!1,r.container.add(i),ae.steer=i,this.onElementLoaded()})),this.onInit()}onReady(){super.onReady(),this.updateInteriorVisibility()}setShowWheel(e){this.updateInteriorVisibility()}setInterior(){this.updateInteriorVisibility()}setDriverSide(e){r.hasInit&&(e==Rs.LEFT?(this.interiorObjects.interior.scale.z=-1,this.interiorObjects.steeringWheel.position.z=-this.layout.steeringPos.z,this.interiorObjects.dash.position.z=-this.layout.steeringPos.z):(this.interiorObjects.interior.scale.z=1,this.interiorObjects.steeringWheel.position.z=this.layout.steeringPos.z,this.interiorObjects.dash.position.z=this.layout.steeringPos.z))}updateInteriorVisibility(){if(r.hasInit){for(let e in this.interiorObjects)this.interiorObjects[e].visible=r.isInterior;this.interiorObjects.steeringWheel.visible=this.interiorObjects.steeringWheel.visible&&L.showWheel;for(let e in this.exteriorObjects)this.exteriorObjects[e].visible=!r.isInterior}}updateVisuals(){r.hasInit&&(r.inAutodrive?this.interiorObjects.steeringWheel.rotation.x=this.interiorObjects.steeringWheel.rotation.x*.8+L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer)*.2:this.interiorObjects.steeringWheel.rotation.x=L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer),P.setBrakeLights(this.braking,this.softBraking))}};a(pt,"key","coupe"),a(pt,"name","Coupe"),a(pt,"tuningConfigMeta",{steerAssist:{key:"steerAssist",label:"Steer assist",desc:"Narrows steering range as speed increases",type:M.Range,default:.5,min:0,max:1,precision:1},counterSteerAssist:{key:"counterSteerAssist",readable:"Counter-steer assist",label:"Counter-steer assist",desc:"Attempts to correct for spins",type:M.Range,default:hi.counterSteerAssist,min:0,max:1,precision:1},weightFactor:{key:"weightFactor",readable:"Inertia factor",label:"Inertia factor",desc:"Inertia of chassis",type:M.Range,default:hi.weightFactor,min:0,max:.9,precision:2},rearStability:{key:"rearStability",readable:"Rear stability",label:"Rear stability",desc:"Reduces tendency for rear to slip out",type:M.Range,default:hi.rearStability,min:0,max:1,precision:1},tyreFriction:{key:"tyreFriction",readable:"Tyre Grip",label:"Tyre Grip",desc:"Tyre grip",type:M.Range,default:1.1,min:.2,max:4,precision:1},kineticFrictionFactor:{key:"kineticFrictionFactor",readable:"Slip Factor",label:"Tyre Slip Factor",desc:"Multiplier which reduces tyre grip when slipping",type:M.Range,default:.8,min:.1,max:1,precision:1},tyreStiffness:{key:"tyreStiffness",readable:"Tyre Stiffness",label:"Tyre Stiffness",desc:"Responsiveness of tyres to steering input",type:M.Range,default:.5,min:.1,max:1,precision:1},lockDiff:{key:"lockDiff",readable:"Locked diff",label:"Locked diff",desc:"Locks rear differential when slipping",type:M.Boolean,default:!0}}),a(pt,"tuningConfig",new Me("Coupe",hi)),a(pt,"cameras",{...H,Chase:{...H.Chase,posOffset:[1.4,0,0]},ChaseFar:{...H.ChaseFar,posOffset:[1.4,0,0]},FirstPerson:{...H.FirstPerson,posOffset:[1.36,1.09,.32]},Bonnet:{...H.Bonnet,posOffset:[3.2,.45,0]},Bumper:{...H.Bumper,posOffset:[3.4,.2,0]}});let ss=pt;const jn={engine:Ye,boost:Ye,brake:Ba,roll:{tarmac:{ext:Ga,int:ja},gravel:{ext:$t,int:ei},ice:{ext:$t,int:ei}},skid:{tarmac:{ext:Xa,int:Za},gravel:{ext:$t,int:ei},ice:{ext:Ya,int:qa}},hit:[{ext:Ka,int:Qa},{ext:Ja,int:$a},{ext:er,int:tr}],scrape:{ext:ir,int:sr},suspension:Va},Q={sus:0},Xn=.8,Ra=.6,Zn=.15,Yn=.7,qn=.5;let Kn=.8;const Qn=.3;class Jn extends _s{constructor(...e){super(...e);a(this,"loadStatus",{count:0,loaded:0});a(this,"positions",{wheelBase:0,axleWidth:0});a(this,"loadIndex",0);a(this,"wheelSurface",0);a(this,"wheelSoundFactor",0)}init(){this.loadIndex++,this.update=this.updateNull,this.ready=!1,this.loadStatus={count:0,loaded:0},this.positions.wheelBase=this.vc.metrics.wheelBase,this.container=r.audioObj;let e=jn;this.loadSound(e.engine,"engine",this.vc.name),this.loadSound(e.boost,"boost",this.vc.name),this.loadSound(e.brake,"brake",this.vc.name),this.loadWorldSounds(e.hit,e.scrape,this.vc.name);for(let i of this.exteriorSounds.wheels)for(let n in i)if(i[n].length)for(let t of i[n])t&&(t.stop(),t.removeFromParent());else i[n].stop(),i[n].removeFromParent();this.exteriorSounds.wheels.length=0;for(let i of this.interiorSounds.wheels)for(let n in i)if(i[n].length)for(let t of i[n])t&&(t.stop(),t.removeFromParent());else i[n].stop(),i[n].removeFromParent();this.interiorSounds.wheels.length=0,this.loadWheelSounds(new f(this.vc.metrics.wheelBase,this.vc.metrics.wheelRadius,0),{roll:e.roll,skid:e.skid,sus:e.suspension},this.vc.name+"_wheel"),this.lerpTarget=0,this.speedTarget=0,this.wF=this.vc.wheelF,this.wR=this.vc.wheelR}updateLive(e){this.updateEngine(e,this.vc.inputs),this.updateBoost(),this.updateBrakes(),this.updateWheels(e),this.updateCollisions()}updateEngine(e,i){let n=this.sounds.engine;n&&(this.vc.powerLerp*.6,i.accel<0&&r.direction>0,this.accelPower=.4+Math.abs(i.accel)/(this.vc.tuning.speedFactor*this.vc.tuning.accel)*.6,i.accel!=0&&Math.sign(i.accel)==r.direction?(this.decel&&(this.vol+=.2,this.decel=!1),this.vol+=e*2,this.vol=Math.min(1,this.vol,this.accelPower),this.speedTarget=Math.min(r.speed,this.vc.tuning.topSpeed+10)/20+1.5,this.lerpTarget=this.lerpTarget*.95+this.speedTarget*.05,n.setPlaybackRate(this.lerpTarget*4),this.t1=(1-this.smoothstep(this.vol))*Ra,n.setVolume(this.t1*this.interiorVol*ce.engine)):this.vol>0?(this.decel==!1&&(this.lerpTarget-=.05),this.decel=!0,this.vol-=e,this.vol=Math.max(0,this.vol),this.t1=this.vol*Ra,n.setVolume(this.t1*this.interiorVol*ce.engine)):n.setVolume(0))}updateWheels(e){let i=Math.max(0,Math.min(1,this.vc.speedLerp-.01))*Kn*ce.roll,n=this.sounds.wheels[0];Q.lat=Math.max(Math.abs(this.wR.latDirDot),Math.abs(this.wF.latDirDot)),Q.speed=Math.max(this.wR.speed,this.wF.speed),Q.wheelVol=Math.max(0,Math.min(1,((Math.abs(Q.lat)-.05)*Q.speed-2)/4)),this.wR.locked&&this.wR.shockFactor>.1&&(Q.wheelVol=Math.max(Q.wheelVol,Math.min(1,(Math.abs(this.wR.lonDirDot*this.wR.speed)-2)/4))),Q.wheelVol>0?this.wheelSoundFactor=this.wheelSoundFactor*.95+.05*Q.wheelVol:this.wheelSoundFactor=this.wheelSoundFactor*.8,Q.contact=Math.min(1,Math.max(this.wR.shockFactor,this.wR.shockFactor)*4),this.wheelSoundFactor*=Q.contact,Q.surface=this.wR.groundState.s,this.wheelSurface!=Q.surface&&(n.skid[this.wheelSurface].setVolumeStoppable(0),n.roll[this.wheelSurface].setVolumeStoppable(0),this.wheelSurface=Q.surface),Q.contact==0?n.roll[Q.surface].setVolumeStoppable(.01):n.roll[Q.surface].setVolumeStoppable(i),n.skid[Q.surface].setVolumeStoppable(Qn*this.wheelSoundFactor*ce.skid);let t=Math.max(Math.abs(this.wR.shockVel),Math.abs(this.wF.shockVel));if(t<.5)Q.sus*=.8;else{let c=Math.min(1,(t-.5)*2);c>Q.sus&&(Q.sus=Q.sus*.5+.5*c)}n.sus.setVolumeStoppable(Q.sus*qn*this.interiorVol*ce.roll)}updateBoost(){if(this.boostV=0,!r.isAirborne&&r.hasAccel&&r.hasBoost){let e=1-this.vc.accelLerp;this.boostV=.3+e*.7,this.boostT=this.boostT*.9+.1*e,e=1+(1-e)/2,this.sounds.boost.setPlaybackRate(1+e*5)}else this.boostT*=.95;this.boostV=this.boostV*Yn*this.accelPower*this.interiorVol*ce.engine,this.boostV>1&&(this.boostV=1),this.sounds.boost.setVolumeStoppable(this.boostV)}updateBrakes(){if(!this.vc.braking||r.isAirborne||this.vc.softBraking){this.sounds.brake.setVolumeStoppable(0);return}this.brakeT=this.brakeT*.9+.1*Math.min(1,Math.max(0,(r.speed-30)/40)),this.sounds.brake.setPlaybackRate(1),this.sounds.brake.setVolumeStoppable(this.brakeT*Zn*this.vc.brakeLerp*this.interiorVol*ce.brakes)}loadWheelSounds(e,i,n){var w,S,C,F;let t=this.loadIndex,c=this.exteriorSounds.wheels[0]??{},m=this.interiorSounds.wheels[0]??{};for(let _=0;_<yi.length;_++){let T=yi[_];this.loadStatus.count++,de.getPositionalAudio(i.roll[T].ext,U=>{t===this.loadIndex&&this.onWheelSoundLoaded(U,c,"roll",_,e)},(w=c.roll)==null?void 0:w[_],n+"_roll_ext_"+T),this.loadStatus.count++,de.getPositionalAudio(i.roll[T].int,U=>{t===this.loadIndex&&this.onWheelSoundLoaded(U,m,"roll",_,e)},(S=m.roll)==null?void 0:S[_],n+"_roll_int_"+T),this.loadStatus.count++,de.getPositionalAudio(i.skid[T].ext,U=>{t===this.loadIndex&&this.onWheelSoundLoaded(U,c,"skid",_,e)},(C=c.roll)==null?void 0:C[_],n+"_skid_ext_"+T),this.loadStatus.count++,de.getPositionalAudio(i.skid[T].int,U=>{t===this.loadIndex&&this.onWheelSoundLoaded(U,m,"skid",_,e)},(F=m.roll)==null?void 0:F[_],n+"_skid_int_"+T)}this.loadStatus.count++,de.getPositionalAudio(i.sus,_=>{t===this.loadIndex&&(c.sus&&(c.sus.stop(),c.sus.removeFromParent(),delete c.sus),c.sus=_,m.sus=_,_.setLoop(!0),_.setLoopStart(.1),_.setLoopEnd(_.buffer.duration-.1),_.setRefDistance(.5),_.setRolloffFactor(Xn),_.setVolumeStoppable(0),_.detune=Math.random()*-400,_.name="sus",_.position.x=e.x,_.position.z=e.z,this.container.add(_),this.onSoundLoaded())},c.sus,n),this.exteriorSounds.wheels[0]=c,this.interiorSounds.wheels[0]=m}}const y={vecA:new f,vecB:new f,axleFPos:new f,axleFDir:new f,axleRPos:new f,axleRDir:new f,chassisDir:new f,time:0};new f(0,1,0);const $n=2,Rt=Math.PI*2;class qt extends _e{constructor(){super();a(this,"name","bike");a(this,"metaConfig",{});a(this,"metrics",{wheelBase:1.9,frontWheelWidth:.1,rearWheelWidth:.14,wheelRadius:.32,maxLean:1.05,frontWheelTilt:.35,rearWheelTilt:.2,wheelMass:40,wheelContactWidth:.05,collisionMargin:.3,boxWidth:1,boxLength:2});a(this,"audio",{motor:Ye,boost:Ye});a(this,"tuning",{accel:10,accelEaseSpeed:240/3.6,accelEaseFactor:.75,boostFactor:.5,topSpeed:240/3.6,reverse:2,brake:5,jerk:64,brakeResponse:.5,speedFactor:1,corneringFactor:.75,corneringCaution:-1.5,targetDistFactor:1.4,steerAccel:12,steerSpeed:1.57,steerInterval:1,maxSteer:.68,shockTravel:.1,shockTravelFront:.1,shockTravelRear:.1,shockForce:8,damping:16,rockFactorFront:.25,rockFactorRear:.5,aeroFactor:.001,drag:.002,rollResistance:.25,tyreFriction:1,kineticFrictionFactor:.75,lonFrictionFactor:.5,cautionFactor:.75});a(this,"layout",{headlightPos:{x:2.1,y:.5,z:.1},headlightTarget:{x:3.1,y:.45,z:.1}});a(this,"frontWheelObj");a(this,"rearWheelObj");a(this,"forward",new f);a(this,"up",new f);a(this,"down",new f);a(this,"groundUp",new f);a(this,"groundDown",new f);a(this,"contactUp",new f);a(this,"contactDown",new f);a(this,"dHeading",0);a(this,"dSteer",0);a(this,"pSteer",0);a(this,"groundAngle",0);a(this,"groundOrientation",new E(0,0,0,"YZX"));a(this,"collidingWall",!1);a(this,"collidingWallSide",0);a(this,"collidingGround",0);a(this,"collidingGroundBounce",1);a(this,"boostFactor",0);a(this,"inputs",{accel:0,steer:0,gamepadSteer:0,brake:0,handbrake:0,stiffSteer:0});a(this,"autodriver");a(this,"drive",0);a(this,"steer",0);a(this,"pSteer",0);a(this,"steerDifferential",1);a(this,"slip",0);a(this,"speed",0);a(this,"tiltX",0);a(this,"tiltZ",0);a(this,"speedLerp",0);a(this,"powerLerp",1);a(this,"downforce",0);a(this,"holdHandbrake",!1);a(this,"pdT",.0167);a(this,"orientation",new E(0,0,0,"YZX"));a(this,"orientationFlat",new E(0,0,"YZX"));a(this,"steerOrientation",new E(0,0,0,"YZX"));a(this,"steerOrientationFlat",new E(0,0,"YZX"));a(this,"chassisAccel",new f(0,0,0));a(this,"collisionSide",0);a(this,"collisionsDisabled",!1);a(this,"wheelsInside",{});a(this,"collisionPos",new f);a(this,"collisionStrength",0);a(this,"braking",!1);a(this,"brakeLerp",0);a(this,"brakeForce",0);a(this,"rockLonTarget",0);a(this,"rockLon",0);a(this,"prevDriveDir",1);a(this,"isDriven",!1);a(this,"wheels",[]);a(this,"wheelF");a(this,"wheelR");a(this,"elementsToLoad",0);a(this,"poses",0);a(this,"frameCount",2);a(this,"live",!1);a(this,"wasLive",!1);a(this,"update",this.updateLoad);a(this,"autoSteer",0);a(this,"manualSteer",0);a(this,"fly",{up:0,right:0,back:0});this.prepMetrics(),this.audioController=new Jn(this),this.autodriver=new Ps(()=>this.reset(),this)}prepMetrics(){this.metrics.wheelCircumference=this.metrics.wheelRadius*2*Math.PI,this.layout.wheels=[{x:this.metrics.wheelBase,z:0},{x:0,z:0}],this.metrics.shadowMapSize=this.metrics.wheelBase*1.5,r.shadowMapSize=this.metrics.shadowMapSize,r.lights.left.light.position.copy(this.layout.headlightPos),r.lights.left.target.position.copy(this.layout.headlightTarget),r.lights.right.light.position.copy(this.layout.headlightPos),r.lights.right.light.position.z*=-1,r.lights.right.target.position.copy(this.layout.headlightTarget),r.lights.right.target.position.z*=-1}init(){this.update=this.updateLoad,this.elementsToLoad=0,this.frontWheelObj=new pe,this.rearWheelObj=new pe,this.onInit()}onInit(){Is.addJob(this.load.bind(this),-1,"vehicle","vehicle",!0)}load(){return this.elementsToLoad?!1:(this.onReady(),!0)}onElementLoaded(){this.elementsToLoad--}onReady(){this.elementsToLoad=0,this.initWheels(),this.reset(),this.update=this.updateStationed,this.audioController.init(),this.setAutodrive(r.inAutodrive),r.onReady()}initWheels(){let e=this.prepWheel(this.frontWheelObj);e.i=0,e.front=!0,e.relPos.set(this.metrics.wheelBase,0,0),e.axlePos.set(this.metrics.wheelBase,this.metrics.wheelRadius,0),e.position.copy(e.axlePos),e.hasDrive=!1,e.travel=this.tuning.shockTravelFront,this.wheels.push(e),this.updateWheelWorldPos(e),r.container.add(e),this.wheelF=e,e=this.prepWheel(this.rearWheelObj),e.i=1,e.front=!1,e.relPos.set(0,0,0),e.axlePos.set(0,this.metrics.wheelRadius,0),e.position.copy(e.axlePos),e.hasDrive=!0,e.travel=this.tuning.shockTravelRear,this.wheels.push(e),this.updateWheelWorldPos(e),r.container.add(e),this.wheelR=e}prepWheel(e){let i=e;return i.worldPos=new f,i.pWorldPos=new f,i.relPos=new f,i.axlePos=new f,i.contactPoint=new f,i.groundPoint=new f,i.flatRight=new f,i.euler=new E(0,0,0,"YXZ"),i.baseRotation=new E(0,0,0,"YXZ"),i.groundOrientation=new E(0,0,0,"YZX"),i.tPos=new f,i.velocity=new f,i.velocityDir=new f,i.accel=new f,i.groundNorm=new f,i.groundState={n:new f,f:1,b:1},i.radius=this.metrics.wheelRadius,i.travel=this.tuning.shockTravel,i.latGroundAngle=0,i.lonGroundAngle=0,i.cosLonGroundAngle=1,i.shockFactor=.25,i.shockExcess=0,i.groundHeight=0,i.pGroundHeight=0,i.groundHeightLateral=0,i.height=0,i.speed=0,i.lonDirDot=0,i.latDirDot=0,i.collisionFactor=0,i.direction=1,i.wd=0,i.friction=1,i.onRoad=!0,i.shockCompression=i.shockFactor*i.travel,i.pShockCompression=i.shockCompression,i.traction=1,i.downforce=.95,i.dS=0,i.insideWall=!0,i.collisionFactor=0,i.wd=0,i}resetWheelState(e){e.velocity.set(0,0,0),e.velocityDir.set(0,0,0),e.accel.set(0,0,0),e.dS=0,e.insideWall=!0,e.onRoad=!0,e.collisionFactor=0,e.wd=0,e.rotation.copy(e.baseRotation),e.euler.copy(e.baseRotation),e.slip=0,e.latForce=0,e.shockFactor=.25,e.shockExcess=0,e.shockCompression=e.shockFactor*e.travel,e.pShockCompression=e.shockCompression,e.shockForce=1,e.lonDirDot=1,e.latDirDot=0,e.direction=1,e.speed=0}setPose(e,i,n,t){t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),this.orientation.x=0,this.orientation.y=-t,this.orientation.z=0,i=ee.getRoadsideHeight(e,n,p.vehicleNode),y.vecA.set(e+Math.cos(t)*this.metrics.wheelBase,i,n+Math.sin(t)*this.metrics.wheelBase);let c=ee.getRoadsideHeight(y.vecA.x,y.vecA.z,p.vehicleNode);c||(c=i),this.orientation.z=Math.tan((c-i)/this.metrics.wheelBase),this.up.set(0,1,0).applyEuler(this.orientation),this.down.copy(this.up).negate(),this.forward.set(1,0,0).applyEuler(this.orientation),this.orientationFlat.copy(this.orientation),this.steerOrientationFlat.copy(this.orientation),this.wheelR.flatRight.set(0,0,1).applyEuler(this.orientationFlat),this.wheelF.flatRight.set(0,0,1).applyEuler(this.steerOrientationFlat),this.resetWheelState(this.wheelR),this.wheelR.contactPoint.set(e,i,n),this.wheelR.groundPoint.copy(this.wheelR.contactPoint),this.wheelR.groundHeight=this.wheelR.groundPoint.y,this.wheelR.pGroundHeight=this.wheelR.groundHeight,this.wheelR.groundHeightLateral=this.wheelR.groundHeight,this.resetWheelState(this.wheelF),this.wheelF.contactPoint.copy(this.forward).multiplyScalar(this.metrics.wheelBase).add(this.wheelR.contactPoint),this.wheelF.groundPoint.copy(this.wheelF.contactPoint),this.wheelF.groundHeight=this.wheelF.groundPoint.y,this.wheelF.pGroundHeight=this.wheelF.groundHeight,this.wheelF.groundHeightLateral=this.wheelF.groundHeight,this.groundAngle=Math.asin((this.wheelF.groundPoint.y-this.wheelR.groundPoint.y)/this.wheelF.groundPoint.distanceTo(this.wheelR.groundPoint)),this.groundOrientation.x=0,this.groundOrientation.y=this.orientation.y,this.groundOrientation.z=this.groundAngle,this.groundUp.set(0,1,0).applyEuler(this.groundOrientation),this.groundDown.copy(this.groundUp).negate(),this.contactUp.copy(this.groundUp).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),this.wheelR.worldPos.copy(this.down).multiplyScalar(this.wheelR.shockCompression).add(this.wheelR.contactPoint),this.wheelR.pWorldPos.copy(this.wheelR.worldPos),this.wheelF.worldPos.copy(this.down).multiplyScalar(this.wheelF.shockCompression).add(this.wheelF.contactPoint),this.wheelF.pWorldPos.copy(this.wheelF.worldPos),this.orientation.z=Math.tan((this.wheelF.worldPos.y-this.wheelR.worldPos.y)/this.metrics.wheelBase),this.tiltZ=this.orientation.z,r.pitch=this.tiltZ,this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),this.tiltX=this.orientation.x,r.roll=this.tiltX,this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),this.wheelR.latGroundAngle=0,this.wheelR.lonGroundAngle=this.tiltZ,this.wheelR.cosLonGroundAngle=Math.cos(this.wheelR.lonGroundAngle),this.wheelF.latGroundAngle=0,this.wheelF.lonGroundAngle=this.tiltZ,this.wheelF.cosLonGroundAngle=Math.cos(this.wheelF.lonGroundAngle),r.position.copy(this.wheelR.worldPos),r.pPosition.copy(r.position),r.heading=this.orientation.y,r.motionHeading=r.heading,r.setRotationFromEuler(this.orientation),r.updateMatrix(),r.updateMatrixWorld(!0),this.updateWheelWorldPos(this.wheelR),this.updateWheelWorldPos(this.wheelF),this.poses++}reset(){let e=p.vehicleNode;this.setPose(e.p.x+e.n.x*r.driveLaneOffset,e.p.y,e.p.z+e.n.z*r.driveLaneOffset,e.next.a),this.chassisAccel.set(0,0,0),this.steerOrientation.copy(this.orientation),this.collisionSide=0,this.collisionsDisabled=!1,this.inputs.accel=0,this.inputs.steer=0,this.inputs.brake=0,this.inputs.handbrake=0,this.inputs.stickySteer=0,this.softSteerTimeFactor=1,this.steer=0,this.pSteer=0,this.dSteer=0,this.speed=0,this.drive=0,this.brakeForce=0,this.brakeLerp=0,this.braking=!1,this.autodriver.reset(),this.audioController.reset(),this.update=this.updateStationed,r.hasBoost=!1,r.onReset()}destroy(){this.audioController.destroy(),this.autodriver.destroy()}updateStationed(e){if(R.signal.Handbrake=1,r.hasHandbrake=!0,this.handleInput(e),!ke.isCinecam&&R.signal.Backward+R.signal.Forward>0||this.autodrive||R.signal.Autodrive||r.hasCruiseTarget){r.hasHandbrake=!1,this.holdHandbrake=!r.hasCruiseTarget&&!this.autodrive,this.update=this.updateLive;return}this.updatePhysics(e),this.updateAudio(e),this.updateVisuals(e),this.pdT=e}updateLive(e){this.handleInput(e);let i=e;for(;i>.012;)this.updatePhysics(.01),i-=.01,this.pdT=.01;this.updatePhysics(i),this.updateAudio(e),this.updateVisuals(e),this.pdT=i}updatePhysics(e){this.updateKinematics(e),this.updateWheelsPost(e),this.updateChassisState(e)}updateKinematics(e){this.steerOrientation.copy(this.orientation),this.steerOrientation.y+=this.steer;for(let t of this.wheels)t.velocity.subVectors(t.worldPos,t.pWorldPos).divideScalar(this.pdT),t.pWorldPos.copy(t.worldPos),t.velocityDir.copy(t.velocity).normalize(),t.speed=t.velocity.length(),t.dS=t.speed*e*Math.abs(t.lonDirDot),t.shockFactor<.1?t.tDownforce=t.shockFactor/.1*.95:t.tDownforce=.95+(t.shockFactor-.1)/.9*.05,t.dDownforce=t.tDownforce-t.downforce,t.dDownforce<0&&(t.dDownforce=Math.max(t.dDownforce/e,-$n)*e),t.downforce+=t.dDownforce,t.gforce=t.shockForce*Math.cos(t.latGroundAngle-this.tiltX),y.latForce=0,t.accel.set(0,0,0),t.front?(y.vecA.set(1,0,0).applyEuler(this.steerOrientation),t.lonDirDot=t.velocityDir.dot(y.vecA),t.direction=t.lonDirDot<0?-1:1,t.latDirDot=t.velocityDir.dot(t.flatRight)):(y.vecA.set(1,0,0).applyEuler(this.orientation),t.lonDirDot=t.velocityDir.dot(y.vecA),t.direction=t.lonDirDot<0?-1:1,t.latDirDot=t.velocityDir.dot(t.flatRight)),t.traction=t.downforce*Math.min(1,t.groundState.f*this.tuning.tyreFriction)*t.cosLonGroundAngle,t.locked=!t.front&&r.hasHandbrake,t.locked?(y.maxLon=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction*this.tuning.lonFrictionFactor,y.lon=t.lonDirDot*t.speed/e,y.lonAbs=Math.abs(y.lon),t.lonSlip=0,y.lonAbs>y.maxLon&&(y.maxLon=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*this.tuning.kineticFrictionFactor*this.tuning.lonFrictionFactor,y.lon<0?y.lon=Math.max(y.lon,-y.maxLon):y.lon=Math.min(y.lon,y.maxLon),t.lonSlip=Math.abs(t.lonDirDot)),t.static=t.lonSlip==0,t.accel.x-=y.lon):(t.static=!1,t.accel.x-=Math.min(this.tuning.rollResistance,t.speed/e)*t.traction*t.lonDirDot),y.lat=t.latDirDot*t.speed/e*t.downforce,y.maxLat=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction,y.latAbs=Math.abs(y.lat),y.latAbs>y.maxLat?(y.maxLat=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*this.tuning.kineticFrictionFactor,t.slip=Math.abs(t.latDirDot)*t.downforce,y.lat<0?y.lat=Math.max(y.lat,-y.maxLat):y.lat=Math.min(y.lat,y.maxLat)):t.slip=0,t.latForce=-y.lat,t.traction*=1-t.slip,this.braking&&(t.accel.x=-t.lonDirDot*this.brakeForce*t.traction);this.inputs.handbrake&&(this.drive=0),this.wheelR.accel.x+=this.drive*this.wheelR.traction,this.wheelR.accel.y-=this.wheelR.shockForce*ne,this.wheelR.shockVel=(this.wheelR.shockCompression-this.wheelR.pShockCompression)/this.pdT,this.wheelR.pShockCompression=this.wheelR.shockCompression,this.wheelR.accel.y+=this.tuning.damping*this.wheelR.shockVel,this.wheelR.accel.y-=this.chassisAccel.x/e*(this.chassisAccel.x>0?this.tuning.rockFactorRear*this.wheelR.traction:this.tuning.rockFactorFront*this.wheelF.traction),this.wheelR.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ,this.wheelR.accel.applyEuler(this.orientation),y.vecA.copy(this.wheelR.flatRight).multiplyScalar(this.wheelR.latForce),this.wheelR.accel.add(y.vecA),this.wheelR.accel.y+=ne,y.vecA.copy(this.wheelR.velocityDir).negate().multiplyScalar(this.tuning.drag*this.wheelR.speed*this.wheelR.speed),this.wheelR.contactPoint.y<ee.seaLevel-.05&&y.vecA.multiplyScalar(.5/this.tuning.drag),this.wheelR.accel.add(y.vecA),this.wheelR.accel.multiplyScalar(e),this.wheelR.velocity.add(this.wheelR.accel),this.wheelR.static&&(this.wheelR.velocity.x=0,this.wheelR.velocity.z=0),this.wheelR.worldPos.copy(this.wheelR.velocity).multiplyScalar(e).add(this.wheelR.pWorldPos),this.wheelR.tPos.copy(this.up).multiplyScalar(this.metrics.wheelRadius+this.wheelR.shockCompression).add(this.wheelR.worldPos),this.drive>0||r.direction<0?this.wheelF.accel.x+=this.drive*this.wheelR.traction:this.wheelF.accel.x+=this.drive*this.wheelF.traction,this.wheelF.accel.y-=this.wheelF.shockForce*ne,this.wheelF.shockVel=(this.wheelF.shockCompression-this.wheelF.pShockCompression)/this.pdT,this.wheelF.pShockCompression=this.wheelF.shockCompression,this.wheelF.accel.y+=this.tuning.damping*this.wheelF.shockVel,this.wheelF.accel.y+=this.chassisAccel.x/e*(this.chassisAccel.x>0?this.tuning.rockFactorFront*this.wheelR.traction:this.tuning.rockFactorRear*this.wheelF.traction),this.wheelF.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ,this.wheelF.accel.y>0&&this.wheelF.downforce<.2&&this.wheelR.downforce>.5&&this.wheelR.direction>0&&this.drive>0&&(this.wheelF.accel.y-=ne*this.speed*Math.abs(this.wheelR.lonDirDot)*.001*this.drive*this.wheelR.traction),this.wheelF.accel.applyEuler(this.steerOrientation),this.wheelF.accel.y+=ne,y.vecA.copy(this.wheelF.velocityDir).negate().multiplyScalar(this.tuning.drag*this.wheelF.speed*this.wheelF.speed),this.wheelF.contactPoint.y<ee.seaLevel-.05&&y.vecA.multiplyScalar(.5/this.tuning.drag),this.wheelF.accel.add(y.vecA),y.vecA.copy(this.wheelF.flatRight).multiplyScalar(this.wheelF.latForce),this.wheelF.accel.add(y.vecA),this.wheelF.accel.multiplyScalar(e),this.wheelF.velocity.add(this.wheelF.accel),this.wheelR.static&&(this.wheelF.velocity.x=0,this.wheelF.velocity.z=0),this.wheelF.worldPos.copy(this.wheelF.velocity).multiplyScalar(e).add(this.wheelF.pWorldPos),this.wheelF.tPos.copy(this.up).multiplyScalar(this.metrics.wheelRadius+this.wheelF.shockCompression).add(this.wheelF.worldPos),y.collDenom=this.wheelR.traction+this.wheelR.collisionFactor+this.wheelF.traction+this.wheelF.collisionFactor,y.frontAuthority=0,y.collDenom>0&&(y.frontAuthority=(this.wheelF.traction+this.wheelF.collisionFactor)/y.collDenom),this.wheelR.traction+this.wheelF.traction==0&&(y.frontAuthority=.5),this.wheelR.collisionFactor==0&&this.wheelF.collisionFactor==0&&(y.frontAuthority=.4+.2*y.frontAuthority),this.wheelR.static&&(y.frontAuthority=0),y.vecA.copy(this.wheelF.worldPos).sub(this.wheelR.worldPos),y.d=y.vecA.length(),y.offset=y.d-this.metrics.wheelBase,y.vecB.copy(y.vecA).normalize().multiplyScalar(y.offset*y.frontAuthority),this.wheelR.worldPos.add(y.vecB),y.vecA.normalize().multiplyScalar(this.metrics.wheelBase),this.wheelF.worldPos.copy(y.vecA).add(this.wheelR.worldPos),y.heading=Math.atan2(this.wheelR.worldPos.z-this.wheelF.worldPos.z,this.wheelF.worldPos.x-this.wheelR.worldPos.x),this.dHeading=y.heading-this.orientation.y,this.dHeading<-Math.PI?(this.dHeading+=Rt,this.orientation.y-=Rt):this.dHeading>Math.PI&&(this.dHeading-=Rt,this.orientation.y+=Rt),this.orientation.y=this.orientation.y+this.dHeading,r.heading=this.orientation.y,this.speed=r.speed;let i=0;if(this.dHeading!==0){y.speed=this.steerSpeed;let t=this.metrics.wheelBase/Math.tan(this.steer);t!==0&&(i=Math.atan(y.speed**2/(t*ne)))}this.targetLean=i;let n=1-Math.exp(-e/((1-Math.max(.01,this.speedLerp))*.15));this.tiltX=this.tiltX*(1-n)+this.targetLean*n,this.orientation.x=this.tiltX*.8,r.roll=this.orientation.x,this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),y.tiltZ=Math.asin((this.wheelF.worldPos.y-this.wheelR.worldPos.y)/y.d),y.dTiltZ=y.tiltZ-this.tiltZ,y.tiltZ>this.tiltZ&&this.tiltZ>1?y.dTiltZ*=1-(this.tiltZ-1)/.5:y.tiltZ<this.tiltZ&&this.tiltZ<-1&&(y.dTiltZ*=(1+this.tiltZ)/-.5),this.tiltZ+=y.dTiltZ,this.tiltZ=Math.min(Math.max(-1.5,this.tiltZ),1.5),this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),r.pitch=this.tiltZ,this.orientation.z=this.tiltZ,this.up.set(0,1,0).applyEuler(this.orientation),this.down.copy(this.up).negate(),this.forward.set(1,0,0).applyEuler(this.orientation),this.orientationFlat.set(this.wheelR.latGroundAngle,this.orientation.y,this.orientation.z),this.steerOrientationFlat.set(this.wheelF.latGroundAngle,this.steerOrientation.y,this.steerOrientation.z),this.wheelR.flatRight.set(0,0,1).applyEuler(this.orientationFlat),this.wheelF.flatRight.set(0,0,1).applyEuler(this.steerOrientationFlat),this.wheelR.worldPos.y+=this.fly.up,this.fly.up=0,this.wheelR.worldPos.x+=this.wheelR.flatRight.x*this.fly.right,this.wheelR.worldPos.z+=this.wheelR.flatRight.z*this.fly.right,this.fly.right=0,r.direction=Math.sign(this.wheelR.velocityDir.dot(this.forward))||1,r.position.copy(this.wheelR.worldPos),r.forwardPosition.copy(this.wheelF.worldPos),r.forwardDir.copy(this.forward),r.midPosition.set((r.position.x+r.forwardPosition.x)/2,(r.position.y+r.forwardPosition.y)/2,(r.position.z+r.forwardPosition.z)/2),r.setRotationFromEuler(this.orientation);try{r.updateMatrix(),r.updateMatrixWorld()}catch{this.reset();return}this.updateWheelWorldPos(this.wheelR),this.updateWheelWorldPos(this.wheelF),this.straddlingWall=this.wheelR.insideWall==!1&&this.wheelF.insideWall==!0||this.wheelR.insideWall==!0&&this.wheelF.insideWall==!1,this.collisionsDisabled=this.collisionsDisabled&&(this.collidingWall||this.straddlingWall),this.collidingWall=!1,r.isAirborne=!0,this.collidingGround=0,this.collidingGroundBounce=0,this.updateWheelContact(this.wheelR,e),this.updateWheelContact(this.wheelF,e),r.onRoad=this.wheelR.onRoad||this.wheelF.onRoad,this.groundAngle=Math.asin((this.wheelF.groundPoint.y-this.wheelR.groundPoint.y)/this.wheelF.groundPoint.distanceTo(this.wheelR.groundPoint)),this.groundOrientation.x=this.orientation.x,this.groundOrientation.y=this.orientation.y,this.groundOrientation.z=this.groundAngle,this.groundUp.set(0,1,0).applyEuler(this.groundOrientation),this.groundDown.copy(this.groundUp).negate(),this.contactUp.copy(this.groundUp).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),(isNaN(r.position.x)||isNaN(this.orientation.z))&&this.reset()}updateWheelContact(e,i){e.contactPoint.copy(this.up).multiplyScalar(e.shockCompression+this.metrics.wheelRadius).add(this.contactDown).add(e.worldPos),ee.getGroundState(e.contactPoint.x,e.contactPoint.z,p.vehicleNode,e.groundState,!0),y.ground=e.groundState,e.pGroundHeight=e.groundHeight,e.groundHeight=y.ground.h,e.groundPoint.copy(e.contactPoint),e.groundPoint.y=y.ground.h,e.onRoad=y.ground.r,e.groundHeightLateral=ee.getRoadsideHeight(e.contactPoint.x+this.metrics.wheelContactWidth*e.flatRight.x,e.contactPoint.z+this.metrics.wheelContactWidth*e.flatRight.z,p.vehicleNode),e.onRoad&&p.vehicleNode.bridge&&e.groundHeightLateral<e.groundHeight-.1&&(e.groundHeightLateral=e.groundHeight),e.latGroundAngle=Math.atan((e.groundHeight-e.groundHeightLateral)/this.metrics.wheelContactWidth),e.sinLatGroundAngle=Math.sin(e.latGroundAngle),e.cosLatGroundAngle=Math.cos(e.latGroundAngle),y.vecA.copy(this.forward),y.vecA.y=0,y.vecA.normalize(),e.groundHeightLongitudinal=ee.getRoadsideHeight(e.contactPoint.x+this.metrics.wheelContactWidth*y.vecA.x,e.contactPoint.z+this.metrics.wheelContactWidth*y.vecA.z,p.vehicleNode),e.onRoad&&p.vehicleNode.bridge&&e.groundHeightLongitudinal<e.groundHeight-.1&&(e.groundHeightLongitudinal=e.groundHeight),e.lonGroundAngle=Math.atan((e.groundHeightLongitudinal-e.groundHeight)/this.metrics.wheelContactWidth),e.cosLonGroundAngle=Math.cos(e.lonGroundAngle),e.groundOrientation.x=e.latGroundAngle,e.groundOrientation.y=this.orientation.y,e.groundOrientation.z=e.lonGroundAngle,e.groundNorm.set(0,1,0).applyEuler(e.groundOrientation),y.deltaCompression=e.groundPoint.y-e.contactPoint.y,e.shockCompression+=y.deltaCompression,e.shockExcess=0,e.collisionFactor=0,e.shockCompression<0?e.shockCompression=0:e.shockCompression>e.travel&&(e.shockExcess=e.shockCompression-e.travel,e.shockCompression=e.travel,this.collidingGround++,this.collidingGroundBounce+=e.groundState.b,e.collisionFactor=1,y.vecA.copy(e.groundNorm).multiplyScalar(e.shockExcess*e.groundNorm.dot(this.up)),this.shockExcess<e.travel&&y.vecA.multiplyScalar(e.groundState.b),e.worldPos.add(y.vecA)),e.contactPoint.y>e.groundHeight+1&&(this.collisionsDisabled=!0),r.isAirborne=r.isAirborne&&e.contactPoint.y>e.groundHeight+.1,e.shockFactor=e.shockCompression/e.travel,e.shockForce=e.shockFactor**2*this.tuning.shockForce,y.ground.w?(e.wd=y.ground.wd,e.wn=y.ground.wn,e.ws=y.ground.ws,(e.wi==null||e.wi!==y.ground.wi||e.collidingWallEnd)&&(Math.abs(e.wd)<this.metrics.collisionMargin||e.wd>0&&e.insideWall)?this.collideWallEnd(e):e.insideWall!==null&&!e.collidingWallEnd?e.insideWall?(e.wcd=e.wd+this.metrics.collisionMargin,e.wcd>0&&(this.collidingWall=!0,this.collidingWallSide=e.ws,this.collideWallEdge(e))):(e.wcd=e.wd-this.metrics.collisionMargin,e.wcd<0&&(this.collidingWall=!0,this.collidingWallSide=-e.ws,this.collideWallEdge(e))):e.collidingWallEnd=!1,e.wi=y.ground.wi,e.insideWall=e.wd<0):(e.wi=null,e.insideWall=null,e.collidingWallEnd=!1),e.position.y=e.axlePos.y+e.shockCompression,e.front?e.position.x=e.axlePos.x-e.shockCompression*this.metrics.frontWheelTilt:e.position.x=e.axlePos.x+e.shockCompression*this.metrics.rearWheelTilt}updateVisuals(e){}updateLoad(){}updateWheelsPost(e){y.wheelCirc=this.metrics.wheelCircumference,y.r=0,y.r=this.wheelF.dS/y.wheelCirc*Rt*this.wheelF.direction,this.wheelF.euler.z-=y.r,this.wheelF.euler.y=this.steer*Math.cos(this.tiltX),this.wheelF.setRotationFromEuler(this.wheelF.euler),y.r=this.wheelR.dS/y.wheelCirc*Rt*this.wheelR.direction,this.inputs.handbrake||(this.wheelR.rotation.z=this.wheelR.rotation.z-y.r)}updateChassisState(e){this.chassisAccel.copy(this.wheelR.accel).multiply(this.forward)}updateAudio(e){this.audioController.update(e),this.collisionStrength*=.9,this.didCollide=!1}updateWheelWorldPos(e){e.position.y=e.axlePos.y+e.shockCompression,e.worldPos.copy(e.relPos),e.worldPos.applyMatrix4(r.matrixWorld)}handleInput(e){r.hasBoost=r.hasBoost&&(r.hasAccel||r.hasCruiseTarget)&&!this.autodrive,this.inputs.accel=0,this.inputs.drive=0,this.isDriven=this.autodrive&&L.autodriveMode!==ge.STEER,this.allowDrive=!this.autodrive||L.autodriveMode!=ge.FULL,this.hasManualAccel=!1,this.hasManualBrake=!1,this.steer=0,ke.isCinecam?(this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake):(r.hasBoost=!1,R.signal.Forward&&this.allowDrive&&(r.hasBoost=!!R.signal.Boost,this.isDriven=!0,this.hasManualAccel=!0,r.hasAccel=!0,!r.hasBoost&&r.direction<0&&r.speed>1&&!R.hasScreenAccel?(this.setBrake(!0,R.signal.Forward),this.hasManualBrake=!0,this.inputs.accel=R.signal.Forward*this.tuning.brake):(this.inputs.accel=R.signal.Forward*this.tuning.accel,this.accelLerp=Math.min(1,this.speed/this.tuning.accelEaseSpeed),this.inputs.accel=this.inputs.accel*this.tuning.accelEaseFactor+this.inputs.accel*this.accelLerp*(1-this.tuning.accelEaseFactor),this.setBrake(!1),this.prevDriveDir=1),this.holdHandbrake=!1),R.signal.Backward&&this.allowDrive&&(r.hasAccel=!1,this.isDriven=!0,r.direction>0&&r.speed>.25?(this.setBrake(!0,R.signal.Backward),this.hasManualBrake=!0,this.inputs.accel=-R.signal.Backward*this.tuning.brake):(this.setBrake(!1),this.inputs.accel=R.signal.Backward*-this.tuning.reverse,this.prevDriveDir=-1),this.holdHandbrake=!1),this.isDriven?this.softBraking&&this.setSoftBrake(!1):(r.hasAccel=!1,this.setBrake(!1),this.setSoftBrake(r.speed>.01)),this.inputs.stickySteer=R.signal.StickySteer>0?1:0,this.inputs.stickySteer&&R.signal.Handbrake&&!this.inputs.handbrake&&(this.holdHandbrake=!0),this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake,this.speedLerp=Math.min(1,this.speed/this.tuning.topSpeed),r.speedLerp=this.speedLerp,r.hasBoost&&(this.boostFactor=Math.max(0,1-this.speedLerp),this.inputs.accel+=this.tuning.accel*this.tuning.boostFactor*this.boostFactor),this.inputs.accel>0&&(this.inputs.accel*=Math.min(1,L.speedFactor)),this.manualSteer=R.filtered.steer,R.hasGamepadInput&&X.directSteer&&(this.manualSteer=Math.min(Math.max(-1,this.manualSteer*5),1))),this.autodrive&&(this.autodriver.update(e),L.autodriveMode!=ge.SPEED&&(this.autoSteer=this.autodriver.inputs.steer),L.autodriveMode!=ge.STEER&&!this.hasManualAccel&&!this.hasManualBrake&&(this.inputs.accel=this.autodriver.inputs.accel,this.isDriven=!0,r.hasBoost?this.inputs.accel+=this.tuning.accel*Math.max(0,1-this.speedLerp):this.inputs.accel>0&&r.speedLerp<.5&&(this.inputs.accel+=this.tuning.accel*Math.max(0,(1-this.speedLerp*2)*.5)),this.prevDriveDir=1,this.autodriver.inputs.brake>0?this.setBrake(!0,this.autodriver.inputs.brake):this.setBrake(!1))),r.hasCruiseTarget&&!this.braking&&!r.hasHandbrake&&(!this.hasManualAccel||this.useMouse)&&(this.prevDriveDir=1,this.inputs.accel=Math.min(this.tuning.accel,Math.max(-this.tuning.reverse,(r.speedControlTarget-r.direction*r.speed)/e)),this.useMouse&&this.hasBoost&&(this.inputs.accel=this.tuning.accel)),r.hasSpeedLimit&&(this.hasAccel=this.inputs.accel>0,this.inputs.accel=Math.max(-this.tuning.reverse,Math.min(this.inputs.accel,(r.speedControlTarget-r.speed)/e))),!r.hasCruiseTarget&&(!this.autodrive||L.autodriveMode==ge.STEER)&&!this.isDriven&&r.direction!=this.prevDriveDir&&r.speed<.1&&(this.holdHandbrake=!0),this.updateSteerState(e),this.updateAccelState(e)}setSoftBrake(e){if(L.softBrakeForce==0){this.softBraking=!1;return}this.softBraking=e,e&&(this.braking=!0)}setBrake(e,i=0){e?(this.braking||(this.brakeLerp=0),this.braking=!0):this.braking=!1,this.brakeForce=0,this.inputs.brake=i}setAutodrive(e){this.autodrive=e,e&&(this.autodriver.initialise(),this.holdHandbrake=!1,r.hasHandbrake=!1)}collideWallEnd(e){this.collisionsDisabled||(this.didCollide=!0,y.vecA.copy(e.worldPos),e.worldPos.copy(e.pWorldPos),e.collidingWallEnd=!0,this.collisionPos.copy(e.axlePos),e.collisionFactor=1+r.speed/2,this.collisionStrength=Math.min(1,Math.max(this.collisionStrength,r.speed/30)))}collideWallEdge(e){if(this.collisionsDisabled)return;this.didCollide=!0,y.vecA.set(e.wn.x,.01,e.wn.z),e.worldPos.add(y.vecA.multiplyScalar(e.wcd*e.ws)),this.collisionPos.copy(e.axlePos),this.collisionPos.z+=this.metrics.collisionMargin*(e.insideWall?-e.ws:e.ws);let i=e.velocityDir.x*e.wn.z+e.velocityDir.z*-e.wn.x;y.collTemp=(e.velocityDir.x*-e.wn.z+e.velocityDir.z*e.wn.x)*Math.abs(e.wcd)*.75,y.vecA.set(-e.wn.z,0,e.wn.x).multiplyScalar(y.collTemp),e.worldPos.sub(y.vecA),e.collisionFactor=1+r.speed/4,this.collisionStrength=Math.min(1,Math.max(this.collisionStrength,.1+Math.min(1,(1-Math.abs(i))*5*(r.speed/30))))}updateSteerState(e){this.inputs.steer=this.manualSteer,this.steerSpeed=this.wheelR.speed*Math.abs(this.wheelR.lonDirDot)*.8;let i=this.steerSpeed**2/(Math.tan(this.metrics.maxLean)*-ne),n=.5;this.tiltX!=0&&(n=Math.atan(this.metrics.wheelBase/i)),this.steerSpeed<16&&(this.steerSpeed<8?n*=.5:n*=this.steerSpeed/16),n*=this.wheelF.downforce,n*=1-this.wheelR.slip,n=Math.min(n,this.tuning.maxSteer);let t=this.inputs.steer;this.wheelF.latGroundAngle<0?t=Math.max(t,-1-this.wheelF.latGroundAngle*2):t=Math.min(t,1-this.wheelF.latGroundAngle*2),this.wheelR.latDirDot>0?t=Math.min(1,Math.max(-1+this.wheelR.latDirDot*4,t)):t=Math.max(-1,Math.min(1+this.wheelR.latDirDot*4,t));let c=t*n;this.autodrive&&L.autodriveMode!==ge.SPEED&&(c+=this.autoSteer),this.collidingWall&&(this.collidingWallSide<0?c=Math.max(c,-.05):c=Math.min(c,.05));let m=.1;n>0&&(m=.1+Math.abs(this.pSteer-c)/n*.4);let w=1-Math.exp(-e/m);this.steer=this.pSteer*(1-w)+c*w,this.pSteer=this.steer,y.sa=Math.sin(this.steer),y.ca=Math.cos(this.steer)*this.metrics.wheelBase*2,this.steerDifferential=this.metrics.wheelBase/Math.sin(this.steer)/(this.metrics.wheelBase/Math.tan(this.steer))||1}updateAccelState(e){this.inputs.accel>0?this.drive<this.inputs.accel?(this.drive+=this.tuning.jerk*e,this.drive>this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel:this.drive>this.inputs.accel?(this.drive-=this.tuning.jerk*e,this.drive<this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel,this.braking&&(this.brakeLerp+=e/this.tuning.brakeResponse,this.brakeLerp>1&&(this.brakeLerp=1),this.inputs.brake==0&&this.softBraking&&(this.inputs.brake=L.softBrakeForce),this.brakeForce=this.inputs.brake*this.tuning.brake*this.brakeLerp),this.powerLerp=Math.min(1,r.speed/this.tuning.topSpeed)}halfLerp(e){return e=e/2+.5,((3-e*2)*e*e-.5)*2}}a(qt,"key","bike"),a(qt,"name","Bike"),a(qt,"icon","/img/ico_veh_ebike.svg"),a(qt,"cameras",{...H,FirstPerson:{...H.FirstPerson,posOffset:[1.1,1.15,0],yOffset:{near:0,far:0},yawLimit:.5,minPitch:-.4,maxPitch:.2,rollFactor:.4,smoothFactor:1},Bonnet:{...H.Bonnet,posOffset:[2.2,1,0],yOffset:{near:.4,far:.4},hideVehicle:!0,rollFactor:.4,fovFactor:0},Bumper:{...H.Bumper,posOffset:[2.2,.4,0],yOffset:{near:.4,far:.4},hideVehicle:!0,rollFactor:.4},Chase:{...H.Chase,pitch:{near:.28,far:.15},posOffset:[.9,.4,0],yOffset:{near:.6,far:1},range:{min:-1,near:3,far:4,max:21}},ChaseFar:{...H.ChaseFar,pitch:{near:.3,far:.2},posOffset:[.9,.3,0],yOffset:{near:1,far:2},range:{min:-3,near:6,far:9,max:16}}});new f,new f;new f,new f,new f;const Ne={vecA:new f},Ft={steerAssist:.8,counterSteerAssist:0,rearStability:.6,tyreFriction:1.6,kineticFrictionFactor:.8,tyreStiffness:.9,lockDiff:!1,shockTravel:.16,shockForce:2.6,damping:12,weightFactor:.1,wheelMassFactor:.4},mt=class mt extends ti{constructor(){super();a(this,"trailUpdateTimer",0);a(this,"trailUpdateInterval",.01);mt.tuningConfig.addListener("any",e=>{this.tuning={...this.tuning,...e};for(let i of this.wheels)i.travel=this.tuning.shockTravel,i.children[2].scale.set(i.travel,i.travel,i.travel)}),this.prepMetrics()}init(){let e=new Lt({fog:!1});r.container.add(new Ee(new tt().setFromPoints([new f(this.metrics.wheelBase,0,this.metrics.axleWidth/2-.1),new f(this.metrics.wheelBase,0,this.metrics.axleWidth/2),new f(this.metrics.wheelBase,this.metrics.wheelRadius+this.tuning.shockTravel,this.metrics.axleWidth/2),new f(this.metrics.wheelBase,this.metrics.wheelRadius+this.tuning.shockTravel,-this.metrics.axleWidth/2),new f(this.metrics.wheelBase,0,-this.metrics.axleWidth/2),new f(this.metrics.wheelBase,0,-this.metrics.axleWidth/2+.1)]),e)),r.container.add(new Ee(new tt().setFromPoints([new f(0,0,this.metrics.axleWidth/2-.1),new f(0,0,this.metrics.axleWidth/2),new f(0,this.metrics.wheelRadius+this.tuning.shockTravel,this.metrics.axleWidth/2),new f(0,this.metrics.wheelRadius+this.tuning.shockTravel,-this.metrics.axleWidth/2),new f(0,0,-this.metrics.axleWidth/2),new f(0,0,-this.metrics.axleWidth/2+.1)]),e)),r.container.add(new Ee(new tt().setFromPoints([new f(0,this.metrics.wheelRadius+this.tuning.shockTravel,0),new f(0,this.metrics.wheelRadius+this.tuning.shockTravel+.1,0),new f(this.metrics.wheelBase,this.metrics.wheelRadius+this.tuning.shockTravel+.1,0),new f(this.metrics.wheelBase,this.metrics.wheelRadius+this.tuning.shockTravel,0)]),e)),this.wheelObj=new pe;let i=new ha(this.metrics.wheelRadius,this.metrics.wheelRadius,this.metrics.wheelWidth,11),n=new Ee(new Gi(i),e);n.rotation.x=Math.PI/2,n.position.z+=this.metrics.wheelWidth/2,this.wheelObj.add(n);let t=new ha(this.metrics.wheelRadius,this.metrics.wheelRadius,.2),c=new kt(t,P.shadow);c.rotation.x=Math.PI/2,c.position.z+=this.metrics.wheelWidth/2,c.castShadow=!0,this.wheelObj.add(c);let m=new da(1,16);this.wheelObj.add(new Ee(new Gi(m),e));let w=new da(.01,8);this.wheelObj.add(new Ee(new Gi(w),e));for(let S of this.wheels)S.children[2].scale.set(S.travel,S.travel,S.travel);this.initDebug(),this.update=this.updateLoad,this.elementsToLoad=0,this.onInit()}onReady(){super.onReady();for(let e of this.wheels)e.travel=this.tuning.shockTravel,e.children[2].scale.set(e.travel,e.travel,e.travel)}initDebug(){let e=new Lt({color:65535,fog:!1}),i=new Lt({color:16776960,fog:!1}),n=new Ze({wireframe:!0,fog:!1,color:16720418}),t=new Ze({wireframe:!0,fog:!1,color:65535}),c=new Lt({color:16777215,fog:!1,transparent:!0,opacity:1,vertexColors:!0});this.debugContainer=new pe,Ve.add(this.debugContainer),this.debugUp=new Ee(new tt().setFromPoints([new f(0,0,0),new f(0,1,0)]),new Lt({color:255,fog:!1})),this.debugUp.scale.set(.25,.25,.25),this.debugContainer.add(this.debugUp),this.debugUpPositions=this.debugUp.geometry.attributes.position,this.debugContact=new Ee(new tt().setFromPoints([new f(0,0,0),new f(0,1,0)]),new Lt({color:65280,fog:!1})),this.debugContact.scale.set(.5,.5,.5),this.debugContainer.add(this.debugContact),this.debugContactPositions=this.debugContact.geometry.attributes.position,this.debugWheels=[];for(let m=0;m<4;m++){let w={vel:new Ee(new tt().setFromPoints([new f(0,0,0),new f(0,1,0)]),e),accel:new Ee(new tt().setFromPoints([new f(0,0,0),new f(0,1,0)]),i),contact:new kt(new mi(.05,8,4),n),tPos:new kt(new mi(.05,8,4),t),trail:new Ee(new tt,c),trailIndex:0};Ve.add(w.vel),w.velPositions=w.vel.geometry.attributes.position,w.vel.frustumCulled=!1,Ve.add(w.accel),w.accelPositions=w.accel.geometry.attributes.position,w.accel.frustumCulled=!1,Ve.add(w.trail),w.trailPositions=new Ce(new Float32Array(18e3),3),w.trail.geometry.setAttribute("position",w.trailPositions),w.trailColors=new Ce(new Float32Array(18e3),3),w.trail.geometry.setAttribute("color",w.trailColors),w.trail.frustumCulled=!1,Ve.add(w.contact),Ve.add(w.tPos),Ve.frustumCulled=!1,this.debugWheels.push(w)}this.targetPosShape=new kt(new mi(.5,32,16),new Ze({color:16711935})),Ve.add(this.targetPosShape)}destroy(){super.destroy(),Ve.clear(),this.debugContainer.clear(),delete this.debugWheels}updateVisuals(e){this.debugUpPositions.array[3]=this.up.x,this.debugUpPositions.array[4]=this.up.y,this.debugUpPositions.array[5]=this.up.z,this.debugUpPositions.needsUpdate=!0,this.debugContactPositions.array[3]=this.contactDown.x,this.debugContactPositions.array[4]=this.contactDown.y,this.debugContactPositions.array[5]=this.contactDown.z,this.debugContactPositions.needsUpdate=!0,this.trailUpdateTimer+=e;for(let i=0;i<4;i++){let n=this.debugWheels[i],t=this.wheels[i];Ne.vecA.copy(this.wheels[i].groundNorm).normalize(),n.velPositions.array[0]=this.wheels[i].worldPos.x,n.velPositions.array[1]=this.wheels[i].worldPos.y+this.metrics.wheelRadius,n.velPositions.array[2]=this.wheels[i].worldPos.z,n.velPositions.array[3]=this.wheels[i].worldPos.x+Ne.vecA.x,n.velPositions.array[4]=this.wheels[i].worldPos.y+Ne.vecA.y+this.metrics.wheelRadius,n.velPositions.array[5]=this.wheels[i].worldPos.z+Ne.vecA.z,n.velPositions.needsUpdate=!0,Ne.vecA.copy(this.wheels[i].velocity).normalize(),n.accelPositions.array[0]=this.wheels[i].worldPos.x,n.accelPositions.array[1]=this.wheels[i].worldPos.y+this.metrics.wheelRadius,n.accelPositions.array[2]=this.wheels[i].worldPos.z,n.accelPositions.array[3]=this.wheels[i].worldPos.x+Ne.vecA.x,n.accelPositions.array[4]=this.wheels[i].worldPos.y+Ne.vecA.y+this.metrics.wheelRadius,n.accelPositions.array[5]=this.wheels[i].worldPos.z+Ne.vecA.z,n.accelPositions.needsUpdate=!0,this.trailUpdateTimer>this.trailUpdateInterval&&this.wheels[i].speed>.5&&(Ne.a=.5+.5*(-this.wheels[i].latForce/e)/1e3,n.trailColors.array[n.trailIndex]=Ne.a,n.trailPositions.array[n.trailIndex++]=this.wheels[i].worldPos.x,n.trailColors.array[n.trailIndex]=1-Ne.a,n.trailPositions.array[n.trailIndex++]=this.wheels[i].worldPos.y+this.metrics.wheelRadius+Math.floor(i/2)*.25,n.trailColors.array[n.trailIndex]=0,n.trailPositions.array[n.trailIndex++]=this.wheels[i].worldPos.z,n.trailPositions.needsUpdate=!0,n.trailColors.needsUpdate=!0,n.trail.geometry.setDrawRange(0,n.trailIndex/3)),n.tPos.position.copy(t.worldPos),n.contact.position.copy(t.contactPoint)}this.trailUpdateTimer>this.trailUpdateInterval&&(this.trailUpdateTimer=0),this.autodrive&&this.targetPosShape.position.copy(this.autodriver.targetPos),this.debugContainer.position.copy(r.position),this.debugContainer.position.y+=1}};a(mt,"key","debug"),a(mt,"name","Debug"),a(mt,"tuningConfigMeta",{steerAssist:{key:"steerAssist",readable:"Steer assist",label:"Steer assist",type:M.Range,default:Ft.steerAssist,min:0,max:1,precision:1},counterSteerAssist:{key:"counterSteerAssist",readable:"Counter-steer assist",label:"Counter-steer assist",type:M.Range,default:Ft.counterSteerAssist,min:0,max:1,precision:1},rearStability:{key:"rearStability",readable:"Rear stability",label:"Rear stability",type:M.Range,default:Ft.rearStability,min:0,max:1,precision:1},tyreFriction:{key:"tyreFriction",readable:"Tyre Grip",label:"Tyre Grip",type:M.Range,default:1.1,min:.2,max:4,precision:1},kineticFrictionFactor:{key:"kineticFrictionFactor",readable:"Tyre Slip Factor",label:"Tyre Slip Factor",type:M.Range,default:.8,min:.1,max:1,precision:1},tyreStiffness:{key:"tyreStiffness",readable:"Tyre Stiffness",label:"Tyre Stiffness",type:M.Range,default:.5,min:.1,max:1,precision:1},damping:{key:"damping",readable:"Shock damping",label:"Shock damping",type:M.Range,default:8,min:2,max:24,precision:0},shockTravel:{key:"shockTravel",readable:"Shock travel",label:"Shock travel",type:M.Range,default:.12,min:.05,max:.4,precision:2},shockForce:{key:"shockForce",readable:"Shock force",label:"Shock force",type:M.Range,default:Ft.shockForce,min:2,max:20,precision:0},lockDiff:{key:"lockDiff",readable:"Locked diff",label:"Locked diff",type:M.Boolean,default:!0},weightFactor:{key:"weightFactor",readable:"Inertia factor",label:"Inertia factor",type:M.Range,default:Ft.weightFactor,min:0,max:1,precision:2},wheelMassFactor:{key:"wheelMassFactor",readable:"Wheel mass factor",label:"Wheel mass factor",type:M.Range,default:1,min:.1,max:10,precision:1}}),a(mt,"tuningConfig",new Me("Debug",Ft)),a(mt,"cameras",{...H,Chase:{...H.Chase,posOffset:[1.38,0,0]},ChaseFar:{...H.ChaseFar,posOffset:[1.38,0,0]}});let as=mt;const el=""+new URL("../assets/bike_wheel.15deee9d.obj",import.meta.url).href,tl=""+new URL("../assets/bike_main.c972f06f.obj",import.meta.url).href,il=""+new URL("../assets/bike_interior.a5fd5b53.obj",import.meta.url).href,sl=""+new URL("../assets/bike_window.f7f798fa.webp",import.meta.url).href;new f,new f;const Oe={};class It extends qt{constructor(){super();a(this,"name","bike");a(this,"geometry",{body:tl,wheel:el,interior:il});a(this,"maps",{windscreen:sl});a(this,"metrics",{wheelBase:1.9,frontWheelWidth:.1,rearWheelWidth:.14,wheelRadius:.32,maxLean:1.05,frontWheelTilt:.35,rearWheelTilt:.2,wheelMass:40,wheelContactWidth:.05,collisionMargin:.3,boxWidth:1,boxLength:2});a(this,"tuning",{accel:10,accelEaseSpeed:240/3.6,accelEaseFactor:.75,boostFactor:.5,topSpeed:240/3.6,reverse:2,brake:6,jerk:64,brakeResponse:.5,speedFactor:1,corneringFactor:.6,corneringCaution:0,targetDistFactor:1.3,steerAccel:12,steerSpeed:1.57,steerInterval:1,maxSteer:.68,shockTravel:.1,shockTravelFront:.1,shockTravelRear:.1,shockForce:8,dampening:.05,damping:16,rockFactorFront:.5,rockFactorRear:1,frontWeightFactor:14,rearWeightFactor:10,shockExponent:2.2,aeroFactor:.001,drag:.002,rollResistance:.25,slipBase:.2,slipMod:.1,tyreFriction:1,kineticFrictionFactor:.75,lonFrictionFactor:.5,cautionFactor:.68,minCautionFactor:.32});a(this,"layout",{headlightPos:{x:2.1,y:.5,z:.1},headlightTarget:{x:3.1,y:.45,z:.1}});a(this,"interiorObjects",{});a(this,"exteriorObjects",{});this.prepMetrics()}init(){this.elementsToLoad>0&&G.add("VEHICLE: Attempting to load new vehicle before prev initialisation has completed");for(let i in this.maps)P.setMapForMaterial(i,this.maps[i]);P.windscreen.color.setHex(5596791),P.metal.color.setHex(16777215),P.metal.specular.setHex(16777215);const e=new ai;Oe.body?(r.container.add(Oe.body),this.exteriorObjects.body=Oe.body):(this.elementsToLoad++,e.load(this.geometry.body,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0,this.exteriorObjects.shadow=n))}),this.exteriorObjects.body=i,i.frustumCulled=!1,r.container.add(i),Oe.body=i,this.onElementLoaded()})),Oe.wheel?(this.frontWheelObj=Oe.wheel,this.rearWheelObj=this.frontWheelObj.clone(),this.exteriorObjects.frontWheel=this.frontWheelObj,this.exteriorObjects.rearWheel=this.rearWheelObj):(this.elementsToLoad++,e.load(this.geometry.wheel,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0),n.position.z-=.084,n.scale.set(this.metrics.wheelRadius,this.metrics.wheelRadius,this.metrics.wheelRadius))}),i.frustumCulled=!1,this.frontWheelObj=i,this.rearWheelObj=i.clone(),this.exteriorObjects.frontWheel=this.frontWheelObj,this.exteriorObjects.rearWheel=this.rearWheelObj,Oe.wheel=i,this.onElementLoaded()})),Oe.interior?(r.container.add(Oe.interior),this.interiorObjects.interior=Oe.interior):(this.elementsToLoad++,e.load(this.geometry.interior,i=>{P.setOnObject(i),r.container.add(i),this.interiorObjects.interior=i,i.frustumCulled=!1,Oe.interior=i,this.onElementLoaded()})),this.onInit()}onReady(){this.elementsToLoad=0,this.initWheels(),this.reset(),this.update=this.updateStationed,this.audioController.init(),this.setAutodrive(r.inAutodrive),r.onReady(),this.updateInteriorVisibility()}setInterior(){this.updateInteriorVisibility()}updateInteriorVisibility(){if(r.hasInit){for(let e in this.interiorObjects)this.interiorObjects[e].visible=r.isInterior;for(let e in this.exteriorObjects)this.exteriorObjects[e].visible=!r.isInterior}}updateVisuals(e){P.setBrakeLights(this.braking,this.softBraking)}}a(It,"key","bike"),a(It,"name","Bike"),a(It,"icon","/img/ico_veh_ebike.svg"),a(It,"tuningConfig",null),a(It,"tuningConfigMeta",{});const al=""+new URL("../assets/coupe_wheel.c6147816.obj",import.meta.url).href,rl=""+new URL("../assets/drift_coupe_main.e5ad1282.obj",import.meta.url).href,ol=""+new URL("../assets/coupe_interior.09a042a6.obj",import.meta.url).href,nl=""+new URL("../assets/coupe_dash.c2d78df2.obj",import.meta.url).href,ll=""+new URL("../assets/coupe_steering.4443a960.obj",import.meta.url).href,hl=""+new URL("../assets/coupe_map.a8b5765d.webp",import.meta.url).href,dl=""+new URL("../assets/coupe_wheel.9c1b070c.webp",import.meta.url).href,cl=""+new URL("../assets/coupe_window.c8de7db5.webp",import.meta.url).href,o={vecA:new f,vecB:new f,vecC:new f,axleFPos:new f,axleFDir:new f,axleRPos:new f,axleRDir:new f,chassisDir:new f,fRightAuthorityS:.5,rRightAuthorityS:.5,frontAuthorityS:.5,maxSteer:.68,weightStability:1},qi=new f(0,1,0),Fe=Math.PI*2;class rs extends _e{constructor(){super();a(this,"name","driftmas");a(this,"metrics",{axleWidth:1.54,wheelBase:2.75,wheelWidth:.16,wheelRadius:.342665,wheelMass:20,collisionMargin:.16,comHeight:.5,boxWidth:1.42,boxLength:2.75});a(this,"audio",{motor:Ye,boost:Ye});a(this,"tuning",{accel:8,topSpeed:40,reverse:5,brake:7,jerk:200,brakeResponse:.3,boostFactor:1,speedFactor:1,rearStability:.5,corneringFactor:.35,corneringCaution:0,targetDistFactor:1.1,peakSlipAngle:.1,steerInterval:1.1,maxSteer:.72,shockTravel:.12,shockForce:10,damping:10,rockInertia:.05,wheelMassFactor:.1,weightFactor:.2,maxLinearAccel:50,maxRotAccel:3,rockFactorFront:.5,rockFactorRear:1,aeroFactor:.003,drag:.0018,rollResistance:.25,tyreFriction:1.6,kineticFrictionFactor:.8,lonFrictionFactor:.5,tyreStiffness:.8,lockDiff:!0,lockDiffOnlyRear:!0,cautionFactor:1,minCautionFactor:.2,steerAssist:1,counterSteerAssist:0});a(this,"layout",{headlightPos:{x:3.1,y:.7,z:.64},headlightTarget:{x:4.1,y:.55,z:.74},steeringPos:{x:1.75,y:.92,z:.32},steeringWheelAngle:.3});a(this,"wheelObj");a(this,"meshes",{});a(this,"forward",new f);a(this,"up",new f);a(this,"down",new f);a(this,"right",new f);a(this,"comPos",new f);a(this,"comPosLerped",new f);a(this,"groundAngle",0);a(this,"groundOrientation",new E(0,0,0,"YZX"));a(this,"groundUp",new f);a(this,"groundDown",new f);a(this,"contactUp",new f);a(this,"contactDown",new f);a(this,"boostFactor",0);a(this,"collisionStrength",0);a(this,"collisionPoint",new f);a(this,"collidingGround",0);a(this,"collidingGroundBounce",1);a(this,"chassisPComPos",new f);a(this,"chassisPRot",new E(0,0,0,"YZX"));a(this,"chassisVel",new f);a(this,"chassisRotVel",new f);a(this,"chassisPRotVel",new f);a(this,"chassisCandidatePos",new f);a(this,"chassisCandidateComPos",new f);a(this,"chassisCandidateRot",new E(0,0,0,"YZX"));a(this,"wheelsCandidatePos",new f);a(this,"wheelsCandidateRot",new E(0,0,0,"YZX"));a(this,"peakSlipAngle",.1);a(this,"inputs",{accel:0,steer:0,gamepadSteer:0,brake:0,handbrake:0,stiffSteer:0});a(this,"fly",{up:0,right:0,back:0});a(this,"autodriver");a(this,"drive",0);a(this,"steer",0);a(this,"effectiveSteer",0);a(this,"effectiveSteerL",0);a(this,"effectiveSteerR",0);a(this,"steerL",0);a(this,"steerR",0);a(this,"steerDifferential",1);a(this,"rearSteerDifferential",1);a(this,"slip",0);a(this,"frontSlip",0);a(this,"spin",0);a(this,"speedLerp",0);a(this,"powerLerp",0);a(this,"downforce",0);a(this,"holdHandbrake",!1);a(this,"pdT",.0167);a(this,"orientation",new E(0,0,0,"YZX"));a(this,"orientationFlat",new E(0,0,"YZX"));a(this,"steerOrientation",new E(0,0,0,"YZX"));a(this,"steerOrientationFlat",new E(0,0,"YZX"));a(this,"chassisAccel",new f(0,0,0));a(this,"wheelDown",new f);a(this,"didCollide",!1);a(this,"didCollidePoint",!1);a(this,"fCollision",!1);a(this,"collisionSide",0);a(this,"collisionsDisabled",!1);a(this,"wheelsInside",{});a(this,"collisionPos",new f);a(this,"braking",!1);a(this,"brakeLerp",0);a(this,"brakeForce",0);a(this,"rockLatTarget",0);a(this,"rockLat",0);a(this,"rockLonTarget",0);a(this,"rockLon",0);a(this,"prevDriveDir",1);a(this,"driveMode",0);a(this,"driveModeFactor",.5);a(this,"isDriven",!1);a(this,"slipBase",.2);a(this,"slipMod",.1);a(this,"wheels",[]);a(this,"wheelFL");a(this,"wheelFR");a(this,"wheelRL");a(this,"wheelRR");a(this,"elementsToLoad",0);a(this,"live",!1);a(this,"wasLive",!1);a(this,"processTime",0);a(this,"processSecs",0);a(this,"update",this.updateLoad);a(this,"vecs",{p:new f,pw:new f,pl:new f,wUp:new f,wLat:new f,wLon:new f,wLatNorm:new f,wLonNorm:new f,cumPos:new f,cumRot:new f,cPos:new f,cRot:new f});a(this,"chassisAccelA",new f);a(this,"reboundVec",new f);a(this,"reboundDir",new f);a(this,"comVec",new f);a(this,"posVec",new f);a(this,"comDir",new f);a(this,"velDir",new f);a(this,"velDirOrth",new f);a(this,"posDir",new f);a(this,"rotVec",new f);a(this,"comOrth",new f);a(this,"preColA",new f);a(this,"preColB",new f);a(this,"preVec",new f);a(this,"postVec",new f);a(this,"preVecDir",new f);a(this,"postVecDir",new f);a(this,"comVel",new f);a(this,"comAcc",new f);a(this,"autoSteer",0);this.prepMetrics(),this.audioController=new _s(this),this.autodriver=new Ps(()=>this.reset(),this),this.autodriver.hasSnow=!0}prepMetrics(){this.metrics.wheelCircumference=this.metrics.wheelRadius*2*Math.PI,this.layout.wheels=[{x:this.metrics.wheelBase,z:-this.metrics.axleWidth/2},{x:this.metrics.wheelBase,z:this.metrics.axleWidth/2},{x:0,z:-this.metrics.axleWidth/2},{x:0,z:this.metrics.axleWidth/2}],this.metrics.shadowMapSize=this.metrics.wheelBase*1.5,r.shadowMapSize=this.metrics.shadowMapSize,r.lights.left.light.position.copy(this.layout.headlightPos),r.lights.left.target.position.copy(this.layout.headlightTarget),r.lights.right.light.position.copy(this.layout.headlightPos),r.lights.right.light.position.z*=-1,r.lights.right.target.position.copy(this.layout.headlightTarget),r.lights.right.target.position.z*=-1}init(){this.update=this.updateLoad,this.elementsToLoad=0,this.wheelObj=new pe,this.onInit()}onInit(){Is.addJob(this.load.bind(this),-1,"vehicle","vehicle",!0)}load(){return this.elementsToLoad?!1:(this.onReady(),!0)}onElementLoaded(){this.elementsToLoad--}onReady(){this.elementsToLoad=0,this.initWheels(),this.setDriveMode(Xe.mode),this.setDriverSide(L.driverSide),this.updatePeakSlipAngle(),this.reset(),this.update=this.updateStationed,this.audioController.init(),this.setAutodrive(r.inAutodrive),r.onReady()}initWheels(){let e=Math.PI,i=0,n=this.metrics.comHeight/(this.metrics.wheelBase/2),t=this.metrics.comHeight/(this.metrics.axleWidth/2)*.75,c=this.prepWheel();c.i=0,c.front=!0,c.relPos.set(this.metrics.wheelBase,0,-this.metrics.axleWidth/2),c.comPos.set(this.metrics.wheelBase/2,0,-this.metrics.axleWidth/2),c.comFactor.set(n,0,-t),c.axlePos.set(this.metrics.wheelBase,this.metrics.wheelRadius,-this.metrics.axleWidth/2),c.steerOrientation=new E(0,0,0,"YZX"),c.position.copy(c.axlePos),c.euler.y=e,c.baseRotation.y=e,c.rotation.y=e,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelFL=c,c=this.prepWheel(),c.i=1,c.front=!0,c.relPos.set(this.metrics.wheelBase,0,this.metrics.axleWidth/2),c.comPos.set(this.metrics.wheelBase/2,0,this.metrics.axleWidth/2),c.comFactor.set(n,0,t),c.axlePos.set(this.metrics.wheelBase,this.metrics.wheelRadius,this.metrics.axleWidth/2),c.steerOrientation=new E(0,0,0,"YZX"),c.position.copy(c.axlePos),c.baseRotation.y=i,c.euler.y=i,c.rotation.y=i,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelFR=c,c=this.prepWheel(),c.i=2,c.relPos.set(0,0,-this.metrics.axleWidth/2),c.comPos.set(-this.metrics.wheelBase/2,0,-this.metrics.axleWidth/2),c.comFactor.set(-n,0,-t),c.axlePos.set(0,this.metrics.wheelRadius,-this.metrics.axleWidth/2),c.position.copy(c.axlePos),c.euler.y=e,c.baseRotation.y=e,c.rotation.y=e,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelRL=c,c=this.prepWheel(),c.i=3,c.relPos.set(0,0,this.metrics.axleWidth/2),c.comPos.set(-this.metrics.wheelBase/2,0,this.metrics.axleWidth/2),c.comFactor.set(-n,0,t),c.axlePos.set(0,this.metrics.wheelRadius,this.metrics.axleWidth/2),c.position.copy(c.axlePos),c.euler.y=i,c.baseRotation.y=i,c.rotation.y=i,this.wheels.push(c),this.updateWheelWorldPos(c),c.pWorldPos.copy(c.worldPos),r.container.add(c),this.wheelRR=c}prepWheel(){let e=this.wheelObj.clone();return e.worldPos=new f,e.pWorldPos=new f,e.relPos=new f,e.comPos=new f,e.comFactor=new f,e.axlePos=new f,e.tPos=new f,e.collisionVector=new f,e.contactPoint=new f,e.groundPoint=new f,e.euler=new E(0,0,0,"YXZ"),e.baseRotation=new E(0,0,0,"YXZ"),e.groundOrientation=new E(0,0,0,"YXZ"),e.accel=new f,e.accelDir=new f,e.velocity=new f,e.velocityDir=new f,e.groundNorm=new f,e.groundState={n:new f,f:1,s:0,b:1},e.radius=this.metrics.wheelRadius,e.travel=this.tuning.shockTravel,e.hasDrive=!0,this.resetWheelState(e),e}resetWheelState(e){e.speed=0,e.lonDirDot=1,e.latDirDot=0,e.direction=1,e.traction=1,e.downforce=.95,e.dS=0,e.onRoad=!0,e.latForce=0,e.pLat=0,e.maxLat=0,e.slip=0,e.drive=0,e.driveModeFactor=.5,e.kineticBlend=0,e.rollVelocity=0,e.snowFactor=1,e.snowDrag=1,e.snowDepth=0,e.collisionFactor=0,e.insideWall=!0,e.wd=0,e.shockFactor=.25,e.shockForce=1,e.shockExcess=0,e.shockVel=0,e.pShockVel=0,e.shockAcc=0,e.shockCompression=e.shockFactor*e.travel,e.pShockCompresion=e.shockCompression,e.height=0,e.groundHeight=0,e.pGroundHeight=0,e.groundHeightLateral=0,e.lonGroundAngle=0,e.latGroundAngle=0,e.cosLonGroundAngle=1,e.cosLatGroundAngle=1,e.sinLonGroundAngle=0,e.sinLatGroundAngle=0,e.velocity.set(0,0,0),e.velocityDir.set(0,0,0),e.accel.set(0,0,0),e.tPos.set(0,0,0),e.rotation.copy(e.baseRotation),e.euler.copy(e.baseRotation)}initWheelState(e){}setPose(e,i,n,t){t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),this.orientation.x=0,this.orientation.y=-t,this.orientation.z=0,i=ee.getRoadsideHeight(e,n,p.vehicleNode),o.vecA.set(e+Math.cos(t)*this.metrics.wheelBase,i,n+Math.sin(t)*this.metrics.wheelBase);let c=ee.getRoadsideHeight(o.vecA.x,o.vecA.z,p.vehicleNode);c||(c=i),this.orientation.z=Math.tan((c-i)/this.metrics.wheelBase),this.tiltZ=this.orientation.z,r.pitch=this.tiltZ,this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),this.tiltX=this.orientation.x,r.roll=this.tiltX,this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),this.up.set(0,1,0).applyEuler(this.orientation),this.down.copy(this.up).negate(),this.forward.set(1,0,0).applyEuler(this.orientation),r.forwardDir.copy(this.forward),this.orientationFlat.copy(this.orientation),this.steerOrientationFlat.copy(this.orientation),o.vecA.set(e,i,n);for(let m of this.wheels)this.resetWheelState(m),m.contactPoint.copy(m.relPos).add(o.vecA),m.groundPoint.copy(m.contactPoint),m.groundHeight=m.groundPoint.y,m.pGroundHeight=m.groundHeight,m.latGroundAngle=0,m.lonGroundAngle=this.tiltZ,m.cosLonGroundAngle=Math.cos(this.tiltZ);o.frontGroundHeight=(this.wheelFL.groundHeight+this.wheelFR.groundHeight)/2,o.rearGroundHeight=(this.wheelRL.groundHeight+this.wheelRR.groundHeight)/2,this.groundAngle=Math.asin((o.frontGroundHeight-o.rearGroundHeight)/this.wheelFL.groundPoint.distanceTo(this.wheelRL.groundPoint)),this.groundOrientation.x=0,this.groundOrientation.y=this.orientation.y,this.groundOrientation.z=this.groundAngle,this.groundUp.set(0,1,0).applyEuler(this.groundOrientation),this.groundDown.copy(this.groundUp).negate(),this.contactUp.copy(this.groundUp).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),r.position.set(e,i,n),r.pPosition.copy(r.position),r.heading=this.orientation.y,r.motionHeading=r.heading,r.setRotationFromEuler(this.orientation),r.updateMatrix(),r.updateMatrixWorld(!0),r.com.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase/2).add(r.position),o.vecA.copy(this.up).multiplyScalar(this.metrics.comHeight),r.com.add(o.vecA),this.comPosLerped.copy(r.com),this.comVel.set(0,0,0),this.comAcc.set(0,0,0);for(let m of this.wheels)this.updateWheelWorldPos(m),m.pWorldPos.copy(m.worldPos);this.chassisPComPos.copy(r.com),this.chassisPRot.copy(this.orientation)}reset(){let e=p.vehicleNode;this.setPose(e.p.x+e.n.x*r.driveLaneOffset,e.p.y,e.p.z+e.n.z*r.driveLaneOffset,e.next.a),this.chassisAccel.set(0,0,0),this.chassisVel.set(0,0,0),this.chassisRotVel.set(0,0,0),this.chassisPRotVel.copy(this.chassisRotVel),this.steerOrientation.copy(this.orientation),this.didCollide=!1,this.didCollidePoint=!1,this.fCollision=!1,this.collisionSide=0,this.collisionsDisabled=!1,this.inputs.accel=0,this.inputs.steer=0,this.inputs.brake=0,this.inputs.handbrake=0,this.inputs.stickySteer=0,this.autodriver.reset(),this.audioController.reset(),this.update=this.updateStationed,this.processTime=0,this.processSecs=0,r.hasBoost=!1,r.onReset()}destroy(){this.audioController.destroy(),this.autodriver.destroy()}updateStationed(e){if(R.signal.Handbrake=1,r.hasHandbrake=!0,o.debugObj={},this.handleInput(e),!ke.isCinecam&&R.signal.Backward+R.signal.Forward>0||this.autodrive||R.signal.Autodrive||r.hasCruiseTarget){r.hasHandbrake=!1,this.holdHandbrake=!r.hasCruiseTarget&&!this.autodrive,this.update=this.updateLive;return}this.updatePhysics(e),this.updateAudio(e),this.updateVisuals(e),this.pdT=e}updateLive(e){o.debugObj={},this.handleInput(e);let i=e;for(;!je.stepping&&i>.042;)this.updatePhysics(.04),this.pdT=.04,i-=.04;this.updatePhysics(i),this.updateAudio(e),this.updateVisuals(e),this.pdT=i}updatePhysics(e){this.updateNew(e),this.updateChassisState(e),this.updateWheelsPost(e)}updateVisuals(e){}updateLoad(){}updateNew(e){this.steerOrientation.copy(this.orientation),this.steerOrientation.y+=this.effectiveSteer,o.frontSlip=(this.wheelFL.slip+this.wheelFR.slip)/2,o.rearSlip=(this.wheelRL.slip+this.wheelRR.slip)/2,o.frontRearSlipRatio=0,o.stabilityFactor=1,o.frontSlip>0&&o.rearSlip>o.frontSlip&&(o.frontRearSlipRatio=Math.min(o.rearSlip,Math.min(2,o.rearSlip/o.frontSlip)-1),o.stabilityFactor=1+o.frontRearSlipRatio*this.tuning.rearStability),o.vecA.set(r.direction,0,0).applyEuler(this.steerOrientation),o.driftAlignment=Math.abs(r.motionDir.dot(o.vecA));for(let t of this.wheels){t.velocity.subVectors(t.worldPos,t.pWorldPos).divideScalar(this.pdT),t.velocityDir.copy(t.velocity).normalize();let c=t.velocity.length();c>t.speed&&(c-t.speed)/e>25&&t.velocity.copy(t.velocityDir).multiplyScalar(25*e+t.speed),t.pWorldPos.copy(t.worldPos),t.speed=t.velocity.length(),t.dS=t.speed*e*Math.abs(t.lonDirDot),t.accel.set(0,0,0),t.shockForce<=1?t.downforce=t.shockForce*.9:t.downforce=.9+.1*Math.sqrt((t.shockForce-1)/(this.tuning.shockForce-1)),t.groundTraction=(Math.max(0,t.groundNorm.dot(qi)-.5)*2)**2,t.groundTraction*=t.groundNorm.dot(this.up)**2,t.groundImpact=-t.groundNorm.dot(r.motionDir)*t.downforce,(t.groundImpact<0||t.velocityDir.y<0)&&(t.groundImpact=0),t.groundImpactFactor=1+t.groundImpact,t.traction=t.downforce*Math.min(1,t.groundState.f*this.tuning.tyreFriction*t.groundTraction),t.front?(t.steerOrientation.copy(this.orientation),t.i==0?t.steerOrientation.y+=this.effectiveSteerL:t.steerOrientation.y+=this.effectiveSteerR,o.vecA.set(1,0,0).applyEuler(t.steerOrientation),t.lonDirDot=t.velocityDir.dot(o.vecA),t.direction=t.lonDirDot<0?-1:1,o.vecA.set(0,0,1).applyEuler(t.steerOrientation),t.latDirDot=t.velocityDir.dot(o.vecA)):(o.vecA.set(1,0,0).applyEuler(this.orientation),t.lonDirDot=t.velocityDir.dot(o.vecA),t.direction=t.lonDirDot<0?-1:1,o.vecA.set(0,0,1).applyEuler(this.orientation),t.latDirDot=t.velocityDir.dot(o.vecA)),t.locked=!t.front&&r.hasHandbrake,t.locked?(o.maxLon=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction*t.cosLonGroundAngle,o.lon=t.lonDirDot*t.speed/e,o.lonAbs=Math.abs(o.lon),t.lonSlip=0,o.lonAbs>o.maxLon&&(o.maxLon=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*this.tuning.kineticFrictionFactor*t.cosLonGroundAngle*.75,o.lon<0?o.lon=Math.max(o.lon,-o.maxLon):o.lon=Math.min(o.lon,o.maxLon),t.lonSlip=Math.abs(t.lonDirDot)),t.static=t.speed<.2,t.accel.x-=o.lon):r.hasHandbrake&&t.speed<.1?t.static=!0:(t.static=!1,t.accel.x-=Math.min(this.tuning.rollResistance,t.speed/e)*t.shockForce*t.lonDirDot),o.lat=t.latDirDot*t.speed/e,t.pLat=o.lat,t.slipAngle=Math.acos(t.lonDirDot),t.slipAngleFactor=0,o.slipAngleLerp=Math.max(0,t.slipAngle/(this.peakSlipAngle/t.groundState.f)),o.slipAngleLerp<=1?t.slipAngleFactor=-((o.slipAngleLerp-1)**2)+1:o.slipAngleLerp>10?t.slipAngleFactor=.75:t.slipAngleFactor=1+(1-o.slipAngleLerp)*.025,o.wl=1,t.groundImpact<=0?o.wl=t.cosLatGroundAngle**3:o.wl=t.groundImpactFactor,L.gripFactor<1?o.wl*=.8+L.gripFactor*.2:o.wl*=L.gripFactor,o.maxLat=this.metrics.wheelMass*t.downforce*t.groundState.f*this.tuning.tyreFriction*t.slipAngleFactor*o.wl,t.front||(o.maxLat*=o.stabilityFactor),o.latAbs=Math.abs(o.lat),t.kineticBlend=0,o.latAbs>o.maxLat?(t.kineticBlend=1,o.kineticForceLimit=t.groundState.f*50,o.latAbs<o.kineticForceLimit&&(t.kineticBlend=this.smoothLerp(o.latAbs/o.kineticForceLimit)),o.frictionFactor=1-t.kineticBlend+t.kineticBlend*this.tuning.kineticFrictionFactor,o.maxLat=this.metrics.wheelMass*t.downforce*(t.groundState.f*this.tuning.tyreFriction)*o.frictionFactor*t.slipAngleFactor*o.wl,t.front||(o.maxLat*=o.stabilityFactor),t.drive>0&&(this.driveMode==Ie.RWD?o.maxLat*=1-t.drive*.08*t.kineticBlend:o.maxLat*=1-t.drive*.04*t.kineticBlend),t.locked&&(o.maxLat*=.7),o.lat<-o.maxLat?(t.slip=Math.min(1,-(o.lat-o.maxLat)/(o.maxLat*50)),o.lat=Math.max(o.lat,-o.maxLat)):o.lat>o.maxLat&&(t.slip=Math.min(1,(o.lat-o.maxLat)/(o.maxLat*50)),o.lat=o.maxLat)):t.slip=0,t.maxLat=o.maxLat,t.latForce=o.lat,t.accel.z-=t.latForce,this.braking&&!t.locked&&(t.accel.x=-t.lonDirDot*this.brakeForce*t.traction),t.drive=0,t.hasDrive&&!t.locked&&(o.drive=this.drive*t.driveModeFactor*t.traction,t.drive=this.drive/this.tuning.accel*this.driveModeFactor,t.i==0?(o.drive*=this.steerDifferential,t.drive*=this.steerDifferential):t.i==1?(o.drive/=this.steerDifferential,t.drive/=this.steerDifferential):t.i==2?(o.drive*=this.rearSteerDifferential,t.drive*=this.rearSteerDifferential):(o.drive/=this.rearSteerDifferential,t.drive/=this.rearSteerDifferential),t.accel.x+=o.drive),t.accel.y-=t.shockForce*ne,t.shockVel=(t.shockCompression-t.pShockCompresion)/e,t.pShockCompresion=t.shockCompression,t.accel.y+=this.tuning.damping*t.shockVel,t.accel.y+=t.downforce*(this.sinTiltZ*-t.comFactor.x*ne+this.sinTiltX*t.comFactor.z*ne),t.accel.y+=t.downforce*(this.chassisAccel.x*t.comFactor.x+this.chassisAccel.z*t.comFactor.z),L.gripFactor>1?t.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ:t.accel.y-=r.speed**2*this.tuning.aeroFactor*this.cosTiltZ*L.gripFactor,t.front?t.accel.applyEuler(t.steerOrientation):t.accel.applyEuler(this.orientation),t.accel.y+=ne,this.collisionStrength>.01&&(t.snowDrag+=2e3*this.collisionStrength**2*(Math.min(28,r.speed)/28)**2),o.vecA.copy(t.velocityDir).negate().multiplyScalar(this.tuning.drag*t.speed*t.speed*t.snowDrag),t.contactPoint.y<ee.seaLevel&&(o.s=ee.seaLevel-this.metrics.wheelRadius,t.contactPoint.y<o.s?o.vecA.multiplyScalar(100):o.vecA.multiplyScalar((1-(t.contactPoint.y-o.s)/this.metrics.wheelRadius)*100)),t.accel.add(o.vecA),t.wheelImpact=-t.groundNorm.dot(t.velocityDir)*t.downforce,(t.wheelImpact<0||t.velocityDir.y<0)&&(t.wheelImpact=0),t.wheelImpact>.01&&(o.vecA.normalize().multiplyScalar(t.wheelImpact*(t.speed/e)*.05*Math.max(Math.abs(t.lonDirDot/4),Math.abs(t.latDirDot))),t.accel.add(o.vecA),o.vecA.copy(t.groundNorm),o.vecA.y*=0,o.vecA.multiplyScalar(t.speed/e*t.wheelImpact*.003),o.vecA.divideScalar(e),t.accel.add(o.vecA)),t.accel.multiplyScalar(e),t.velocity.add(t.accel),t.accelDir.copy(t.accel).normalize(),t.static&&(t.velocity.x=0,t.velocity.z=0),t.worldPos.copy(t.velocity).multiplyScalar(e).add(t.pWorldPos)}this.resolveChassisTransformNew(e),this.applyChassisUpdate(e);let i=(this.wheelFR.slip+this.wheelFL.slip)/2,n=(this.wheelRR.slip+this.wheelRL.slip)/2;this.slip=n,this.frontSlip=i,this.spin=Math.abs(n-i),this.collisionsDisabled=this.collisionsDisabled&&this.collidingWall,this.collidingWall=!1,r.isAirborne=!0,this.contactUp.copy(this.up).multiplyScalar(this.metrics.wheelRadius),this.contactDown.copy(this.contactUp).negate(),this.wheelsInside={},r.onRoad=!1,this.fCollision=!1,this.didCollidePoint=!1,this.collidingGround=0,this.collidingGroundBounce=0,this.collidingWheels=[],r.roadSide=this.wheels[0].roadSide;for(let t of this.wheels)this.updateWheelWorldPos(t),this.updateWheelContact(t,e),r.onRoad=r.onRoad||t.onRoad,r.roadSide!==t.roadSide&&(r.roadSide=0);if(this.fCollision)this.resolveCollisions(e)&&(this.chassisVel.copy(r.com).sub(this.chassisPComPos).divideScalar(e),this.chassisVel.multiplyScalar(.98),o.vecA.copy(this.orientation).sub(this.chassisPRot),o.vecA.y>Math.PI?o.vecA.y-=Math.TAU:o.vecA.y<-Math.PI&&(o.vecA.y+=Math.TAU),o.vecA.divideScalar(e),Math.abs(o.vecA.x)>this.tuning.maxRotAccel&&(o.vecA.x=Math.sign(o.vecA.x)*this.tuning.maxRotAccel),Math.abs(o.vecA.z)>this.tuning.maxRotAccel&&(o.vecA.z=Math.sign(o.vecA.z)*this.tuning.maxRotAccel),Math.abs(o.vecA.y)>this.tuning.maxRotAccel&&(o.vecA.y=Math.sign(o.vecA.y)*this.tuning.maxRotAccel),this.chassisRotVel.lerp(o.vecA,1-this.tuning.weightFactor));else if(this.collidingGround>0){o.vecA.copy(r.com).sub(this.chassisPComPos).divideScalar(e),o.vecB.copy(o.vecA).normalize(),o.vecC.copy(this.chassisVel).normalize();let t=o.vecB.dot(o.vecC),c=this.collidingGroundBounce/this.collidingGround;o.vecA.multiplyScalar(this.chassisVel.length()/o.vecA.length()),this.chassisVel.lerp(o.vecA,this.collidingGround/4*c),this.chassisVel.multiplyScalar(Math.max(0,t)),o.vecA.copy(this.orientation).sub(this.chassisPRot),o.vecA.y>Math.PI?o.vecA.y-=Math.TAU:o.vecA.y<-Math.PI&&(o.vecA.y+=Math.TAU),o.vecA.divideScalar(this.pdT),Math.abs(o.vecA.x)>this.tuning.maxRotAccel&&(o.vecA.x=Math.sign(o.vecA.x)*this.tuning.maxRotAccel),Math.abs(o.vecA.z)>this.tuning.maxRotAccel&&(o.vecA.z=Math.sign(o.vecA.z)*this.tuning.maxRotAccel),Math.abs(o.vecA.y)>this.tuning.maxRotAccel&&(o.vecA.y=Math.sign(o.vecA.y)*this.tuning.maxRotAccel),this.chassisRotVel.lerp(o.vecA,(1-this.tuning.weightFactor)*(this.collidingGround/4)*c)}(isNaN(r.position.x)||isNaN(this.orientation.z))&&this.reset()}resolveChassisTransformNew(e){let i,n=this.vecs.p,t=this.vecs.pw,c=this.vecs.pl,m=this.vecs.wUp,w=this.vecs.wLat,S=this.vecs.wLon,C=this.vecs.wLatNorm,F=this.vecs.wLonNorm,_,T,U,ie,qe,St=0,Te=this.vecs.cumPos,z=this.vecs.cumRot,Ke=0,Qe=0,Je=this.vecs.cPos,j=this.vecs.cRot;Te.set(0,0,0),z.set(0,0,0),Je.set(0,0,0),j.set(0,0,0);let bt=null;for(let Se=0;Se<4;Se++)i=this.wheels[Se],n.copy(i.worldPos),Se==0?(t.copy(this.wheelFR.worldPos),c.copy(this.wheelRL.worldPos),w.subVectors(t,n),S.subVectors(n,c)):Se==1?(t.copy(this.wheelFL.worldPos),c.copy(this.wheelRR.worldPos),w.subVectors(n,t),S.subVectors(n,c)):Se==2?(t.copy(this.wheelRR.worldPos),c.copy(this.wheelFL.worldPos),w.subVectors(t,n),S.subVectors(c,n)):(t.copy(this.wheelRL.worldPos),c.copy(this.wheelFR.worldPos),w.subVectors(n,t),S.subVectors(c,n)),m.crossVectors(w,S).normalize(),C.copy(w).normalize(),F.copy(S).normalize(),_=C.dot(F),T=Math.acos(_)-Math.PI/2,U=w.length(),ie=S.length(),qe=U/(ie+U),S.applyAxisAngle(m,-T*qe),w.applyAxisAngle(m,T*(1-qe)),S.normalize(),w.normalize(),j.y=-Math.atan2(S.z,S.x),i.i==0?bt=j.y:j.y-bt<-Math.PI?j.y+=Fe:j.y-bt>Math.PI&&(j.y-=Fe),j.z=Math.asin(S.y),j.x=-Math.asin(w.y/Math.cos(j.z)),S.multiplyScalar(-i.relPos.x),w.multiplyScalar(-i.relPos.z),Je.copy(n).add(S).add(w),Ke=this.tuning.wheelMassFactor+i.downforce,Qe+=i.shockFactor,Je.multiplyScalar(Ke),j.multiplyScalar(Ke),Te.add(Je),z.add(j),St+=Ke;Te.divideScalar(St),z.divideScalar(St),z.x=Math.min(Math.max(-1.4,z.x),1.4),z.z=Math.min(Math.max(-1.4,z.z),1.4),z.y>Math.PI?z.y-=Fe:z.y<-Math.PI&&(z.y+=Fe),o.vecA.copy(r.com).sub(this.chassisPComPos).divideScalar(this.pdT),o.vecB.copy(o.vecA).sub(this.chassisVel).divideScalar(e),Qe>0&&o.vecB.length()>this.tuning.maxLinearAccel&&o.vecB.normalize().multiplyScalar(this.tuning.maxLinearAccel),o.vecB.multiplyScalar(e),this.chassisVel.add(o.vecB),o.vecA.copy(this.orientation).sub(this.chassisPRot),o.vecA.y>Math.PI?o.vecA.y-=Math.TAU:o.vecA.y<-Math.PI&&(o.vecA.y+=Math.TAU),o.vecA.divideScalar(this.pdT),Qe>0&&(Math.abs(o.vecA.x)>this.tuning.maxRotAccel&&(o.vecA.x=Math.sign(o.vecA.x)*this.tuning.maxRotAccel),Math.abs(o.vecA.z)>this.tuning.maxRotAccel&&(o.vecA.z=Math.sign(o.vecA.z)*this.tuning.maxRotAccel),Math.abs(o.vecA.y)>this.tuning.maxRotAccel&&(o.vecA.y=Math.sign(o.vecA.y)*this.tuning.maxRotAccel)),o.vecB.copy(o.vecA).sub(this.chassisRotVel),this.chassisRotVel.add(o.vecB),this.chassisRotVel.y<-Math.PI?this.chassisRotVel.y+=Fe:this.chassisRotVel.y>Math.PI&&(this.chassisRotVel.y-=Fe),this.chassisPComPos.copy(r.com),this.chassisPRot.copy(this.orientation);let Pe=Qe/4*this.tuning.shockForce,Vi=1-Math.min(1,Pe),W=.25*e;this.chassisRotVel.x>W?this.chassisRotVel.x-=W:this.chassisRotVel.x<-W&&(this.chassisRotVel.x+=W),this.chassisRotVel.z>W?this.chassisRotVel.z-=W:this.chassisRotVel.z<-W&&(this.chassisRotVel.z+=W),W=.2*e,this.chassisRotVel.y>W?this.chassisRotVel.y-=W:this.chassisRotVel.y<-W&&(this.chassisRotVel.y+=W),this.chassisCandidateRot.copy(this.orientation),this.chassisCandidateRot.x+=this.chassisRotVel.x*e,this.chassisCandidateRot.y+=this.chassisRotVel.y*e,this.chassisCandidateRot.z+=this.chassisRotVel.z*e;let zt=this.chassisCandidateRot.y-z.y;zt<-Math.PI?this.chassisCandidateRot.y+=Fe:zt>Math.PI&&(this.chassisCandidateRot.y-=Fe),this.chassisCandidateComPos.copy(this.chassisVel).multiplyScalar(e).add(r.com),o.vecA.set(-this.metrics.wheelBase/2,-this.metrics.comHeight,0).applyEuler(this.chassisCandidateRot),this.chassisCandidatePos.copy(this.chassisCandidateComPos).add(o.vecA),this.chassisCandidatePos.y+=ne*e*e*Vi,this.chassisCandidatePos.y+=this.fly.up,this.chassisCandidatePos.x+=this.right.x*this.fly.right,this.chassisCandidatePos.z+=this.right.z*this.fly.right,o.vecA.copy(this.chassisVel).multiplyScalar(-this.fly.back),this.chassisCandidatePos.add(o.vecA),this.fly.up=0,this.fly.right=0,this.fly.back=0;let K=.5;K=this.tuning.weightFactor,Pe>1?K*=Math.max(1-this.tuning.weightFactor,2-Pe):(Pe==0&&(K=1),K=this.tuning.weightFactor+(1-Pe)*(1-this.tuning.weightFactor)),this.orientation.x=z.x*(1-K)+K*this.chassisCandidateRot.x,this.orientation.y=z.y*(1-K)+K*this.chassisCandidateRot.y,this.orientation.z=z.z*(1-K)+K*this.chassisCandidateRot.z,this.orientation.x=Math.min(Math.max(-1.2,this.orientation.x),1.2),this.orientation.z=Math.min(Math.max(-1.2,this.orientation.z),1.2),Te.lerp(this.chassisCandidatePos,K),this.tiltZ=this.orientation.z,this.cosTiltZ=Math.cos(this.tiltZ),this.sinTiltZ=Math.sin(this.tiltZ),r.pitch=this.tiltZ,this.tiltX=this.orientation.x,this.cosTiltX=Math.cos(this.tiltX),this.sinTiltX=Math.sin(this.tiltX),r.roll=this.tiltX,r.heading=this.orientation.y,r.position.copy(Te),r.direction=Math.min(this.wheelRL.direction,this.wheelRR.direction),r.forwardDir.set(1,0,0).applyEuler(this.orientation),r.right.set(0,0,1).applyEuler(this.orientation),r.up.set(0,1,0).applyEuler(this.orientation),r.forwardPosition.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase).add(r.position),r.midPosition.set((r.position.x+r.forwardPosition.x)/2,(r.position.y+r.forwardPosition.y)/2,(r.position.z+r.forwardPosition.z)/2)}resolveChassisTransform(){o.inertia=0,o.authMin=.2,o.authRange=(.5-o.authMin)*2,o.fCollDenom=this.wheelFL.downforce+this.wheelFL.collisionFactor+this.wheelFR.downforce+this.wheelFR.collisionFactor,o.fCollDenom>0?o.fRightAuthority=(this.wheelFR.downforce+this.wheelFR.collisionFactor)/o.fCollDenom:o.fRightAuthority=.5,o.fCollisionFactor=this.wheelFL.collisionFactor+this.wheelFR.collisionFactor,o.fCollisionFactor==0&&(o.fRightAuthority=o.authMin+o.authRange*o.fRightAuthority),o.fRightAuthorityS=o.fRightAuthorityS*o.inertia+(1-o.inertia)*o.fRightAuthority,o.vecA.copy(this.wheelFR.worldPos).sub(this.wheelFL.worldPos),o.offset=o.vecA.length()-this.metrics.axleWidth,o.vecB.copy(o.vecA).normalize().multiplyScalar(o.offset*o.fRightAuthorityS),this.wheelFL.worldPos.add(o.vecB),o.vecA.normalize().multiplyScalar(this.metrics.axleWidth),this.wheelFR.worldPos.copy(o.vecA).add(this.wheelFL.worldPos),o.rCollDenom=this.wheelRL.downforce+this.wheelRL.collisionFactor+this.wheelRR.downforce+this.wheelRR.collisionFactor,o.rCollDenom>0?o.rRightAuthority=(this.wheelRR.downforce+this.wheelRR.collisionFactor)/o.rCollDenom:o.rRightAuthority=.5,o.rCollisionFactor=this.wheelRL.collisionFactor+this.wheelRR.collisionFactor,o.rCollisionFactor==0&&(o.rRightAuthority=o.authMin+o.authRange*o.rRightAuthority),o.rRightAuthorityS=o.rRightAuthorityS*o.inertia+(1-o.inertia)*o.rRightAuthority,o.vecA.copy(this.wheelRR.worldPos).sub(this.wheelRL.worldPos),o.offset=o.vecA.length()-this.metrics.axleWidth,o.vecB.copy(o.vecA).normalize().multiplyScalar(o.offset*o.rRightAuthorityS),this.wheelRL.worldPos.add(o.vecB),o.vecA.normalize().multiplyScalar(this.metrics.axleWidth),this.wheelRR.worldPos.copy(o.vecA).add(this.wheelRL.worldPos),o.axleFPos.addVectors(this.wheelFL.worldPos,this.wheelFR.worldPos).multiplyScalar(.5),o.axleRPos.addVectors(this.wheelRL.worldPos,this.wheelRR.worldPos).multiplyScalar(.5),o.collDenom=o.fCollDenom+o.rCollDenom,o.collDenom>0?o.frontAuthority=o.fCollDenom/o.collDenom:o.frontAuthority=.5,o.fCollisionFactor==0&&o.rCollisionFactor==0&&(o.frontAuthority=o.authMin+o.authRange*o.frontAuthority),o.frontAuthorityS=o.frontAuthorityS*o.inertia+(1-o.inertia)*o.frontAuthority,o.vecA.copy(o.axleFPos).sub(o.axleRPos),o.offset=o.vecA.length()-this.metrics.wheelBase,o.vecB.copy(o.vecA).normalize().multiplyScalar(o.offset*o.frontAuthorityS),o.axleRPos.add(o.vecB),o.vecA.normalize().multiplyScalar(this.metrics.wheelBase),o.axleFPos.copy(o.axleRPos).add(o.vecA),r.position.copy(o.axleRPos),r.forwardPosition.copy(o.axleFPos),r.midPosition.set((r.position.x+r.forwardPosition.x)/2,(r.position.y+r.forwardPosition.y)/2,(r.position.z+r.forwardPosition.z)/2),o.vecA.normalize(),this.orientation.y=-Math.atan2(o.vecA.z,o.vecA.x),this.orientation.y>Math.PI?this.orientation.y-=Math.TAU:this.orientation.y<-Math.PI&&(this.orientation.y+=Math.TAU),r.heading=this.orientation.y,r.direction=Math.min(this.wheelRL.direction,this.wheelRR.direction),this.wheelRR.speed+this.wheelRL.speed<.1&&(r.direction=0),o.d1=this.wheelFL.worldPos.distanceTo(this.wheelRL.worldPos),o.d2=this.wheelFR.worldPos.distanceTo(this.wheelRR.worldPos),o.r1=Math.asin((this.wheelFL.worldPos.y-this.wheelRL.worldPos.y)/o.d1),o.r2=Math.asin((this.wheelFR.worldPos.y-this.wheelRR.worldPos.y)/o.d2),o.tiltLerpDenom=this.wheelFL.downforce+this.wheelRL.downforce+this.wheelFR.downforce+this.wheelRR.downforce,o.tiltLerpDenom>0?o.tiltLerp=(this.wheelFL.downforce+this.wheelRL.downforce)/o.tiltLerpDenom:o.tiltLerp=.5,o.tiltZ=o.r1*o.tiltLerp+o.r2*(1-o.tiltLerp),isNaN(o.tiltZ)&&(o.tiltZ=0),o.dTiltZ=o.tiltZ-this.tiltZ,o.tiltZ>this.tiltZ&&this.tiltZ>1?o.dTiltZ*=1-(this.tiltZ-1)/.4:o.tiltZ<this.tiltZ&&this.tiltZ<-1&&(o.dTiltZ*=(1+this.tiltZ)/-.4),this.tiltZ+=o.dTiltZ,this.tiltZ=Math.min(Math.max(-1.4,this.tiltZ),1.4),this.sinTiltZ=Math.sin(this.tiltZ),this.cosTiltZ=Math.cos(this.tiltZ),r.pitch=this.tiltZ,this.orientation.z=this.tiltZ,o.d2=this.wheelFR.worldPos.distanceTo(this.wheelFL.worldPos)*this.cosTiltZ,o.d1=this.wheelFL.worldPos.y-this.wheelFR.worldPos.y,o.r1=Math.asin(o.d1/o.d2),o.d2=this.wheelRR.worldPos.distanceTo(this.wheelRL.worldPos)*this.cosTiltZ,o.d1=this.wheelRL.worldPos.y-this.wheelRR.worldPos.y,o.r2=Math.asin(o.d1/o.d2),o.tiltLerpDenom>0?o.tiltLerp=(this.wheelFL.downforce+this.wheelFR.downforce)/o.tiltLerpDenom:o.tiltLerp=.5,o.tiltX=o.r1*o.tiltLerp+o.r2*(1-o.tiltLerp),o.dTiltX=o.tiltX-this.tiltX,o.tiltX>this.tiltX&&this.tiltX>1?o.dTiltX*=1-(this.tiltX-1)/.4:o.tiltX<this.tiltX&&this.tiltX<-1&&(o.dTiltX*=(1+this.tiltX)/-.4),this.tiltX+=o.dTiltX,this.tiltX=Math.min(Math.max(-1.4,this.tiltX),1.4),this.sinTiltX=Math.sin(this.tiltX),this.cosTiltX=Math.cos(this.tiltX),this.orientation.x=this.tiltX,r.roll=this.tiltX}updateWheelsPost(e){o.wheelCirc=this.metrics.wheelCircumference,o.r=0,this.wheelFL.shockFactor==0?(this.wheelFL.rollVelocity*=.995,o.r=this.wheelFL.rollVelocity*e):(o.r=this.wheelFL.dS/o.wheelCirc*Fe*this.wheelFL.direction,this.wheelFL.rollVelocity=o.r/e),this.wheelFL.euler.z+=o.r,this.wheelFL.euler.y=this.steerL+Math.PI,this.wheelFL.setRotationFromEuler(this.wheelFL.euler),this.wheelFR.shockFactor==0?(this.wheelFR.rollVelocity*=.995,o.r=this.wheelFR.rollVelocity*e):(o.r=this.wheelFR.dS/o.wheelCirc*Fe*this.wheelFR.direction,this.wheelFR.rollVelocity=o.r/e),this.wheelFR.euler.z-=o.r,this.wheelFR.euler.y=this.steerR,this.wheelFR.setRotationFromEuler(this.wheelFR.euler),r.hasHandbrake||(this.wheelRL.shockFactor==0?(this.wheelRL.rollVelocity*=.995,o.r=this.wheelRL.rollVelocity*e):(o.r=this.wheelRL.dS/o.wheelCirc*Fe*this.wheelRL.direction,this.wheelRL.rollVelocity=o.r/e),this.wheelRL.rotation.z=this.wheelRL.rotation.z+o.r,this.wheelRR.shockFactor==0?(this.wheelRR.rollVelocity*=.995,o.r=this.wheelRR.rollVelocity*e):(o.r=this.wheelRR.dS/o.wheelCirc*Fe*this.wheelRR.direction,this.wheelRR.rollVelocity=o.r/e),this.wheelRR.rotation.z=this.wheelRR.rotation.z-o.r)}updateChassisState(e){o.vecA.copy(r.accel),o.vecA.applyAxisAngle(qi,-this.orientation.y);let i=e*2e3;o.vecA.x=Math.min(Math.max(-i,o.vecA.x),i),o.vecA.z=Math.min(Math.max(-i,o.vecA.z),i),this.chassisAccel.copy(o.vecA),L.speedFactor>1?this.speedLerp=Math.min(1,r.speed/(this.tuning.topSpeed*Math.sqrt(L.speedFactor))):this.speedLerp=Math.min(1,r.speed/this.tuning.topSpeed),r.speedLerp=this.speedLerp}updateAudio(e){this.audioController.update(e),this.collisionStrength*=.9,this.didCollide=!1}updateWheelWorldPos(e){e.position.y=e.axlePos.y+e.shockCompression,e.worldPos.copy(e.relPos),e.worldPos.applyMatrix4(r.matrixWorld),e.height=e.worldPos.y}updateWheelContact(e){e.contactPoint.copy(this.up).multiplyScalar(e.shockCompression+this.metrics.wheelRadius).add(this.contactDown).add(e.worldPos),ee.getGroundState(e.contactPoint.x,e.contactPoint.z,p.vehicleNode,e.groundState,!0),o.ground=e.groundState,e.snowFactor=o.ground.sf??1,e.snowDrag=(1-e.snowFactor)**2*220,e.snowDepth=o.ground.sd??0,o.ground.sd<1&&(e.snowDrag*=o.ground.sd**2),e.snowDrag+=1,e.pGroundHeight=e.groundHeight,e.groundHeight=o.ground.h,e.groundPoint.copy(e.contactPoint),e.groundPoint.y=o.ground.h,e.onRoad=o.ground.r,e.roadSide=o.ground.rs,o.vecA.copy(this.right),o.sideFactor=1,e.i%2==0&&(o.vecA.negate(),o.sideFactor=-1);let i=Math.max(0,o.vecA.dot(e.velocityDir));o.vecA.y=0,o.vecA.normalize(),e.groundHeightLateral=ee.getGroundState(e.contactPoint.x+this.metrics.wheelWidth*o.vecA.x,e.contactPoint.z+this.metrics.wheelWidth*o.vecA.z,p.vehicleNode,{n:{}},!1,!0,1+i*1).h,e.latGroundAngle=Math.atan((e.groundHeight-e.groundHeightLateral)/this.metrics.wheelWidth),e.latGroundAngle*=o.sideFactor,e.sinLatGroundAngle=Math.sin(e.latGroundAngle),e.cosLatGroundAngle=Math.cos(e.latGroundAngle),o.vecA.copy(this.forward);let n=Math.max(0,o.vecA.dot(e.velocityDir));o.vecA.y=0,o.vecA.normalize(),e.groundHeightLongitudinal=ee.getGroundState(e.contactPoint.x+this.metrics.wheelWidth*o.vecA.x,e.contactPoint.z+this.metrics.wheelWidth*o.vecA.z,p.vehicleNode,{n:{}},!1,!0).h,e.lonGroundAngle=Math.atan((e.groundHeightLongitudinal-e.groundHeight)/this.metrics.wheelWidth),e.lonGroundAngle>.5&&n>0&&(e.snowDrag+=(e.lonGroundAngle-.5)*500),e.cosLonGroundAngle=Math.cos(e.lonGroundAngle),e.sinLonGroundAngle=Math.sin(e.lonGroundAngle),e.groundOrientation.x=e.latGroundAngle,e.groundOrientation.y=this.orientation.y,e.groundOrientation.z=e.lonGroundAngle,e.groundNorm.set(0,1,0).applyEuler(e.groundOrientation),o.deltaCompression=e.groundPoint.y-e.contactPoint.y,e.shockCompression+=o.deltaCompression,e.shockExcess>0,e.shockExcess=0,e.collisionFactor=0,e.shockCompression<0?e.shockCompression=0:e.shockCompression>e.travel&&(e.shockExcess=e.shockCompression-e.travel,e.shockCompression=e.travel,this.collidingGround++,this.collidingGroundBounce+=e.groundState.b,o.vecA.copy(e.groundNorm).multiplyScalar(e.shockExcess*e.groundNorm.dot(this.up)),e.shockExcess<e.travel&&o.vecA.multiplyScalar(e.groundState.b),e.worldPos.add(o.vecA)),e.contactPoint.y+e.snowDepth>e.groundHeight+1&&(this.collisionsDisabled=!0),r.isAirborne=r.isAirborne&&e.contactPoint.y>e.groundHeight+.1,e.shockFactor=e.shockCompression/e.travel,e.shockForce=e.shockFactor*this.tuning.shockForce,o.ground.w?(e.wd=o.ground.wd,e.wn=o.ground.wn,e.ws=o.ground.ws,e.wasInsideWall=e.insideWall,e.insideWall=e.wd<0,this.collisionsDisabled&&(e.wasInsideWall=e.insideWall),e.wi==null||e.wi!==o.ground.wi||e.collidingWallEnd?(e.wi=o.ground.wi,e.mayCollide=!0,this.wheelsInside[o.ground.wi]==null&&(this.wheelsInside[o.ground.wi]=e.insideWall),this.wheelsInside[e.wi]!==e.insideWall||e.wd>-this.metrics.collisionMargin&&e.wd<this.metrics.collisionMargin?this.collideWallEnd(e):e.collidingWallEnd=!1):(this.wheelsInside[o.ground.wi]==null&&(this.wheelsInside[o.ground.wi]=e.insideWall),e.collidingWallEnd=!1,this.wheelsInside[e.wi]!==e.insideWall&&(this.collidingWall=!0,this.collideWallEnd(e)),e.collidingWallEnd||(e.wasInsideWall==!1?e.insideWall=e.wd-this.metrics.collisionMargin<0:e.insideWall=e.wd+this.metrics.collisionMargin<0,e.insideWall!==e.wasInsideWall&&(this.collisionsDisabled||(e.insideWall=e.wasInsideWall),e.insideWall?(e.wcd=e.wd+this.metrics.collisionMargin,e.wcd>0&&(this.collidingWall=!0,this.collidingWallSide=e.ws,this.collideWallEdge(e))):(e.wcd=e.wd-this.metrics.collisionMargin,e.wcd<0&&(this.collidingWall=!0,this.collidingWallSide=-e.ws,this.collideWallEdge(e))))),e.collidingWallEnd=!1,e.insideWall=e.wasInsideWall),e.wi=o.ground.wi):(e.wi=null,e.insideWall=null,e.collidingWallEnd=!1)}resolveCollisions(e){if(this.didCollidePoint){let i,n;for(let S of this.wheels)if(S.wi&&S.wi==this.didCollidePointIndex){if(i){if(S.insideWall!==i.insideWall){n=S;break}continue}i=S}if(!n)return!1;let t=Math.abs(i.wd/(Math.abs(i.wd)+Math.abs(n.wd)));if(this.collisionPos.copy(i.pWorldPos).lerp(n.pWorldPos,t),o.vecA.copy(i.worldPos).lerp(n.worldPos,t),this.reboundVec.copy(this.collisionPos).sub(o.vecA),this.reboundDir.copy(this.reboundVec).normalize(),this.reboundDir.dot(r.motionDir)>0)return!1;this.comVec.copy(r.midPosition).sub(this.collisionPos),this.posVec.copy(r.position).sub(this.collisionPos),this.comDir.copy(this.comVec).normalize(),this.posDir.copy(this.posVec).normalize(),this.velDirOrth.copy(r.motionDir),this.velDirOrth.x=-r.motionDir.z,this.velDirOrth.z=r.motionDir.x;let c=Math.sign(this.comDir.dot(this.velDirOrth))*-1,m=this.comDir.dot(r.motionDir),w=Math.acos(m)*c*e*this.speedLerp;this.posDir.applyAxisAngle(qi,-w),this.reboundVec.multiplyScalar(1.5-this.speedLerp*.5),this.reboundVec.length()<e&&this.reboundVec.copy(this.reboundDir).multiplyScalar(e),r.position.copy(this.posDir).multiplyScalar(this.posVec.length()).add(this.collisionPos).add(this.reboundVec),this.orientation.y-=w,this.collisionPos.copy(i.relPos).lerp(n.relPos,t),this.applyChassisUpdate(e);for(let S of this.wheels)this.updateWheelWorldPos(S);return!0}if(this.collidingWheels.length==1){let i=this.collidingWheels[0];this.comVec.copy(i.worldPos).sub(i.collisionVector).sub(r.com).normalize(),this.rotVec.copy(i.worldPos).sub(r.com).normalize(),this.collisionPos.copy(i.relPos);let n=Math.acos(this.comVec.dot(this.rotVec));n*=.5,this.comOrth.set(-this.comVec.z,this.comVec.y,this.comVec.x);let t=Math.sign(this.comOrth.dot(i.collisionVector));this.orientation.y-=t*n,r.position.copy(i.relPos).negate().applyEuler(this.orientation).add(i.worldPos),this.applyChassisUpdate(e);for(let c of this.wheels)this.updateWheelWorldPos(c);return!0}else if(this.collidingWheels.length==2){let i=this.collidingWheels[0],n=this.collidingWheels[1];this.preColA.copy(i.worldPos).sub(i.collisionVector),this.preColB.copy(n.worldPos).sub(n.collisionVector),this.preVec.copy(this.preColA).sub(this.preColB),this.postVec.copy(i.worldPos).sub(n.worldPos),this.preVecDir.copy(this.preVec).normalize(),this.postVecDir.copy(this.postVec).normalize();let t=this.preVecDir.dot(this.postVecDir),c=Math.acos(t),m=1;i.comPos.z<0&&n.comPos.z<0?m*=-1:i.comPos.z>0&&n.comPos.z>0||i.comPos.x<0&&n.comPos.x<0&&(m*=-1);let w=(.5+i.downforce)/(1+i.downforce+n.downforce),S=(this.preVec.length()-this.postVec.length())*w;this.postVecDir.multiplyScalar(S),i.worldPos.sub(this.postVecDir),this.orientation.y-=m*c,r.position.copy(i.relPos).negate().applyEuler(this.orientation).add(i.worldPos),this.collisionPos.copy(i.relPos),this.applyChassisUpdate(e);for(let C of this.wheels)this.updateWheelWorldPos(C);return!0}else return console.warn(this.collidingWheels.length+" colliding wheels"),this.reset(),!1}applyChassisUpdate(e){r.setRotationFromEuler(this.orientation);try{r.updateMatrix(),r.updateMatrixWorld(),this.didCrash=!1}catch(i){if(this.didCrash)throw i.cause="vehicle_matrix",i;G.add("VEHICLE: Experienced update error"),this.reset(),this.didCrash=!0}this.up.set(0,1,0).applyEuler(this.orientation),this.forward.set(1,0,0).applyEuler(this.orientation),this.right.set(0,0,1).applyEuler(this.orientation),r.forwardDir.copy(this.forward),r.com.copy(r.forwardDir).multiplyScalar(this.metrics.wheelBase/2).add(r.position),o.vecA.copy(this.up).multiplyScalar(this.metrics.comHeight),r.com.add(o.vecA)}handleInput(e){if(r.hasBoost=r.hasBoost&&(r.hasAccel||r.hasCruiseTarget)&&!this.autodrive,this.inputs.accel=0,this.inputs.drive=0,this.isDriven=this.autodrive&&L.autodriveMode!==ge.STEER||r.hasCruiseTarget,this.hasManualAccel=!1,this.hasManualBrake=!1,this.steer=0,ke.isCinecam)this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake;else{if(r.hasBoost=!1,R.signal.Forward?(r.hasBoost=!!R.signal.Boost,this.isDriven=!0,this.hasManualAccel=!0,r.direction>=0&&(this.hasForwardDrive=!0),r.hasAccel=!0,!r.hasBoost&&r.direction<0&&!this.hasForwardDrive&&!R.hasScreenAccel?(this.setBrake(!0,R.signal.Forward),this.hasManualBrake=!0):(this.inputs.accel=R.signal.Forward*this.tuning.accel,this.setBrake(!1),this.prevDriveDir=1),this.holdHandbrake=!1):this.hasForwardDrive=!1,R.signal.Backward?(r.hasAccel=!1,r.direction<=0&&!this.braking&&(this.hasRearDrive=!0),this.isDriven=!0,(r.direction>0||this.braking&&r.speed>1)&&!this.hasRearDrive?(this.setBrake(!0,R.signal.Backward),this.hasManualBrake=!0):(this.setBrake(!1),this.inputs.accel=R.signal.Backward*-this.tuning.accel,this.prevDriveDir=-1),this.holdHandbrake=!1):this.hasRearDrive=!1,this.isDriven?this.softBraking&&this.setSoftBrake(!1):(r.hasAccel=!1,this.setBrake(!1),this.setSoftBrake(!0)),this.inputs.stickySteer=R.signal.StickySteer>0?1:0,this.inputs.stickySteer&&R.signal.Handbrake&&!this.inputs.handbrake&&(this.holdHandbrake=!0),this.inputs.handbrake=R.signal.Handbrake>0,r.hasHandbrake=this.inputs.handbrake||this.holdHandbrake,r.hasBoost?(this.boostFactor=Math.max(0,1-this.speedLerp)*2,this.inputs.accel+=this.tuning.accel*this.tuning.boostFactor*this.boostFactor):this.inputs.accel>0&&this.speedLerp<.5&&(this.inputs.accel+=this.tuning.accel*Math.max(0,1-this.speedLerp*2)),o.vecA.set(r.direction,0,0).applyEuler(this.orientation),o.motionDot=r.motionDir.dot(o.vecA),o.motionDot>1&&(o.motionDot=1),o.slipAngle=Math.acos(o.motionDot),r.speed<1?o.slipAngle*=0:r.speed<2&&(o.slipAngle*=r.speed-1),!X.directSteer||!R.hasGamepadInput){o.sl=this.speedLerp*Math.sqrt(L.steerAssist);let i=this.slip**2*Math.abs(R.signal.Left-R.signal.Right)*L.steerAssist,n=Math.max(this.tuning.peakSlipAngle,this.tuning.maxSteer*(1-o.sl)*(1+i));o.maxSteer=o.maxSteer*.5+.5*n,o.counterSteerFactor=0,L.steerAssist>.8&&(o.counterSteerFactor=Math.min(1,Math.abs(o.slipAngle)/this.peakSlipAngle)*((L.steerAssist-.8)/.2)*(.5+this.spin*.5)),o.steerFactor=1,o.vecB.set(0,0,1).applyEuler(this.orientation),o.steer=o.steerFactor*R.filtered.steer*o.maxSteer-o.slipAngle*Math.sign(r.motionDir.dot(o.vecB))*o.counterSteerFactor,R.hasScreenSteer&&(o.steer*=.5),this.inputs.steer=Math.min(Math.max(-this.tuning.maxSteer,o.steer),this.tuning.maxSteer)}else this.inputs.steer=R.filtered.steer*this.tuning.maxSteer;this.inputs.accel>0&&!Tt&&(this.inputs.accel*=L.speedFactor)}this.autoSteer=0,this.autodrive&&(this.autodriver.update(e),L.autodriveMode!=ge.SPEED&&(this.autoSteer=this.autodriver.inputs.steer),L.autodriveMode!=ge.STEER&&!this.hasManualAccel&&!this.hasManualBrake&&(this.inputs.accel=this.autodriver.inputs.accel,this.inputs.boost=this.autodriver.inputs.boost,this.isDriven=!0,r.hasBoost=!!this.autodriver.hasBoost,r.hasBoost?this.inputs.accel+=this.tuning.accel*Math.max(0,(1-this.speedLerp)*2):this.inputs.accel>0&&r.speedLerp<.5&&(this.inputs.accel+=this.tuning.accel*Math.max(0,(1-this.speedLerp*2)*2)),this.prevDriveDir=1,this.autodriver.inputs.brake>0?this.setBrake(!0,this.autodriver.inputs.brake):this.setBrake(!1))),r.hasCruiseTarget&&R.signal.Backward==0&&r.direction>0&&!r.hasHandbrake&&(!this.hasManualAccel||this.useMouse)&&(this.prevDriveDir=1,this.inputs.accel=Math.min(this.tuning.accel,Math.max(-this.tuning.reverse,(r.speedControlTarget-r.speed)/e)),this.useMouse&&this.hasBoost&&(this.inputs.accel=this.tuning.accel),this.holdHandbrake=!1),r.hasSpeedLimit&&(this.hasAccel=this.inputs.accel>0,this.inputs.accel=Math.max(-this.tuning.reverse,Math.min(this.inputs.accel,(r.speedControlTarget-r.speed)/e))),!r.hasCruiseTarget&&(!this.autodrive||L.autodriveMode==ge.STEER)&&!this.isDriven&&r.direction!=this.prevDriveDir&&r.speed<.1&&(this.holdHandbrake=!0),this.updateSteerState(e),this.updateAccelState(e)}setSoftBrake(e){if(L.softBrakeForce==0){this.softBraking=!1;return}this.softBraking=e,e&&(this.braking=!0)}setBrake(e,i=0){e?(this.braking||(this.brakeLerp=0),this.braking=!0):this.braking=!1,this.inputs.brake=i}setGripFactor(e){this.updatePeakSlipAngle()}updatePeakSlipAngle(){L.gripFactor<0?this.peakSlipAngle=this.tuning.peakSlipAngle/L.gripFactor**2:this.peakSlipAngle=this.tuning.peakSlipAngle/L.gripFactor}setDriveMode(e){switch(this.driveModeFactor=.5,this.wheels[0].hasDrive=!0,this.wheels[1].hasDrive=!0,this.wheels[2].hasDrive=!0,this.wheels[3].hasDrive=!0,this.wheels[0].driveModeFactor=.5,this.wheels[1].driveModeFactor=.5,this.wheels[2].driveModeFactor=.5,this.wheels[3].driveModeFactor=.5,this.driveMode=e,e){case Ie.FWD:this.driveModeFactor=1,this.wheels[2].driveModeFactor=0,this.wheels[3].driveModeFactor=0,this.wheels[2].hasDrive=!1,this.wheels[3].hasDrive=!1;break;case Ie.RWD:this.driveModeFactor=1,this.wheels[0].driveModeFactor=0,this.wheels[1].driveModeFactor=0,this.wheels[0].hasDrive=!1,this.wheels[1].hasDrive=!1;break}}setDriverSide(e){}setAutodrive(e){this.autodrive=e,e&&(this.autodriver.initialise(),this.holdHandbrake=!1,r.hasHandbrake=!1)}collideWallEnd(e){this.collisionsDisabled||(this.didCollide=!0,this.fCollision=!0,e.collidingWallEnd=!0,e.collisionFactor=1+r.speed/2,this.collisionStrength=Math.max(this.collisionStrength,r.speed/10),this.didCollidePoint=!0,this.didCollidePointIndex=e.wi)}collideWallEdge(e){if(this.collisionsDisabled)return;this.didCollide=!0,this.fCollision=!0,e.collisionVector.copy(e.worldPos),o.vecA.set(e.wn.x,0,e.wn.z),e.worldPos.add(o.vecA.multiplyScalar(e.wcd*e.ws)),o.collDot=e.velocityDir.x*e.wn.z+e.velocityDir.z*-e.wn.x;let i=Math.acos(o.collDot),n=e.wcd/Math.tan(i);n*=.02*this.speedLerp,o.vecA.set(e.wn.z,0,-e.wn.x).multiplyScalar(n),e.worldPos.sub(o.vecA),e.collisionFactor=5+r.speed*5,this.collisionStrength=Math.min(1,Math.max(this.collisionStrength,Math.min(1,(1-Math.abs(o.collDot))*5)*e.collisionFactor/50)),this.collidingWheels.push(e),e.collisionVector.sub(e.worldPos).negate()}updateSteerState(e){if(this.steer=this.inputs.steer+this.autoSteer,this.steer=Math.min(Math.max(-r.tuning.maxSteer,this.steer),r.tuning.maxSteer),o.ts=Math.exp(-e/.1)*(1-this.tuning.tyreStiffness),this.effectiveSteer=this.effectiveSteer*o.ts+this.steer*(1-o.ts),o.sa=Math.sin(this.steer),o.ca=Math.cos(this.steer)*this.metrics.wheelBase*2,o.tl=this.metrics.wheelBase*2*o.sa/(o.ca-this.metrics.axleWidth*o.sa),o.tr=this.metrics.wheelBase*2*o.sa/(o.ca+this.metrics.axleWidth*o.sa),this.steerL=Math.atan(o.tl),this.steerR=Math.atan(o.tr),o.sa=Math.sin(this.effectiveSteer),o.ca=Math.cos(this.effectiveSteer)*this.metrics.wheelBase*2,o.tl=this.metrics.wheelBase*2*o.sa/(o.ca-this.metrics.axleWidth*o.sa),o.tr=this.metrics.wheelBase*2*o.sa/(o.ca+this.metrics.axleWidth*o.sa),o.steerL=Math.atan(o.tl),o.steerR=Math.atan(o.tr),this.effectiveSteerL=this.effectiveSteerL*o.ts+o.steerL*(1-o.ts),this.effectiveSteerR=this.effectiveSteerR*o.ts+o.steerR*(1-o.ts),this.steerDifferential=this.metrics.wheelBase/Math.sin(this.effectiveSteerL)/(this.metrics.wheelBase/Math.sin(this.effectiveSteerR))||1,this.rearSteerDifferential=this.metrics.wheelBase/o.tl/(this.metrics.wheelBase/o.tr)||1,this.tuning.lockDiff&&this.slip>0)if(this.slip>.2)this.lockDiffOnlyRear||(this.steerDifferential=1),this.rearSteerDifferential=1;else{let i=this.smoothLerp(this.slip/.2);this.lockDiffOnlyRear||(this.steerDifferential=this.steerDifferential*(1-i)+i),this.rearSteerDifferential=this.rearSteerDifferential*(1-i)+i}}updateAccelState(e){this.inputs.accel>0?this.drive<this.inputs.accel?(this.drive+=this.tuning.jerk*e,this.drive>this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel:this.drive>this.inputs.accel?(this.drive-=this.tuning.jerk*e*2,this.drive<this.inputs.accel&&(this.drive=this.inputs.accel)):this.drive=this.inputs.accel,this.braking&&(this.brakeLerp+=e/this.tuning.brakeResponse,this.brakeLerp>1&&(this.brakeLerp=1),this.inputs.brake==0&&this.softBraking&&(this.inputs.brake=L.softBrakeForce),this.brakeForce=this.inputs.brake*this.tuning.brake*this.brakeLerp),this.powerLerp=Math.min(1,r.speed/(this.tuning.topSpeed*L.speedFactor))}halfLerp(e){return e=e/2+.5,((3-e*2)*e*e-.5)*2}smoothLerp(e){return(3-e*2)*e*e}}a(rs,"key","driftmas"),a(rs,"name","Driftmas");const re={},di={steerAssist:.8,counterSteerAssist:0,rearStability:.5,tyreFriction:1.4,kineticFrictionFactor:.9,tyreStiffness:1,lockDiff:!1,shockTravel:.16,shockForce:3.2,damping:10,weightFactor:.1,wheelMassFactor:.2},nt=class nt extends rs{constructor(){super();a(this,"name","DriftCoupe");a(this,"geometry",{body:rl,wheel:al,interior:ol,dash:nl,steer:ll});a(this,"maps",{map:hl,tiremap:dl,windscreen:cl});a(this,"layout",{headlightPos:{x:3.1,y:.75,z:.64},headlightTarget:{x:4.1,y:.6,z:.74},steeringPos:{x:1.75,y:.92,z:.32},steeringWheelAngle:.3});a(this,"interiorObjects",{});a(this,"exteriorObjects",{});nt.tuningConfig.addListener("any",e=>{this.tuning={...this.tuning,...e};for(let i of this.wheels)i.travel=this.tuning.shockTravel}),this.prepMetrics()}init(){this.elementsToLoad>0&&G.add("VEHICLE: Attempting to load new vehicle before prev initialisation has completed");for(let i in this.maps)P.setMapForMaterial(i,this.maps[i]);P.windscreen.color.setHex(15658734),P.metal.color.setHex(3881787),P.metal.specular.setHex(5592405),P.map.specular.setHex(4473924);const e=new ai;re.body?(r.container.add(re.body),this.exteriorObjects.body=re.body):(this.elementsToLoad++,e.load(this.geometry.body,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0,this.exteriorObjects.shadow=n))}),this.exteriorObjects.body=i,i.frustumCulled=!1,i.position.y+=.02,r.container.add(i),re.body=i,this.onElementLoaded()})),re.wheel?this.wheelObj=re.wheel:(this.elementsToLoad++,e.load(this.geometry.wheel,i=>{i.traverse(n=>{n.isMesh&&(n.material=P.getMaterialByName(n.name),n.material.shouldCastShadow&&(n.castShadow=!0),n.position.z-=this.metrics.wheelWidth/2,n.scale.set(this.metrics.wheelRadius,this.metrics.wheelRadius,this.metrics.wheelRadius))}),this.wheelObj=i,i.frustumCulled=!1,re.wheel=i,this.onElementLoaded()})),re.interior?(r.container.add(re.interior),this.interiorObjects.interior=re.interior):(this.elementsToLoad++,e.load(this.geometry.interior,i=>{P.setOnObject(i),r.container.add(i),this.interiorObjects.interior=i,i.frustumCulled=!1,re.interior=i,this.onElementLoaded()})),re.dash?(r.container.add(re.dash),this.interiorObjects.dash=re.dash):(this.elementsToLoad++,e.load(this.geometry.dash,i=>{P.setOnObject(i),i.position.copy(this.layout.steeringPos),this.interiorObjects.dash=i,i.frustumCulled=!1,r.container.add(i),re.dash=i,this.onElementLoaded()})),re.steer?(r.container.add(re.steer),this.interiorObjects.steeringWheel=re.steer):(this.elementsToLoad++,e.load(this.geometry.steer,i=>{P.setOnObject(i),i.rotation.order="YZX",i.rotation.z=-this.layout.steeringWheelAngle,i.position.copy(this.layout.steeringPos),this.interiorObjects.steeringWheel=i,i.frustumCulled=!1,r.container.add(i),re.steer=i,this.onElementLoaded()})),this.onInit()}onReady(){super.onReady(),this.updateInteriorVisibility()}setShowWheel(e){this.updateInteriorVisibility()}setInterior(){this.updateInteriorVisibility()}setDriverSide(e){r.hasInit&&(e==Rs.LEFT?(this.interiorObjects.interior.scale.z=-1,this.interiorObjects.steeringWheel.position.z=-this.layout.steeringPos.z,this.interiorObjects.dash.position.z=-this.layout.steeringPos.z):(this.interiorObjects.interior.scale.z=1,this.interiorObjects.steeringWheel.position.z=this.layout.steeringPos.z,this.interiorObjects.dash.position.z=this.layout.steeringPos.z))}updateInteriorVisibility(){if(r.hasInit){for(let e in this.interiorObjects)this.interiorObjects[e].visible=r.isInterior;this.interiorObjects.steeringWheel.visible=this.interiorObjects.steeringWheel.visible&&r.showSteeringWheel;for(let e in this.exteriorObjects)this.exteriorObjects[e].visible=!r.isInterior}}updateVisuals(){r.hasInit&&(r.inAutodrive?this.interiorObjects.steeringWheel.rotation.x=this.interiorObjects.steeringWheel.rotation.x*.8+L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer)*.2:this.interiorObjects.steeringWheel.rotation.x=L.wheelRotation/2*Math.D2R*(-this.steer/this.tuning.maxSteer),P.setBrakeLights(this.braking,this.softBraking))}};a(nt,"key","drift"),a(nt,"name","DriftCoupe"),a(nt,"icon","/img/ico_veh_drift.svg"),a(nt,"tuningConfigMeta",{steerAssist:{key:"steerAssist",label:"Steer assist",desc:"Narrows steering range as speed increases",type:M.Range,default:.5,min:0,max:1,precision:1},counterSteerAssist:{key:"counterSteerAssist",readable:"Counter-steer assist",label:"Counter-steer assist",desc:"Attempts to correct for spins",type:M.Range,default:di.counterSteerAssist,min:0,max:1,precision:1},weightFactor:{key:"weightFactor",readable:"Inertia factor",label:"Inertia factor",desc:"Inertia of chassis",type:M.Range,default:di.weightFactor,min:0,max:.9,precision:2},wheelMassFactor:{key:"wheelMassFactor",readable:"Wheel mass factor",label:"Wheel mass factor",type:M.Range,default:1,min:.1,max:10,precision:1},rearStability:{key:"rearStability",readable:"Rear stability",label:"Rear stability",desc:"Reduces tendency for rear to slip out",type:M.Range,default:di.rearStability,min:0,max:1,precision:2},tyreFriction:{key:"tyreFriction",readable:"Tyre Grip",label:"Tyre Grip",desc:"Tyre grip",type:M.Range,default:1.1,min:.2,max:4,precision:2},kineticFrictionFactor:{key:"kineticFrictionFactor",readable:"Slip Factor",label:"Tyre Slip Factor",desc:"Multiplier which reduces tyre grip when slipping",type:M.Range,default:.8,min:.1,max:1,precision:2},tyreStiffness:{key:"tyreStiffness",readable:"Tyre Stiffness",label:"Tyre Stiffness",desc:"Responsiveness of tyres to steering input",type:M.Range,default:.5,min:.1,max:1,precision:1},damping:{key:"damping",readable:"Shock damping",label:"Shock damping",type:M.Range,default:8,min:2,max:24,precision:0},shockTravel:{key:"shockTravel",readable:"Shock travel",label:"Shock travel",type:M.Range,default:.12,min:.05,max:.4,precision:2},shockForce:{key:"shockForce",readable:"Shock force",label:"Shock force",type:M.Range,default:4,min:2,max:20,precision:0},lockDiff:{key:"lockDiff",readable:"Locked diff",label:"Locked diff",desc:"Locks rear differential when slipping",type:M.Boolean,default:!0}}),a(nt,"tuningConfig",new Me("DriftCoupe",di)),a(nt,"cameras",{...H,Chase:{...H.Chase,posOffset:[1.4,0,0]},ChaseFar:{...H.ChaseFar,posOffset:[1.4,0,0]},FirstPerson:{...H.FirstPerson,posOffset:[1.38,1.16,.32]},Bonnet:{...H.Bonnet,posOffset:[3.2,.6,0]},Bumper:{...H.Bumper,posOffset:[3.4,.25,0]}});let Pt=nt;const os={vehicle:_e,coupe:ss,coach:is,bike:It,drift:Pt,debug:as},hr={coupe:0,coach:1,bike:2},ii=[];for(let h in hr){let s=os[h];ii.push({key:s.key,readable:s.name,icon:s.icon})}an.type.options=ii;Ts.subscribe(h=>{h&&(hr.drift=3,ii.push({key:Pt.key,readable:Pt.name,icon:Pt.icon}))});const ci={Reset:"reset",ModelChanged:"modelChanged",Headlights:"headlights",Ready:"ready"},gl=80,ul=.4,fl=.75,pl=1.1;class ml extends pe{constructor(){super();a(this,"container",new pe);a(this,"loader",new ai);a(this,"cameras",H);a(this,"forwardPosition",new f);a(this,"midPosition",new f);a(this,"orientation",new E(0,0,0,"YZX"));a(this,"forwardDir",new f);a(this,"right",new f(0,0,1));a(this,"up",new f(0,1,0));a(this,"motionDir",new f);a(this,"heading",0);a(this,"motionHeading",0);a(this,"pitch",0);a(this,"roll",0);a(this,"pPosition",new f);a(this,"velocity",new f);a(this,"pVelocity",new f);a(this,"accel",new f);a(this,"speed",0);a(this,"dS",0);a(this,"com",new f);a(this,"type","vehicle");a(this,"typeClass",_e);a(this,"direction",0);a(this,"isAirborne",!1);a(this,"onRoad",!0);a(this,"roadSide",0);a(this,"isLoading",!1);a(this,"hasInit",!1);a(this,"wrongWay",!1);a(this,"isRogue",!1);a(this,"hasHandbrake",!1);a(this,"inAutodrive",!1);a(this,"driveLaneOffset",0);a(this,"driverSide",1);a(this,"showSteeringWheel",!0);a(this,"speedLerp",0);a(this,"hasSpeedControl",!1);a(this,"hasCruiseTarget",!1);a(this,"hasSpeedLimit",!1);a(this,"speedControlTarget",0);a(this,"tuning",{topSpeed:40,steerInterval:1,boxWidth:1.5,boxLength:4});a(this,"metrics",{boxWidth:1.5,boxLength:4});a(this,"controller",null);a(this,"headlights",!1);a(this,"headlightsManual",!1);a(this,"headlightsIntensity",50);a(this,"headlightsIntensityFactor",1);a(this,"lightsObj",new pe);a(this,"lights",{});a(this,"audioObj",new pe);a(this,"listeners",{});a(this,"onCameraInteriorChangedBound",this.onCameraInteriorChanged.bind(this));this.matrixAutoUpdate=!1,this.frustumCulled=!1,this.rotation.order="YZX",this.container=new pe,this.container.matrixAutoUpdate=!1,this.add(this.container),this.lights.left={light:new Io(16777215,10,gl,ul,fl,pl),target:new pe},this.lights.left.light.target=this.lights.left.target,this.lightsObj.add(this.lights.left.light),this.lightsObj.add(this.lights.left.target),this.lights.right={light:this.lights.left.light.clone(),target:new pe},this.lights.right.light.target=this.lights.right.target,this.lightsObj.add(this.lights.right.light),this.lightsObj.add(this.lights.right.target),this.lightsObj.frustumCulled=!1,this.add(this.lightsObj),this.add(this.audioObj),this.controller=new _e,this.cameras=_e.cameras}onCameraInteriorChanged(){this.isInterior=ke.isInterior&&!ke.isCinecam,this.controller.setInterior(this.isInterior)}reset(){this.controller.reset()}setVehicle(e){(e<0||e>=ii.length)&&(console.warn("VEHICLE: Unrecognised vehicle index",e),e=0,Xe.set("type",0));let i=ii[e].key;if(ue.scene==2&&(i="drift"),i==this.type)return;if(!(i in os)){console.warn("VEHICLE: Failed to load unrecognised vehicle type ",i);return}this.controller&&this.controller.destroy(),this.container.clear(),this.audioObj.clear(),this.hasInit=!1,this.isLoading=!0,delete this.controller,this.type=i;let n=os[i];this.typeClass=n,G.add("VEHICLE: Setting vehicle type "+n.name),this.controller=new n,this.controller.init(),this.cameras=n.cameras,this.tuning=this.controller.tuning,this.metrics=this.controller.metrics,this.fireEvent(ci.ModelChanged),Xe.set("speedControlTarget",Math.min(Xe.speedControlTarget,this.tuning.topSpeed*3.6)),Xe.setMany({tuningConfig:n.tuningConfig,tuningConfigMeta:n.tuningConfigMeta})}setHeadlights(e,i){!e&&!i&&this.headlights&&this.headlightsManual||(this.headlightsManual=(this.headlightsManual||i)&&e,this.headlights=e,this.headlightsIntensityFactor=e?1:0,this.setHeadlightIntensity(this.headlightsIntensity),this.fireEvent(ci.Headlights))}setHeadlightColour(e){e===void 0&&(e=16777205),this.headlightColour=e,this.lights.left.light.color.setHex(e),this.lights.right.light.color.setHex(e)}setHeadlightIntensity(e){this.headlightsIntensity=e,this.lights.right.light.intensity=e*this.headlightsIntensityFactor,this.lights.left.light.intensity=e*this.headlightsIntensityFactor,P.headlight.emissiveIntensity=this.headlightsIntensityFactor,P.rearlight.emissiveIntensity=this.headlightsIntensityFactor,this.controller.setHeadlightIntensity(e)}setDriveMode(e){this.controller.setDriveMode(e)}setDriverSide(e){this.driverSide=e,this.controller.setDriverSide(e)}setShowWheel(e){this.showSteeringWheel=e,this.controller.setShowWheel(e)}setDriveLane(e){this.controller.setDriveLane(e)}setShadow(e){P.setShadow(e),this.controller.setShadow(e)}setAutodrive(e){this.inAutodrive=e,this.controller.setAutodrive(e)}setGripFactor(e){this.controller.setGripFactor(e)}setSpeedFactor(e){this.controller.setSpeedFactor(e)}onReset(){this.onRoad=!0,this.roadSide=0,this.isRogue=!1,this.direction=0,this.speed=0,this.speedLerp=0,this.fireEvent(ci.Reset)}onReady(){this.hasInit=!0,this.isLoading=!1,this.fireEvent(ci.Ready)}update(e,i){this.controller.update(e,i),this.speedLerp=this.controller.speedLerp}fireEvent(e,i=null){e in this.listeners&&this.listeners[e].map(n=>n(i))}addListener(e,i){e in this.listeners||(this.listeners[e]=[]),this.listeners[e].push(i)}removeListener(e,i){if(!(e in this.listeners))return;let n=this.listeners[e].indexOf(i);n>=0&&this.listeners[e].splice(n,1)}}const r=new ml,Es=""+new URL("../assets/grass.15f2422c.webp",import.meta.url).href,Ns=""+new URL("../assets/summer_grasses.7ddf683f.webp",import.meta.url).href,vl=""+new URL("../assets/spring_bushes.2db1f4bc.webp",import.meta.url).href,wl=""+new URL("../assets/forest_spring.a81cef17.webp",import.meta.url).href,xl=""+new URL("../assets/gravel_02.8367ed2c.webp",import.meta.url).href,Os=""+new URL("../assets/sand.43e5b6fc.webp",import.meta.url).href,yl=""+new URL("../assets/spring_rock.d1f6769c.webp",import.meta.url).href,Ei=""+new URL("../assets/rock_bump.8f8c68ad.webp",import.meta.url).href,dr=""+new URL("../assets/summer_heather_05.5f56558d.webp",import.meta.url).href,zs=""+new URL("../assets/ground_detail_near.9099b9d5.webp",import.meta.url).href,Hs=""+new URL("../assets/ground_detail_far.a63b212a.webp",import.meta.url).href,Ni=""+new URL("../assets/grass_variation.209068de.webp",import.meta.url).href,Us=""+new URL("../assets/road_base.40d53c3c.webp",import.meta.url).href,Ws=""+new URL("../assets/road_paint_dashed.246907ab.webp",import.meta.url).href,Bs=""+new URL("../assets/road_paint_dashed_long.58ab8a61.webp",import.meta.url).href,Vs=""+new URL("../assets/road_paint_solid.5d853556.webp",import.meta.url).href,Gs=""+new URL("../assets/road_paint_solid_left.68b665c9.webp",import.meta.url).href,js=""+new URL("../assets/road_paint_solid_right.3f96bedd.webp",import.meta.url).href,Xs=""+new URL("../assets/road_paint_merge_left.27a677e8.webp",import.meta.url).href,Zs=""+new URL("../assets/road_paint_merge_right.5c821b1d.webp",import.meta.url).href,Sl=""+new URL("../assets/road_single_base_spring.2a1a3159.webp",import.meta.url).href,bl=""+new URL("../assets/road_overlay_spring.10938687.webp",import.meta.url).href,Al=""+new URL("../assets/road_single_overlay_spring.a23e0db5.webp",import.meta.url).href,Dl=""+new URL("../assets/spring_imposters_0_d.2e67db77.webp",import.meta.url).href,Ll=""+new URL("../assets/spring_imposters_0_n.1d5afe54.webp",import.meta.url).href,Ml=""+new URL("../assets/spring_imposters_1_d.05133c03.webp",import.meta.url).href,Rl=""+new URL("../assets/autumn_imposters_1_n.2a7e8cf6.webp",import.meta.url).href,Fl=""+new URL("../assets/spring_trees_0.aee94219.webp",import.meta.url).href,Cl=""+new URL("../assets/spring_trees_0_n.8e3ce8fa.webp",import.meta.url).href,_l=""+new URL("../assets/spring_trees_1_m.29ae06f6.webp",import.meta.url).href,Il=""+new URL("../assets/spring_trees_1_a.e8f53ceb.webp",import.meta.url).href,Ys=""+new URL("../assets/wall_barrier.63193046.webp",import.meta.url).href,Oi="data:image/webp;base64,UklGRugOAABXRUJQVlA4WAoAAAAQAAAA/wEA/wAAQUxQSBQBAAABgGPb2rHnjVHbtj0Hm93fxZhBqn8WqZyMw7Zt2/iet8qHn+8f3YiYAK6U2cC5xvDfNwD4H/6H/+F/+B9rJkmSiGwSxy9kBh76SpNDQyOzmgdfhZt0tzunlW/N1KfJ24i2/zr3UrA9dWZ7uGvFWOQimbinFCZX9y7UPjvcGWPaMf2HiRuxl+V4INSus5lhtL2auAEmf1aoncQZhmufZOJG5DnuC7WnGntDcG+64Sb+KUmW7l2o0UK2vXb6iVdu8tfCZeRccbFOVwPN5VqZx4f+wphA//D02sFXbqsnIpKIOPwP/8P/8D/8D8szi7KdiWlLSlTDf/Af/Af/wX/wH/wH/8F/8B/8B//Bf/Af/Af/wX9/HwBWUDggWA0AAFBTAJ0BKgACAAEAAAAljblC5O3RMLrbXcf9Hqiz2aWIw6LGztbiPrdOf9nZm8tNpX/xv+M/E3xob58q/WPw0/Xf/B+qnl+539xP2Y/xn5mT6Py2U/75+Zf4L8xv6r81f9t/ifyW/k/1c+2b3CP0a/on46dzvzOfz/+4/7D+6e+d/jv3A92foDf2j/C9Zx6MfnU/9X/h/8j4qP7j/ov179m3VV+rvab/d/yf3my0H9/1R/x/g6fkd3R+RbY25Kf2t9Rr4biIv87qWPQS/0ftV9Ir0TP8l16y2VD0JDQPRrLstufPckD0tVhUWJLOPSTVXZbc+fhCDElmY6PaoQM0zHD8XUQH12in6Ee61ES5NNISkreAbWiVe58/CEGJJ9DUAJDExG6OK849JNVdCRbRMiiLRc4gwF0fn+UemJLOPRMMYftfYqbtIlnHomGTqEM3La6BmSsLLgBdt6bDvJjAOHP9mCjWpxZx6Saq7Lbnsg5HkLbg9/zEs4PKdKgrt+v87nHTpwsVhkQ7MHKkSYWXxwRe+Y4LuP+3mJLDvIiFXRbVfYw7tCRv+MChqRqdZ8kItAa3Ioi6tZiSzjyK1V2W3Pn4QgxJZx6Saq7LbiRM3aoKEsOPM9H6tPHDOkmRDTZZxPn/yDtcJOOvftQwVKZyxiSzj0k1TcWudl/Xedo7JC/nzUHn2ofGdXBmoVKe7g8d/NhCVWXZbcH2vnpHWW8ssgte2h5+EIMSTCIhTszn84eWvT5k8abRMabSLN8lg8tenzJ402iY02ikjCPB5a9PmTxptExptEz0jl6y16fMnjTaJjTaJjtPGPlr0+ZPGm0TGm0TGraxzq2TJYPLXp8yeNNomNNopIwjweWvT5k8abRMabRM9I5estenzJ402iY02iY6wAD+vXr/8ROPCgJBOwn/3r//92Uzs/rrDOaG7MeIDpQVHkcdlHk/wa9/pnKx+SamL8h39vbDk96Sfeyhgm49dY97/cb0pHDq7QLrfS4fpOlTbNPLdxGNYEV+Z9pbiOfF//3lSDQZ2fRJorXtuj0pEzldBacAl6e9b+FQP+PGtPiOOahpxJDOcS+dxhES2ZWKf/wJpgD3+VkCQx1sBvNhKXwYVZTpSdN9HpfrrpkI7pe/1gGfzcXETXWH88etrK41WNDLR22VO7xWGv+0/DX5uP/fP7IP05r1vy3fpXbiUX4qnlhcI0GYqFt/sp6omu54OAviAi15u67xjQANWuuOjPaUy8hUXRLOO9mQk7HaV2OvbE+eOCYaXR6db2nVrmq5eBGLXRZpX7fsalC6hHeuNuOOV11r+IA/SP5v6a9LUc6J/4EtTsx3SU066AkTc/+ym4THxJ7CoTFIfbMPKUApg7E40QMze4jrzwqmOeTLDmQazo3E9w4mCokiuxINm21pGSjCTXetZnsru1hIasqXZoXmcgwWcq3Tubb9sA9qc2ZTWFCZ55Ie8B4K/D98xtDUp//8hREntC2VoqtCQiFtt0D5dmIzijiclOQfnxKvs2UG+kt6hUN9rQK0Cf0jw4g5cscdX0B+KXPoVpCW8Dp+veD4LuEnTvHZWi6WEKHWsjH/CPWcYeThbEPlyMpCcbdtL2Q8JHHbrJIPO385SVLT67OCTwUkswVVUh51A4dN1NsHZLm29s5xQ52crmAARgH8Y1V/I18JpZNPPFHpVKBjf2IC6MNPQK5TuPaTtspfCjcJo9KyW8VFYEg+Pm7kJnW+8XIWnFGh+jMnUL3gq8ryQ/7l/JkBAYg+ZFcfh+0lC6ClsQqZUaVDi3nSmikRS8E9bNqAQgRGiOUnKiJEyuFeknA8EE9enmuv+9cKn8rmBNvnRfWNHwlwkalP0TgHjQokdsH3HVWhv2hqX65s9SA7fuU21xlUCxp38BOW4YoHzu/PPqwpYZALZf2wuQ1aHJEffoM+T7luHuxqDwFxo+sZS03tAkGPBs45w46gAiZhio5RCRKVFUbn9fEOTZVyexzSGY11rFMs4lGmwCMo2M3b77t1rni7rBqVnLDX2Y2yZhCjoOIvy/DMuSM249pdEP7MEkepAd8C25SqDpYojUnTn/X20qQbxk4iCZS+KB0SoQE7bcepSNAKzG+wTTs3JmKQ2bAf/+MQF2Q/X0+JqEL6O65CZzemMI8rKhrebK5ka2Rf90OtTiRg9h4QsntVnCEgnKKabQlmsEXHZZlpGIMBHtWrTIRmZhN7cmhgokpKF1s18RPVSjFraFX4CQPjwfKo/80eb5nWpDZ0rToUb1y6VW5N9af/+UavtwD7Nwtum753lrbsKeMp3M24b4Qxw+ECQRSMnjESapZHi0InF2oDhirHiOcGe19uq/nfwYTuhS5bftsAhkQ5of/YYST+ks7PApy/l4JQexvj/Fqnoid/M7PoCmYaMjC20cMjxG65Sr1NHw//8co7reFaktGKjhxN+FHXyG2GfSoix7bfGlQ+hdyYmNj7GtGY4M59WDiW/lTcGXNWAj1Kg2+j+2ab6zKO03e39tfs251gPBTDR4Adec75jg9OOADMlcLFHITNTXFUmFWZdwMD0pJMSsfZd0l2Mg/rLZeSrYhJ7I1hKta5TLmjn5dZ3HdD167QI2Svaltz7t9IGR4uTIlPkEY2LbuRKDe9luAL3/xhjBhyo8T6Uv6jGSek671P4RUi+aIWKVKnSRDTBPsesAZgThB9yxD9ix/MfGPO2dmz1ee8C7zTAZJalfOq7SrhxZ/sZpiC7OkWF3g2K31rG2WvOuLCmf1/cx73QrexN4vKIaBmOKF3DHCPF0GI7OT2U83sk/hpq/AtpOSpmudsuYQlL/OV4C9nAN5DBafZTx6orMpJSjoHENZjSeItEmJhoU/a75MofECWg/0lVuIUEEy2JAmbMoElZqjrZ5ICKoELjhDJVhmvpR0TP13VS40WVh3D6edygXCJUSffEFJQIes8TetS8mf2DVI9+HF0iSWh23bSsJq/BkqdY3gRNb0webs/cAHzAFZq96vGUc17iHFYOafPfspiTS/mQxaemPKAYBauRof3EvSvtJ0CberMWI/cpcfJuofSs2N+BvjUloNxh2RodSBfY9pbEqNptnWoEUE2Sc9XuYYs0JwU1dY1NUELG0wgyj7xgjnSVj7yWKKlViurzkAyy4YLxITyWgL90TmfStxZXFCUFIwvz0xa6LxSUCfU9ju9Vx4ekJMhBgWUk6J+FEXtsvFaMc1vo3aRqKMhTQ+QoIoASiLTZp1XHh1Re7TfxRyayvknEd9o8A37u1llNl0/wLjI6S84dqvBm4UOdnSOW7kstSuFevid70R16Jg8h3cdLWXPH7OWFee+pKv98A0+QrI8kEe+TiDJtYuVVk83fyGUNgE2j80/OWqm+gL+IJZxu+Z1RWWVMktkLlS2iCaO+NNfl5XjZMLqpupSmnw4KNqT9hvGCysRfSafg8F9CBcGg4NRA5PFjBoouwqpX5ohNuxY8pngvFjLZSagtdCOW4eaTFljFw+aLXAZMeTovSkk1x0GhaNKV58wOAGYdEw9jqo7jRjyQDXjPc7CCfEwxKr/BF45+apJxs+Ablu+GaFeUl/aQqTdKTBs7B/WTwH4EfdK7aGGc5dkfcp4AhHWdCV4wj784hgw32cZwjBVvvczD/NU+5YG8Er4TpcpMRT/kJIRu/BTgB5ZtJwD4Sougff95AoLYeYQ2+DW5j4J+JEoDS+rS7g0SlKCXzlgtesnHYQOgaCklSswy9yemN+rgX8oQNESsOwPoG0npm6wyhLeGDj4Kn4KFrGF0SQUR+EscshrUTHPYPRf8tSLa6/4eCvcC0FJXJHo5shnwNyo6yqf4CYJ90T07jekD5D6OyVfizdCLXi7ikP8D1GdAILnOw7WFV0/bRoMesiUiCj1F8B5fwG7ADkIDROQMzlCVCBPoEprNlwdVOUyqJV0d97GtRoRMp2fjnLTLTut3gdlfjMwL3hku+EMBmltLUP9wd40sRyrDK/F1H4+PYNNjupw00+kJoZjysEf7g54z/dd4VKr+iOojIC217e02n/wXo1/4ofy8kzpiARqSMbHTxc4Lxg+uVZ2yHV4zX/5H78/O076L2CRPlL6BN3lfv/+F//XOhpiguVjaibDZgfZoBud5fyx6is60fRPo59QZmqS39glYUCwc97EKHdPozXEoAna/9A1NNzdHmUdcCF8UV6C6wW2WZdjswX/4AROm7l9SpSy9UHB3Rip7Mn+kHALIk1IIT3Hyj8uK48L0P4G1iycGZXfe8cM5AbP28f1bscpvW2yFtlGu+G69AxjilgMtmWStXWkpyNWAy8b5cDkb0mYle6pkIZaNoeGp5QWYS7YaemVgsNsVjaznnkJJseODSy33mtCqV9Md8TcEJYuO+YEzi6xPAYT9wqXz1lOviIWsMQUbf1GmWie0DmkvpVp0MWr8cC3WSy5cZDy9xgYAAAAABiCqQSyQnsh4IAAAAASHGQHAAAAAJ/GCSOQAAAABgpJobfcv9N3AAAAEu3W6E54qWWJCBETPgAAAAcdlPLjp2GD9NbgAAAAGnISeQAAAABTId1uAAAAUFNBSU4AAAA4QklNA+0AAAAAABAASAAAAAEAAgBIAAAAAQACOEJJTQQoAAAAAAAMAAAAAj/wAAAAAAAAOEJJTQRDAAAAAAAOUGJlVwEQAAYAZAAAAAA=",qs=""+new URL("../assets/wall_concrete.d56426dc.webp",import.meta.url).href,kl=""+new URL("../assets/spring_wall_barrier_wood.29edf0af.webp",import.meta.url).href,zi="data:image/webp;base64,UklGRqgIAABXRUJQVlA4WAoAAAAAAAAA/wMA/wEAVlA4IDQIAADwpgCdASoABAACPm02l0kkIyIhI7CIsIANiWdu4Xfhyvkxgf019BeoDzLkA9YjqaHfto2+mASsyKIcWd8vcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvGcM5n911bN8RuurZviN11bN8RuurYw1PoVeOyHTeqXDB5dSbOf0loVeOyHTeqXDB5dSbOf0loVeOyHSYak5cXXVs3xG66tm+I3XVs3xG66txmxs0x/3Di3TIBaCz3Be4L3Be4L3Be4L3BeHrT6b0teEg3HTelrwbi/uLO+XuCpOoV6F7gvcF7gvcF7gvcFMMzjOjYT5a9w4ZjLCrqS0KvHZDpvVLhg8upNnP6SzIirUKin9JaFXjsh03qlwweXUmzn9JaFXjsh03qlwweXUmzn9JaFXjUM/3v94FloVeOyHTeqXDB5dSbOf0lzNsRc2olnfL3EqZbpkA8CvBjDNMf9w4t0yAeBXgxhmmP+4cW6ZAPAjw/io7ddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq3J9AmQDwK8GMM0x/3Di3TIB4FeDGGaY/7hxbpkA8CvBjDNMf9w4t0yAeBXeF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7gvAxCJN6pcMHl1Js5/SWhV47IdN6pcMHl1Js5/SWhV47IdN6pcMHl1Js5/SWhV47IdN6pcMHl1Js5/SWhV47IdN6pcMHl1Js5/SWhVBC2JMa2c/pLQq8dkOm9UuGDy6k2c/pLQq8dkOm9UuGDy6k2c/pLQq8dkOm9UuGDy6k2c/pLQq8dkOm9UuGDy6k2c/pLQq8dkOm9UuG8il7izvl7gvcF7gvcF7gvcF7gvcF7gvcF7gvcF7fxngrtJddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq2b4jddWzfEbrq3GZFEOLO+XuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXtAAA/v9y5//sHf/0Hf/0Hf8yvvlVgbZ6dxQwf0AAAPLwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOOk0PUO2QI78PF9v9T6/+4Hv+IeZ39H/1X6Ye31rLvg3azXhPM+yikLE2zLXfTOexUVzRq76Zz2KiuaNXfTOexUVzRq76Zz2KiuaNXfTOexUVzRq76Zz2KiuaNXfTOexUVzRq76Zz2KiuaNXfTOe+tW9XjZPOhbuhgCRWidi5mUCN6y0hjM3G7z24q8HjdE/3VkjFfurJGK/dWSMV+6skYr9047VVw/8KDJk/DegAAAABFNqV11RKKcBc1gw8g/90kwDhOwDhOwDhOwDgTvpEUggA3tCDGv7GCGI0SgfV/2M35oOFSQNqOwu7xr5GLFXZRQJLLpwgQEqarkoybJTdV+AwecCJhslGTZKbqvwJoAyTcE0in1/XlbQdxu0NzBNazi0bVHY0bVHY0bVHY0bVHY0bVHY0bVHY0bVHY0bVHY0bVHY0CmdWH+h3R97YPXdyxhvd3NjUcPbRw9tHD20cPbRcyn1Qm4Q+mFg50dLJgZAxRuQzxhuRMsAAAANprr+4vIfZx1zzcC39gB17gOiAVkAAAAxK8IAAAAAAAAUY3IYK+1X1gt0zbOiIPlNn3Uy5P/kOYAApPm7du3bt27du3bt27du3bt27du3bt27du3bt27du3bt27du3bt27du3bt27du3bt27du3bt23I+qz/qUfsGJz3PBfZ/OIM/JwDrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrVdarrf/0AAAAAAAMj9vXkiGxHaKu91QMeKttaKZeS6ooUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQoUKFChQlkeAAAAAAAAAAAAAAAAAAAAAAAAAABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Tl=""+new URL("../assets/spring_wall_drystone.6c714f68.webp",import.meta.url).href,Pl=""+new URL("../assets/ambiance_spring_01.7b64f1e2.mp3",import.meta.url).href,vt=""+new URL("../assets/ambiance_cloudy_01.9c19be76.mp3",import.meta.url).href,Le=""+new URL("../assets/wind_01.95bb0ace.mp3",import.meta.url).href,Hi=""+new URL("../assets/bridge.7eaed52d.webp",import.meta.url).href,Ui=""+new URL("../assets/clouds_01.700a3fdb.webp",import.meta.url).href,cr=""+new URL("../assets/road_single_base.d5dbc374.webp",import.meta.url).href,gr=""+new URL("../assets/gravel.0ee4475c.webp",import.meta.url).href,ur=""+new URL("../assets/summer_rock.674f8c5a.webp",import.meta.url).href,El=""+new URL("../assets/summer_bushes.943c4258.webp",import.meta.url).href,Nl=""+new URL("../assets/forest_01.b82a9e7e.webp",import.meta.url).href,Ol=""+new URL("../assets/summer_imposters_0_d.6a3261f4.webp",import.meta.url).href,zl=""+new URL("../assets/summer_imposters_0_n.99abbc99.webp",import.meta.url).href,Hl=""+new URL("../assets/summer_imposters_1_d.a1e60bf5.webp",import.meta.url).href,Ul=""+new URL("../assets/autumn_imposters_1_n.2a7e8cf6.webp",import.meta.url).href,Wl=""+new URL("../assets/summer_trees_0.d5cc9742.webp",import.meta.url).href,Bl=""+new URL("../assets/summer_trees_0_n.011e666e.webp",import.meta.url).href,Vl=""+new URL("../assets/summer_trees_1_m.866c5db4.webp",import.meta.url).href,Gl=""+new URL("../assets/summer_trees_1_a.c88ed1f2.webp",import.meta.url).href,fr=""+new URL("../assets/wall_barrier_wood.a34ab34c.webp",import.meta.url).href,pr=""+new URL("../assets/wall_drystone.c5584f29.webp",import.meta.url).href,wi=""+new URL("../assets/ambiance_summer_low_01.6d623f8c.mp3",import.meta.url).href,jl={grass:Es,bushes:El,forest:Nl,heather:dr,gravel:gr,detailNear:zs,detailFar:Hs,grassVariation:Ni,road:{base:Us,paintDashed:Ws,paintDashedLong:Bs,paintSolid:Vs,paintSolidLeft:Gs,paintSolidRight:js,paintMergeLeft:Xs,paintMergeRight:Zs},roadSingle:{base:cr,stretch:2},sand:Os,rock:ur,rockBump:Ei,imposterMap:Ol,imposterMapB:Hl,imposterNorm:zl,imposterNormB:Ul,grassSprites:Ns,clouds:Ui,bridge:Hi,walls:{barrier:Ys,barrierNorm:Oi,seaWall:qs,fence:fr,fenceNorm:zi,drystone:pr},trees:[{d:Wl,n:Bl},{d:Vl,n:Gl}]},Xl={road:6249562,clear:12316415},q={road:1,grass:.8,gravel:.7},Zl={common:{maps:jl,colours:Xl,foliage:{grassAlphaTest:.5,bushAlphaTest:.2,imposterAlphaTest:.6},ground:{grassColA:6918489,grassColB:11513188,peakColA:13878423,peakColB:14059356,fieldDiscolouration:3016965},surfaces:{road:wt.Tarmac,offroad:wt.Gravel},effects:{shadowFactor:.9,treeDiscolouration:.9},lights:{fresnelFactor:.6,radiance:0}},morning:{clear:{lights:{headlights:{on:!1,intensity:100},sun:{col:13554905,intensity:.7},ambient:{col:5328425,intensity:1.3},fresnelFactor:1.8,radiance:4},fog:{colA:16770462,colB:5940671,colC:16767672,near:.2,far:1,hazeHeight:64,hazeIntensity:.15},water:{base:3555135,body:4344914,highlight:12826258,underwater:8675400},clouds:{hasClouds:!0,highlight:15971155,lowlight:7294626,shelfHeight0:1600,shelfHeight1:2e3,skyScale0:4,skyScale1:8,mode:4},friction:{...q},audio:{ambiance:{src:wi,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}},overcast:{lights:{headlights:{on:!1,intensity:40},sun:{col:13613497,intensity:.5},ambient:{col:9079434,intensity:.9},fresnelFactor:.63,radiance:1.6},fog:{colA:11244423,colB:7431003,colC:5392706,near:-.2,far:1,hazeHeight:-140,hazeIntensity:.41},water:{base:855309,body:7168858,highlight:9996673,underwater:4600875},clouds:{hasClouds:!0,highlight:9607067,lowlight:5002847,shelfHeight0:500,shelfHeight1:800,skyScale0:14.5,skyScale1:35.5,mode:0},friction:{...q},audio:{ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}}},day:{clear:{lights:{headlights:{on:!1,intensity:10},sun:{col:16776677,intensity:3.4},ambient:{col:6256262,intensity:1.7},fresnelFactor:1.5,radiance:3},fog:{colA:11393279,colB:1735167,colC:8829182,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:2635587,body:5993365,highlight:10142974,underwater:5730446},clouds:{hasClouds:!0,highlight:16777215,lowlight:14404812,shelfHeight0:1600,shelfHeight1:2e3,skyScale0:5,skyScale1:24.5,mode:0},friction:{...q},audio:{ambiance:{src:wi,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}},overcast:{lights:{headlights:{on:!1,intensity:40},sun:{col:15463423,intensity:1.3},ambient:{col:8224125,intensity:1.3},fresnelFactor:.65,radiance:2},fog:{colA:13228270,colB:13358321,colC:8625098,near:.85,far:1,hazeHeight:0,hazeIntensity:0},water:{base:1315606,body:6644840,highlight:13486808,underwater:4212042},clouds:{hasClouds:!0,highlight:9213857,lowlight:7568770,shelfHeight0:1600,shelfHeight1:2e3,skyScale0:3,skyScale1:18.5,mode:0},friction:{...q},audio:{ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}}},evening:{clear:{lights:{headlights:{on:!1,intensity:40},sun:{col:16705495,intensity:.6},ambient:{col:4926225,intensity:1.2},fresnelFactor:1.26,radiance:4},fog:{colA:16751964,colB:6071233,colC:16749645,near:.2,far:1,hazeHeight:0,hazeIntensity:0},water:{base:2768198,body:6710886,highlight:13933940,underwater:8605729},clouds:{hasClouds:!0,highlight:15581074,lowlight:13873047,shelfHeight0:1e3,shelfHeight1:1200,skyScale0:30.5,skyScale1:12,mode:2},friction:{...q},audio:{ambiance:{src:wi,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}},overcast:{lights:{headlights:{on:!1,intensity:20},sun:{col:15983832,intensity:.4},ambient:{col:9667942,intensity:.8},fresnelFactor:.5,radiance:3},fog:{colA:11050905,colB:8420207,colC:6052956,near:-.1,far:1,hazeHeight:-120,hazeIntensity:.15},water:{base:1776152,body:5591630,highlight:9867405,underwater:3881011},clouds:{hasClouds:!0,highlight:7895160,lowlight:855309,shelfHeight0:500,shelfHeight1:600,skyScale0:7,skyScale1:19.5,mode:0},friction:{...q},audio:{ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}}},night:{clear:{lights:{headlights:{on:!0,intensity:250},sun:{col:16187134,intensity:.2},ambient:{col:2566725,intensity:.12},fresnelFactor:.25,radiance:1},fog:{colA:2105393,colB:0,colC:0,near:.8,far:1,hazeHeight:0,hazeIntensity:0},water:{base:1052689,body:657186,highlight:2368548,underwater:394758},clouds:{hasClouds:!1,highlight:0,lowlight:6381921,shelfHeight0:900,shelfHeight1:1100,skyScale0:6,skyScale1:15.5,mode:0},stars:{density:2,horizonOffset:0,horizonScale:4,horizonOpacity:0},friction:{...q},audio:{ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}},overcast:{lights:{headlights:{on:!0,intensity:300},sun:{col:15133426,intensity:.05},ambient:{col:15133426,intensity:.1},fresnelFactor:0,radiance:8},fog:{colA:855309,colB:1513239,colC:0,near:.72,far:1,hazeHeight:0,hazeIntensity:0},water:{base:0,body:2697513,highlight:2368548,underwater:0},clouds:{hasClouds:!0,highlight:0,lowlight:6710886,shelfHeight0:800,shelfHeight1:1e3,skyScale0:6,skyScale1:24.5,mode:0},friction:{...q},audio:{ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}}}}},Yl={grass:Es,bushes:vl,forest:wl,heather:dr,gravel:xl,detailNear:zs,detailFar:Hs,grassVariation:Ni,sand:Os,rock:yl,rockBump:Ei,imposterMap:Dl,imposterMapB:Ml,imposterNorm:Ll,imposterNormB:Rl,grassSprites:Ns,clouds:Ui,bridge:Hi,road:{base:Us,paintDashed:Ws,paintDashedLong:Bs,paintSolid:Vs,paintSolidLeft:Gs,paintSolidRight:js,paintMergeLeft:Xs,paintMergeRight:Zs,overlay:bl},roadSingle:{base:Sl,overlay:Al,stretch:2},walls:{barrier:Ys,barrierNorm:Oi,seaWall:qs,fence:kl,fenceNorm:zi,drystone:Tl},trees:[{d:Fl,n:Cl},{d:_l,n:Il}]},ql={road:6513248,clear:12316415},Ct={ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}},Fa={ambiance:{src:Pl,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}},Kl={common:{maps:Yl,colours:ql,foliage:{grassAlphaTest:.5,bushAlphaTest:.2,imposterAlphaTest:.6},ground:{grassColA:5214528,grassColB:9743443,peakColA:12042380,peakColB:12945246,fieldDiscolouration:1575948},effects:{shadowFactor:.8,treeDiscolouration:1.5},surfaces:{road:wt.Tarmac,offroad:wt.Gravel}},morning:{clear:{lights:{headlights:{on:!1,intensity:10},sun:{col:16764126,intensity:1},ambient:{col:5779826,intensity:.8},fresnelFactor:2,radiance:2.1},fog:{colA:14980781,colB:9746416,colC:7039851,near:-.2,far:1,hazeHeight:80,hazeIntensity:.25},water:{base:4074802,body:9461869,highlight:12219272,underwater:5730446},clouds:{hasClouds:!0,highlight:13539268,lowlight:10724259,shelfHeight0:1700,shelfHeight1:2100,skyScale0:6,skyScale1:24.5,mode:0},friction:{...q},audio:{...Fa}},overcast:{lights:{headlights:{on:!1,intensity:40},sun:{col:16449520,intensity:.3},ambient:{col:5714056,intensity:.6},fresnelFactor:1.32,radiance:2.1},fog:{colA:9143431,colB:6248797,colC:6249811,near:-.2,far:1,hazeHeight:-160,hazeIntensity:.11},water:{base:3026222,body:6249053,highlight:7895160,underwater:2959914},clouds:{hasClouds:!0,highlight:7039851,lowlight:7039851,shelfHeight0:1700,shelfHeight1:2100,skyScale0:6,skyScale1:24.5,mode:0},friction:{...q},audio:{...Ct}}},day:{clear:{lights:{headlights:{on:!1,intensity:10},sun:{col:16710892,intensity:4},ambient:{col:7241810,intensity:1.4},fresnelFactor:1.8,radiance:2},fog:{colA:12835822,colB:6202340,colC:11588850,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:2369837,body:6322826,highlight:9351122,underwater:5730446},clouds:{hasClouds:!0,highlight:16777215,lowlight:14411775,shelfHeight0:1900,shelfHeight1:2200,skyScale0:7,skyScale1:31.5,mode:0},friction:{...q},audio:{...Fa}},overcast:{lights:{headlights:{on:!1,intensity:10},sun:{col:14668735,intensity:1.8},ambient:{col:0,intensity:1.6},fresnelFactor:1,radiance:1},fog:{colA:16119285,colB:11382189,colC:11382189,near:0,far:1,hazeHeight:-140,hazeIntensity:.11},water:{base:3946809,body:7698554,highlight:14146526,underwater:3751751},clouds:{hasClouds:!0,highlight:15132390,lowlight:14408667,shelfHeight0:1900,shelfHeight1:2200,skyScale0:6,skyScale1:22.5,mode:0},friction:{...q},audio:{...Ct}}},evening:{clear:{lights:{headlights:{on:!0,intensity:100},sun:{col:7702435,intensity:.7},ambient:{col:4531986,intensity:1.2},fresnelFactor:.75,radiance:1},fog:{colA:14980455,colB:5331036,colC:7634566,near:.6,far:1,hazeHeight:100,hazeIntensity:.3},water:{base:3814705,body:9991517,highlight:13146244,underwater:6834743},clouds:{hasClouds:!0,highlight:14589555,lowlight:16677633,shelfHeight0:3e3,shelfHeight1:4500,skyScale0:11,skyScale1:24.5,mode:0},friction:{...q},audio:{...Ct}},overcast:{lights:{headlights:{on:!0,intensity:50},sun:{col:16769750,intensity:.25},ambient:{col:409414,intensity:.6},fresnelFactor:.6,radiance:1},fog:{colA:8878451,colB:8878451,colC:4733491,near:0,far:1,hazeHeight:-140,hazeIntensity:.4},water:{base:2763048,body:5788240,highlight:7826278,underwater:2368291},clouds:{hasClouds:!0,highlight:6710886,lowlight:4342338,shelfHeight0:3e3,shelfHeight1:4500,skyScale0:11,skyScale1:24.5,mode:0},friction:{...q},audio:{...Ct}}},night:{clear:{lights:{headlights:{on:!0,intensity:100},sun:{col:4088436,intensity:1},ambient:{col:5251591,intensity:1.5},fresnelFactor:.5,radiance:1},fog:{colA:8604453,colB:531510,colC:5783085,near:.8,far:1,hazeHeight:0,hazeIntensity:0},water:{base:1052689,body:2106413,highlight:4338734,underwater:394758},clouds:{hasClouds:!1,highlight:0,lowlight:6381921,shelfHeight0:900,shelfHeight1:1100,skyScale0:6,skyScale1:15.5,mode:0},stars:{density:1,horizonOffset:1,horizonScale:8,horizonOpacity:0},friction:{...q},audio:{...Ct}},overcast:{lights:{headlights:{on:!0,intensity:100},sun:{col:9737364,intensity:.2},ambient:{col:9737364,intensity:.3},fresnelFactor:.25,radiance:1},fog:{colA:2368548,colB:1184274,colC:0,near:-.2,far:1,hazeHeight:0,hazeIntensity:0},water:{base:855309,body:2500134,highlight:3026478,underwater:394758},clouds:{hasClouds:!0,highlight:8882055,lowlight:9737364,shelfHeight0:1200,shelfHeight1:1500,skyScale0:37.5,skyScale1:20.5,mode:0},friction:{...q},audio:{...Ct}}}},Ql=""+new URL("../assets/autumn_bushes.b82ca395.webp",import.meta.url).href,Jl=""+new URL("../assets/forest_autumn.55ca08bd.webp",import.meta.url).href,$l=""+new URL("../assets/autumn_heather.d890b430.webp",import.meta.url).href,eh=""+new URL("../assets/road_overlay_autumn.68f523cb.webp",import.meta.url).href,th=""+new URL("../assets/road_single_overlay_autumn.59ecdb8e.webp",import.meta.url).href,ih=""+new URL("../assets/autumn_imposters_0_d.4c4b38fd.webp",import.meta.url).href,sh=""+new URL("../assets/autumn_imposters_0_n.d10ccd46.webp",import.meta.url).href,ah=""+new URL("../assets/autumn_imposters_1_d.0160320a.webp",import.meta.url).href,rh=""+new URL("../assets/autumn_imposters_1_n.2a7e8cf6.webp",import.meta.url).href,oh=""+new URL("../assets/autumn_trees_0.2fe560b0.webp",import.meta.url).href,nh=""+new URL("../assets/autumn_trees_0_n.a664e3e1.webp",import.meta.url).href,lh=""+new URL("../assets/autumn_trees_1_m.2cd39e32.webp",import.meta.url).href,hh=""+new URL("../assets/autumn_trees_1_a.2aa926cb.webp",import.meta.url).href,dh={grass:Es,bushes:Ql,forest:Jl,heather:$l,gravel:gr,detailNear:zs,detailFar:Hs,grassVariation:Ni,sand:Os,rock:ur,rockBump:Ei,imposterMap:ih,imposterMapB:ah,imposterNorm:sh,imposterNormB:rh,grassSprites:Ns,clouds:Ui,bridge:Hi,road:{base:Us,paintDashed:Ws,paintDashedLong:Bs,paintSolid:Vs,paintSolidLeft:Gs,paintSolidRight:js,paintMergeLeft:Xs,paintMergeRight:Zs,overlay:eh},roadSingle:{base:cr,overlay:th,stretch:2},walls:{barrier:Ys,barrierNorm:Oi,seaWall:qs,fence:fr,fenceNorm:zi,drystone:pr},trees:[{d:oh,n:nh},{d:lh,n:hh}]},ch={road:6513248,clear:12316415},At={ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}},gh={ambiance:{src:wi,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}},uh={common:{maps:dh,colours:ch,foliage:{grassAlphaTest:.5,bushAlphaTest:.2,imposterAlphaTest:.6},ground:{grassColA:4881741,grassColB:12496761,peakColA:14925472,peakColB:10649893,fieldDiscolouration:2301205},effects:{shadowFactor:.8,treeDiscolouration:1.2},surfaces:{road:wt.Tarmac,offroad:wt.Gravel}},morning:{clear:{lights:{headlights:{on:!1,intensity:20},sun:{col:15464447,intensity:1.2},ambient:{col:467510,intensity:1},fresnelFactor:1.5,radiance:2},fog:{colA:14868181,colB:9163518,colC:12773631,near:0,far:1,hazeHeight:80,hazeIntensity:.5},water:{base:3159350,body:5469055,highlight:12377308,underwater:5730446},clouds:{hasClouds:!1,highlight:14132156,lowlight:12546950,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:10,skyScale1:13,mode:5},friction:{...q},audio:{...At}},overcast:{lights:{headlights:{on:!0,intensity:90},sun:{col:11835314,intensity:1.3},ambient:{col:1312546,intensity:1.9},fresnelFactor:1,radiance:1},fog:{colA:10651308,colB:6051673,colC:8219296,near:0,far:1,hazeHeight:-60,hazeIntensity:.1},water:{base:1907484,body:6051673,highlight:10060194,underwater:6051673},clouds:{hasClouds:!0,highlight:9733259,lowlight:8882055,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:10,skyScale1:13,mode:0},friction:{...q},audio:{...At}}},day:{clear:{lights:{headlights:{on:!1,intensity:40},sun:{col:16776944,intensity:3},ambient:{col:994637,intensity:1},fresnelFactor:1.6,radiance:1.1},fog:{colA:10274024,colB:2651589,colC:8366034,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:1447960,body:5466495,highlight:10864353,underwater:5730446},clouds:{hasClouds:!0,highlight:16777215,lowlight:16777215,shelfHeight0:1600,shelfHeight1:1300,skyScale0:2,skyScale1:42,mode:0},friction:{...q},audio:{...gh}},overcast:{lights:{headlights:{on:!1,intensity:40},sun:{col:16775152,intensity:1.6},ambient:{col:866664,intensity:1},fresnelFactor:.5,radiance:.5},fog:{colA:11579568,colB:3552822,colC:6184542,near:0,far:1,hazeHeight:-120,hazeIntensity:.4},water:{base:2697513,body:6710886,highlight:11053224,underwater:2368548},clouds:{hasClouds:!0,highlight:13619151,lowlight:8224125,shelfHeight0:1600,shelfHeight1:1300,skyScale0:3,skyScale1:23.5,mode:0},friction:{...q},audio:{...At}}},evening:{clear:{lights:{headlights:{on:!1,intensity:80},sun:{col:11186363,intensity:1.4},ambient:{col:0,intensity:2},fresnelFactor:1.25,radiance:1.5},fog:{colA:15185783,colB:9017254,colC:7234651,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:2106151,body:5986898,highlight:13348228,underwater:4215400},clouds:{hasClouds:!0,highlight:7106933,lowlight:6841956,shelfHeight0:1100,shelfHeight1:1300,skyScale0:4,skyScale1:16.5,mode:0},friction:{...q},audio:{...At}},overcast:{lights:{headlights:{on:!0,intensity:80},sun:{col:9272992,intensity:1},ambient:{col:3351113,intensity:2},fresnelFactor:1,radiance:.1},fog:{colA:9008547,colB:4797286,colC:3877457,near:0,far:1,hazeHeight:-140,hazeIntensity:.25},water:{base:1973282,body:5787237,highlight:8811168,underwater:2431793},clouds:{hasClouds:!0,highlight:3813955,lowlight:4788371,shelfHeight0:1600,shelfHeight1:1300,skyScale0:6,skyScale1:42,mode:0},friction:{...q},audio:{...At}}},night:{clear:{lights:{headlights:{on:!0,intensity:160},sun:{col:4541022,intensity:.4},ambient:{col:5984360,intensity:.5},fresnelFactor:0,radiance:0},fog:{colA:2564401,colB:525833,colC:2564401,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:0,body:2697003,highlight:3289142,underwater:2697003},clouds:{hasClouds:!0,highlight:0,lowlight:0,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:0,skyScale1:11,mode:0},stars:{density:2,horizonOffset:0,horizonScale:4,horizonOpacity:0},friction:{...q},audio:{...At}},overcast:{lights:{headlights:{on:!0,intensity:190},sun:{col:4541022,intensity:.8},ambient:{col:4340299,intensity:.8},fresnelFactor:0,radiance:0},fog:{colA:1381139,colB:2630949,colC:2564401,near:0,far:1,hazeHeight:-60,hazeIntensity:.2},water:{base:0,body:2959914,highlight:2565413,underwater:0},clouds:{hasClouds:!0,highlight:5855577,lowlight:5261641,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:3,skyScale1:21.5,mode:0},friction:{...q},audio:{...At}}}},Ca=""+new URL("../assets/winter_grass.2126ead2.webp",import.meta.url).href,fh=""+new URL("../assets/winter_grasses.fbb53d0d.webp",import.meta.url).href,ph=""+new URL("../assets/winter_bushes.8e9f3165.webp",import.meta.url).href,mh=""+new URL("../assets/forest_winter.0710a850.webp",import.meta.url).href,vh=""+new URL("../assets/winter_rock.674a5de1.webp",import.meta.url).href,_a=""+new URL("../assets/winter_gravel.03b9e4e9.webp",import.meta.url).href,wh=""+new URL("../assets/winter_heather.b9aeb76f.webp",import.meta.url).href,xh=""+new URL("../assets/ground_detail_far_winter.003963d8.webp",import.meta.url).href,yh=""+new URL("../assets/winter_road.e19b36b8.webp",import.meta.url).href,Sh=""+new URL("../assets/winter_road_single.7e3852c1.webp",import.meta.url).href,bh=""+new URL("../assets/winter_imposters_0_d.ce1a9b7d.webp",import.meta.url).href,Ah=""+new URL("../assets/winter_imposters_0_n.8293f6b6.webp",import.meta.url).href,Dh=""+new URL("../assets/winter_imposters_1_d.2882c5c9.webp",import.meta.url).href,Lh=""+new URL("../assets/autumn_imposters_1_n.2a7e8cf6.webp",import.meta.url).href,Mh=""+new URL("../assets/winter_trees_0.99189e5d.webp",import.meta.url).href,Rh=""+new URL("../assets/winter_trees_0_n.24c5f705.webp",import.meta.url).href,Fh=""+new URL("../assets/winter_trees_1_m.7ee3e863.webp",import.meta.url).href,Ch=""+new URL("../assets/winter_trees_1_a.142fe383.webp",import.meta.url).href,_h=""+new URL("../assets/winter_wall_barrier.2f3faaf6.webp",import.meta.url).href,Ih=""+new URL("../assets/winter_wall_concrete.edcd548c.webp",import.meta.url).href,kh=""+new URL("../assets/winter_wall_barrier_wood.058b9fbc.webp",import.meta.url).href,Th=""+new URL("../assets/winter_wall_drystone.ef024453.webp",import.meta.url).href,Ph={grass:Ca,bushes:ph,forest:mh,heather:wh,gravel:_a,detailNear:Ca,detailFar:xh,grassVariation:Ni,sand:_a,rock:vh,rockBump:Ei,imposterMap:bh,imposterMapB:Dh,imposterNorm:Ah,imposterNormB:Lh,grassSprites:fh,clouds:Ui,bridge:Hi,road:{base:yh},roadSingle:{base:Sh},walls:{barrier:_h,barrierNorm:Oi,seaWall:Ih,fence:kh,fenceNorm:zi,drystone:Th},trees:[{d:Mh,n:Rh},{d:Fh,n:Ch}]},Eh={road:9802899,clear:12316415},ut={road:.85,grass:.5,gravel:.6},ft={ambiance:{src:vt,loopStart:.1,loopEnd:.1},wind:{src:Le,loopStart:.07,loopEnd:.07}},Nh={common:{maps:Ph,colours:Eh,foliage:{grassAlphaTest:.2,bushAlphaTest:.3,imposterAlphaTest:.5},ground:{grassColA:16777215,grassColB:14409185,peakColA:14409185,peakColB:12172742,fieldDiscolouration:6381921},effects:{frozenWater:!0,shadowFactor:.75,treeDiscolouration:.2,hasSnow:!0},surfaces:{road:wt.Ice,offroad:wt.Gravel}},morning:{clear:{lights:{headlights:{on:!1,intensity:20},sun:{col:8295876,intensity:1.9},ambient:{col:4803147,intensity:1.9},fresnelFactor:1.25,radiance:1.08},fog:{colA:16634011,colB:5666463,colC:8882839,near:0,far:1,hazeHeight:0,hazeIntensity:0},water:{base:4011839,body:12359828,highlight:12692106,underwater:5730446},clouds:{hasClouds:!0,highlight:16742190,lowlight:11024058,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:10,skyScale1:15,mode:0},friction:{...ut},audio:{...ft}},overcast:{lights:{headlights:{on:!0,intensity:40},sun:{col:2718601,intensity:.5},ambient:{col:5073519,intensity:.8},fresnelFactor:1,radiance:1.93},fog:{colA:879229,colB:541519,colC:879229,near:0,far:.71,hazeHeight:240,hazeIntensity:.66},water:{base:1185303,body:1913141,highlight:4487811,underwater:13750737},clouds:{hasClouds:!0,highlight:5086636,lowlight:4563637,shelfHeight0:1800,shelfHeight1:2200,skyScale0:8,skyScale1:26.5,mode:0},snow:{density:.5,col:3692380,speed:1.75},friction:{...ut},audio:{...ft}}},day:{clear:{lights:{headlights:{on:!1,intensity:10},sun:{col:14479358,intensity:1.5},ambient:{col:10656918,intensity:1.5},fresnelFactor:3,radiance:1},fog:{colA:16186366,colB:3514851,colC:12763842,near:0,far:1,hazeHeight:100,hazeIntensity:.3},water:{base:2303012,body:8755613,highlight:10860741,underwater:7039851},clouds:{hasClouds:!0,highlight:16777215,lowlight:14535884,shelfHeight0:1e3,shelfHeight1:1100,skyScale0:10,skyScale1:5,mode:4},snow:{density:0,col:16777215,speed:1.8},friction:{...ut},audio:{...ft}},overcast:{lights:{headlights:{on:!1,intensity:50},sun:{col:12699622,intensity:1.2},ambient:{col:8095379,intensity:1},fresnelFactor:.5,radiance:2},fog:{colA:12567775,colB:8948901,colC:12567775,near:-.2,far:.8,hazeHeight:120,hazeIntensity:.42},water:{base:789517,body:1973791,highlight:8158595,underwater:12567775},clouds:{hasClouds:!0,highlight:11053491,lowlight:12764108,shelfHeight0:1e3,shelfHeight1:1200,skyScale0:12,skyScale1:24.5,mode:0},snow:{density:1,col:11646409,speed:1.75},friction:{...ut},audio:{...ft}}},evening:{clear:{lights:{headlights:{on:!0,intensity:80},sun:{col:8296900,intensity:.7},ambient:{col:6118257,intensity:.5},fresnelFactor:.75,radiance:0},fog:{colA:11561352,colB:13680046,colC:9371698,near:-.2,far:1,hazeHeight:80,hazeIntensity:0},water:{base:2039583,body:5919574,highlight:10840443,underwater:5730446},clouds:{hasClouds:!1,highlight:11037586,lowlight:7416466,shelfHeight0:1500,shelfHeight1:1400,skyScale0:16,skyScale1:36,mode:5},friction:{...ut},audio:{...ft}},overcast:{lights:{headlights:{on:!0,intensity:50},sun:{col:10724259,intensity:.5},ambient:{col:7237230,intensity:.7},fresnelFactor:1,radiance:2.5},fog:{colA:7634049,colB:4079681,colC:8224125,near:0,far:1,hazeHeight:-100,hazeIntensity:.73},water:{base:2433571,body:7896189,highlight:8424078,underwater:5730446},clouds:{hasClouds:!0,highlight:7039851,lowlight:16777215,shelfHeight0:1800,shelfHeight1:2200,skyScale0:4,skyScale1:37.5,mode:0},snow:{density:.5,col:7895160,speed:1.8},friction:{...ut},audio:{...ft}}},night:{clear:{lights:{headlights:{on:!0,intensity:70},sun:{col:16777215,intensity:.04},ambient:{col:16777215,intensity:.05},fresnelFactor:.26,radiance:4},fog:{colA:1779767,colB:264208,colC:1779767,near:.9,far:1,hazeHeight:0,hazeIntensity:0},water:{base:0,body:2239285,highlight:2699064,underwater:1776669},clouds:{hasClouds:!1,highlight:1907739,lowlight:1907739,shelfHeight0:1e3,shelfHeight1:500,skyScale0:88,skyScale1:92,mode:0},stars:{density:2,horizonOffset:0,horizonScale:2,horizonOpacity:0},friction:{...ut},audio:{...ft}},overcast:{lights:{headlights:{on:!0,intensity:70},sun:{col:14083839,intensity:.06},ambient:{col:16777215,intensity:.05},fresnelFactor:.26,radiance:4},fog:{colA:1907739,colB:6052956,colC:1907739,near:-.2,far:1,hazeHeight:-60,hazeIntensity:.5},water:{base:0,body:2368547,highlight:2565670,underwater:1907739},clouds:{hasClouds:!0,highlight:1907739,lowlight:1907739,shelfHeight0:1e3,shelfHeight1:1200,skyScale0:10,skyScale1:36.5,mode:0},snow:{density:1,col:4210752,speed:2},friction:{...ut},audio:{...ft}}}},Kt=[3.2,1.8,3.2,4],Ia=["spring","summer","autumn","winter"],Kg=["morning","day","evening","night"],Qg=["clear","overcast"],Ot={styleMeta:{presets:["todo"],season:{key:"season",readable:"SEASON",type:M.Selection,default:1,options:[{key:"spring",readable:"Spring",icon:"/img/ico_scene_spring.svg"},{key:"summer",readable:"Summer",icon:"/img/ico_scene_summer.svg"},{key:"autumn",readable:"Autumn",icon:"/img/ico_scene_autumn.svg"},{key:"winter",readable:"Winter",icon:"/img/ico_scene_winter.svg"}]},time:{key:"time",readable:"TIME",type:M.Selection,default:1,options:[{key:"morning",readable:"Morning",icon:"/img/ico_time_morning.svg"},{key:"day",readable:"Day",icon:"/img/ico_time_day.svg"},{key:"evening",readable:"Evening",icon:"/img/ico_time_evening.svg"},{key:"night",readable:"Night",icon:"/img/ico_time_night.svg"}]},weather:{key:"weather",readable:"WEATHER",type:M.Selection,default:0,options:[{key:"clear",readable:"Clear",icon:"/img/ico_weather_clear.svg"},{key:"overcast",readable:"Overcast",icon:"/img/ico_weather_overcast.svg"}]}},style:{spring:Kl,summer:Zl,autumn:uh,winter:Nh},roadStyle:[{midline:{isStraight:!0,smoothWindow:9,maxGrad:.2,genRadius:100,genMinRadius:100,minStartElev:10,maxStartElev:1e3,curvatureHeightFactor:50,minFineSegs:4,solidLineThreshold:.1,solidLineCrestThreshold:-.02,markingsMargin:12},heightmap:{scale:80,offset:90,layerResolutions:[3,21,17,31],squared:!0,depthHeightFactor:.7,temper:!0,temperBase:50,temperBelow:400,temperMin:0,spiralise:!1,tileScaleRandom:.3},treemap:{scale:3,offset:1.7,layerResolutions:[21,9,31],squared:!0,depthHeightFactor:1.2,temper:!1,tileScaleRandom:.3},road:{width:Kt[Xt.NARROW]}},{midline:{isStraight:!1,smoothWindow:9,maxGrad:.16,feelDist:30,smoothFactor:.5,maxTurnDelta:.1,minFineSegs:3,solidLineThreshold:.08,solidLineCrestThreshold:-.3,markingsMargin:8},heightmap:{scale:110,offset:110,layerResolutions:[3,9,17],squared:!0,depthHeightFactor:.8,temper:!0,temperBase:50,temperBelow:400,temperMin:.2,tileScaleRandom:.35},treemap:{scale:.6,offset:2.2,layerResolutions:[3,13,29],squared:!1,depthHeightFactor:2.2,temper:!1,tileScaleRandom:.35},road:{width:Kt[Xt.WIDE]}},{midline:{isStraight:!1,smoothWindow:7,maxGrad:.14,feelDist:10,smoothFactor:.7,maxTurnDelta:.25,minFineSegs:2,solidLineThreshold:.08,solidLineCrestThreshold:-.5,markingsMargin:6},heightmap:{scale:15,offset:120,layerResolutions:[19,29,39,3,5],squared:!0,depthHeightFactor:2,temper:!0,temperBase:50,temperBelow:800,temperMin:.25,tileScaleRandom:.5,scale:75,offset:105,layerResolutions:[3,11,5,27],squared:!0,depthHeightFactor:1,temper:!0,temperBase:50,temperBelow:250,temperMin:.7,tileScaleRandom:.5},treemap:{scale:.5,offset:3,layerResolutions:[19,29,39,3,5,4,23,9,39],squared:!0,depthHeightFactor:1.5,temper:!1,tileScaleRandom:1,scale:.5,offset:2.6,layerResolutions:[3,11,5,17,29],squared:!0,depthHeightFactor:2,temper:!1,tileScaleRandom:.5},road:{width:Kt[Xt.REGULAR]}},{midline:{isStraight:!1,smoothWindow:7,maxGrad:.12,roadSink:.4,smoothFactor:.75,maxTurnDelta:.2,solidLineThreshold:.18,solidLineCrestThreshold:-.5,markingsMargin:5},heightmap:{scale:60,offset:100,layerResolutions:[3,9,13,27,31],squared:!0,depthHeightFactor:1.25,temper:!0,temperBase:50,temperBelow:500,temperMin:.5,tileScaleRandom:.25},treemap:{scale:.75,offset:2.75,layerResolutions:[3,9,11,29],squared:!1,depthHeightFactor:1.8,temper:!1,tileScaleRandom:.25},road:{width:Kt[Xt.NARROW]}},{midline:{isStraight:!0,smoothWindow:7,maxGrad:.15,roadSink:.4,smoothFactor:.9,maxTurnDelta:.4,maxStartElev:1e3},heightmap:{scale:0,offset:150,layerResolutions:[2,3,5],squared:!0,depthHeightFactor:1.1,temper:!0,temperBase:50,temperBelow:250,temperMin:.75,tileScaleRandom:.25},treemap:{scale:0,offset:2.75,layerResolutions:[2,7,17,29],squared:!1,depthHeightFactor:1.8,temper:!1,tileScaleRandom:.25},road:{width:20}}],treemap:{},graphics:{viewDistance:[{tileSize:240,roadNodes:20,lod0Horizon:50,lod1Horizon:13,imposterDissolveStart:32,objectDespawnHorizon:5,bridgeLookahead:50,cloudAltitude:300,fieldMapScale:700,midlineIndexMargin:140,midlineFineHorizon:200,maxWallLength:20,heightmapMaxCached:12,imposterInstanceSize:400,treeInstanceSize:400},{tileSize:480,roadNodes:25,lod0Horizon:80,lod1Horizon:16,imposterDissolveStart:48,objectDespawnHorizon:10,bridgeLookahead:90,cloudAltitude:300,fieldMapScale:800,midlineIndexMargin:160,midlineFineHorizon:300,maxWallLength:25,heightmapMaxCached:16,imposterInstanceSize:1600,treeInstanceSize:450},{tileSize:840,roadNodes:30,lod0Horizon:100,lod1Horizon:19,imposterDissolveStart:64,objectDespawnHorizon:15,bridgeLookahead:160,cloudAltitude:400,fieldMapScale:1e3,midlineIndexMargin:180,midlineFineHorizon:400,maxWallLength:30,heightmapMaxCached:20,imposterInstanceSize:4e3,treeInstanceSize:475},{tileSize:1500,roadNodes:35,lod0Horizon:120,lod1Horizon:22,imposterDissolveStart:96,objectDespawnHorizon:15,bridgeLookahead:200,cloudAltitude:500,fieldMapScale:1e3,midlineIndexMargin:200,midlineFineHorizon:500,maxWallLength:30,heightmapMaxCached:28,imposterInstanceSize:7500,treeInstanceSize:500},{tileSize:2e3,roadNodes:40,lod0Horizon:140,lod1Horizon:25,imposterDissolveStart:128,objectDespawnHorizon:15,bridgeLookahead:300,cloudAltitude:600,fieldMapScale:1e3,midlineIndexMargin:200,midlineFineHorizon:600,maxWallLength:30,heightmapMaxCached:40,imposterInstanceSize:16e3,treeInstanceSize:525}],detail:[{shadowRes:256,cellRes:10,sea:{res:.2,depth:!1,waves:!1},trees:{has3D:!1,typeCount:2},bridges:{genArches:!1,segments:4},grass:{margin:0,density:0},fields:{render:!1,treeDensity:0,col:!1,boundary:!1}},{shadowRes:512,cellRes:16,sea:{res:.3,depth:!1,waves:!0},trees:{has3D:!0,typeCount:2},bridges:{genArches:!0,segments:4},grass:{margin:16,density:.5},fields:{render:!0,treeDensity:.7,col:!1,boundary:!1}},{shadowRes:1024,cellRes:20,sea:{res:.4,depth:!0,waves:!0},trees:{has3D:!0,typeCount:2},bridges:{genArches:!0,segments:8},grass:{margin:20,density:.65},fields:{render:!0,treeDensity:1,col:!0,boundary:!1}},{shadowRes:2048,cellRes:20,sea:{res:.5,depth:!0,waves:!0},trees:{has3D:!0,typeCount:2},bridges:{genArches:!0,segments:8},grass:{margin:24,density:.75},fields:{render:!0,treeDensity:1,col:!0,boundary:!1}},{shadowRes:2048,cellRes:20,sea:{res:.5,depth:!0,waves:!0},trees:{has3D:!0,typeCount:2},bridges:{genArches:!0,segments:8},grass:{margin:28,density:.85},fields:{render:!0,treeDensity:1,col:!0,boundary:!0}}]}},Oh=`
#ifdef USE_FOG

	varying float vFogDepth;
    varying vec3 vFogPos;
	varying float vFogBlend;
	varying float vHaze;

    #ifdef FOG_EXP2
		uniform float fogDensity;
    #endif

	uniform float fogNear;
	uniform float fogFar;

    uniform float hazeHeight;
    uniform float hazeIntensity;

float noise(vec2 p, float freq ){
	float unit = 1024./freq;
	vec2 ij = floor(p/unit);
	vec2 xy = mod(p,unit)/unit;
	//xy = 3.*xy*xy-2.*xy*xy*xy;
	xy = .5*(1.-cos(PI*xy));
	float a = rand((ij+vec2(0.,0.)));
	float b = rand((ij+vec2(1.,0.)));
	float c = rand((ij+vec2(0.,1.)));
	float d = rand((ij+vec2(1.,1.)));
	float x1 = mix(a, b, xy.x);
	float x2 = mix(c, d, xy.x);
	return mix(x1, x2, xy.y);
}

float pNoise(vec2 p, int res){
	float persistance = .5;
	float n = 0.;
	float normK = 0.;
	float f = 4.;
	float amp = 1.;
	int iCount = 0;
	for (int i = 0; i<50; i++){
		n+=amp*noise(p, f);
		f*=2.;
		normK+=amp;
		amp*=persistance;
		if (iCount == res) break;
		iCount++;
	}
	float nf = n/normK;
	return nf*nf*nf*nf;
}


#endif
`,zh=`
#ifdef USE_FOG

    vFogPos = (modelMatrix * vec4(position, 1.0)).xyz;
    #ifdef USE_INSTANCING
        vFogPos = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;
    #endif


	//// FOG DEPTH

	// FLAT - can I do this if cheap?
	// float fogDepth = -mvPosition.z;

	// CYLINDRICAL
	// If cylindrical, have to pass in camera position to everything using fog. Do this in a module patch?
	float fogDepth = distance(vFogPos, cameraPosition);

	vHaze = fogDepth / fogFar;// * 0.5;
	// vHaze *= vHaze;
	vHaze *= 1.0 + min(0.0, hazeIntensity);	

	#ifdef FOG_EXP2
		vFogDepth = max(0.0, (fogDepth - fogNear) * (fogFar / (fogFar - fogNear)));
		vFogDepth = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else

		vFogDepth = smoothstep( fogNear, fogFar, fogDepth );
	#endif

	//// NOISE VARIATION
	float fogHeight = vFogPos.y;
	#ifdef FOG_EXP2
	    if(fogDepth < 1000.0) {
			fogHeight += pNoise(vFogPos.xz*2.0, 3) * hazeHeight * (fogDepth / 1000.0);
		} else {
			fogHeight += pNoise(vFogPos.xz*2.0, 3) * hazeHeight;
		}
	#endif

    //// HAZE
    if(hazeHeight > 0.0 && fogHeight < hazeHeight) {

		float haze = (1.0 - (fogHeight / hazeHeight)) * hazeIntensity;

		if(fogDepth < 50.0) {
			float fff = 1.0 - (fogDepth / 50.0);
			haze *= 1.0 - fff*fff;
		}

		if(haze < 0.0) {
			haze = 0.0;
		}

		vFogDepth += haze;

    } else if(hazeHeight < 0.0 && fogHeight > -hazeHeight) {

		float haze = min(1.0, (fogHeight / -hazeHeight) - 1.0) * hazeIntensity;

		if(fogDepth < 50.0) {
			float fff = 1.0 - (fogDepth / 50.0);
			haze *= 1.0 - fff*fff;
		}

		vFogDepth += haze;
    }


	float fogAvg = (fogFar + fogNear) / 2.0;
	vFogBlend = 1.0;
	if(fogAvg < 500.0) {
		if(fogAvg <  50.0) {
			vFogBlend = 0.0;
		} else {
			vFogBlend = (fogAvg-50.0) / 450.0;
		}
	}

	if(hazeHeight < 0.0) {
	    vFogBlend *= (1.0 - hazeIntensity);
	}

	//// LIMIT
	vFogDepth = min(1.0, vFogDepth);

#endif
`,Hh=`
#ifdef USE_FOG

	uniform vec3 fogColorA;
    uniform vec3 fogColorB;
	uniform vec3 fogColorC;
	varying float vFogDepth;
    varying vec3 vFogPos;
	varying float vFogBlend;
	varying float vHaze;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else


	#endif

	uniform float fogNear;
	uniform float fogFar;

    uniform float hazeHeight;
    uniform float hazeIntensity;

#endif
`,Uh=`
#ifdef USE_FOG

	// Cylindrical
	//float fogDepth = distance(vFogPos, cameraPosition);

	float fogBlend = max(((vFogPos.y - cameraPosition.y) * 2.0) / distance(vFogPos, cameraPosition), 0.0) * vFogBlend;

	//// DESATURATION EFFECT
	gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColorC, vHaze);

	gl_FragColor.rgb = mix( gl_FragColor.rgb, mix(fogColorA, fogColorB, fogBlend), vFogDepth );

#endif
`,Wh=`
    uniform float time;
    uniform vec3 camPos;
    uniform float shelfHeight0;
    uniform float shelfHeight1;
    uniform float skyScale0;
    uniform float skyScale1;
    uniform float altitude;

    varying vec4 wPos;
    varying vec2 vUv;
    varying vec2 vUUv;
    varying vec2 vUUUv;
    varying vec2 vUUUUv;

    varying float dist;

`,Bh=`
    wPos = modelMatrix * vec4( position, 1.0 );

    // Distance (height) from camera to virtual plane
    // Big hmm here, these values may intersect with road on rare occasions, could min them
    float h0 = shelfHeight0 - camPos.y;

    // Distance from camera to image plane
    float h1 = shelfHeight1 - camPos.y;

    vUv = uv;

    // First shelf...
    vUUv.x = wPos.x + time;
    vUUv.y = wPos.z + time;
    vUUv /= skyScale0 * altitude;

    float scale1 = skyScale1 * altitude;
    float lowerScale = scale1 * h1 / h0;
    float motionScale = (h1 - h0) / h0;

    // Second shelf
    vUUUv.x = ((wPos.x + camPos.x * motionScale ) / lowerScale) + time / scale1;
    vUUUv.y = ((wPos.z + camPos.z * motionScale ) / lowerScale) + time / scale1;


    // Offset copy of second shelf used for shading?
    vUUUUv.x = vUUUv.x + 0.001;
    vUUUUv.y = vUUUv.y - 0.001;


    //// EXPERIMENT
    // float h2 = ((shelfHeight0 + shelfHeight1) / 2.0) - camPos.y;
    // float scale2 = ((skyScale0 + skyScale1) / 2.0) * altitude;
    // float midScale = scale2 * h2 / h0;
    // float motionScale2 = (h2 - h0) / h0;
    // vUUUUv.x = ((wPos.x + camPos.x * motionScale2 ) / midScale);// + (time) / scale1;
    // vUUUUv.y = ((wPos.z + camPos.z * motionScale2 ) / midScale);// + (time) / scale1;


    // Mid-point experimentation
    // vUUUUv.x = (vUUUv.x + vUUv.x) / 2.0;
    // vUUUUv.y = (vUUUv.y + vUUv.y) / 2.0);


    // Use UVs to  look up  distance from camera...
    float vX = (uv.x - 0.5) * 2.0;
    float vY = (uv.y - 0.5) * 2.0;
    dist = max(0.0, 1.0 - sqrt((vX * vX) + (vY * vY)));
`,Vh=`

    transformed.z += (1.0 - dist)*(1.0 - dist) * altitude;

    vec4 mvPosition = vec4( transformed, 1.0 );

    #ifdef USE_BATCHING

        mvPosition = batchingMatrix * mvPosition;

    #endif

    #ifdef USE_INSTANCING

        mvPosition = instanceMatrix * mvPosition;

    #endif

    mvPosition = modelViewMatrix * mvPosition;

    gl_Position = projectionMatrix * mvPosition;
`,Gh=`
#ifdef USE_FOG

	varying float vFogDepth;
    varying float vFogBlend;
    varying vec3 vFogPos;
    uniform float fogFar;
    varying float vHaze;

    #ifdef FOG_EXP2
        uniform float fogDensity;
    #endif

    uniform float fogNear;
    uniform float hazeHeight;
    uniform float hazeIntensity;

#endif
`,jh=`
    #ifdef USE_FOG

        vFogDepth = fogFar;

        vFogPos = (modelMatrix * vec4(transformed, 1.0)).xyz;

        vHaze = 0.0;

        vFogBlend = 1.0;
        float fogAvg = (fogFar + fogNear) / 2.0;
        if(fogAvg < 500.0) {
            if(fogAvg <  50.0) {
                vFogBlend = 0.0;
            } else {
                vFogBlend = (fogAvg-50.0) / 450.0;
            }
        }
        if(hazeHeight < 0.0) {
            vFogBlend *= (1.0 - hazeIntensity);
        }

        #ifdef FOG_EXP2
            vFogDepth = max(0.0, (vFogDepth - fogNear) * (fogFar / (fogFar - fogNear)));
        #endif

        #ifdef FOG_EXP2

            vFogDepth = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

        #else

            vFogDepth = smoothstep( fogNear, fogFar, vFogDepth );

        #endif

    #endif
`,Xh=`
    uniform vec3 highlight;
    uniform vec3 lowlight;
    uniform float mode;

    varying vec2 vUv;
    varying vec2 vUUv;
    varying vec2 vUUUv;
    varying vec2 vUUUUv;
    varying float dist;

    highp float random(vec2 coords) {
        return (fract(sin(dot(coords.xy, vec2(12.9898,78.233))) * 43758.5453) * 0.2) - 0.1;
    }

    float remap(float value, float min1, float max1, float min2, float max2) {
        return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
    }
`,Zh=`

    vec4 c1 = texture2D(map, vUUv);
    vec4 c2 = texture2D(map, vUUUv);

    vec4 cloudCol = c1;

    //////////////////////////// BLEND MODES ///////////////////////////

    //// MAX

    // vec4 cloudCol = max(c1, c2);

    //// MIN

    // vec4 cloudCol = min(c1, c2);

    //// MULTIPLY

    // vec4 cloudCol = c1 * c2;

    /// ADD

    // vec4 cloudCol = c1 + c2;

    //// AVERAGE

    // vec4 cloudCol = (c1 + c2) / 2.0;

    //// SCREEN

    // vec4 ic1 = vec4(1.0) - c1;
    // vec4 ic2 = vec4(1.0) - c2;
    // cloudCol = vec4(1.0) - (ic1 * ic2);

    // gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * dist * (1.0-fogDepth));

    ///////////////////// ITERATIONS /////////////////////////

    if(mode == 0.0) {

        vec4 c3 = texture2D(map, vUUUUv);

        // Remapping makes them a little sharper
        // c1.a = remap(c1.a, 0.0, 0.9, 0.0, 1.0);
        // c1.a = min(1.0, max(c1.a, 0.0));
        // c1.a = sqrt(c1.a);
        // c2.a = remap(c2.a, 0.0, 0.9, 0.0, 1.0);
        // c2.a = min(1.0, max(c2.a, 0.0));
        // c2.a = sqrt(c2.a);

        // Testing density

        // Density works like this kind of - might need to transition lowlight into highlighy as density lowers though
        // Also should use this to affect the blend between fog/cloud colour. At -1 density, should be full cloud.
        // float density = -0.5;

        // if(density > 0.0) {
        //     c1.a = remap(c1.a, density, 1.0, 0.0, 1.0);
        //     c1.a = min(1.0, max(c1.a, 0.0));

        //     c2.a = remap(c2.a, density, 1.0, 0.0, 1.0);
        //     c2.a = min(1.0, max(c2.a, 0.0));

        //     c3.a = remap(c3.a, density, 1.0, 0.0, 1.0);
        //     c3.a = min(1.0, max(c3.a, 0.0));
        // } else {
        //     c1.a = remap(c1.a, 0.0, 1.0, -density, 1.0);
        //     c1.a = min(1.0, max(c1.a, 0.0));

        //     c2.a = remap(c2.a, 0.0, 1.0, -density, 1.0);
        //     c2.a = min(1.0, max(c2.a, 0.0));

        //     c3.a = remap(c3.a, 0.0, 1.0, -density, 1.0);
        //     c3.a = min(1.0, max(c3.a, 0.0));
        // }


        float ic1 = 1.0 - c1.a;
        float ic2 = 1.0 - c2.a;
        float ic = 1.0 - ic1 * ic2;

        // ic *= c1.a * c3.a;// * c2.a;
        ic *= c3.a;

        cloudCol = vec4(lowlight, ic);

        cloudCol.rgb = mix(cloudCol.rgb, highlight, c3.a * ic);

        gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * min(1.0,fogBlend)*dist);

    } else if(mode == 1.0)  {

        vec4 c3 = texture2D(map, vUUUUv);

        cloudCol.rgb = lowlight;

        // Screen alpha
        cloudCol.a = 1.0 - (1.0 - c1.a) * (1.0 - c2.a);

        cloudCol.rgb = mix(lowlight, highlight,  c1.a * cloudCol.a * c3.a);

        gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * dist * dist);

    } else if(mode == 2.0) {
        vec4 c3 = texture2D(map, vUUUUv);

        // Two-tone

        c1.a = remap(c1.a, 0.0, 1.0, 0.0, 1.0);
        c2.a = remap(c2.a, 0.0, 1.0, 0.25, 1.0);
        c3.a = remap(c3.a, 0.0, 1.0, 0.0, 0.5);

        c2.a *= c1.a;
        c3.a *= c1.a;

        cloudCol.rgb = lowlight;

        // Screen blend the initial alpha
        float ic1 = 1.0 - c1.a;
        float ic2 = 1.0 - c2.a;
        cloudCol.a = 1.0 - (ic1 * ic2);

        cloudCol.rgb = mix(cloudCol.rgb, highlight*1.5, c3.a * (dist * 2.0)); // More pink above


        gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * min(1.0,fogBlend)*dist);

    } else if(mode == 3.0) {

        vec4 c3 = texture2D(map, vUUUUv);

        float c23 = 1.0 - (1.0 - c3.a) * (1.0 - c2.a);

        cloudCol.rgb = mix(lowlight, highlight, min(c2.a, c3.a));

        cloudCol.a = max(c2.a, c1.a * c3.a);


        gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * dist * dist);
    } else if(mode == 4.0) {


    }



    //// FAR HIGHLIGHT THING SUNSET

    /*

        vec4 highlight = vec4(1.0,0.7,0.4,1.0);

        c1 *= highlight;
        c2 *= highlight;

        c1.a = remap(c1.a, 0.0, 1.0, 0.0, 1.0);
        c2.a = remap(c2.a, 0.0, 1.0, 0.0, 1.0);

        vec4 cloudCol = (c1 + c2) / 2.0;

        if(cloudCol.a > 0.25) {
            cloudCol = mix(cloudCol, highlight*8.0, (cloudCol.a - 0.25) * (0.5 - (dist*dist)));
            cloudCol.a = min(1.0, cloudCol.a);
        }

        gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb, cloudCol.a * dist);

    */

    //// CIRRUS/MIN

    // c1 = remap(c1, 0.0, 1.0, 0.0, 1.0);
    // c2 = remap(c2, 0.0, 1.0, 0.0, 1.0);

    // cloudCol = max(vec4(c1), vec4(c2));
    // cloudCol /= 2;

    // cloudCol2.a = cloudCol.a;
    // if(cloudCol.a > 0.75) {
    //     // cloudCol = mix(cloudCol, cloudCol2, (cloudCol.a - 0.75) * 4.0);
    // }

    // vec4 cloudCol = texture2D( map, vUUv ) * texture2D(map, vUUUv); // MULTIPLY
    // vec4 cloudCol = (texture2D(map, vUUv) + texture2D( map, vUUUv )) / 2.0; // AVERAGE

    // Apply colour if we have it?

    /////////////////////// FINAL COLOUR APPLICATION //////////////////////////////////

    // gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudCol.rgb * vec3(1.0,0.7,0.4) * 1.0 * cloudCol.a, cloudCol.a * dist);


    // diffuseColor = vec4(0.5,0.6,0.8,);

`,Yh=`

attribute float roadProximity;
attribute float treeMask;
attribute float overlap;
attribute float fieldCol;

varying float height;
varying float steepness;
varying float roadProx;
varying float hasRoadProx;
varying float vTreeMask;
varying vec2 vUv;
varying vec2 vUUv;
varying vec2 vWv;
varying vec2 vWWv;
varying float vLightGrass;
varying float vDarkGrass;
varying float vField;
varying float vHeather;
varying float vShadow;
varying float vCamDepth;

float wuvSize = 500.0;

uniform sampler2D displacementMap;
uniform sampler2D fadeFine;
uniform float sinkDist;
uniform float vehicleIndex;
uniform float shadowFactor;
uniform int seasonIndex;

float map(float value, float min1, float max1, float min2, float max2) {
  return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
}

float screen(float a, float b) {
  return 1.0 - ((1.0 - a) * (1.0 - b));
}

float distSquared( vec3 A, vec3 B ) {
    vec3 C = A - B;
    return dot( C, C );
}

vec3 upvec = vec3(0.0,1.0,0.0);

`,qh=`

vec4 wPos = modelMatrix * vec4( position, 1.0 );

vFresnelPos = wPos.xyz;
vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

height = wPos.y;

// Set UVs from world pos
vUv.x = wPos.x / 10.0;
vUv.y = wPos.z / 10.0;

vUUv.x = vUv.x / 10.0;
vUUv.y = vUv.y / 10.0;

// 0 is perfectly flat, 1 is 90 degrees
steepness = 0.98 - dot(normal, upvec);
steepness = clamp(steepness * 1.4, 0.0, 1.0); // was multiplied by 2 before..?

vWv.x = wPos.x / wuvSize;
vWv.y = wPos.z / wuvSize;

vWWv.x = vWv.x / 8.0;
vWWv.y = vWv.y / 8.0;

//// GET FADES

float fade0 = texture2D(fadeFine, vWv).r;
float fade1 = texture2D(fadeFine, vWWv).r;

// Reduce  vWWv for more utility in the fragment shader
vWWv *= 2.0;

//// HEATHER

vHeather = smoothstep(0.4, 1.0, ((height + fade1 * 350.0) - 60.0) / 500.0);

vHeather *= screen(fade1, fade0);

vHeather = smoothstep(0.3, 0.6, vHeather);


//// GRASSES

float heightVal = min(1.0, max(0.0, (height - (30.0 + fade1 * 40.0))/150.0));

vLightGrass = min(1.0, heightVal * (fade0 + heightVal * 0.5));

// Keep it green close to road?
if(seasonIndex < 3 && roadProximity > 0.0 && roadProximity < 0.5 + fade0) {
  vLightGrass *= roadProximity / (0.5 + fade0);
  vHeather *= roadProximity / (0.5 + fade0);
}

vDarkGrass = min(max(0.0,(fade1 - 0.25) * 2.0), 1.0);

vField = fieldCol;


//// ROAD PROX

roadProx = roadProximity;

// Not safe but sets a flag for the frag shader to exit road-relative shading
hasRoadProx = step(0.00001, abs(roadProximity));

// Prevent rocks forming below the road, e.g. at bridges.
float underRoadFactor = 1.0 - step(0.000001, -roadProx);
steepness *= underRoadFactor;
vHeather *= underRoadFactor;

// if(roadProx < 0.0) {
//   steepness = 0.0;
//   vHeather = 0.0;
// }


//// SHADOW

vShadow = min(1.0, treeMask * min(1.0, max(0.0, height / 4.0)));


//// TREE MASK

vTreeMask = vShadow;

if(vTreeMask > 0.1) {
  vTreeMask = max(0.2, vTreeMask);
} else {
  vTreeMask = 0.0;
}

// Road-dependent factors
if(hasRoadProx > 0.5) {

  vTreeMask *= clamp(roadProx / 2.0, 0.0, 1.0);

  float intensity = clamp((16.0 - roadProx) / 6.0, 0.0, 1.0);

  intensity *= 0.8; // Scale it a bit

  transformed += normalize( objectNormal ) * ( (texture2D( displacementMap, vUUv ).x - 0.4) * min(1.0, steepness * 3.0) ) * intensity;

}

//// MV POSITION

vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

//// OVERLAP SINK

// TODO Use actual distance probably?

//// Curvature
// float ddist = -mvPosition.z;
// float ssink = ddist / 1000.0;
// ssink *= ssink;
// transformed.y -= ssink * 50.0;
// // Recalc mvPosition
//   mvPosition = modelViewMatrix * vec4( transformed, 1.0 );

if(overlap > 0.0) {

    float overlapDist = overlap - vehicleIndex;

    if(overlapDist > 0.0) {

      if(overlapDist < sinkDist) {

          float halfSinkDist = sinkDist * 0.75;

          if(overlapDist < halfSinkDist) {
            transformed.y -= 20.0;
          } else {
            transformed.y -= 20.0 * (sinkDist - overlapDist) / (sinkDist - halfSinkDist);
          }
      }

    } else {

      float fSinkDist = -sinkDist/2.0;

      if(overlapDist > fSinkDist) {

        float halfSinkDist = fSinkDist / 2.0;

        if(overlapDist > halfSinkDist) {
          transformed.y -= 20.0;
        } else {
          transformed.y -= 20.0 * (fSinkDist - overlapDist) / halfSinkDist;
        }

      }

    }

    // Recalc mvPosition
    mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
}

gl_Position = projectionMatrix * mvPosition;

vCamDepth = -mvPosition.z;

// vLightGrass = 0.0;
// vDarkGrass = 0.0;

vShadow *= shadowFactor;

`,Kh=`

varying float height;
varying float steepness;
varying float roadProx;
varying float hasRoadProx;
varying float vTreeMask;
varying vec2 vUv;
varying vec2 vUUv;
varying vec2 vWv;
varying vec2 vWWv;
varying float vLightGrass;
varying float vDarkGrass;
varying float vField;
varying float vHeather;
varying float vShadow;
varying float vCamDepth;

uniform int seasonIndex;

uniform sampler2D grassMap;
uniform sampler2D sandMap;
uniform sampler2D rockMap;
uniform sampler2D rockMapBump;
uniform sampler2D gravelMap;
uniform sampler2D forestMap;
uniform sampler2D heatherMap;

uniform sampler2D detailNearMap;
uniform sampler2D detailFarMap;
uniform sampler2D grassVariationMap;

uniform sampler2D fadeFine;

uniform vec3 roadCol;

uniform vec3 grassColA;
uniform vec3 grassColB;
uniform vec3 peakColA;
uniform vec3 peakColB;

uniform vec3 fieldDiscolouration;

uniform float radiance;

vec4 rockTex;

vec4 terrainBlend(vec4 tx1, float w1, vec4 tx2, float w2, float depth) {

  // Perform the blending

  float ma = max(tx1.a + w1, tx2.a + w2) - depth;
  float b1 = max(tx1.a + w1 - ma, 0.0);
  float b2 = max(tx2.a + w2 - ma, 0.0);

  return ((tx1 * b1) + (tx2 * b2)) / (b1 + b2);
}

// the ws are the height of that texture; biggest w wins
// The depth is the transition between them? maybe?

// The height goes in the alpha channel of the textures 1 and 2
// the w is the weight? the weight should be the transition?
// depth is.. I don't know, a weird offset? No idea tbh

float screen(float a, float b) {
  return 1.0 - ((1.0 - a) * (1.0 - b));
}

`,Qh=`

float fade0 = texture2D(fadeFine, vUv).r;
float fade1 = texture2D(fadeFine, vUUv).r;
float fade2 = texture2D(fadeFine, vWv).r;

//// PREP MAP

vec4 texelColor = texture2D( grassMap, vUv );
//// DETAIL TEXTURING

float blendVal  = (1.0 - texture2D( detailFarMap, vWWv ).r);
float blendValB = (1.0 - texture2D( detailFarMap, vWv ).r);
float blendValC = (1.0 - texture2D( detailFarMap, vUUv).r);


blendValB = screen(blendValC, blendValB);
blendValB *= min(1.0, blendVal * 10.0);

// Reduce on winter?
if(seasonIndex == 3) {
  blendValB *= 0.7;
}

// Elevation alteration to large-scale blend
blendVal *= (0.6 + 0.4 * vLightGrass);

// Enhance the distant intensity relative to medium/close range
blendVal *= 2.0;

// Blend from large-scale to medium-scale
float depthLerpFar = saturate(vCamDepth / 800.0);
blendVal = blendVal * depthLerpFar + (1.0 - depthLerpFar) * blendValB;

// Large-scale texture toned down for fields
float fieldFactor = ceil(abs(vField));
// blendVal *= 1.0 - fieldFactor * 0.25;

// Depth for far
blendVal *= saturate(0.4 + 0.6 * (vCamDepth / 300.0));

// Dotty noisy...
blendVal += (1.0 - texture2D( detailNearMap, vUUv ).r ) * (0.7 + vLightGrass * 0.3);

//// GRASS COLOUR MIX

// Blend them into two colours

float variationVal = texture2D(grassVariationMap, vWWv).r - 0.5;
float closeVariation = ((1.0 - texture2D(grassVariationMap, vWv).r) - 0.5);

float grassBlend = (screen(fade1, fade0) + vDarkGrass) / 2.0;

// Square for more effect?
grassBlend = grassBlend * grassBlend;

grassBlend = saturate(grassBlend + variationVal + closeVariation);

float lightGrassFactor = saturate(vLightGrass + variationVal - closeVariation);

// Colour the grass tips versus base
lightGrassFactor = saturate(lightGrassFactor * 2.0 * texelColor.r);

vec3 grassCol = mix(
  mix(grassColA, grassColB, grassBlend),
  mix(peakColA, peakColB, grassBlend),
  lightGrassFactor
);

//// APPLY GRASS COLOUR

texelColor.rgb *= grassCol;

//// FIELDS

if(vField != 0.0) {

  // Rough lines using noise
  // Note that we step on vField for simplicity - should consider a separate varying for field mow dir though
  float fadeField = texture2D(
    fadeFine,
    vec2(
      vWv.x * 2.0 * step(0.001, vField),
      vWv.y * 2.0 * (1.0 - step(0.001, vField))
    )
  ).r;

  texelColor.rgb += vField * fieldDiscolouration * fadeField;

}

//// HEATHER


if(vHeather > 0.0) {

  vec4 heatherCol = texture2D(heatherMap, vUv);

  float depthLerp = 0.25 + 0.75 * min(1.0, vCamDepth / 400.0);
  heatherCol = mix(heatherCol, texture2D( heatherMap, vWv ), depthLerp);
  
  heatherCol = mix(texelColor, heatherCol, min(1.0, vHeather));
  heatherCol.a = heatherCol.r;
  texelColor.a = texelColor.g;
  texelColor = terrainBlend(
      texelColor,
      1.0 - vHeather,
      heatherCol,
      vHeather,
      0.1
  );
  
}
  
// Apply detail texture
texelColor *= 1.0 - blendVal;


//// TREE MASK

vec4 forestCol = texture2D(forestMap, vUv);
forestCol.a = forestCol.r * 2.0 * fade2;

float fTreeMask = min(1.0, vTreeMask);

if(fTreeMask > 0.0) {

  texelColor = terrainBlend(
    texelColor,
    1.0-fTreeMask,
    forestCol,
    fTreeMask,
    0.1 + (1.0 - fTreeMask) * fade0 * 0.9
  );

  texelColor.a = 1.0;
}


//// SAND BLEND

float vHeight = height + min(1.0, height+0.5) * (fade2 * 2.0 + (fade0 + fade2) * 0.5);

if(vHeight < 4.0 && seasonIndex < 3) {

  float dark = 1.0;

  if(vHeight < 0.0) {
    texelColor = texture2D(sandMap, vUv) * 0.75;
  } else {

    if(vHeight < 2.0) {

      // Darken toward water
      dark = min(dark, 1.0 - (2.0 - vHeight) / 4.0);

    } else if(vHeight > 2.5) {

      // Darken into the grass
      dark = 1.0 - (vHeight-2.5) / 2.0;

    }

    // Lerp from grass to thingy
    float lerp = max(0.0, (vHeight - 1.0) / 3.0);

    vec4 sandCol = texture2D(sandMap, vUv);

    texelColor.a = texelColor.r;

    sandCol.a = sandCol.r;

    // Apply shading based on water/grass proximity
    sandCol.rgb *= dark;

    texelColor = terrainBlend(
      texelColor,
      lerp,
      sandCol,
      1.0 - lerp,
      0.05
    );

    // texelColor = mix(texture2D(sandMap, vUv) * dark, texelColor, height / 4.0);

    // texelColor = terrainBlend(
    //   texture2D(sandMap, vUv) * dark,
    //   dark,
    //   texelColor,
    //   texelColor.g,
    //   height / 4.0
    // );
  }
}

//// ROADSIDE GRAVEL

if(seasonIndex < 3 && hasRoadProx > 0.5) {

  if(roadProx < -0.2 && (vCamDepth > 100.0 || seasonIndex == 1)) {

    texelColor.rgb = roadCol;

  } else if(roadProx + fade2 * 0.1 < 0.5 * fade0) {

    float rp = saturate(1.0 - (roadProx + fade2 * 0.1) / (0.5 * fade0));

    // Mix into forest colour if we're under trees
    if(seasonIndex != 1 && vShadow > 0.0) {

      float gravelBrightness = 1.3;
      if(seasonIndex == 2) {
        gravelBrightness = 1.8;
      }

      texelColor = mix(

        mix(
          texture2D(
            gravelMap,
            vUv*2.0
          ),
          forestCol * gravelBrightness,
          min(1.0, vShadow * 2.0)
        ),

        texelColor,

        smoothstep(
          0.0, 
          rp,
          texelColor.g / rp
        )
      );

    } else {

      texelColor = mix(
        texture2D(gravelMap, vUv*2.0) * (0.75 + rp * rp * 0.75),
        texelColor,
        smoothstep(
          0.0, 
          rp,
          texelColor.g / rp
        )
      );      
    }

  }

}

//// STEEPNESS CLIFF

// Note we do a branch here since cliffs take up such a small portion of the space; worthwhile
if(steepness > 0.1) {

  float steepBlend = 1.0 - steepness;
  rockTex = mix(
    texture2D(rockMap, vUv),
    texture2D(rockMap, vUUv),
    saturate((vCamDepth - 20.0) / 130.0) // Blend by proximity
  );
  
  // Gradual distance-based blend
  rockTex.a = texture2D(rockMapBump, vUv).r * texture2D(rockMapBump, vUUv).r;
  
  // Blend according to steepness etc.
  texelColor.a = 0.2 + fade2 * 0.2;
  
  // Lower steep blend is more snow?
  // float steepBlend = 1.0 - steepness; // Reduce steepess factor to reduce rockiness
  // Reduce the depth value to increase sharp transition from snow to rock
  texelColor = terrainBlend(texelColor, steepBlend, rockTex, (1.0 - steepBlend), 0.08);
  texelColor.a = 1.0;
}

//// PREVENT GLITTERING PIXELS

texelColor.r = saturate(texelColor.r);
texelColor.g = saturate(texelColor.g);
texelColor.b = saturate(texelColor.b);

//// PREP EMISSIVE?

// NOTE this must match the grass sprites. Ideally share a chunk?

totalEmissiveRadiance = texelColor.rgb * radiance;

//// FINAL COMPOSITION

diffuseColor *= texelColor;

// DEBUG COLOURS
// diffuseColor = vec4(vHeather, vCurvature, 0.0, 1.0);
// diffuseColor.rgb = vNormal.rgb;
// diffuseColor = vec4(vec3(vLightGrass), 1.0);

// Clamp to reduce glittering pixels? Needs a better fix though... this is a last resort


`,Jh=`

    float fresnel = 1.0 - max( 0.0, dot( normalize(cameraPosition - vFresnelPos), vFresnelNorm ) );

    float lightFresnel = max(0.0, (fresnel - 0.75)) * 4.0 * (1.0 - blendVal * 0.5);
    lightFresnel *= lightFresnel;
    lightFresnel *= (1.0 - vShadow);
    lightFresnel *= fresnelIntensity;
    
    float darkFresnel = 1.0 - min(1.0, fresnel * 1.3333);
    darkFresnel *= fresnelIntensity;
    darkFresnel = 0.25 + min(0.25, max(0.0, darkFresnel - 0.25) * 0.5);

    diffuseColor.rgb *= 1.0 + lightFresnel - darkFresnel;

`,$h=`

    #ifdef WATER_DEPTH

        attribute float depth;
        // attribute vec3 shoreness;

    #endif

    #ifdef WATER_WAVES

        uniform float time;

        varying vec2 vUw;
        varying vec2 vUUw;
        varying vec2 vUUUw;

    #endif

    varying vec4 wPos;

    #ifdef WATER_DEPTH

        varying float vDepth;
        // varying vec3 vShoreness;

    #endif

`,ed=`

    wPos = modelMatrix * vec4( position, 1.0 );

    #ifdef WATER_WAVES

    // 50 and 200 for normal map

        vUw.x = (time + wPos.x) / 200.0;
        vUw.y = (time + wPos.z) / 200.0;

        vUUw.x = (wPos.x - time) / 800.0;
        vUUw.y = (wPos.z - time) / 800.0;

        vUUUw.x = (wPos.x - time) / 300.0;
        vUUUw.y = (wPos.z - time) / 300.0;

    #endif

    #ifdef WATER_DEPTH
        vDepth = depth;
        // vShoreness = shoreness;
    #endif

`,td=`

    uniform vec3 camPos;
    uniform vec3 body;
    uniform vec3 highlight;

    #ifdef WATER_WAVES
        uniform sampler2D waves;

        varying vec2 vUw;
        varying vec2 vUUw;
        varying vec2 vUUUw;

    #endif

    varying vec4 wPos;

    #ifdef WATER_DEPTH
        varying float vDepth;
        // varying vec3 vShoreness;
    #endif

    vec3 upvec = vec3(0.0,1.0,0.0);

`,id=`

    #ifdef WATER_DEPTH
        // Abandon water rendering if it's well under ground
        if(vDepth > 10.0) {
            discard;
        }

        float vDepthFactor;
    #endif

    vec3 camNorm = normalize(vec3(
        camPos.x - wPos.x,
        camPos.y - wPos.y,
        camPos.z - wPos.z
    ));

    float seaDot = dot(camNorm, upvec);

    #if defined(WATER_WAVES) || defined(WATER_DEPTH)

        // Add lightness
        float wave1 = texture2D(waves, vUw).r + 0.1;
        float wave2 = texture2D(waves, vUUw).r + 0.1;

        // Add darkness?
        float wave4 = (texture2D(waves, vUUUw).r + 0.1);
        float wave5 = (texture2D(waves, vUUw - vUw).r + 0.1);

        //// WAVE RIPPLES

        float darkReflect = 0.0;

        #ifdef WATER_DEPTH

            // Disable specular highlights close to shore

            // if(vDepth > -2.0) {
            //     if(vDepth > -1.0) {
            //         darkReflect = 1.0;
            //     } else {
            //         darkReflect = (2.0 + vDepth);
            //     }
            // }

        #endif

        // Extra dark ripples by sea edge
        seaDot += wave4 * wave5 * (0.5 + darkReflect / 4.0);
        // No ripples by sea edge
        seaDot -= wave1 * wave2 * (1.0 - darkReflect);

        //// EDGE HIGHLIGHT

        #ifdef WATER_DEPTH

            // Make it darker closer to the shore for some reason
            // if(vDepth > -5.0) {
            //     vDepthFactor = min(5.0, (5.0 + vDepth)) * 0.1 * (1.0 - wave2);
            //     seaDot += vDepthFactor;
            // }

        #endif

        //// CLAMP SEADOT

        seaDot = min(max(0.0, seaDot), 1.0);

        //// BLEND SKY WITH DARK BY SEADOT

        float seaDotMix = 1.0 - seaDot;
        diffuseColor.rgb = mix(diffuseColor.rgb, body, seaDotMix * seaDotMix);

        //// DARKEN DEPTHS

        #ifdef WATER_DEPTH

        if(vDepth < 0.0) {
            diffuseColor *= 1.0 - min(1.0, vDepth / -15.0) * 0.3;
        }

        #endif

        //// HIGHLIGHTS ON SHALLOW ANGLES

        float sunDotMix = 0.0;

        #ifdef WATER_DEPTH

            // Undo the depth factor so it doesn't mess up the highlights
            if(vDepth > -5.0) {

                seaDot *= 0.7 + 0.3 * (vDepth / -5.0); //0.01;//1.0 - seaDot;//-= 0.1;//(vDepth / -5.0);// * 0.2;

                // seaDot *= max(0.0, (vDepth / -5.0)  * 0.25);
                // seaDot -= vDepthFactor * (1.0 + (max(0.0, (5.0 + vDepth)) / 40.0));
            }



            //// TESTING REFLECTIONS
            /*

            float shoreness = dot(vShoreness, camNorm);// - max(0.0, length(vShoreness) - 1.0);

            if(shoreness < 0.0) {
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.15, 0.03), min(0.95, -shoreness * 50.0));
                seaDot += -shoreness;
            }

            */
            ////


        #endif

        if(seaDot < 0.125) {
            sunDotMix = 1.0 - seaDot * 8.0;
        }

        // Mocking up the transition to dark reflection at the horizon
        // if(sunDotMix > 0.8) {
        //     diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.12, 0.11, 0.1), sunDotMix * sunDotMix);
        // } else {
        // }
        diffuseColor.rgb = mix(diffuseColor.rgb, highlight, sunDotMix * sunDotMix);


    #else
        float seaDotMix = 1.0 - seaDot;
        diffuseColor.rgb = mix(diffuseColor.rgb, body, seaDotMix * seaDotMix);
    #endif

    //// FINALISE

    // Transparency stuff

    #if defined(WATER_DEPTH)

    // if(vDepth < -20.0) {
    //     diffuseColor.a = 0.8;
    // } else {
    //     diffuseColor.a = 0.5 + (vDepth / -20.0) * 0.3;
    // }

    #endif

`,sd=`

    attribute float density;

    uniform sampler2D noiseMap;
    uniform float dissolveFar;
    uniform float dissolveNear;
    uniform float dissolveInterval;
    uniform float shadowFactor;
    uniform float discolourationFactor;
    uniform float alphaTest;
    // uniform float time;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;
    varying vec3 vCenterNormal;
    varying vec3 vCameraUp;
    varying float vAlphaTest;
    varying float vRadianceBlend;
    varying float vLeafBrightness;

    float distanceSq(vec3 a, vec3 b) {
        return (b.x - a.x)*(b.x - a.x) + (b.y - a.y)*(b.y - a.y) + (b.z - a.z)*(b.z - a.z);
    }

    // vec2 getRotatePivot2d(vec2 uv, float rotation, vec2 pivot) {
    //     return vec2(
    //         cos(rotation) * (uv.x - pivot.x) + sin(rotation) * (uv.y - pivot.y) + pivot.x,
    //         cos(rotation) * (uv.y - pivot.y) - sin(rotation) * (uv.x - pivot.x) + pivot.y
    //     );
    // }

`,mr=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;
`,ad=`
    // Get the direction to the center, in a pill shape to preserve the trunk normals?

    #if defined(USE_INSTANCING)

        // INSTANCED VERSION USED FOR LIVE

        if(vMapUv.y > 0.25) {
            vCenterNormal =  normalMatrix * mat3(modelMatrix * instanceMatrix) * normalize(position - vec3(0.0, min(position.y, 5.0), 0.0));
        } else {
            vCenterNormal = normalMatrix * mat3(instanceMatrix) * normalize(position - vec3(0.0, 7.0, 0.0));
        }

    #else

        // NON-INSTANCE VERSION USED FOR IMPOSTER GENERATION

        if(vMapUv.y > 0.25) {
            vCenterNormal = normalMatrix * normalize(vec3(0.0, 5.0, 0.0) - position);
        } else {
            // Trunk - test against leaf center
        }

    #endif

    vCameraUp = normalMatrix * vec3(0.0, 1.0, 0.0);


`,rd=`

    vec4 wPos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

    vShadow = 0.0;
    // What if we say all trees are 10m tall by default? center at 5.0?

    // Fake shadow by testing against direction to center..?
    // Works nicely but not great for directional light and normal light

    // If we want density-based lightness reduction it's here?t
    float densityFactor = density * shadowFactor;
    float distToCenter = distanceSq(position, vec3(0.0, min(position.y, 5.0 + densityFactor), 0.0));

    if(distToCenter < 36.0) {
        if(distToCenter < 8.0) {
            vShadow = 1.0;
        } else {
            // distToCenter = sqrt(distToCenter);
            // vShadow = 1.0 - (distToCenter - 3.0) / 3.0;
            vShadow = 1.0 - (distToCenter - 8.0) / 28.0;
        }
    }
    
    // What do esthis do.. prioritises darkness at lower levels
    vShadow = max(vShadow, 1.0 - saturate(position.y/8.0));


`+ad+`
`+mr+`


    // if(uv.y > 0.25) {
    //     vec4 wPos2 = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    //     float angleToCamera = atan(wPos2.x - cameraPosition.x, wPos2.z - cameraPosition.z);
    //     transformed.xz = getRotatePivot2d(transformed.xz, angleToCamera, vec2(0.0,0.0));
    // }

    // ANIMATION TESTING
    // vec4 wPos2 = modelMatrix * instanceMatrix * vec4(position, 1.0);
    // float tt = time * 0.01;
    // vec2 blowUV = vec2(wPos2.x / 20.0 + tt, wPos2.z / 80.0 + tt / 4.0);
    // if(uv.y > 0.26) {
    //     float blow = texture2D(noiseMap, blowUV).r;
    //     transformed.x += sin(blow) * 2.0 * uv.x;//sin(blow) * 0.2;
    //     transformed.y += sin(blow) * 2.0;
    //     transformed.z += cos(blow) * 2.0 * (1.0 - uv.x);//cos(blow) * 0.2;
    // }

    // Need to get mvPosition here
    #include <project_vertex>


    if(-mvPosition.z < dissolveNear) {
        vDissolve = 0.0;
    } else {

        if(-mvPosition.z > dissolveFar) {
            vDissolve = 1.0;
        } else {
            vDissolve = (-mvPosition.z - dissolveNear) / dissolveInterval;
        }
    }

    // Dynamic alpha test... just testing for now? can't decide if it's worthwhile
    vAlphaTest = alphaTest;
    if(dissolveFar > 200.0) {
        if(-mvPosition.z < dissolveFar) {
            // Second term is 0 at dissolveFar, 0.5 at half way to dissolve...
            vAlphaTest = max(0.3, alphaTest * (1.0 + mvPosition.z / (dissolveFar + dissolveInterval)));
        }
    } else {
        if(-mvPosition.z < 200.00) {
            // Second term is 0 at dissolveFar, 0.5 at half way to dissolve...
            vAlphaTest = max(0.3, alphaTest * (1.0 + mvPosition.z / (300.0)));
        }
    }

    vRadianceBlend = 1.0 - saturate((-mvPosition.z - 50.0) / 200.0) * 0.33;

    vLeafBrightness = 1.0 - densityFactor * saturate((10.0 - position.y) / 3.0);

    vShadow *= shadowFactor;



`,od=`

    uniform sampler2D noiseMap;
    uniform float radiance;
    uniform bool hasSnow;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;
    varying vec3 vCameraUp;
    varying float vAlphaTest;
    varying float vRadianceBlend;
    varying float vLeafBrightness;


`,nd=`

    if(vDissolve == 1.0 || texture2D(noiseMap, vMapUv).r < vDissolve) {
        discard;
    }

    float leafEffect = step(diffuseColor.b * 1.5, diffuseColor.g) * vLeafBrightness;

    diffuseColor.rg *= 1.0 - (1.0 - discolouration) * leafEffect;

    totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance * leafEffect * vRadianceBlend;
    diffuseColor.rgb *= vRadianceBlend;

`,ld=`
    if(diffuseColor.a < vAlphaTest) discard;
`,hd=`

    // Use the normal to blend with snow colours

    // ONLY DO THIS ON SNOW VIBES
    if(hasSnow) {
        float dotUp = dot(normal, vCameraUp );
        if(dotUp > 0.1) {
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(min(1.0, 0.5 + dotUp)), min(1.0, (dotUp - 0.1) * 8.0));
        }
    }


`,dd=`

    if(vType < 0.5) {
        // We have a leaf
        // if(diffuseColor.g > diffuseColor.b * 1.5) { // For some reason it looks better if it's darker than regular tree?
            diffuseColor.rg *= discolouration;
            // Emissive... unclear why this needs to be different to the regular tree emissive. Suspicious. Just a shadowmap diff?
            totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance * vRadianceBlend * vLeafBrightness;
        // }
        diffuseColor.rgb *= vRadianceBlend;
    } else {
        `+ko+`
    }
`,cd=`
GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

#ifdef USE_CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometry.viewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

    geometry.normal = normalize((normal));// + vCenterNormal) / 2.0);

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

        // TODO Could have some fun here to improve the night lighting?
		getSpotLightInfo( spotLight, geometry, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

        // if(vShadow > 0.5) {
            directLight.color *= vShadow;
        // }

		RE_DirectSpot( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

    geometry.normal = normal;

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, geometry, directLight );

		//// MAGIC LINE TO OVERRIDE DIRECTIONAL LIGHT SHADOW ////

        if(vMapUv.y > 0.25) {
            directLight.color *= 1.0 - vShadow * 0.5;
        }

        // Normal dot comparison

        //// Even normal (bit weak)
        // directLight.color *= max(0.0, 1.0-((dot(directLight.direction, vCenterNormal) + 1.0) / 2.0));

        //// 1.2x normal (about right?)
        // float dotDirLightFactor = min(1.0, max(0.0, -dot(directLight.direction, vCenterNormal) + 0.2));
        // directLight.color *= min(1.0, dotDirLightFactor + 0.0);


        //// Cross vecs - idea is to mix to tangent by dot factor
        // vec3 cross1 = cross(vCenterNormal, geometry.normal);
        // vec3 cross2 = cross(cross1, vCenterNormal);
        // geometry.normal = mix(geometry.normal, cross2, min(1.0, max(0.0, ddot * -2.0)));



        //// WORKING SQUASH - ONLY IF DOT < 0
        // When the dot is 1, it's in shadow
        // When the dot is -1, it's in full light
        // So when the dot is > 0.0 we want to reduce the amount of light by dot * 2.0
        // which means multiplying by 1.0 - dot * 2.0
        // Oh -- If we use the cylinder test for centernormal, with overhead light, the dot here will never be > 0


        directLight.color *= min(1.0, max(0.25, dot(directLight.direction, vCenterNormal) * 2.0));


        // Direct normal (bit severe)
        // directLight.color *= max(0.0, -dot(directLight.direction, vCenterNormal));

        /////////////////////////////////////////////////////////

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif


		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );

		}
		#pragma unroll_loop_end

	#endif

    //// SHADOW EFFECT ON AMBIENT
	if(vShadow > 0.5) {
		irradiance *= 1.5 - vShadow;
	}
	////

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,gd=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_Direct_Lambert_Spot( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

    // Scale and square to keep the txture and detail in the leaves in headlights

    float dotty = (max(-0.5, -0.5 + dot( geometry.normal, directLight.direction )));// / 2.0 ) + 0.25;
	float dotNL = saturate( dotty );
    dotNL = max(0.1, dotNL);
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}


void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_DirectSpot           RE_Direct_Lambert_Spot
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert

`,ud=`

    uniform sampler2D noiseMap;
    uniform float shadowFactor;

    attribute float variant;
    attribute float type;
    attribute float orientation;
    attribute float dissolve;

    varying vec2 vUv;
    varying vec2 vUvBlend;
    varying vec2 vUvOffset;
    varying float vDissolve;
    varying float vAngleBlend;
    varying vec3 vCameraUp;
    varying float vType;
    varying float vRadianceBlend;
    varying float vLeafBrightness;

    varying float discolouration;

    uniform float dissolveFar;
    uniform float dissolveNear;
    uniform float dissolveInterval;
    uniform float discolourationFactor;

    vec2 getRotatePivot2d(vec2 uv, float rotation, vec2 pivot) {
        return vec2(
            cos(rotation) * (uv.x - pivot.x) + sin(rotation) * (uv.y - pivot.y) + pivot.x,
            cos(rotation) * (uv.y - pivot.y) - sin(rotation) * (uv.x - pivot.x) + pivot.y
        );
    }
`,fd=`
    // Use the world position of the camera to derive the angle
    vec4 wPos = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float angleToCamera = atan(wPos.x - cameraPosition.x, wPos.z - cameraPosition.z);
`,pd=`

    vUv = uv;

    // Sample blend texture here - note we transform the imposter atlas UVs to the full square range
    // 21.32 here is 5.33 * 4.0
    vUvBlend = vec2(uv.x * 21.32, uv.y * 4.0);

    vType = type;

`+mr,md=`

    vec3 objectNormal = normalize(vec3( (cameraPosition.x - wPos.x), 0.0, (cameraPosition.z - wPos.z)));

`,vd=`


    // Rotate the vertices to face the camera
    transformed.xz = getRotatePivot2d(transformed.xz, angleToCamera, vec2(0.0,0.0));

    // Crop around the trees depending on the type; conifers = 70%, deci = 80%
    float cropX = 0.8 - vType * 0.1;

    // Taper the conifers (type 1) a bit
    // * 4 here is because there are 4 conifer types; vUv.y goes to 0.25
    float cropTaper = 1.0 - (step(0.5, vType)) * vUv.y * 4.0 * 0.6;
    cropX *= cropTaper;
    transformed.xz *= cropX;


    // Offset UVs
    // * 16 here is because there are 16 orientations; vUv.x goes to 0.0625
    vUv.x = ((vUv.x * 16.0 * cropX) + ((1.0 - cropX) / 2.0)) / 16.0;        

    // Account for rotational offset in model
    angleToCamera -= orientation;

    // Normalise to inverval [-PI, PI]
    if(angleToCamera > PI) {
        angleToCamera -= PI*2.0;
    } else if(angleToCamera < -PI) {
        angleToCamera += PI*2.0;
    }

    // Choose tile from texture based on angle
    float tileIndex = (angleToCamera + PI) / (PI * 2.0 / 16.0);

    // Should be 0 when angle is exactly face-on, 1 when exactly betwen tiles
    // Note that this should be scaled to the alphaTest value?



    vUvOffset.x = (1.0 / 16.0) * floor(tileIndex);

    // Set vertical offset by variant type
    vUvOffset.y = variant / 4.0;

    // Need to get mvPosition here
    // #include <project_vertex>

    // Get mvPosition at instance origin
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(0.0,0.0,0.0,1.0);


    vAngleBlend = (tileIndex - floor(tileIndex));

    // Prevent angle blend complexity beyond 400m
    vAngleBlend *= step(-mvPosition.z, 400.0);

    // Scale with distance maybe, and sink a bit...
    // Helps to cover gaps
    // May want to make this detail-dependent
    float imposterCamDist = saturate((-mvPosition.z - 200.0) / 800.0);
    transformed *= 1.0 + imposterCamDist * 0.3;
    transformed.y -= imposterCamDist * 4.0;

    // vDist = min(0.75, max(0.4, 1.0 - -mvPosition.z / 1000.0));
    vRadianceBlend = 1.0 - saturate((-mvPosition.z - 50.0) / 200.0) * 0.33;

    // Perform dissolve checks
    vDissolve = 1.0 - saturate((-mvPosition.z - dissolveNear) / dissolveInterval);
    vDissolve *= dissolve;

    // if vDissolve very high just shrink to 0
    transformed *= 1.0 - step(0.999, vDissolve);

    vCameraUp = normalMatrix * vec3(0.0, 1.0, 0.0);

    // Finally proper projection?

    mvPosition = modelViewMatrix * instanceMatrix * vec4( transformed, 1.0 );

    float densityFactor = 0.25 * shadowFactor;
    vLeafBrightness = 1.0 - densityFactor * saturate((0.25 - uv.y) / 0.08);
    // Fake darkness from density
    vRadianceBlend *= max(0.5, vLeafBrightness);

    gl_Position = projectionMatrix * mvPosition;

    
`,wd=`

    varying vec2 vUv;
    varying vec2 vUvBlend;
    varying vec2 vUvOffset;
    varying float vDissolve;
    varying float vAngleBlend;
    varying vec3 vCameraUp;
    varying float vType;
    varying float vRadianceBlend;
    varying float vLeafBrightness;

    varying float discolouration;

    uniform sampler2D noiseMap;
    uniform sampler2D mapB;
    uniform sampler2D normalMapB;
    uniform float radiance;
    uniform bool hasSnow;
`,xd=`

    // Early discard
    if(vDissolve > 0.999) {
        discard;
    }

    vec4 texelColor;

    if(vType < 0.5) {
        texelColor = texture2D( map, vUv + vUvOffset );
    } else {
        // Map B
        texelColor = texture2D( mapB, vUv + vUvOffset );
    }

    // Transform uvs to square to  sample from noise texture

    float blendNoise = 0.0;
    if(vAngleBlend > 0.0) {

        blendNoise = texture2D(noiseMap, vUvBlend).r;
    
        // Blend to next texture by angle offset?
        if(blendNoise < vAngleBlend) {
            vec2 blendUV = vUv + vUvOffset + vec2(1.0 / 16.0, 0.0);
            if(blendUV.x > 1.0) {
                blendUV.x -= 1.0;
            }
    
            if(vType < 0.5) {
                texelColor = textureGrad(map, blendUV, dFdx(vUv), dFdy(vUv));
            } else {
                texelColor = textureGrad(mapB, blendUV, dFdx(vUv), dFdy(vUv));
            }
        }

        // Dissolve on approach
        texelColor.a *= step(vDissolve, blendNoise);
    }


    diffuseColor *= texelColor;

`+dd,yd=`
    vec2 vNormalMapUvOffset = vUv + vUvOffset;

    #ifdef USE_NORMALMAP_OBJECTSPACE

        if(blendNoise <= vAngleBlend) {
            vNormalMapUvOffset.x += 1.0/16.0;
            if(vNormalMapUvOffset.x > 1.0) {
                vNormalMapUvOffset.x -= 1.0;
            }
        }

        // vNormalMapUvOffset.x = min(max(vNormalMapUvOffset.x, 0.0), 1.0);

        // normal = texture2D( normalMap, vNormalMapUvOffset ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

        if(vType < 0.5) {
            normal = textureGrad(normalMap, vNormalMapUvOffset, dFdx(vNormalMapUv), dFdy(vNormalMapUv)).xyz * 2.0 - 1.0;
        } else {
            normal = textureGrad(normalMapB, vNormalMapUvOffset, dFdx(vNormalMapUv), dFdy(vNormalMapUv)).xyz * 2.0 - 1.0;
        }

        #ifdef DOUBLE_SIDED
            normal = normal * faceDirection;
        #endif

        normal = normalize( normal );

        diffuseColor.rgb = vec3(normal.x);

    #elif defined( USE_NORMALMAP_TANGENTSPACE )

        if(blendNoise <= vAngleBlend) {
            vNormalMapUvOffset.x += 1.0/16.0;
            if(vNormalMapUvOffset.x > 1.0) {
                vNormalMapUvOffset.x -= 1.0;
            }
        }


        vec3 mapN;

        if(vType < 0.5) {
            mapN = textureGrad(normalMap, vNormalMapUvOffset, dFdx(vNormalMapUv), dFdy(vNormalMapUv)).xyz * 2.0 - 1.0;
        } else {
            mapN = textureGrad(normalMapB, vNormalMapUvOffset, dFdx(vNormalMapUv), dFdy(vNormalMapUv)).xyz * 2.0 - 1.0;
        }

        mapN.xy *= normalScale;

        normal = normalize( tbn * mapN );

    #elif defined( USE_BUMPMAP )

        normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );

    #endif

    // SNOW
    if(vType < 0.5 && hasSnow) {
        float dotUp = dot(normal, vCameraUp );
        // Note that we use different parameters to the regular trees
        if(dotUp > 0.0) {
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), min(1.0, dotUp * 8.0));
        }
    }
`,Sd=`
GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

#ifdef USE_CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometry.viewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

        reflectedLight.directSpecular = reflectedLight.directDiffuse;

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometry, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

        //// SR EDIT - FAKE DIM SPOTLIGHTS ON IMPOSTERS
        directLight.color *= 0.2;
        ////

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,bd=`
    // attribute float variant;
    attribute vec3 groundNormal;
    attribute float shadow;
    attribute float roadProx;

    uniform float sproutNear;
    uniform float sproutFar;
    uniform sampler2D noiseMap;
    uniform float shadowFactor;
    // uniform float time;
    uniform int seasonIndex;

    varying vec2 vUv;

    varying vec2 vGv;
    varying vec2 vGGv;
    varying vec2 vWv;
    varying vec2 vWWv;

    varying float doDiscard;
    varying float doColor;
    varying float vShadow;
    varying float vRoadProx;

    varying float cameraDist;

    varying float vLightGrass;
    varying float vDarkGrass;

    varying vec2 vUvOffset;

    // Must match the ground shader
    float wuvSize = 500.0;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }
`,Ad=`

    vUv = uv;

    vec4 wPos = modelMatrix * instanceMatrix * vec4(1.0);

    vFresnelPos = wPos.xyz;
    vFresnelPos.y -= 1.0; // Subtract the sprite midpoint to get the ground position?

    vFresnelNorm = groundNormal;

    // Grass colouration UVs
    vGv.x = wPos.x / 10.0;
    vGv.y = wPos.z / 10.0;

    vGGv.x = vGv.x / 16.0;
    vGGv.y = vGv.y / 16.0;

    vWv.x = wPos.x / wuvSize;
    vWv.y = wPos.z / wuvSize;

    vWWv.x = vWv.x / 8.0;
    vWWv.y = vWv.y / 8.0;

    //// GET FADES

    float fade0 = texture2D(noiseMap, vWv).r;
    float fade1 = texture2D(noiseMap, vWWv).r;

    // REduce vWWv to match ground shader
    vWWv *= 2.0;

    // objectNormal = groundNormal;
    vNormal = normalMatrix * groundNormal; // mat3(inverse(transpose(modelMatrix * instanceMatrix)));

    vRoadProx = roadProx;

    vShadow = min(1.0, shadow * min(1.0, max(0.0, wPos.y / 4.0)));

    // Get uvLookup  from variant
    /* Indexed into the texture as such:

        2 | 3
        - + -
        0 | 1

    */

    //// VARIANT SELECTION


    float v = texture2D(noiseMap, vGGv).r;

    float variant = 1.0;

    // CHECK HEATHER - has to match the ground function
    // Might want to find something cheaper to do here?
    float heather = smoothstep(0.4, 1.0, ((wPos.y + fade1 * 350.0) - 60.0) / 500.0);
    heather *= screen(fade1, fade0);
    // heather = smoothstep(0.3, 0.6, heather);
    if(vShadow < 0.1 && heather > 0.38 + v / 6.0 ) {
        variant = 3.0;

        if(roadProx > 1.0) {
            transformed.y -= v * 0.2;
        } else {
            transformed.y -= v * 0.2 * roadProx;
        }
    }


    if(vRoadProx < v * 2.0 + 0.2) {
        // Little grass
        variant = 0.0;
    } else if(variant < 3.0 && ( wPos.y > 100.0 && v + fade0 > 1.75 - (wPos.y - 50.0) / 250.0 ) || vShadow > v * 2.0 ) {

       // big grass

        variant = 2.0;
    } else if(variant == 3.0) {
        transformed.xyz *= 0.5 + fade0 * 1.5;
    }



    doDiscard = 0.0;
    doColor = 0.0;
    if(variant < 3.0) {
        doColor = 1.0;

        // SET UP GRASS COLOURATION PARAMS


        float heightVal = min(1.0, max(0.0, (wPos.y - (30.0 + fade1 * 40.0))/150.0));

        vLightGrass = min(1.0, heightVal * (fade0 + heightVal * 0.5));

        vDarkGrass =  min( max( 0.0, (fade1 - 0.25) * 2.0), 1.0);

        if(vRoadProx < 0.5 + fade1) {
            vLightGrass *= max(0.5, vRoadProx / (0.5 + fade1));
        }
    }

    vUvOffset.x = variant * 0.25;
    vUvOffset.y = 0.0;

    // Need to replace projectVertex here so we can get mvPosition




    // Limit darkness by thingy
    // darkness = min(0.5, -tPos.z / sproutNear);

    //// MODIFY MV POSITION

    float dist = (wPos.x - cameraPosition.x)*(wPos.x - cameraPosition.x) + (wPos.z - cameraPosition.z)*(wPos.z - cameraPosition.z);

    cameraDist = dist;

    // Sink with distance
    transformed.y -= saturate((dist - sproutNear) / (sproutFar - sproutNear)) * 0.5;
    // Scale to 0 if no longer visible to save fragments
    transformed *= 1.0 - step(sproutFar, dist);

    // Crop depending on variant and season

    if(seasonIndex < 3) {

        // First two variants and last variant halved
        float cropY = 1.0 - 0.5 * step(0.5, abs(variant - 2.0));
        transformed.y *= cropY;
        vUv.y *= cropY;

    } else {

        // Winter, first two options are crushed to 0

        float vStep = step(1.5, variant);
        transformed.xz *= vStep;
        transformed.y *= vStep * 0.5;
        vUv.y *= vStep * 0.5;

    }
    
    // if(variant < 2.0) {
    //     transformed.y *= 0.5;
    //     vUv.y *= 0.5;
    // }

    #include <project_vertex>


    // ANIMATION TESTING
    // float tt = time * 0.05;
    // vec2 blowUV = vec2(vGGv.x + tt, vGGv.y + tt);
    // if(uv.y > 0.5) {
    //     float blow = texture2D(noiseMap, blowUV).r;
    //     transformed.x += blow * 0.2;//sin(blow) * 0.2;
    //     transformed.z += blow * 0.2;//cos(blow) * 0.2;
    // }

    vShadow *= shadowFactor;

`,Dd=`

    uniform sampler2D noiseMap;
    uniform sampler2D grassVariationMap;
    uniform sampler2D detailFarMap;

    varying vec2 vUv;

    varying vec2 vGv;
    varying vec2 vGGv;
    varying vec2 vWv;
    varying vec2 vWWv;

    varying float doDiscard;
    varying float doColor;
    varying float vShadow;
    varying float vRoadProx;

    varying float vLightGrass;
    varying float vDarkGrass;

    varying vec2 vUvOffset;

    uniform vec3 grassColA;
    uniform vec3 grassColB;
    uniform vec3 peakColA;
    uniform vec3 peakColB;
    
    varying float cameraDist;

    uniform float radiance;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }


`,Ld=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Md=`

    // Need to alter vLightGrass
    vec4 texelColor = texture2D( map, vUv + vUvOffset );// * (1.0 - vLightGrass * 0.25);

    // Make opaque for debug
    // texelColor.a = 1.0;

    // Limit darkness by distance?
    // texelColor.rgb = vec3(max(texelColor.r, darkness));

    if(doColor > 0.5) {

        // Shared with ground.glsl - TODO share a chunk instead?

        float fade0 = texture2D(noiseMap, vGv).r;
        float fade1 = texture2D(noiseMap, vGGv).r;        

        float variationVal = texture2D(grassVariationMap, vWWv).r - 0.5;
        float closeVariation = ((1.0 - texture2D(grassVariationMap, vWv).r) - 0.5);

        float grassBlend = (screen(fade0, fade1) + vDarkGrass) / 2.0;
        grassBlend = grassBlend * grassBlend;

        grassBlend = saturate(grassBlend + variationVal + closeVariation);

        float lightGrassFactor = saturate(vLightGrass + variationVal - closeVariation);

        lightGrassFactor = saturate(lightGrassFactor * 2.0 * texelColor.r);

        vec3 grassCol = mix(
            mix(grassColA, grassColB, grassBlend),
            mix(peakColA, peakColB, grassBlend),
            lightGrassFactor
        );

        // Detail noise
        float detailNoise = 1.0 - (1.0 - texture2D( detailFarMap, vWv ).r) * 0.7;

        texelColor.rgb *= grassCol * detailNoise;

    } else {
        if(texelColor.a < 0.98) {
            // Lazy fix for heather white pixels
            discard;
        }

        // Dappled brightness
        texelColor.rgb *= 1.0 + (texture2D(noiseMap, vGv).r - 0.6);        
    }



    diffuseColor *= texelColor;


    //// PREP EMISSIVE?

    // NOTE this must match the ground. Ideally share a chunk?
    totalEmissiveRadiance = texelColor.rgb * radiance;


`,Rd=`

    float fresnel = 1.0 - max( 0.0, dot( normalize(cameraPosition - vFresnelPos), vFresnelNorm ) );

    float lightFresnel = max(0.0, (fresnel - 0.75)) * 4.0 * clamp((vUv.y * 3.0), 0.7, 0.9); // Bias fresnel brightness toward the top
    lightFresnel *= lightFresnel;
    lightFresnel *= (1.0 - vShadow);
    lightFresnel *= min(1.0, cameraDist / 100.0); // reduce with camera prox
    lightFresnel *= fresnelIntensity;
    lightFresnel *= max(doColor, 0.5);
    
    float darkFresnel = 1.0 - min(1.0, fresnel * 1.3333);
    darkFresnel *= fresnelIntensity;
    darkFresnel *= 0.5; // Reduce intensity for grass
    darkFresnel = 0.25 + min(0.25, max(0.0, darkFresnel - 0.25) * 0.5);

    diffuseColor.rgb *= 1.0 + lightFresnel - darkFresnel;

`,Fd=`
    attribute vec3 groundNormal;
    attribute float shadow;
    attribute float variant;
    // attribute float roadProx;

    uniform float sproutNear;
    uniform float sproutFar;
    uniform float sproutMargin;
    uniform sampler2D noiseMap;
    uniform float shadowFactor;
    // uniform float time;

    varying vec2 vUv;
    varying vec2 vWv;


    varying float vAlphaTest;
    varying float vShadow;
    varying float doDiscard;

    varying float vAO;

    varying vec2 vUvOffset;

    float wuvSize = 512.0;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }
`,Cd=`

    vUv = uv;

    vec4 wPos = modelMatrix * instanceMatrix * vec4(1.0);

    vWv.x = wPos.x / wuvSize;
    vWv.y = wPos.z / wuvSize;

    // objectNormal = groundNormal;
    vNormal = normalMatrix * groundNormal; // mat3(inverse(transpose(modelMatrix * instanceMatrix)));

    vShadow = min(1.0, shadow * min(1.0, max(0.0, wPos.y / 4.0)));

    vAO = max(0.0, min(0.5, position.y)) * 2.0;

    // Get uvLookup  from variant

    //// VARIANT SELECTION

    float fade0 = texture2D(noiseMap, vWv).r;

    // The fade is normally distributed; look up the variant from type thingy whatsit
    float vVariant = variant;

    // If variant is unset in the buffer, set it procedurally
    if(vVariant == 0.0) {
        if(vShadow > 0.1) {
            // Higher chance of fern
            if(fade0 > 0.41) {
                if(fade0 > 0.52) {
                    vVariant = 2.0;
                } else {
                    vVariant = 1.0;
                }
            }
        } else {
            // Lower chance for ferns
            if(fade0 > 0.46) {
                if(fade0 > 0.54) {
                    vVariant = 1.0;
                } else {
                    vVariant = 2.0;
                }
            }

            // Also check for gorse
            // if(wPos.y > 150.0) {
            //     if(wPos.y > 200.0) {
            //         if(wPos.y > 230.0) {
            //             vVariant = 3.0;
            //         } else {
            //             // Really high up, bushes must be gorse or generic?
            //             if(vVariant < 2.0) {
            //                 vVariant = 0.0;
            //             } else {
            //                 vVariant = 3.0;
            //             }
            //         }
            //     } else if(vVariant == 2.0) {
            //         vVariant = 3.0;
            //     }
            // }
        }
    }

    vShadow *= shadowFactor;

    // Thinking about rules...
    //  - Gorse higher up
    //  - Soft things alongside the road regardless of elevation
    //  - Ferns only close to trees

    // Should I add more variants?
    //  - nettles and brambles
    //  - cow parsley and generic
    //  - ferns
    //  - two types of gorse
    //  - dock
    //  - ..?

    // Could do variant-specific things here like flattening ferns?
    if(vVariant == 2.0) {
        transformed.y -= 0.1;
    }

    vUvOffset.x = vVariant * 0.25;
    vUvOffset.y = 0.0;

    // Need to replace projectVertex here so we can get mvPosition

    //// MODIFY MV POSITION

    doDiscard = 0.0;

    // TODO can this be done once somewhere?
    float dist = (wPos.x - cameraPosition.x)*(wPos.x - cameraPosition.x) + (wPos.z - cameraPosition.z)*(wPos.z - cameraPosition.z);
    if(dist > sproutNear) {

        transformed.y -= (dist - sproutNear) / sproutMargin;

        if(dist > sproutFar) {
            doDiscard = 1.0;
        }
    }


    #include <project_vertex>

    // Keeping this here as a maybe.
    if(-mvPosition.z < 10.0) {
        vAlphaTest = 0.5;
    } else {
        vAlphaTest = max(0.2, 0.5 - (-mvPosition.z-10.0) / 110.0);
    }

    // ANIMATION TESTING
    // float tt = time * 0.05;
    // vec2 blowUV = vec2(vGGv.x + tt, vGGv.y + tt);
    // if(uv.y > 0.5) {
    //     float blow = texture2D(noiseMap, blowUV).r;
    //     transformed.x += blow * 0.2;//sin(blow) * 0.2;
    //     transformed.z += blow * 0.2;//cos(blow) * 0.2;
    // }


`,_d=`

    uniform sampler2D noiseMap;
    uniform float radiance;

    varying vec2 vUv;
    varying vec2 vUvOffset;
    varying float vAlphaTest;

    varying float vShadow;
    varying float vAO;
    varying float doDiscard;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }


`,Id=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,kd=`

    // Don't draw beyond view dist?
    if(doDiscard > 0.0) {
        discard;
    }

    // Need to alter vLightGrass
    vec4 texelColor = texture2D( map, vUv + vUvOffset );// * (1.0 - vLightGrass * 0.25);

    if(texelColor.a < vAlphaTest) {
        discard;
    }

    diffuseColor *= texelColor;

    //// PREP EMISSIVE?

    totalEmissiveRadiance = texelColor.rgb * radiance * vAO;//texelColor.rgb * 2.0; // * (1.0 - vLightGrass * 0.8);

`,vr=`
    attribute float shadow;
    varying float vShadow;
	uniform float shadowFactor;
`,wr=`
    vShadow = shadow * shadowFactor;
`,xr=`
    varying float vShadow;
`,ht={value:.5};function Wi(h){return s=>{s.uniforms.shadowFactor=ht,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",`#include <displacementmap_pars_vertex>
`+vr),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",`#include <displacementmap_vertex>
`+wr),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+xr),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>")}}const Td=`

GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

#ifdef USE_CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometry.viewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

        // TODO Could have some fun here to improve the night lighting?
		getSpotLightInfo( spotLight, geometry, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, geometry, directLight );

		//// MAGIC LINE TO OVERRIDE DIRECTIONAL LIGHT SHADOW ////

        // TODO - might be best to change the underlying fragment for the scene?

        directLight.color *= 1.0 - min(1.0, vShadow);

        /////////////////////////////////////////////////////////

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );

		}
		#pragma unroll_loop_end

	#endif

	//// SHADOW EFFECT ON AMBIENT
	
	irradiance *= 1.75 - min(1.0, max(0.75, vShadow));

	////

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`;Zt.lights_fragment_begin_shadow=Td;const Ks=`
    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;
`,Pd=`
    vFresnelPos = vec4(modelMatrix * vec4( position, 1.0 )).xyz;
    vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

`,Qs=`

    uniform float fresnelIntensity;

    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;

`,Ed=`

    float fresnel = 1.0 - max( 0.0, dot( normalize(cameraPosition - vFresnelPos), vFresnelNorm ) );
    
    float lightFresnel = max(0.0, (fresnel - 0.75)) * 4.0;
    lightFresnel *= lightFresnel;
    lightFresnel *= (1.0 - vShadow);
    lightFresnel *= fresnelIntensity;
    
    float darkFresnel = 1.0 - min(1.0, fresnel * 1.3333);
    darkFresnel *= fresnelIntensity;
    darkFresnel = 0.25 + min(0.25, max(0.0, darkFresnel - 0.25) * 0.5);

    diffuseColor.rgb *= 1.0 + lightFresnel - darkFresnel;

`;let Nd=0,$e,Be=7,et=0,gi,ka=.02;const b={normVec:new f,vecA:new f},xe=class xe{constructor(s){a(this,"mesh");a(this,"geo");a(this,"mat");a(this,"node");a(this,"o",new f);a(this,"headIndex");a(this,"tailIndex");a(this,"genIndex0",[]);a(this,"genIndex1",[]);a(this,"genNodeCount",0);a(this,"vertCount",0);a(this,"index0",[]);a(this,"index1",[]);a(this,"bounds",{maxX:0,minX:0,maxY:0,minY:0,maxZ:0,minZ:0});a(this,"curLod",0);a(this,"genIndex",0);a(this,"indexArr");a(this,"posArr");a(this,"normArr");a(this,"uvA");a(this,"uvB");a(this,"id");a(this,"index0Size",0);a(this,"index1Size",0);this.id=Nd++,$e=s,this.mat=this.getMaterial(),Be=this.getRoadWidth(),gi=10/(Be*2),xe.uvStep=gi,et=0,this.geo=new tt,this.mesh=new kt(this.geo,this.mat),this.mesh.matrixAutoUpdate=!1,this.mesh.receiveShadow=!0,this.vertCount=($e*10+1)*2,this.geo.setAttribute("position",new Ce(new Float32Array(this.vertCount*3),3)),this.geo.attributes.position.setUsage(Ge),this.geo.setAttribute("normal",new Ce(new Float32Array(this.vertCount*3),3)),this.geo.attributes.normal.setUsage(Ge),this.geo.computeVertexNormals=()=>{},this.geo.setAttribute("uv",new Ce(new Float32Array(this.vertCount*2),2)),this.geo.attributes.uv.setUsage(Ge),this.geo.boundingSphere=new To;let e=($e-1)*2*3,i=($e*10+1)*2*3;if(this.lod1IndexStart=e+6,xe.indexTemplateNodeCount!==$e){xe.indexTemplate=[],xe.indexTemplate.length=e+i,xe.indexTemplateNodeCount=$e,xe.uv0=[];for(let n=0;n<=$e;n++)xe.uv0.push(n,0,n,1)}this.geo.setIndex(xe.indexTemplate),this.indexArr=this.geo.index.array,this.lod0LiveIndex=0,this.lod0IndexIndex=0,this.lod1LiveIndex=0,this.lod1IndexIndex=this.lod1IndexStart,this.posArr=this.geo.attributes.position.array,this.normArr=this.geo.attributes.normal.array,this.uvArr=this.geo.attributes.uv.array}static reset(){console.log("Hitting the road segment reset"),delete xe.indexTemplate}getMaterial(){return new V}getRoadWidth(){return 3.2}destroy(){this.geo.dispose(),delete this.headNode}initGeneration(s){this.headNode=s,this.node=s,this.headIndex=s.i,this.tailIndex=s.i+$e,this.mesh.position.copy(this.node.p),this.mesh.position.y=0,this.o.copy(this.mesh.position),this.lod0IndexIndex=0,this.lod1IndexIndex=this.lod1IndexStart,this.genIndex=0,this.uvIndex=0,this.genIndex0=[],this.genIndex1=[],this.genNodeCount=0,et%=10,b.na=this.node,b.normVec.copy(b.na.nextFine.p).sub(b.na.p).normalize(),b.vecA.copy(b.normVec),b.vecA.set(-b.na.n.x,0,-b.na.n.z),b.normVec.cross(b.vecA);let e=ka;this.posArr[this.genIndex]=this.node.p.x-this.node.n.x*Be-this.o.x,this.normArr[this.genIndex++]=b.normVec.x,this.posArr[this.genIndex]=this.node.p.y+e,this.normArr[this.genIndex++]=b.normVec.y,this.posArr[this.genIndex]=this.node.p.z-this.node.n.z*Be-this.o.z,this.normArr[this.genIndex++]=b.normVec.z,this.posArr[this.genIndex]=this.node.p.x+this.node.n.x*Be-this.o.x,this.normArr[this.genIndex++]=b.normVec.x,this.posArr[this.genIndex]=this.node.p.y+e,this.normArr[this.genIndex++]=b.normVec.y,this.posArr[this.genIndex]=this.node.p.z+this.node.n.z*Be-this.o.z,this.normArr[this.genIndex++]=b.normVec.z,this.uvArr[this.uvIndex++]=0,this.uvArr[this.uvIndex++]=et,this.uvArr[this.uvIndex++]=1,this.uvArr[this.uvIndex++]=et,this.bounds.minX=this.node.p.x,this.bounds.maxX=this.bounds.minX,this.bounds.minY=this.node.p.y,this.bounds.maxY=this.bounds.minY,this.bounds.minZ=this.node.p.z,this.bounds.maxZ=this.bounds.minZ}genNext(){for(b.na=this.node,b.nb=this.node.next,b.ba=this.node.bridge?1:0,b.bb=this.node.next.bridge?1:0,b.genNodeCountA=this.genNodeCount,b.roadNodeCount=0;b.na.nextFine&&b.na.i!==b.nb.i&&(b.na=b.na.nextFine,!!b.na.nextFine);){b.a=this.genNodeCount*2,b.b=b.a+1,b.c=b.a+2,b.d=b.a+3,this.indexArr[this.lod1IndexIndex++]=b.a,this.indexArr[this.lod1IndexIndex++]=b.b,this.indexArr[this.lod1IndexIndex++]=b.c,this.indexArr[this.lod1IndexIndex++]=b.b,this.indexArr[this.lod1IndexIndex++]=b.d,this.indexArr[this.lod1IndexIndex++]=b.c,b.normVec.copy(b.na.nextFine.p).sub(b.na.p).normalize(),b.vecA.copy(b.normVec),b.vecA.set(-b.na.n.x,0,-b.na.n.z),b.normVec.cross(b.vecA);let e=ka;this.posArr[this.genIndex]=b.na.p.x-b.na.n.x*Be-this.o.x,this.normArr[this.genIndex++]=b.normVec.x,this.posArr[this.genIndex]=b.na.p.y+e,this.normArr[this.genIndex++]=b.normVec.y,this.posArr[this.genIndex]=b.na.p.z-b.na.n.z*Be-this.o.z,this.normArr[this.genIndex++]=b.normVec.z,this.posArr[this.genIndex]=b.na.p.x+b.na.n.x*Be-this.o.x,this.normArr[this.genIndex++]=b.normVec.x,this.posArr[this.genIndex]=b.na.p.y+e,this.normArr[this.genIndex++]=b.normVec.y,this.posArr[this.genIndex]=b.na.p.z+b.na.n.z*Be-this.o.z,this.normArr[this.genIndex++]=b.normVec.z,this.customGenNext(b.na),this.genNodeCount++,b.roadNodeCount++}b.uvDist=gi/b.roadNodeCount;let s=et;for(b.i=0;b.i<b.roadNodeCount;b.i++)et+=b.uvDist,this.uvArr[this.uvIndex++]=0,this.uvArr[this.uvIndex++]=et,this.uvArr[this.uvIndex++]=1,this.uvArr[this.uvIndex++]=et,this.customGenFine(this.node,this.node.next,s,s+gi,b.i/b.roadNodeCount,(b.i+1)/b.roadNodeCount);return this.curUV=et,b.a=b.genNodeCountA*2,b.b=b.a+1,b.c=this.genNodeCount*2,b.d=b.c+1,this.indexArr[this.lod0IndexIndex++]=b.a,this.indexArr[this.lod0IndexIndex++]=b.b,this.indexArr[this.lod0IndexIndex++]=b.c,this.indexArr[this.lod0IndexIndex++]=b.b,this.indexArr[this.lod0IndexIndex++]=b.d,this.indexArr[this.lod0IndexIndex++]=b.c,this.node=this.node.next,this.node.p.x<this.bounds.minX?this.bounds.minX=this.node.p.x:this.node.p.x>this.bounds.maxX&&(this.bounds.maxX=this.node.p.x),this.node.p.y<this.bounds.minY?this.bounds.minY=this.node.p.y:this.node.p.y>this.bounds.maxY&&(this.bounds.maxY=this.node.p.y),this.node.p.z<this.bounds.minZ?this.bounds.minZ=this.node.p.z:this.node.p.z>this.bounds.maxZ&&(this.bounds.maxZ=this.node.p.z),this.node.nextFine&&this.node.i>=this.tailIndex}finalise(){this.curLod=0,this.lod0LiveIndex=this.lod0IndexIndex,this.lod1LiveIndex=this.lod1IndexIndex,this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.geo.attributes.uv.needsUpdate=!0,this.geo.index.needsUpdate=!0,this.geo.boundingSphere.center.set((this.bounds.maxX+this.bounds.minX)/2-this.mesh.position.x,(this.bounds.maxY+this.bounds.minY)/2-this.mesh.position.y,(this.bounds.maxZ+this.bounds.minZ)/2-this.mesh.position.z),this.geo.boundingSphere.radius=Math.sqrt((this.bounds.maxX-this.bounds.minX)*(this.bounds.maxX-this.bounds.minX)+(this.bounds.maxY-this.bounds.minY)*(this.bounds.maxY-this.bounds.minY)+(this.bounds.maxZ-this.bounds.minZ)*(this.bounds.maxZ-this.bounds.minZ))/2+5,this.mesh.updateMatrix(),p.vehicleIndex>=this.headIndex-$e/2?this.upgrade():this.geo.setDrawRange(0,this.lod0LiveIndex)}upgrade(){this.curLod!=1&&(this.curLod=1,this.geo.setDrawRange(this.lod1IndexStart,this.lod1LiveIndex-this.lod1IndexStart))}downgrade(){this.curLod!=0&&(this.curLod=0,this.geo.setDrawRange(0,this.lod0LiveIndex))}};a(xe,"indexTemplate",null),a(xe,"indexTemplateNodeCount",0),a(xe,"uvStep",10);let Ai=xe;const ui={pars_vert:`
        attribute float bridge;
        attribute float paintSolid;
        attribute float paintSolidLeft;
        attribute float paintSolidRight;
        attribute float paintMergeLeft;
        attribute float paintMergeRight;

        uniform float textureStretch;

        varying float vBridge;
        varying float vSolid;
        varying float vSolidLeft;
        varying float vSolidRight;
        varying float vMergeLeft;
        varying float vMergeRight;
        varying float vOverlayFactor;

        varying vec2 vRoadUv;

    `,vert:`
        vBridge = bridge;
        vSolid = paintSolid;
        vSolidLeft = paintSolidLeft;
        vSolidRight = paintSolidRight;
        vMergeLeft = paintMergeLeft;
        vMergeRight = paintMergeRight;

        // Use shadow to inform overlay
        vOverlayFactor = saturate(vShadow * 3.0);
        
        vRoadUv = vMapUv;
        vRoadUv.y /= textureStretch;

    `,pars_frag:`
        uniform sampler2D overlayMap;
        uniform bool hasOverlay;

        uniform bool hasPaint;

        uniform sampler2D dashedMap;
        // uniform sampler2D dashedLongMap;
        uniform sampler2D solidMap;
        uniform sampler2D solidLeftMap;
        uniform sampler2D solidRightMap;
        uniform sampler2D mergeLeftMap;
        uniform sampler2D mergeRightMap;

        varying float vBridge;
        varying float vSolid;
        varying float vSolidLeft;
        varying float vSolidRight;
        varying float vMergeLeft;
        varying float vMergeRight;
        varying float vOverlayFactor;

        varying vec2 vRoadUv;
    `,frag:`
        #ifdef USE_MAP

            //// BASE            

            vec4 texelColor = texture2D( map, vRoadUv );

            // Bridge has solid alpha
            texelColor.a = max(vBridge, texelColor.a);

            // TODO do we even want radiance here? seems strange for the road specifically
            // Especially if it's done on paint lines
            totalEmissiveRadiance = texelColor.rgb * radiance;

            //// PAINT

            if(hasPaint) {

                vec4 paintCol = texture( dashedMap, vMapUv, -0.3 );

                float wSolid = smoothstep(0.49, 0.51, vSolid);

                float wSolidLeft = smoothstep(0.49, 0.51, vSolidLeft);
                float wSolidRight = smoothstep(0.49, 0.51, vSolidRight);
            
                float wMergeLeft = smoothstep(0.49, 0.51, vMergeLeft)  * (1.0 - ceil(max(wSolidLeft, wSolidRight)));
                float wMergeRight = smoothstep(0.49, 0.51, vMergeRight)  * (1.0 - ceil(max(wSolidLeft, wSolidRight)));
                
                if(wMergeLeft + wMergeRight > 0.0) {
                    paintCol = mix(paintCol, texture( mergeLeftMap, vMapUv, -0.3 ), wMergeLeft);
                    paintCol = mix(paintCol, texture( mergeRightMap, vMapUv, -0.3 ), wMergeRight);
                }
                if(wSolidRight + wSolidLeft > 0.0) {
                    paintCol = mix(paintCol, texture( solidRightMap, vMapUv, -0.3 ), wSolidRight);
                    paintCol = mix(paintCol, texture( solidLeftMap, vMapUv, -0.3 ), wSolidLeft);
                    paintCol = mix(paintCol, texture( solidMap, vMapUv, -0.3 ), wSolid);
                }

                texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);
                
                // if(vSolid > 0.499) {
                //     vec4 paintCol = texture2D( solidMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);
                // } else if(vSolidLeft > 0.499) {
                //     vec4 paintCol = texture2D( solidLeftMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);
                // } else if(vSolidRight > 0.499) {
                //     vec4 paintCol = texture2D( solidRightMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);
                // } else if(vMergeLeft > 0.499) {
                //     vec4 paintCol = texture2D( mergeLeftMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);                
                // } else if(vMergeRight > 0.499) {
                //     vec4 paintCol = texture2D( mergeRightMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, paintCol.rgb, paintCol.a);                
                // } else {
                //     // Dash
                //     vec4 dashColor = texture2D( dashedMap, vMapUv );
                //     texelColor.rgb = mix(texelColor.rgb, dashColor.rgb, dashColor.a);
                // }
                
            }

            //// OVERLAY

            if(hasOverlay && vOverlayFactor > 0.0) {
                vec4 overlayCol = texture2D(overlayMap, vRoadUv);
                texelColor.rgb = mix(texelColor.rgb, overlayCol.rgb, vOverlayFactor * overlayCol.a);
            }

            diffuseColor *= texelColor;

        #endif
    `};class Jg extends Ai{constructor(...e){super(...e);a(this,"bridgeIndex");a(this,"bridgeArr");a(this,"shadowIndex");a(this,"shadowArr");a(this,"lerpConstraints",{paintSolid:null,paintSolidLeft:null,paintSolidRight:null,paintMergeLeft:null,paintMergeRight:null});a(this,"nextSolidLerp",null);this.geo.setAttribute("bridge",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.bridge.setUsage(Ge),this.bridgeArr=this.geo.attributes.bridge.array,this.geo.setAttribute("shadow",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.shadow.setUsage(Ge),this.shadowArr=this.geo.attributes.shadow.array,this.geo.setAttribute("paintSolid",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.paintSolid.setUsage(Ge),this.solidArr=this.geo.attributes.paintSolid.array,this.geo.setAttribute("paintSolidLeft",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.paintSolidLeft.setUsage(Ge),this.solidLeftArr=this.geo.attributes.paintSolidLeft.array,this.geo.setAttribute("paintSolidRight",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.paintSolidRight.setUsage(Ge),this.solidRightArr=this.geo.attributes.paintSolidRight.array,this.geo.setAttribute("paintMergeLeft",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.paintMergeLeft.setUsage(Ge),this.mergeLeftArr=this.geo.attributes.paintMergeLeft.array,this.geo.setAttribute("paintMergeRight",new Ce(new Float32Array(this.vertCount),1)),this.geo.attributes.paintMergeRight.setUsage(Ge),this.mergeRightArr=this.geo.attributes.paintMergeRight.array}getMaterial(){return O}getRoadWidth(){return ze}initGeneration(...e){super.initGeneration(...e),this.bridgeIndex=0,this.bridgeArr[this.bridgeIndex++]=this.node.bridge?1:0,this.bridgeArr[this.bridgeIndex++]=this.node.bridge?1:0,this.shadowIndex=0,this.shadowArr[this.shadowIndex++]=this.node.shadowLeft??0,this.shadowArr[this.shadowIndex++]=this.node.shadowRight??0,this.solidIndex=0,this.solidLeftIndex=0,this.solidRightIndex=0,this.mergeLeftIndex=0,this.mergeRightIndex=0;let i=this.headNode;for(;i.i<this.tailIndex;)i=i.next;i.paintMergeLeft=0,i.paintMergeRight=0;let n=i.next;i.paintSolidLeftWeight=n.paintSolidLeftWeight,i.paintSolidRightWeight=n.paintSolidRightWeight}customGenNext(e){this.shadowArr[this.shadowIndex++]=e.shadowLeft??0,this.shadowArr[this.shadowIndex++]=e.shadowRight??0}getPaintWeight(e,i,n,t,c,m,w,S=!1){let C=this.lerpConstraints[e],F;if(i==n)C!==null?(F=C,this.lerpConstraints[e]=null):F=i?1:0;else{let _=Math.ceil(t),T=Math.ceil(c);if(_==T)F=i?1:0;else{let U=c-t,ie=(_-t)/U;if(S&&n&&T-_>=2&&(ie+=(T-_-1)/U),F=C,this.lerpConstraints[e]=null,F==null&&(F=m<ie?i?1:0:n?1:0),m<ie&&w>ie){let qe=(ie-m)/(w-m);this.lerpConstraints[e]=F+(.5-F)/qe}}}return F}customGenFine(e,i,n,t,c,m){let w=i.bridge?1:0,S=i.bridge?1:0;this.bridgeArr[this.bridgeIndex++]=w*(1-c)+S*c,this.bridgeArr[this.bridgeIndex++]=w*(1-c)+S*c,e.paintSolid=e.paintSolidLeftWeight>.5&&e.paintSolidRightWeight>.5,i.paintSolid=i.paintSolidLeftWeight>.5&&i.paintSolidRightWeight>.5;let C=this.getPaintWeight("paintSolid",e.paintSolid,i.paintSolid,n,t,c,m);this.solidArr[this.solidIndex++]=C,this.solidArr[this.solidIndex++]=C,e.paintSolidLeft=e.paintSolidLeftWeight>.5,i.paintSolidLeft=i.paintSolidLeftWeight>.5;let F=this.getPaintWeight("paintSolidLeft",e.paintSolidLeft,i.paintSolidLeft,n,t,c,m);this.solidLeftArr[this.solidLeftIndex++]=F,this.solidLeftArr[this.solidLeftIndex++]=F,e.paintSolidRight=e.paintSolidRightWeight>.5,i.paintSolidRight=i.paintSolidRightWeight>.5,F=this.getPaintWeight("paintSolidRight",e.paintSolidRight,i.paintSolidRight,n,t,c,m),this.solidRightArr[this.solidRightIndex++]=F,this.solidRightArr[this.solidRightIndex++]=F,F=this.getPaintWeight("paintMergeLeft",!!e.paintMergeLeft,!!i.paintMergeLeft,n,t,c,m,!0),this.mergeLeftArr[this.mergeLeftIndex++]=F,this.mergeLeftArr[this.mergeLeftIndex++]=F,F=this.getPaintWeight("paintMergeRight",!!e.paintMergeRight,!!i.paintMergeRight,n,t,c,m,!0),this.mergeRightArr[this.mergeRightIndex++]=F,this.mergeRightArr[this.mergeRightIndex++]=F}finalise(){super.finalise(),this.customGenFine(this.node,this.node.next,this.curUV,this.curUV+Ai.uvStep,0,1),this.geo.attributes.bridge.needsUpdate=!0,this.geo.attributes.shadow.needsUpdate=!0,this.geo.attributes.paintSolid.needsUpdate=!0,this.geo.attributes.paintSolidLeft.needsUpdate=!0,this.geo.attributes.paintSolidRight.needsUpdate=!0,this.geo.attributes.paintMergeLeft.needsUpdate=!0,this.geo.attributes.paintMergeRight.needsUpdate=!0}regenerateShadows(){for(this.shadowIndex=0,this.node=this.headNode;this.node.next.prev.i<=this.tailIndex;)this.shadowArr[this.shadowIndex++]=this.node.shadowLeft??0,this.shadowArr[this.shadowIndex++]=this.node.shadowRight??0,this.node=this.node.nextFine;this.geo.attributes.shadow.needsUpdate=!0}}const yr=`
varying vec3 vViewPosition;

struct LambertMaterial {

	vec3 diffuseColor;
	float specularStrength;

};

void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_Direct_Lambert_Spot( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight, float blend ) {

	// Might be something more intelligent I could do here?

	//saturate( (0.1 - abs(dot( geometry.normal, directLight.direction )) * 0.1 ) * blend );

	float dotNL = 0.1 + (1.0 - abs(dot( geometry.normal, directLight.direction ))) * 0.1;
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_Direct_Spot          RE_Direct_Lambert_Spot
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`,Sr=`

GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

#ifdef USE_CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE

	float dotNVi = saturate( dot( normal, geometry.viewDir ) );

	if ( material.iridescenceThickness == 0.0 ) {

		material.iridescence = 0.0;

	} else {

		material.iridescence = saturate( material.iridescence );

	}

	if ( material.iridescence > 0.0 ) {

		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );

		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );

	}

#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometry, directLight );

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif

		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif

		#undef SPOT_LIGHT_MAP_INDEX

		// Could darken it at the bottom...
		// directLight.color *= vUv.y*2.0;

		// Could also pass this in so we know what to do with the normal?

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif

		// - max(0.0, (1.0 - vRoadProx)) * (1.0 - vUv.y)
		RE_Direct_Spot( directLight, geometry, material, reflectedLight, 1.0);

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, geometry, directLight );

        //// MAGIC LINE TO OVERRIDE DIRECTIONAL LIGHT SHADOW ////

        // TODO - might be best to change the underlying fragment for the scene?

        directLight.color *= 1.0 - vShadow;

        /////////////////////////////////////////////////////////

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,Od=""+new URL("../assets/noise_fine.592be1a0.webp",import.meta.url).href,zd=""+new URL("../assets/noise_finer.98c1753c.webp",import.meta.url).href,xt="data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAAAAAAAAAAAAAAVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABAAAAJrDyABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Hd=""+new URL("../assets/sea_waves.63ff8729.webp",import.meta.url).href,Ta=""+new URL("../assets/signs.c90afd62.webp",import.meta.url).href,Ud="data:image/webp;base64,UklGRlgBAABXRUJQVlA4WAoAAAAQAAAADwAADwAAQUxQSMQAAAANgGPb2rHnPO/7f7/tKlZnlU6mmiH8bezKSWnbH97fGUNETAD1IiCmTGN/vqcn9X57fXHn1MUnZnK/tj8Vu1o8tkFPzv2Vwe9P9vct7/2SnrfLgDL4Z/pKJ1JMGk+EsnLN64J/u6yEMmBEBbWEH3mRuAYoG239eAHeLnpFKc8nLr6HR833fmcsiMZWnn85DM6mmfNALPPFsQWcb420aLzf8M9SVAB7bXu2zTJvKycRP/VvpSUrgolZQuPvs5M3pfh3uUxTVlA4IBgAAAAwAQCdASoQABAAAUAmJaQAA3AA/vz0AABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Wd=`

uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {

	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	#if defined ( LEGACY_LIGHTS )

		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {

			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );

		}

		return 1.0;

	#else

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	#endif

}

float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

	return smoothstep( coneCosine, penumbraCosine, angleCosine );

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {

		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;

	}

#endif


#if NUM_POINT_LIGHTS > 0

	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};

	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {

		vec3 lVector = pointLight.position - geometry.position;

		light.direction = normalize( lVector );

		float lightDistance = length( lVector );

		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );

	}

#endif


#if NUM_SPOT_LIGHTS > 0

	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};

	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];

	// light is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {

		vec3 lVector = spotLight.position - geometry.position;

		light.direction = normalize( lVector );

		float angleCos = dot( light.direction, spotLight.direction );

		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );

		if ( spotAttenuation > 0.0 ) {

			float lightDistance = length( lVector );

			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );

		} else {

			light.color = vec3( 0.0 );
			light.visible = false;

		}

	}

#endif


#if NUM_RECT_AREA_LIGHTS > 0

	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {

		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		return irradiance;

	}

#endif
`,$=k(xt),si=k(Od,4,void 0,De),Bd=k(zd,4,void 0,De),$g=k(Ud,1);function eu(){Zt.fog_pars_vertex=Oh,Zt.fog_vertex=zh,Zt.fog_pars_fragment=Hh,Zt.fog_fragment=Uh}function Vd(h,s){var t;Ia.length==2&&h=="winter"?A.userData.seasonIndex.value=3:A.userData.seasonIndex.value=Ia.indexOf(h),A.userData.grassMap.value=k(s.maps.grass,4,void 0,void 0),A.userData.forestMap.value=k(s.maps.forest),A.userData.heatherMap.value=k(s.maps.heather),A.userData.gravelMap.value=k(s.maps.gravel),A.userData.sandMap.value=k(s.maps.sand),A.userData.rockMap.value=k(s.maps.rock),A.userData.rockMapBump.value=k(s.maps.rockBump,4,dt,De),A.userData.detailNearMap.value=k(s.maps.detailNear,4,dt,De),A.userData.detailFarMap.value=k(s.maps.detailFar,4,dt,De),A.userData.grassVariationMap.value=k(s.maps.grassVariation,4,dt,De),A.userData.grassColA.value=Ut(s.ground.grassColA),A.userData.grassColB.value=Ut(s.ground.grassColB),A.userData.peakColA.value=Ut(s.ground.peakColA),A.userData.peakColB.value=Ut(s.ground.peakColB),A.userData.fieldDiscolouration.value=Bo(s.ground.fieldDiscolouration),A.userData.radiance.value=s.lights.radiance??0,A.displacementMap=A.userData.rockMapBump.value,A.userData.roadCol.value=Ut(s.colours.road),A.userData.fresnelIntensity.value=s.lights.fresnelFactor??1,ve.map=k(s.maps.grassSprites,4,rt),me.map=k(s.maps.bushes,2,rt);let e=Fi?s.maps.roadSingle:s.maps.road,i=!!e.paintDashed;O.userData.hasPaint.value=i,O.map=k(e.base,i?4:16),O.userData.dashedMap.value=i?k(e.paintDashed,16):void 0,O.userData.mergeLeftMap.value=i?k(e.paintMergeLeft,16):void 0,O.userData.mergeRightMap.value=i?k(e.paintMergeRight,16):void 0,O.userData.solidMap.value=i?k(e.paintSolid,16):void 0,O.userData.solidLeftMap.value=i?k(e.paintSolidLeft,16):void 0,O.userData.solidRightMap.value=i?k(e.paintSolidRight,16):void 0;let n=!!e.overlay;O.userData.hasOverlay.value=n,O.userData.overlayMap.value=n?k(e.overlay,4):void 0,O.userData.textureStretch.value=e.stretch??1,Y.radiance.value=s.lights.radiance?s.lights.radiance/2:0,Y.discolourationFactor.value=s.effects.treeDiscolouration?s.effects.treeDiscolouration:1,Y.hasSnow.value=!!s.effects.hasSnow,Z.map=k(s.maps.imposterMap,0,rt),Z.userData.mapB.value=k(s.maps.imposterMapB,0,rt),Z.normalMap=k(s.maps.imposterNorm,0,rt,De),Z.userData.normalMapB.value=k(s.maps.imposterNormB,1,rt,De),Z.uniformsNeedUpdate=!0,Z.alphaTest=s.foliage.imposterAlphaTest;for(let c=0;c<2;c++){let m=c==0?rt:dt;Ki[c].map=k(s.maps.trees[c].d,4,m),c==0?Ki[c].normalMap=k(s.maps.trees[c].n,4,m,De):Ki[c].alphaMap=k(s.maps.trees[c].n,4,m)}ve.alphaTest=s.foliage.grassAlphaTest,me.alphaTest=s.foliage.bushAlphaTest,oe.color.setHex(s.water.base),oe.userData.body.value.setHex(s.water.body),oe.userData.highlight.value.setHex(s.water.highlight),N.map=k(s.maps.clouds,4,void 0,De),N.userData.highlight.value.setHex(s.clouds.highlight),N.userData.lowlight.value.setHex(s.clouds.lowlight),N.userData.shelfHeight0.value=s.clouds.shelfHeight0,N.userData.shelfHeight1.value=s.clouds.shelfHeight1,N.userData.skyScale0.value=s.clouds.skyScale0,N.userData.skyScale1.value=s.clouds.skyScale1,N.userData.mode.value=s.clouds.mode,Di.map=k(s.maps.walls.barrier,8,dt),Di.normalMap=k(s.maps.walls.barrierNorm,8,void 0,De),Js.map=k(s.maps.walls.seaWall,8,ca),Li.map=k(s.maps.walls.fence,8,dt),Li.normalMap=k(s.maps.walls.fenceNorm,8,void 0,De),Mi.map=k(s.maps.walls.drystone,8,dt),br.map=Mi.map,Ar.map=k(s.maps.bridge,0,ca),$s.emissiveIntensity=Math.min(s.lights.sun.intensity/20,.5),ht.value=((t=s.effects)==null?void 0:t.shadowFactor)??1}function Gd(h){Zd(h.sea.depth,h.sea.waves)}function jd(h){Y.dissolveFar.value=h.lod1Horizon*10,Y.dissolveInterval.value=Math.floor(h.lod1Horizon*10*.3),Y.dissolveNear.value=Y.dissolveFar.value-Y.dissolveInterval.value,Z.userData.dissolveFar.value=Y.dissolveNear.value+Y.dissolveInterval.value*.6,Z.userData.dissolveInterval.value=Y.dissolveInterval.value,Z.userData.dissolveNear.value=Z.userData.dissolveFar.value-Z.userData.dissolveInterval.value,ve.userData.sproutFar.value=(h.lod1Horizon*12.5)**2,ve.userData.sproutNear.value=(h.lod1Horizon*12.5*.5)**2,me.userData.sproutFar.value=ve.userData.sproutFar.value,me.userData.sproutNear.value=ve.userData.sproutNear.value,N.userData.altitude.value=h.cloudAltitude,A.userData.sinkDist.value=h.lod0Horizon}const A=new V({map:k(xt),displacementMap:k(xt),fog:!0});A.needsCameraPosition=!0;A.userData.grassMap={value:null};A.userData.sandMap={value:null};A.userData.rockMap={value:null};A.userData.rockMapBump={value:null};A.userData.gravelMap={value:null};A.userData.heatherMap={value:null};A.userData.forestMap={value:null};A.userData.detailNearMap={value:null};A.userData.detailFarMap={value:null};A.userData.grassVariationMap={value:null};A.userData.fadeFine={value:si};A.userData.roadCol={value:[]};A.userData.fresnelIntensity={value:.5};A.userData.radiance={value:0};A.userData.grassColA={value:[]};A.userData.grassColB={value:[]};A.userData.peakColA={value:[]};A.userData.peakColB={value:[]};A.userData.fieldDiscolouration={value:[]};A.userData.vehicleIndex={value:0};A.userData.sinkDist={value:400};A.userData.seasonIndex={value:1};A.onBeforeCompile=h=>(h.uniforms.grassMap=A.userData.grassMap,h.uniforms.sandMap=A.userData.sandMap,h.uniforms.rockMap=A.userData.rockMap,h.uniforms.rockMapBump=A.userData.rockMapBump,h.uniforms.gravelMap=A.userData.gravelMap,h.uniforms.heatherMap=A.userData.heatherMap,h.uniforms.forestMap=A.userData.forestMap,h.uniforms.detailNearMap=A.userData.detailNearMap,h.uniforms.detailFarMap=A.userData.detailFarMap,h.uniforms.grassVariationMap=A.userData.grassVariationMap,h.uniforms.fadeFine=A.userData.fadeFine,h.uniforms.grassColA=A.userData.grassColA,h.uniforms.grassColB=A.userData.grassColB,h.uniforms.peakColA=A.userData.peakColA,h.uniforms.peakColB=A.userData.peakColB,h.uniforms.fieldDiscolouration=A.userData.fieldDiscolouration,h.uniforms.roadCol=A.userData.roadCol,h.uniforms.fresnelIntensity=A.userData.fresnelIntensity,h.uniforms.radiance=A.userData.radiance,h.uniforms.sinkDist=A.userData.sinkDist,h.uniforms.vehicleIndex=A.userData.vehicleIndex,h.uniforms.shadowFactor=ht,h.uniforms.seasonIndex=A.userData.seasonIndex,h.vertexShader=h.vertexShader.replace("#include <displacementmap_pars_vertex>",Yh+Ks),h.vertexShader=h.vertexShader.replace("#include <displacementmap_vertex>",qh),h.vertexShader=h.vertexShader.replace("#include <project_vertex>",""),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),h.fragmentShader=h.fragmentShader.replace("#include <map_pars_fragment>",Kh+Qs),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",Qh+Jh),h.fragmentShader=h.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),h);const O=new V({map:k(xt),alphaTest:.75});O.needsCameraPosition=!0;O.userData.hasPaint={value:!0};O.userData.dashedMap={value:$};O.userData.solidMap={value:$};O.userData.solidLeftMap={value:$};O.userData.solidRightMap={value:$};O.userData.mergeLeftMap={value:$};O.userData.mergeRightMap={value:$};O.userData.textureStretch={value:1};O.userData.overlayMap={value:$};O.userData.hasOverlay={value:!1};O.onBeforeCompile=h=>(h.uniforms.fresnelIntensity=A.userData.fresnelIntensity,h.uniforms.radiance=A.userData.radiance,h.uniforms.overlayMap=O.userData.overlayMap,h.uniforms.hasOverlay=O.userData.hasOverlay,h.uniforms.textureStretch=O.userData.textureStretch,h.uniforms.hasPaint=O.userData.hasPaint,h.uniforms.dashedMap=O.userData.dashedMap,h.uniforms.mergeLeftMap=O.userData.mergeLeftMap,h.uniforms.mergeRightMap=O.userData.mergeRightMap,h.uniforms.solidMap=O.userData.solidMap,h.uniforms.solidLeftMap=O.userData.solidLeftMap,h.uniforms.solidRightMap=O.userData.solidRightMap,h.uniforms.shadowFactor=ht,h.vertexShader=h.vertexShader.replace("#include <displacementmap_pars_vertex>",`#include <displacementmap_pars_vertex>
`+ui.pars_vert+vr+Ks),h.vertexShader=h.vertexShader.replace("#include <displacementmap_vertex>",`#include <displacementmap_vertex>
`+wr+ui.vert+Pd),h.fragmentShader=h.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform float radiance;
`+ui.pars_frag+xr+Qs),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",ui.frag+Ed),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),h.fragmentShader=h.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),h);const Xd=new Ze({depthTest:!0,fog:!0,wireframe:!1,toneMapped:!0});Xd.needsCameraPosition=!0;const N=new Ze({depthTest:!1,fog:!0,map:$,toneMapped:!0,side:yt});N.needsCameraPosition=!0;N.userData.highlight={value:new ki(16777215)};N.userData.lowlight={value:new ki(15658734)};N.userData.hasClouds={value:!0};N.userData.camPos={value:new f};N.userData.time={value:0};N.userData.shelfHeight0={value:1e3};N.userData.shelfHeight1={value:1200};N.userData.skyScale0={value:6e3};N.userData.skyScale1={value:3e3};N.userData.mode={value:0};N.userData.altitude={value:200};N.customProgramCacheKey=()=>"clouds";N.onBeforeCompile=h=>(h.uniforms.highlight=N.userData.highlight,h.uniforms.lowlight=N.userData.lowlight,h.uniforms.hasClouds=N.userData.hasClouds,h.uniforms.camPos=N.userData.camPos,h.uniforms.time=N.userData.time,h.uniforms.shelfHeight0=N.userData.shelfHeight0,h.uniforms.shelfHeight1=N.userData.shelfHeight1,h.uniforms.skyScale0=N.userData.skyScale0,h.uniforms.skyScale1=N.userData.skyScale1,h.uniforms.mode=N.userData.mode,h.uniforms.altitude=N.userData.altitude,h.vertexShader=h.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+Wh),h.vertexShader=h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+Bh),h.vertexShader=h.vertexShader.replace("#include <fog_pars_vertex>",Gh),h.vertexShader=h.vertexShader.replace("#include <fog_vertex>",jh),h.vertexShader=h.vertexShader.replace("#include <project_vertex>",Vh),h.fragmentShader=h.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+Xh),h.fragmentShader=h.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
`+Zh),h);let oe=new Ze({});oe.userData.camPos={value:new f};oe.userData.waves={value:k(Hd,4,void 0,Po)};oe.userData.body={value:new ki};oe.userData.highlight={value:new ki};oe.userData.time={value:0};function Zd(h=!1,s=!1){oe.defines={},h&&(oe.defines.WATER_DEPTH=""),s&&(oe.defines.WATER_WAVES=""),oe.onBeforeCompile=e=>(e.uniforms.body=oe.userData.body,e.uniforms.highlight=oe.userData.highlight,e.uniforms.waves=oe.userData.waves,e.uniforms.time=oe.userData.time,e.uniforms.camPos=oe.userData.camPos,e.vertexShader=e.vertexShader.replace("#include <color_pars_vertex>",`#include <color_pars_vertex>
`+$h),e.vertexShader=e.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
`+ed),e.fragmentShader=e.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+td),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+id),e)}oe.needsCameraPosition=!0;const Y={dissolveNear:{value:175},dissolveFar:{value:250},dissolveInterval:{value:75},radiance:{value:.5},discolourationFactor:{value:1},hasSnow:{value:!1}};function Pa(h=!1){let s=new V({map:$,normalMap:h?null:$,alphaMap:h?$:null,alphaTest:h?.4:.5,side:yt,normalMapType:h?null:Ti,forceSinglePass:!0,customProgramCacheKey:()=>"tree"});return s.needsCameraPosition=!0,h?s.onBeforeCompile=e=>(e.uniforms.noiseMap={value:si},e.uniforms.dissolveNear=Y.dissolveNear,e.uniforms.dissolveFar=Y.dissolveFar,e.uniforms.dissolveInterval=Y.dissolveInterval,e.uniforms.discolourationFactor=Y.discolourationFactor,e.uniforms.shadowFactor=ht,e.vertexShader=e.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+Eo),e.vertexShader=e.vertexShader.replace("#include <project_vertex>",No),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Oo),e.fragmentShader=e.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+zo),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Ho),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Uo),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",Wo),e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),e):s.onBeforeCompile=e=>(e.uniforms.noiseMap={value:si},e.uniforms.dissolveNear=Y.dissolveNear,e.uniforms.dissolveFar=Y.dissolveFar,e.uniforms.dissolveInterval=Y.dissolveInterval,e.uniforms.radiance=Y.radiance,e.uniforms.discolourationFactor=Y.discolourationFactor,e.uniforms.shadowFactor=ht,e.uniforms.hasSnow=Y.hasSnow,e.vertexShader=e.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+sd),e.vertexShader=e.vertexShader.replace("#include <project_vertex>",rd),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Ua),e.fragmentShader=e.fragmentShader.replace("#include <alphatest_fragment>",ld),e.fragmentShader=e.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+od),e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+nd),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+hd),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",gd),e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_begin>",cd),e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),e),s}let Ki=[Pa(),Pa(!0)];new V({map:$,alphaTest:.25,side:yt,forceSinglePass:!0});new V({color:110832});const Z=new V({map:k(xt,0,rt),normalMap:k(xt,0,void 0,De),normalMapType:Ti,alphaTest:.5,forceSinglePass:!0});Z.needsCameraPosition=!0;Z.userData.noiseMap={value:si};Z.userData.mapB={value:k(xt)};Z.userData.normalMapB={value:k(xt)};Z.userData.dissolveNear={value:100};Z.userData.dissolveFar={value:200};Z.userData.dissolveInterval={value:100};Z.onBeforeCompile=h=>{h.uniforms.noiseMap=Z.userData.noiseMap,h.uniforms.mapB=Z.userData.mapB,h.uniforms.normalMapB=Z.userData.normalMapB,h.uniforms.dissolveNear=Z.userData.dissolveNear,h.uniforms.dissolveFar=Z.userData.dissolveFar,h.uniforms.dissolveInterval=Z.userData.dissolveInterval,h.uniforms.radiance=Y.radiance,h.uniforms.discolourationFactor=Y.discolourationFactor,h.uniforms.hasSnow=Y.hasSnow,h.uniforms.shadowFactor=ht,h.vertexShader=h.vertexShader.replace("#define LAMBERT",`#define LAMBERT
`+ud),h.vertexShader=h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+pd),h.vertexShader=h.vertexShader.replace("#include <beginnormal_vertex>",fd+`
`+md),h.vertexShader=h.vertexShader.replace("#include <project_vertex>",vd),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",Ua),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",yd),h.fragmentShader=h.fragmentShader.replace("#define LAMBERT",`#define LAMBERT
`+wd),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",xd),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>",Sd),h.fragmentShader=h.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular * totalEmissiveRadiance;")};let Yd=.25;const ve=new V({map:$,alphaTest:Yd,side:yt});ve.needsCameraPosition=!0;ve.userData.noiseMap={value:si};ve.userData.sproutNear={value:100*100};ve.userData.sproutFar={value:200*200};ve.customProgramCacheKey=()=>"grass";ve.onBeforeCompile=h=>{h.uniforms.noiseMap=ve.userData.noiseMap,h.uniforms.sproutNear=ve.userData.sproutNear,h.uniforms.sproutFar=ve.userData.sproutFar,h.uniforms.grassColA=A.userData.grassColA,h.uniforms.grassColB=A.userData.grassColB,h.uniforms.peakColA=A.userData.peakColA,h.uniforms.peakColB=A.userData.peakColB,h.uniforms.grassVariationMap=A.userData.grassVariationMap,h.uniforms.detailFarMap=A.userData.detailFarMap,h.uniforms.fresnelIntensity=A.userData.fresnelIntensity,h.uniforms.radiance=A.userData.radiance,h.uniforms.shadowFactor=ht,h.uniforms.seasonIndex=A.userData.seasonIndex,h.vertexShader=h.vertexShader.replace("#include <common>","#include <common>"+bd+Ks),h.vertexShader=h.vertexShader.replace("#include <project_vertex>",""+Ad),h.fragmentShader=h.fragmentShader.replace("#include <common>","#include <common>"+Dd+Qs),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",Md+`
`+Rd),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",Ld),h.fragmentShader=h.fragmentShader.replace("#include <lights_lambert_pars_fragment>",yr),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>",Sr),h.fragmentShader=h.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};let qd=.5;const me=new V({map:$,alphaTest:qd,side:yt,forceSinglePass:!0});me.needsCameraPosition=!0;me.userData.noiseMap={value:Bd};me.userData.sproutNear={value:100*100};me.userData.sproutFar={value:200*200};me.userData.sproutMargin={value:me.userData.sproutFar.value-me.userData.sproutNear.value};me.onBeforeCompile=h=>{h.uniforms.noiseMap=me.userData.noiseMap,h.uniforms.sproutNear=me.userData.sproutNear,h.uniforms.sproutFar=me.userData.sproutFar,h.uniforms.sproutMargin=me.userData.sproutMargin,h.uniforms.radiance=A.userData.radiance,h.uniforms.shadowFactor=ht,h.vertexShader=h.vertexShader.replace("#include <common>","#include <common>"+Fd),h.vertexShader=h.vertexShader.replace("#include <project_vertex>",""+Cd),h.fragmentShader=h.fragmentShader.replace("#include <common>","#include <common>"+_d),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>",kd),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",Id),h.fragmentShader=h.fragmentShader.replace("#include <lights_lambert_pars_fragment>",yr),h.fragmentShader=h.fragmentShader.replace("#include <lights_fragment_begin>",Sr),h.fragmentShader=h.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};const Di=new V({map:$,normalMap:$,alphaTest:.5,side:yt,normalMapType:Ti,forceSinglePass:!0,customProgramCacheKey:()=>"barrier"});Di.onBeforeCompile=Wi();Di.needsCameraPosition=!0;const Js=new V({map:$,flatShading:!0});Js.onBeforeCompile=Wi();Js.needsCameraPosition=!0;const Li=new V({map:$,normalMap:$,flatShading:!0,alphaTest:.25,side:yt,normalMapType:Ti,forceSinglePass:!0,customProgramCacheKey:()=>"fence"});Li.onBeforeCompile=Wi();Li.needsCameraPosition=!0;const Mi=new V({map:$,flatShading:!0});Mi.onBeforeCompile=Wi();Mi.needsCameraPosition=!0;const br=new V({map:$,flatShading:!0,side:yt});br.needsCameraPosition=!0;const Bi={white:new V({color:16777215,emissive:16777215,emissiveIntensity:.2}),black:new V({color:3355443,flatShading:!0}),reflect:new V({color:16720418,emissive:16720418,emissiveIntensity:.2})};Bi.white.needsCameraPosition=!0;Bi.black.needsCameraPosition=!0;Bi.reflect.needsCameraPosition=!0;const $s=new V({map:k(Ta,4,rt),flatShading:!0,alphaTest:.75,emissive:16777215,emissiveMap:k(Ta,4),emissiveIntensity:0});$s.onBeforeCompile=h=>(h.fragmentShader=h.fragmentShader.replace("#include <lights_pars_begin>",Wd),h);$s.needsCameraPosition=!0;const Ar=new V({map:$,color:12303291,flatShading:!0});Ar.needsCameraPosition=!0;const Kd=new Ze({color:0,transparent:!0,opacity:.4});Kd.needsCameraPosition=!0;const Qd=""+new URL("../assets/tree_01.49d91079.obj",import.meta.url).href,Jd=""+new URL("../assets/tree_02.52e8a31e.obj",import.meta.url).href,$d=""+new URL("../assets/tree_03.2a55062c.obj",import.meta.url).href,ec=""+new URL("../assets/tree_04.53747223.obj",import.meta.url).href,tc=""+new URL("../assets/tree_05.d68751e5.obj",import.meta.url).href,ic=""+new URL("../assets/tree_06.693be0d9.obj",import.meta.url).href,sc=""+new URL("../assets/tree_07.1fef5d95.obj",import.meta.url).href,ac=""+new URL("../assets/tree_08.b8bd204c.obj",import.meta.url).href,rc="data:model/obj;base64,IyBCbGVuZGVyIHYyLjkyLjAgT0JKIEZpbGU6ICcnCiMgd3d3LmJsZW5kZXIub3JnCm10bGxpYiB2ZXJnZW1hcmtlci5tdGwKbyB2ZXJnZW1hcmtlcl9ibGFjawp2IDAuMDU0OTMyIDAuNzY1NzEyIC0wLjAyMDY0MAp2IC0wLjA1NDkzMiAwLjc2NTcxMiAtMC4wMjA2NDAKdiAtMC4wNTQ5MzIgMC43NjU3MTIgMC4wMjA2NDAKdiAwLjA1NDkzMiAwLjc2NTcxMiAwLjAyMDY0MAp2IC0wLjA1NDkzMiAwLjUzMzY4NyAwLjAyMDY0MAp2IC0wLjA1NDkzMiAwLjUzMzY4NyAtMC4wMjA2NDAKdiAwLjA1NDkzMiAwLjUzMzY4NyAtMC4wMjA2NDAKdiAwLjA1NDkzMiAwLjUzMzY4NyAwLjAyMDY0MAp2IDAuMDU0OTMyIC0wLjE3NDk0NiAwLjAyMDY0MAp2IDAuMDU0OTMyIDAuMjUxMTc1IDAuMDIwNjQwCnYgLTAuMDU0OTMyIDAuMjUxMTc1IDAuMDIwNjQwCnYgLTAuMDU0OTMyIC0wLjE3NDk0NiAwLjAyMDY0MAp2IC0wLjA1NDkzMiAwLjI1MTE3NSAtMC4wMjA2NDAKdiAtMC4wNTQ5MzIgLTAuMTc0OTQ2IC0wLjAyMDY0MAp2IDAuMDU0OTMyIC0wLjE3NDk0NiAtMC4wMjA2NDAKdiAwLjA1NDkzMiAwLjI1MTE3NSAtMC4wMjA2NDAKdiAwLjAzODA5NiAwLjc0ODg3NSAwLjAyMDY0MAp2IDAuMDM4MDk2IDAuNTUwNTIzIDAuMDIwNjQwCnYgLTAuMDM4MDk2IDAuNTUwNTIzIDAuMDIwNjQwCnYgLTAuMDM4MDk2IDAuNzQ4ODc1IDAuMDIwNjQwCnZ0IDAuNjI1MDAwIDAuNTAwMDAwCnZ0IDAuODc1MDAwIDAuNTAwMDAwCnZ0IDAuODc1MDAwIDAuNzUwMDAwCnZ0IDAuNjI1MDAwIDAuNzUwMDAwCnZ0IDAuNTUyMjI0IDAuMDAwMDAwCnZ0IDAuNjI1MDAwIDAuMDAwMDAwCnZ0IDAuNjI1MDAwIDAuMjUwMDAwCnZ0IDAuNTUyMjI0IDAuMjUwMDAwCnZ0IDAuNTUyMjI0IDAuNTAwMDAwCnZ0IDAuNTUyMjI0IDAuNzUwMDAwCnZ0IDAuMzc1MDAwIDAuNzUwMDAwCnZ0IDAuNDYzNjEyIDAuNzUwMDAwCnZ0IDAuNDYzNjEyIDEuMDAwMDAwCnZ0IDAuMzc1MDAwIDEuMDAwMDAwCnZ0IDAuMzc1MDAwIDAuMDAwMDAwCnZ0IDAuNDYzNjEyIDAuMDAwMDAwCnZ0IDAuNDYzNjEyIDAuMjUwMDAwCnZ0IDAuMzc1MDAwIDAuMjUwMDAwCnZ0IDAuMzc1MDAwIDAuNTAwMDAwCnZ0IDAuNDYzNjEyIDAuNTAwMDAwCnZ0IDAuNjE5NzE5IDAuNzg4MzEyCnZ0IDAuNTU3NTA1IDAuNzg4MzEyCnZ0IDAuNTU3NTA1IDAuOTYxNjg4CnZ0IDAuNTUyMjI0IDEuMDAwMDAwCnZ0IDAuNjE5NzE5IDAuOTYxNjg4CnZ0IDAuNjI1MDAwIDEuMDAwMDAwCnZuIDAuNTc3NCAwLjU3NzQgLTAuNTc3NAp2biAtMC41Nzc0IDAuNTc3NCAtMC41Nzc0CnZuIC0wLjU3NzQgMC41Nzc0IDAuNTc3NAp2biAwLjU3NzQgMC41Nzc0IDAuNTc3NAp2biAtMC43MDcxIC0wLjAwMDAgMC43MDcxCnZuIC0wLjcwNzEgMC4wMDAwIC0wLjcwNzEKdm4gMC43MDcxIDAuMDAwMCAtMC43MDcxCnZuIDAuNzA3MSAtMC4wMDAwIDAuNzA3MQp2biAwLjAwMDAgLTAuMDAwMCAxLjAwMDAKdXNlbXRsIERlZmF1bHRfT0JKCnMgMQpmIDEvMS8xIDIvMi8yIDMvMy8zIDQvNC80CmYgNS81LzUgMy82LzMgMi83LzIgNi84LzYKZiA3LzkvNyAxLzEvMSA0LzQvNCA4LzEwLzgKZiA2LzgvNiAyLzcvMiAxLzEvMSA3LzkvNwpmIDkvMTEvOCAxMC8xMi84IDExLzEzLzUgMTIvMTQvNQpmIDEyLzE1LzUgMTEvMTYvNSAxMy8xNy82IDE0LzE4LzYKZiAxNS8xOS83IDE2LzIwLzcgMTAvMTIvOCA5LzExLzgKZiAxNC8xOC82IDEzLzE3LzYgMTYvMjAvNyAxNS8xOS83CmYgMTcvMjEvOSAxOC8yMi85IDgvMTAvOCA0LzQvNApmIDE4LzIyLzkgMTkvMjMvOSA1LzI0LzUgOC8xMC84CmYgMjAvMjUvOSAxNy8yMS85IDQvNC80IDMvMjYvMwpmIDE5LzIzLzkgMjAvMjUvOSAzLzI2LzMgNS8yNC81Cm8gdmVyZ2VtYXJrZXJfd2hpdGVfYm9sbGFyZC4wMDEKdiAtMC4wNTQ5MzIgMC4yNTExNzUgLTAuMDIwNjQwCnYgLTAuMDU0OTMyIDAuNTMzNjg3IC0wLjAyMDY0MAp2IDAuMDU0OTMyIDAuNTMzNjg3IC0wLjAyMDY0MAp2IDAuMDU0OTMyIDAuMjUxMTc1IC0wLjAyMDY0MAp2IDAuMDU0OTMyIDAuNTMzNjg3IDAuMDIwNjQwCnYgMC4wNTQ5MzIgMC4yNTExNzUgMC4wMjA2NDAKdiAtMC4wNTQ5MzIgMC4yNTExNzUgMC4wMjA2NDAKdiAtMC4wNTQ5MzIgMC41MzM2ODcgMC4wMjA2NDAKdnQgMC40NjM2MTIgMC4yNTAwMDAKdnQgMC41NTIyMjQgMC4yNTAwMDAKdnQgMC41NTIyMjQgMC41MDAwMDAKdnQgMC40NjM2MTIgMC41MDAwMDAKdnQgMC41NTIyMjQgMC43NTAwMDAKdnQgMC40NjM2MTIgMC43NTAwMDAKdnQgMC40NjM2MTIgMC4wMDAwMDAKdnQgMC41NTIyMjQgMC4wMDAwMDAKdnQgMC41NTIyMjQgMS4wMDAwMDAKdnQgMC40NjM2MTIgMS4wMDAwMDAKdm4gMC4wMDAwIDAuMDAwMCAtMS4wMDAwCnZuIDEuMDAwMCAtMC4wMDAwIDAuMDAwMAp2biAtMS4wMDAwIDAuMDAwMCAwLjAwMDAKdm4gMC4wMDAwIC0wLjAwMDAgMS4wMDAwCnVzZW10bCBEZWZhdWx0X09CSgpzIDEKZiAyMS8yNy8xMCAyMi8yOC8xMCAyMy8yOS8xMCAyNC8zMC8xMApmIDI0LzMwLzExIDIzLzI5LzExIDI1LzMxLzExIDI2LzMyLzExCmYgMjcvMzMvMTIgMjgvMzQvMTIgMjIvMjgvMTIgMjEvMjcvMTIKZiAyNi8zMi8xMyAyNS8zMS8xMyAyOC8zNS8xMyAyNy8zNi8xMwpvIHZlcmdlbWFya2VyX3JlZmxlY3QKdiAwLjAzODA5NiAwLjU1MDUyMyAwLjAyMDY0MAp2IDAuMDM4MDk2IDAuNzQ4ODc1IDAuMDIwNjQwCnYgLTAuMDM4MDk2IDAuNzQ4ODc1IDAuMDIwNjQwCnYgLTAuMDM4MDk2IDAuNTUwNTIzIDAuMDIwNjQwCnZ0IDAuNTU3NTA1IDAuNzg4MzEyCnZ0IDAuNjE5NzE5IDAuNzg4MzEyCnZ0IDAuNjE5NzE5IDAuOTYxNjg4CnZ0IDAuNTU3NTA1IDAuOTYxNjg4CnZuIDAuMDAwMCAtMC4wMDAwIDEuMDAwMAp1c2VtdGwgRGVmYXVsdF9PQkoKcyAxCmYgMjkvMzcvMTQgMzAvMzgvMTQgMzEvMzkvMTQgMzIvNDAvMTQK",I={},Bt=100,oc={maxCached:32,spiralise:!0};class nc{constructor(s={}){a(this,"cache",{});a(this,"cacheAccess",{});a(this,"cacheLayer",{});a(this,"cacheCount",0);a(this,"tileSize",3e3);a(this,"curLayer",[0,0]);a(this,"config",{maxCached:32,spiralise:!0});this.config={...oc,...s}}destroy(){delete this.cache,delete this.cacheAccess,delete this.cacheLayer}getXZ(s,e){return 0}getXZLayer(s,e,i){return 0}getCurvature(s,e){return I.hAvg=0,I.hAvg+=this.getXZ(s+5,e,1),I.hAvg+=this.getXZ(s-5,e,1),I.hAvg+=this.getXZ(s,e+5,1),I.hAvg+=this.getXZ(s,e-5,1),I.hAvg=I.hAvg/4-this.getXZ(s,e),I.hAvg*.005}generateTile(s,e){return[]}getTile(s,e){return I.bx=s+Bt,I.bz=e+Bt,this.cache[I.bx]&&this.cache[I.bx][I.bz]?this.cacheAccess[I.bx][I.bz]=2:this.cacheTile(s,e),this.cache[I.bx][I.bz]}cacheTile(s,e){this.cacheCount++,this.pruneCache();let i=this.generateTile(s,e);I.bx=s+Bt,I.bz=e+Bt,I.bx in this.cache||(this.cache[I.bx]={},this.cacheLayer[I.bx]={},this.cacheAccess[I.bx]={}),this.cache[I.bx][I.bz]=i,this.cacheLayer[I.bx][I.bz]=this.curLayer[s<0?0:1],this.cacheAccess[I.bx][I.bz]=2}customPruneTile(s,e){}pruneCache(s=!1){if(!(!s&&this.cacheCount<=this.config.maxCached))for(I.ox in this.cache){for(I.oz in this.cache[I.ox])if(this.cacheAccess[I.ox][I.oz]<0||this.cacheLayer[I.ox][I.oz]!==this.curLayer[I.ox<Bt?0:1]){if(delete this.cache[I.ox][I.oz],delete this.cacheAccess[I.ox][I.oz],delete this.cacheLayer[I.ox][I.oz],this.customPruneTile(I.ox,I.oz),this.cacheCount--,!s&&this.cacheCount<=this.config.maxCached)break}else this.cacheAccess[I.ox][I.oz]-=1;if(Object.keys(this.cache[I.ox]).length==0&&(delete this.cache[I.ox],delete this.cacheAccess[I.ox],delete this.cacheLayer[I.ox]),!s&&this.cacheCount<=this.config.maxCached)break}}incrementLayer(s,e=!1){!this.config.spiralise&&!e||(this.curLayer[s]++,this.pruneCache(!0))}setLayers(s,e=!1){!this.config.spiralise&&!e||(this.curLayer[0]=s[0],this.curLayer[1]=s[1],this.pruneCache(!0))}cosLerp(s){return Math.cos(s*3.1415)+1}sharpLerp(s){return 1-s}smoothLerp(s){return-1*(3-s*2)*s*s+1}smootherLerp(s){return-1*((s*(s*6-15)+10)*s*s*s)+1}sharpLerpAB(s,e,i){return(e-s)*i+s}smootherLerpAB(s,e,i){return(e-s)*((i*(i*6-15)+10)*i*i*i)+s}}var lc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function hc(h){return h&&h.__esModule&&Object.prototype.hasOwnProperty.call(h,"default")?h.default:h}var Dr={exports:{}};(function(h,s){(function(e,i){h.exports=i()})(lc,function(){return e.importState=function(n){var t=new e;return t.importState(n),t},e;function e(){return function(n){var t=0,c=0,m=0,w=1;n.length==0&&(n=[+new Date]);var S=i();t=S(" "),c=S(" "),m=S(" ");for(var C=0;C<n.length;C++)t-=S(n[C]),t<0&&(t+=1),c-=S(n[C]),c<0&&(c+=1),m-=S(n[C]),m<0&&(m+=1);S=null;var F=function(){var _=2091639*t+w*23283064365386963e-26;return t=c,c=m,m=_-(w=_|0)};return F.next=F,F.uint32=function(){return F()*4294967296},F.fract53=function(){return F()+(F()*2097152|0)*11102230246251565e-32},F.version="Alea 0.9",F.args=n,F.exportState=function(){return[t,c,m,w]},F.importState=function(_){t=+_[0]||0,c=+_[1]||0,m=+_[2]||0,w=+_[3]||0},F}(Array.prototype.slice.call(arguments))}function i(){var n=4022871197,t=function(c){c=c.toString();for(var m=0;m<c.length;m++){n+=c.charCodeAt(m);var w=.02519603282416938*n;n=w>>>0,w-=n,w*=n,n=w>>>0,w-=n,n+=w*4294967296}return(n>>>0)*23283064365386963e-26};return t.version="Mash 0.9",t}})})(Dr);var dc=Dr.exports;const cc=hc(dc),gc=Math.PI*2,x={};class Lr extends nc{constructor(e={}){super(e);a(this,"config",{seed:"a",scale:1,resolution:5,depth:3,upscale:3,offset:0,maxCached:32,tileSize:3e3});a(this,"protoTile",null);this.config={...this.config,...e},this.tileSize=this.config.tileSize}getXZ(e,i,n=null){x.tx=e/this.tileSize,x.tz=i/this.tileSize,x.ox=Math.floor(x.tx),x.oz=Math.floor(x.tz),x.px=x.tx-x.ox,x.pz=x.tz-x.oz,x.tile=this.getTile(x.ox,x.oz),n=n||this.config.depth,x.depth=0,x.d=0,x.h=0,x.sq=this.config.resolution,x.sqb=x.sq-1,x.heightFactor=1;for(x.layer of x.tile){if(x.depth==n)break;x.sx=x.px*x.sq,x.sz=x.pz*x.sq,x.ix=Math.floor(x.sx),x.ix1=x.ix+1,x.iz=Math.floor(x.sz),x.iz1=x.iz+1,x.qx=x.sx-x.ix,x.qz=x.sz-x.iz,x.n0=this.dotGridGradient(x.layer,x.ix,x.iz,x.sx,x.sz),x.ix1<x.sq?x.n1=this.dotGridGradient(x.layer,x.ix1,x.iz,x.sx,x.sz):x.n1=this.dotGridGradient(this.getTile(x.ox+1,x.oz)[x.depth],0,x.iz,x.sx-x.sq,x.sz),x.int0=this.smootherLerp(x.n0,x.n1,x.qx),x.iz1<x.sq?(x.n0=this.dotGridGradient(x.layer,x.ix,x.iz1,x.sx,x.sz),x.ix1<x.sq?x.n1=this.dotGridGradient(x.layer,x.ix1,x.iz1,x.sx,x.sz):x.n1=this.dotGridGradient(this.getTile(x.ox+1,x.oz)[x.depth],0,x.iz1,x.sx-x.sq,x.sz)):(x.n0=this.dotGridGradient(this.getTile(x.ox,x.oz+1)[x.depth],x.ix,0,x.sx,x.sz-x.sq),x.ix1<x.sq?x.n1=this.dotGridGradient(this.getTile(x.ox,x.oz+1)[x.depth],x.ix1,0,x.sx,x.sz-x.sq):x.n1=this.dotGridGradient(this.getTile(x.ox+1,x.oz+1)[x.depth],0,0,x.sx-x.sq,x.sz-x.sq)),x.int1=this.smootherLerp(x.n0,x.n1,x.qx),x.heightFactor=this.config.resolution/x.sq,x.h+=this.smootherLerp(x.int0,x.int1,x.qz)*x.heightFactor,x.sq=this.getNextDepthResolution(x.sq,x.depth),x.depth++}return x.h*this.config.scale+this.config.offset}smootherLerp(e,i,n){return(i-e)*((n*(n*6-15)+10)*n*n*n)+e}generateTile(e,i){if(this.config.repeated&&this.protoTile)return this.protoTile;let n,t,c,m,w;this.config.repeated?w=new window.alea(this.config.seed):w=new window.alea(this.config.seed+"#"+this.curLayer[e<0?0:1]+"#"+e+"#"+i);let S=this.config.resolution,C=[];for(n=0;n<this.config.depth;n++){let F=[];for(t=0;t<S;t++)for(F.push([]),c=0;c<S;c++)m=w()*gc,F[t].push({x:Math.cos(m),y:Math.sin(m)});C.push(F),S=this.getNextDepthResolution(S,n)}return this.config.repeated&&(this.protoTile=C),C}getNextDepthResolution(e){return Math.round(e*this.config.upscale)}dotGridGradient(e,i,n,t,c){return x.grad=e[i][n],(t-i)*x.grad.x+(c-n)*x.grad.y}}let lt=1e3,Mr={},Rr=30,ns={},ea=400,Fr,ze,ta,Ri,ia=16,ls=.4,Fi=!1,hs=!0,ds,uc=20,xi,fc,pc,Cr,Qt,cs,_r,Ir=.5,kr=.8,Tr=1,mc=.5,vc=.4,wc=.8,xc=1,yc=1,Pr=0,Er=1,Nr,Or,zr,Et,Ci,sa,Dt,_i,aa,Hr,Ur,Wr,Br,Vr,Gr,jr={},Sc=30,bc=.75,Xr=256,Zr={},Yr=5e3,Ac=-.3,Dc=11,Lc=4,Mc=2,Rc=1.8,Fc=.7,Cc=.7,qr=!0,Kr=2,Qr=5e3;const _c=[[Qd,Jd,$d,ec],[tc,ic,sc,ac]];let Ic=!1,gs=1e4,kc=.8,Tc=1.5,Pc=.7,us=20,Ec=40,fs=1,Jr=!1,$r=4e3,Nc=.65,Oc=1,eo=!0,Ii=30,zc=3,ra=4,to=Ii/2-ra;const Hc={BridgeWall:0,SeaWall:1,Barrier:2,Fence:3,Drystone:4};let oa=2,io=ze+oa;const Uc=2,so=.16,Wc=.38,Bc=.2,Vc=1.1,Gc=so*2,ao=.475,jc=(1-ao)*2,Xc=5;let ps=2,ms=1.5,vs=.4,ws=.2,xs=.4,ys=.8,Zc=4,ro=10;const Yc={VergeMarker:{src:rc,materials:Bi,retireMargin:10}};let oo=25,no=10,lo=100,qc=35,Kc=3,Qc=.75,ho=!1,Ss=4,co=[];const Jc=[1,.25,0,.25,1],$c=[1,.565,.25,.0625,0,.0625,.25,.565,1];let bs=200,As=1600,go=20,uo=!1,fo=!1,po=!1,mo=!1,vo=!1,wo=1e3,xo=150,yo=!0,So=1,bo=!0,Ao=!1;const eg=15,Do=220,tg=Do/2,ig=.5,sg=.15,ag=.7,rg=(h,s)=>{let e=Ot.graphics.viewDistance[h],i=Ot.graphics.detail[s];Rr=e.heightmapMaxCached,lt=e.tileSize*2,_i=s>2,sa=lt*Et,Dt=lt*Ci,aa=Math.sqrt(5/(Dt*Dt)),Fr=e.roadNodes,ds=e.tileSize,xi=i.cellRes,Cr=e.lod0Horizon,Qt=e.lod1Horizon,oo=Qt*2,no=Qt/2,Xr=i.shadowRes,cs=Math.max(1,Math.floor(i.sea.res*(ds/20))),_r=cs+1,qr=i.trees.has3D,Kr=i.trees.typeCount,Yr=e.imposterInstanceSize,Qr=e.treeInstanceSize,Ii=e.maxWallLength,to=Ii/2-ra,ro=e.objectDespawnHorizon,lo=e.bridgeLookahead,ho=i.bridges.genArches,Ss=i.bridges.segments,co=Ss==4?Jc:$c,bs=e.cloudAltitude,As=Math.max(lt*2,bs*12),go=Math.max(20,As/400),us=i.grass.margin,fs=i.grass.density,gs=xi*xi*fs*Qt*(1+us/12),$r=gs*.2,Jr=s==0,wo=e.fieldMapScale,xo=e.midlineIndexMargin,ea=e.midlineFineHorizon,yo=i.fields.render,bo=i.fields.col,Ao=i.fields.boundary,So=i.fields.treeDensity,Gd(i),jd(e)},og=(h,s=null)=>{let e=Ot.roadStyle[h];s?Ri=s:Ri=e.road.width,Mr=e.heightmap,Zr=e.treemap,ns=e.midline,ns.fineHorizon=ea},ng=h=>{h==Xt.AUTO?ze=Ri:ze=Kt[h],Fi=ze<2.25,io=oa+ze,ta=ze/2,ia=20-ze,Fi?(ps=4,ms=2.5,vs=1,ws=.5,xs=.8,ys=1.2,hs=!1):(ps=2,ms=1.5,vs=.4,ws=.2,xs=.4,ys=.8,hs=!0)},lg=h=>{var e;let s={...Ot.style[h.season].common,...Ot.style[h.season][h.time][h.weather]};Tr=s.friction.road,Ir=s.friction.grass,kr=s.friction.gravel,Nr=s.fog.colA,Or=s.fog.colB,zr=s.fog.colC??s.fog.colB,Wr=s.water.underwater,Br=s.water.body,eo=!((e=s.effects)!=null&&e.frozenWater),Et=s.fog.near,Ci=s.fog.far,sa=lt*Et,Dt=lt*Ci,aa=Math.sqrt(5/(Dt*Dt)),Hr=s.fog.hazeHeight??0,Ur=s.fog.hazeIntensity??0,Vr=s.colours.clear,fo=!!s.stars,po=s.stars,mo=!!s.snow,vo=s.snow,Gr=s.lights,Pr=s.surfaces.road,Er=s.surfaces.offroad,uo=s.clouds.hasClouds!==!1,jr=s.audio,Vd(h.season,s)};let hg=Ot.styleMeta.presets;const dg=new Lr({scale:5,offset:0,resolution:5,depth:2,upscale:2,tileSize:200,spiralise:!1,repeated:!0}),cg=new Lr({scale:8,offset:1,resolution:7,depth:2,upscale:3,tileSize:100,spiralise:!1,repeated:!0}),J={},gg=(h,s,e,i)=>{var t,c;J.h=0,s.h=s.n.h+s.t*(s.n.next.h-s.n.h),s.gfa=s.n.gfa+s.t*(s.n.next.gfa-s.n.gfa),s.s==Math.sign(s.g)?s.ga=Math.max(0,Math.abs(s.g)-1)/3:s.ga=0,s.w=ze+ls+.25+s.ga,s.y-=.01+.01*s.gfa,s.ga=Math.min(1,Math.max(0,s.ga))**2,s.blend=s.n.blend+s.t*(s.n.next.blend-s.n.blend),J.rm=ia*(.4+.6*s.blend);let n=(s.d-s.w)/16;return n<0&&(n=0),n>1&&(n=1),n=(1-n)**2,n>0&&(h+=n*dg.getXZ(e,i),s.ga>0&&(h+=cg.getXZ(e,i)*n*s.ga)),s.d<s.w+J.rm?s.d<ta&&!s.n.bridge?s.y:(J.lt=Math.max(0,Math.min(1,(s.d-s.w)/J.rm)),J.lt=Lo(J.lt),J.h=h,J.rd=s.d-s.w,s.n.bridge&&((t=s.n.next)!=null&&t.bridge)&&(s.n.next.next.bridge?(c=s.n.prev)!=null&&c.bridge?J.lt=1:J.lt=Math.max(s.t,J.lt):J.lt=Math.max(1-s.t,J.lt),s.d<ze+ls+1&&J.h>s.y&&(J.h=s.y)),J.h*J.lt+s.y*(1-J.lt)):h},Lo=h=>h>.3333?(J.lerp=1-(h-.3333)/.6667,1-J.lerp*J.lerp*.5):h*1.5,tu=Object.freeze(Object.defineProperty({__proto__:null,get ANIMATE_WATER(){return eo},get AUDIO(){return jr},AUDIO_WIND_SPEED:Sc,AUDIO_WIND_VOL:bc,get BARRIER_DIST(){return xs},get BARRIER_GRADIENT_MAINT(){return ms},get BARRIER_GRADIENT_THRESHOLD(){return ps},get BARRIER_TURN_MAINT(){return ws},get BARRIER_TURN_THRESHOLD(){return vs},get BRIDGE_GEN_ARCHES(){return ho},get BRIDGE_HEIGHTS(){return co},get BRIDGE_LOOKAHEAD(){return lo},BRIDGE_MAX_NODES:qc,BRIDGE_MIN_NODES:Kc,get BRIDGE_SEGMENTS(){return Ss},BRIDGE_WALL_HEIGHT:Qc,get BUSH_INSTANCE_SIZE(){return $r},BUSH_SPRITE_DENSITY:Oc,BUSH_SPRITE_MIN_FLATNESS:Nc,get CELL_RES(){return xi},CELL_SIZE:uc,get CLEAR_COL(){return Vr},get CLOUD_ALTITUDE(){return bs},get CLOUD_RES(){return go},get CLOUD_SCALE(){return As},get DRYSTONE_DIST(){return io},DRYSTONE_GRADIENT_THRESHOLD:Uc,DRYSTONE_HEIGHT:Vc,DRYSTONE_MARGIN:oa,DRYSTONE_SINK:Bc,DRYSTONE_UV_HEIGHT:ao,DRYSTONE_UV_SCALE:Xc,DRYSTONE_UV_WIDTH:jc,DRYSTONE_WIDTH:Gc,DRYSTONE_WIDTH_BOTTOM:Wc,DRYSTONE_WIDTH_TOP:so,get FIELD_HAS_BOUNDARY(){return Ao},get FIELD_HAS_COL(){return bo},get FIELD_HAS_RENDER(){return yo},get FIELD_MAP_SCALE(){return wo},FIELD_MAX_GRADE:ag,FIELD_MAX_HEIGHT:Do,FIELD_MAX_HEIGHT_HALF:tg,FIELD_MAX_TREE_DENSITY:sg,FIELD_MIN_HEIGHT:eg,FIELD_PROBABILITY_THRESHOLD:ig,get FIELD_TREE_DENSITY(){return So},get FOG_COL_A(){return Nr},get FOG_COL_B(){return Or},get FOG_COL_C(){return zr},get FOG_DENSITY(){return aa},get FOG_EXP2(){return _i},get FOG_FAR(){return Dt},get FOG_FAR_FACTOR(){return Ci},get FOG_HAZE_HEIGHT(){return Hr},get FOG_HAZE_INTENSITY(){return Ur},get FOG_NEAR(){return sa},get FOG_NEAR_FACTOR(){return Et},FOLIAGE_SPRITE_MIN_FLATNESS:Pc,get FWD_VIEW_DISTANCE(){return lt},GRASS_BOUNCE:vc,get GRASS_FRICTION(){return Ir},get GRASS_SPRITE_DENSITY(){return fs},get GRASS_SPRITE_INSTANCE_SIZE(){return gs},get GRASS_SPRITE_MARGIN(){return us},GRASS_SPRITE_MIN_ELEVATION:Tc,GRASS_SPRITE_SCALE:kc,GRASS_SPRITE_SINK_FACTOR:Ec,GRAVEL_BOUNCE:wc,get GRAVEL_FRICTION(){return kr},get HAS_CLOUDS(){return uo},get HAS_SNOW(){return mo},get HAS_STARS(){return fo},get HEIGHTMAP(){return Mr},get HEIGHTMAP_MAX_CACHED(){return Rr},ICE_BOUNCE:yc,ICE_FRICTION:mc,get LIGHTS(){return Gr},get LOD_0_HORIZON(){return Cr},get LOD_1_HORIZON(){return Qt},get MAX_WALL_LENGTH(){return Ii},get MIDLINE(){return ns},get MIDLINE_FINE_HORIZON(){return ea},get MIDLINE_INDEX_MARGIN(){return xo},MIN_WALL_GAP:ra,MIN_WALL_LENGTH:zc,get OBJECT_DESPAWN_MARGIN(){return ro},OBJECT_LIBRARY:Yc,get OFFROAD_SURFACE(){return Er},PRESETS:hg,ROAD_BOUNCE:xc,get ROAD_FRICTION(){return Tr},get ROAD_IS_SINGLE_TRACK(){return Fi},get ROAD_MARGIN(){return ia},get ROAD_NODES(){return Fr},ROAD_SIDING:ls,get ROAD_SURFACE(){return Pr},get ROAD_WIDTH(){return ze},get ROAD_WIDTH_AUTO(){return Ri},get ROAD_WIDTH_HALF(){return ta},get SEAWALL_DIST(){return ys},SEAWALL_ELEV:Zc,get SEA_RES(){return cs},get SEA_RES_1(){return _r},get SHADOW_RES(){return Xr},get SHOW_CATS_EYES(){return hs},SHOW_GRASS:Ic,get SIGN_LOOKAHEAD(){return oo},get SIGN_RETIRE_HORIZON(){return no},get SKIP_FOLIAGE(){return Jr},get SNOW_CONFIG(){return vo},get STAR_CONFIG(){return po},TILE_LOOKAHEAD_HORIZON:fc,get TILE_SIZE(){return ds},TILE_STAGE_HORIZON:pc,get TREEMAP(){return Zr},get TREE_HAS_3D(){return qr},TREE_MIN_ELEV:Mc,TREE_MIN_FLATNESS:Fc,TREE_MIN_FLATNESS_FAR:Cc,get TREE_MODEL_INSTANCE_SIZE(){return Qr},TREE_OBJECTS:_c,TREE_ROAD_MARGIN:Rc,get TREE_SPRITE_INSTANCE_SIZE(){return Yr},TREE_SPRITE_OFFSET:Ac,TREE_SPRITE_SCALE:Dc,get TREE_TYPE_COUNT(){return Kr},TREE_VARIANT_COUNT:Lc,get UNDERWATER_COL(){return Wr},get UNDERWATER_COL_SURFACE(){return Br},get WALL_LENGTH_BACKFILL(){return to},WallType:Hc,getRoadBlendedHeight:gg,loadAestheticSettings:lg,loadGraphicsSettings:rg,loadRoadWidth:ng,loadWorldSettings:og,roadLerp:Lo},Symbol.toStringTag,{value:"Module"}));new Ze({color:110832,fog:!1,depthTest:!1});const ug=0,_t=500,fi=2500,Vt=1900,fg=20,at=7,pg=150,Qi=Math.floor(at/2),mg=40;let Gt,Ji;const vg=100,pi=new f(1,5,1),Ds={seed:1,feelDist:10,feelAng:.463,maxTurnDelta:.7,nodeSpacing:10,panicDist:10,distRange:0,testDist:20,minElev:2,maxGrad:.18,isStraight:!1,maxBridgeNodes:35,minBridgeNodes:3,minStartElev:10,maxStartElev:180,genRadius:9e3,genRadiusMargin:4e3,genMinRadius:5e3,curvatureHeightFactor:3,minFineSegs:1,roadSink:.2,squared:!1,smoothFactor:1,fineHorizon:400,restartMargin:200,direction:null,hasSmoothing:!0,smoothingStrength:1};let D={...Ds};const u={vecA:new f,vecB:new f,vecC:new f},g={vecA:new f,vecB:new f,trackerDir:new f,bridgeMid:new f,bridgeTest:new f,bridgeDir:new f},Jt=[new f,new f,new f,new f],wg=new Vo(Jt,!1),Ea=1/3,xg=8;class iu{constructor(s={},e={},i,n){a(this,"E",g);a(this,"T",u);a(this,"heightmap");a(this,"rand");a(this,"prevTargetSide",0);a(this,"targetOverflow",0);a(this,"inOverflow",!1);a(this,"antiTarget",new f);a(this,"antiTargetRevert",mg);a(this,"antiTargetRange",0);a(this,"antiTargetTriggerPoint",new f);a(this,"antiTargetTriggerCount",0);a(this,"antiWeight",0);a(this,"lastResetIndex",0);a(this,"maxRetractIndex",0);a(this,"totalDA",0);a(this,"bridging",!1);a(this,"antiBridgePoint",new f);a(this,"bridge",{landing:new f,distance:0,spawnNode:null,quality:0,optionA:new f,optionB:new f,optionC:new f});a(this,"turnTrackers",[{i:0,m:15,r:15,n:null,a:3.3,da:0,o:0,toleranceFactor:1,tolerance:0,daThreshold:3.3},{i:1,m:30,r:10,n:null,a:3.3,da:0,o:.5,toleranceFactor:1,tolerance:0,daThreshold:3.3,gThreshold:20},{i:2,m:60,r:15,n:null,a:3.4,da:0,o:.75,toleranceFactor:1,tolerance:0,daThreshold:3.3,gThreshold:25},{i:3,m:120,r:20,n:null,a:3.6,da:0,o:.8,toleranceFactor:1,tolerance:0,daThreshold:3.3}]);a(this,"revertTrackerIndex",null);a(this,"accumulatedOverflow",0);a(this,"vehicleDebug",null);a(this,"antiDir",new f);a(this,"targetDir",new f(1,0,0));a(this,"midlineDir",new f);a(this,"midlineOrth",new f);a(this,"hasInitGeneration",!1);a(this,"generationResets",0);a(this,"hasInitSmoothing",!1);a(this,"hasInitDiscretisation",!1);a(this,"loaderIteration",0);a(this,"startNode",0);a(this,"loadCheckTime");a(this,"loadCheckProgress");a(this,"loadCheckCounter");a(this,"loadCheckLog",0);a(this,"generationCount",0);a(this,"headHeightmap",{prevSide:1,curSide:1,nextLayerSwitch:1,layers:[0,0]});a(this,"tailHeightmap",{prevSide:1,curSide:1,nextLayerSwitch:1,layers:[0,0]});a(this,"tVec",new f);a(this,"h1",0);a(this,"h2",0);a(this,"feelDir",new f(1,0,.5));a(this,"prevT",0);a(this,"byWater",!1);a(this,"waterFactor",0);a(this,"closestApproach",0);a(this,"trackRevertCount",0);a(this,"allowEmergencyBridge",!1);a(this,"landing",new f);a(this,"smoothWindowHead",null);a(this,"doUpdate",0);a(this,"didExtend",!1);a(this,"extending",!1);a(this,"extendCount",0);if(this.E=g,this.T=u,D={...Ds,...s},this.config={...Ds,...s},"spiralise"in s?D.spiralise=s.spiralise:D.spiralise=!D.direction&&!D.isStraight,s.turnTrackers)for(let t=0;t<this.turnTrackers.length;t++){let c=this.turnTrackers[t],m=s.turnTrackers[t];m&&(this.turnTrackers[t]={...c,...m})}if(s.turnbackLimits)for(let t=0;t<this.turnTrackers.length&&s.turnbackLimits[t];t++)this.turnTrackers[t].a=s.turnbackLimits[t];Gt=D.maxBridgeNodes*10,Ji=D.minBridgeNodes*10,pi.y=D.curvatureHeightFactor,e.maxCached=xg,this.heightmap=new i(e),this.heightmapLayerState=n,this.container=new pe}initialise(s,e){this.deleteState(),G.add("MIDLINE: Initialising at node "+e),this.seed=s,this.startNode=e,this.targetRadius=D.genRadius,this.targetMargin=D.genRadius-D.genMinRadius,this.targetRadiusMin=this.targetRadius-this.targetMargin,this.targetRadiusMax=this.targetRadius+this.targetMargin,this.restartCount=0,this.generationResets=0,this.hasInitGeneration=!1,this.hasInitSmoothing=!1,this.hasInitDiscretisation=!1,this.loaderIteration=0,this.maxResets=ug/30+50,this.rand=new window.alea(s),this.makeHeadNode(),this.loadCheckTime=Date.now(),this.loadCheckProgress=0,this.loadCheckCounter=3,p.vehicleNode=p.tail,p.vehicleIndex=p.vehicleNode.i}load(){if(Date.now()-this.loadCheckTime>2e3){if(p.tail.i-this.loadCheckProgress<50&&(this.loadCheckCounter--,G.add(" - Midline failing to progress; tail at "+p.tail.i+", last check "+this.loadCheckProgress),this.loadCheckCounter<=0)){let e=La();throw ue.set("seed",ks(),!0),location.hash=La(),new Error("Failed to generate road "+e+" - please refresh to try a different seed.")}this.loadCheckTime=Date.now(),this.loadCheckProgress=p.tail.i}if(p.tail.i<this.startNode+fi)return this.update(),p.tail.i>this.loadCheckLog&&p.tail.i%500==0&&(this.loadCheckLog=p.tail.i,console.log("Midline loaded to "+p.tail.i/100+"km")),p.vehicleNode.i<this.startNode&&p.tail.i-p.vehicleNode.i>Vt&&(p.vehicleNode=p.vehicleNode.next,p.vehicleIndex=p.vehicleNode.i),!1;for(;p.vehicleNode.i<this.startNode;)p.vehicleNode=p.vehicleNode.next;return p.vehicleIndex=p.vehicleNode.i,!0}restartGeneration(){this.restartCount++,this.accumulatedOverflow=0,this.targetOverflow=0,this.antiTargetRange=0,this.inOverflow=!1,this.generationCount++,this.makeHeadNode()}makeHeadNode(){this.deleteState();let s=this.getNextStartingPose();p.head?(p.head.i=-5,p.head.p.copy(s.position),p.head.n.x=-s.vector.z,p.head.n.z=s.vector.x,p.head.a=s.heading,p.head.da=0,p.head.t=0,p.head.g=0,p.head.gfa=0,p.head.h=0,p.head.next=null,p.head.prev=null,delete p.head.dswl,delete p.head.dswr,delete p.head.lWallDist,delete p.head.rWallDist):p.head={i:-5,p:new f().copy(s.position),n:{x:-s.vector.z,z:s.vector.x},a:s.heading,da:0,t:0,g:0,gf:0,gfa:0,h:0,next:null,prev:null},p.tail=p.head,p.fineTail=p.head,p.vehicleNode=p.head,p.vehicleIndex=p.head.i,D.spiralise?(this.targetDir.copy(p.head.p).negate().normalize(),this.targetDir.set(-this.targetDir.z,0,this.targetDir.x).normalize()):D.direction?(this.targetDir.x=D.direction.x,this.targetDir.z=D.direction.z,this.targetDir.normalize()):(console.log("MIDLINE: No target direction given; aiming for origin"),this.targetDir.x=-p.head.p.x,this.targetDir.z=-p.head.p.z,this.targetDir.normalize()),this.midlineDir.set(Math.cos(p.tail.a),0,Math.sin(p.tail.a)),this.midlineOrth.set(-this.midlineDir.z,0,this.midlineDir.x),this.prevTargetSide=Math.sign(this.midlineOrth.dot(this.targetDir)*-1),this.smoothWindowHead=p.head;for(u.tracker of this.turnTrackers)u.tracker.n=p.head,u.tracker.da=0}checkUpdateHeadHeightmap(){D.spiralise&&this.headHeightmap.prevSide!==Math.sign(p.head.p.z)&&this.headHeightmap.nextLayerSwitch===Math.sign(p.head.p.x)&&(this.headHeightmap.prevSide=Math.sign(p.head.p.z),this.headHeightmap.nextLayerSwitch=Math.sign(p.head.p.x)*-1,this.headHeightmap.curSide=(this.headHeightmap.curSide+1)%2,this.headHeightmap.layers[this.headHeightmap.curSide]++,this.heightmapLayerState.set([...this.headHeightmap.layers]),G.add("MIDLINE: Incrementing head heightmap: "+this.headHeightmap.layers[0]+", "+this.headHeightmap.layers[1]+" @ node "+p.head.i+"(x "+p.head.p.x+")"))}checkUpdateTailHeightmap(){D.spiralise&&this.tailHeightmap.prevSide!==Math.sign(p.tail.p.z)&&this.tailHeightmap.nextLayerSwitch===Math.sign(p.tail.p.x)&&(this.tailHeightmap.prevSide=Math.sign(p.tail.p.z),this.tailHeightmap.nextLayerSwitch=Math.sign(p.tail.p.x)*-1,this.tailHeightmap.curSide=(this.tailHeightmap.curSide+1)%2,this.tailHeightmap.layers[this.tailHeightmap.curSide]++,this.heightmap.setLayers(this.tailHeightmap.layers))}getNextStartingPose(){let s=0,e,i,n;const t=new cc(D.seed+""+this.generationCount);let c=!1;for(D.startPos&&this.restartCount>2&&console.log("FAILED TO GENERATE FROM START POS");;){if(D.startPos&&this.restartCount<3)console.log("Loading dedicated start pos"),console.log(D.startPos),e=D.startPos.x,n=D.startPos.z,c=!0;else if(D.spiralise){if(this.restartCount>20){console.warn("Bad starting seed; incrementing heightmap layers"),this.tailHeightmap.layers[0]++,this.tailHeightmap.layers[1]++,this.heightmap.setLayers(this.tailHeightmap.layers,!0),G.add("MIDLINE: Incrementing tail heightmap layers: "+this.tailHeightmap.layers[0]+", "+this.tailHeightmap.layers[1]),this.headHeightmap.layers[0]++,this.headHeightmap.layers[1]++,this.heightmapLayerState.set([...this.headHeightmap.layers]),G.add("MIDLINE: Incrementing head heightmap layers: "+this.headHeightmap.layers[0]+", "+this.headHeightmap.layers[1]),this.restartCount=0,s=0;continue}else this.restartCount>0&&(this.restartCount%2==1?s=D.restartMargin*Math.ceil(this.restartCount/2):s=D.restartMargin*-(this.restartCount/2));e=0,n=this.targetRadius+s}else{this.restartCount>20?(s+=t.next()*D.restartMargin,this.restartCount=0):s=t.next()*D.restartMargin;let C=t.next()*Math.PI*2;e=Math.cos(C)*s,n=Math.sin(C)*s}if(i=this.heightmap.getXZ(e,n),!c&&(i<D.minStartElev||i>D.maxStartElev)){this.restartCount++;continue}let m=this.heightmap.getXZ(e,n-10),w=this.heightmap.getXZ(e+10,n),S=this.heightmap.getXZ(e,n+10);if(D.startHeading&&this.restartCount<3)console.log("Start heading given",D.startHeading),this.tVec.set(D.startHeading.x,0,D.startHeading.z),this.tVec.normalize();else if(w-m==0||S-w==0)this.tVec.set(.99,0,.01);else{let C=(i-m)/(w-m),F=(i-w)/(S-w);if(C>=0&&C<=1)this.tVec.set(C,0,(1-C)*-1).normalize();else if(F>=0&&F<=1)this.tVec.set(1-F,0,F).normalize();else{this.restartCount++,console.log("Starting angle issue ",C,F);continue}}return this.restartCount&&G.add("MIDLINE: Start-pose attempts: "+this.restartCount),{position:{x:e,y:i,z:n},vector:{x:this.tVec.x,z:this.tVec.z},heading:Math.atan2(this.tVec.z,this.tVec.x)}}}destroy(){this.deleteState()}deleteState(){p.head&&delete p.head.next,delete p.tail,delete p.fineTail,delete p.vehicleNode,p.generation++,delete this.smoothWindowHead,this.onBridgeApproach=!1,this.bridging=!1,delete this.bridge.spawnNode,this.bridge.quality=0;for(u.t of this.turnTrackers)u.t.n=null}rebuildFine(s){for(D.fineHorizon=s,p.fineTail=p.head;p.fineTail.i<p.vehicleIndex+D.fineHorizon&&p.fineTail.i<p.tail.i-Vt;)this.extendFine()}reset(s,e){this.deleteState(),this.rand=new window.alea(s),p.head={i:-5,p:new f().copy(e.position),n:{x:-e.vector.z,z:e.vector.x},a:e.heading,da:0,t:0,c:new f,g:0,gf:0,gfa:0,h:0,ps:null,ns:null,next:null,prev:null},p.tail=p.head,p.vehicleNode=p.head,p.vehicleIndex=p.head.i,p.vehicleIndexDidChange=!0,D.spiralise?(this.targetDir.copy(p.head.p).negate().normalize(),this.targetDir.set(-this.targetDir.z,0,this.targetDir.x).normalize()):D.direction?(this.targetDir.x=D.direction.x,this.targetDir.z=D.direction.z,this.targetDir.normalize()):(console.log("MIDLINE: No target direction given; aiming for origin"),this.targetDir.x=-p.head.p.x,this.targetDir.z=-p.head.p.z,this.targetDir.normalize()),this.smoothWindowHead=p.head;for(u.tracker of this.turnTrackers)u.tracker.n=p.head,u.tracker.da=0}extendFine(){for(u.n=p.fineTail,Jt[0].copy(u.n.prev?u.n.prev.p:u.n.p),Jt[1].copy(u.n.p),Jt[2].copy(u.n.next.p),Jt[3].copy(u.n.next.next.p),u.vecA.copy(u.n.next.p).sub(u.n.p).multiply(pi).normalize(),u.vecC.copy(u.n.next.next.p).sub(u.n.next.p).multiply(pi).normalize(),u.n.prev?(u.vecB.copy(u.n.p).sub(u.n.prev.p).multiply(pi).normalize(),u.minDot=Math.min(u.vecA.dot(u.vecB),u.vecA.dot(u.vecC)),u.minDot>1&&(u.minDot=1),u.segs=Math.ceil(1-u.vecA.dot(u.vecB))*10):u.minDot=u.vecA.dot(u.vecC),u.minDot=(1-Math.max(u.minDot,.99))*100,u.minDot=Math.sqrt(u.minDot),u.segs=Math.floor(u.minDot*10),u.segs>10&&(u.segs=10),u.segs<D.minFineSegs&&(u.segs=D.minFineSegs),u.prevFine=u.n,u.n.fs=u.segs,u.i=1;u.i<=u.segs;u.i++)u.i<u.segs?(u.nextFine={next:u.n.next,prev:u.n,nextFine:null,prevFine:u.prevFine,p:new f,n:{x:1,z:0}},u.t=u.i/u.segs,wg.getPoint(Ea+Ea*u.t,u.nextFine.p)):(u.nextFine=p.fineTail.next,u.nextFine.prevFine=u.prevFine),u.prevFine.nextFine=u.nextFine,u.prevFine.prevFine&&(u.pdx=u.nextFine.p.x-u.prevFine.prevFine.p.x,u.pdz=u.nextFine.p.z-u.prevFine.prevFine.p.z,u.pdxz=Math.sqrt(u.pdx*u.pdx+u.pdz*u.pdz),u.prevFine.n.x=-u.pdz/u.pdxz,u.prevFine.n.z=u.pdx/u.pdxz),u.prevFine=u.nextFine;p.fineTail=p.fineTail.next}extendMidline(){var e,i;this.didExtend=!0,p.tail.i>fi&&p.tail.i-p.vehicleIndex<Vt&&!this.allowEmergencyBridge&&!this.bridging&&(this.allowEmergencyBridge=!0),u.feelDist=D.feelDist*(1+this.waterFactor),u.feelL=this.heightmap.getMidlineXZ(Math.cos(p.tail.a-D.feelAng)*u.feelDist+p.tail.p.x,Math.sin(p.tail.a-D.feelAng)*u.feelDist+p.tail.p.z,this.heightmap.midlineDepth),u.feelR=this.heightmap.getMidlineXZ(Math.cos(p.tail.a+D.feelAng)*u.feelDist+p.tail.p.x,Math.sin(p.tail.a+D.feelAng)*u.feelDist+p.tail.p.z,this.heightmap.midlineDepth),u.feelA=this.heightmap.getMidlineXZ(p.tail.p.x,p.tail.p.z,this.heightmap.midlineDepth),u.feelA=Math.max(u.feelA,D.minElev),this.waterFactor=0,this.byWater=!1,u.feelR<D.minElev*2?this.byWater=!0:u.feelL<D.minElev*2&&(this.byWater=!0),u.feelAvg=(u.feelR+u.feelL)/2,u.feelAvg<D.minElev*3&&(u.feelAvg>D.minElev?this.waterFactor=1-(u.feelAvg-D.minElev)/(D.minElev*2):this.waterFactor=1),u.feelDif=(u.feelR-u.feelL)/2,u.gradLat=(u.feelL-u.feelR)/u.feelDist,u.gradLat/=D.maxGrad,u.gradLon=(u.feelAvg-u.feelA)/u.feelDist,u.gradLon/=D.maxGrad,u.bT=0,u.feelDif!==0&&(u.bT=(u.feelAvg-u.feelA)/u.feelDif),u.bT=Math.max(Math.min(u.bT,1),-1),this.midlineDir.set(Math.cos(p.tail.a),0,Math.sin(p.tail.a)),this.midlineOrth.set(-this.midlineDir.z,0,this.midlineDir.x),g.targetDot=Math.max(Math.min(1,this.midlineDir.dot(this.targetDir)),-1),g.targetSide=Math.sign(this.midlineOrth.dot(this.targetDir)*-1)||this.prevTargetSide,g.targetSide==this.prevTargetSide&&this.targetOverflow>1.5&&(g.targetSide==1?g.targetSide=-2:g.targetSide=2),g.targetSide!=this.prevTargetSide?(g.targetSide>this.prevTargetSide?this.prevT<0?(this.targetOverflow+=this.prevT,this.inOverflow&&this.targetOverflow<=0&&(this.targetOverflow=.01),this.targetOverflow>0?(g.targetSide=this.prevTargetSide,g.targetDot=-1):this.targetOverflow=0):(this.targetOverflow+=this.prevT,g.targetSide=this.prevTargetSide,g.targetDot=-1):this.prevT>0?(this.targetOverflow-=this.prevT,this.inOverflow&&this.targetOverflow<=0&&(this.targetOverflow=.01),this.targetOverflow>0?(g.targetSide=this.prevTargetSide,g.targetDot=-1):this.targetOverflow=0):(this.targetOverflow-=this.prevT,g.targetSide=this.prevTargetSide,g.targetDot=-1),this.accumulatedOverflow+=this.targetOverflow):(this.targetOverflow=0,this.accumulatedOverflow>0&&(this.accumulatedOverflow-=3,this.accumulatedOverflow<0&&(this.accumulatedOverflow=0))),this.inOverflow=this.targetOverflow>0,this.prevTargetSide=g.targetSide,g.targetAng=Math.acos(g.targetDot),u.gradLeft=(u.feelL-u.feelA)/u.feelDist/D.maxGrad,u.gradRight=(u.feelR-u.feelA)/u.feelDist/D.maxGrad,u.maxT=1,u.minT=-1,u.gradLeftAbs=Math.abs(u.gradLeft),u.gradRightAbs=Math.abs(u.gradRight),(u.gradLeftAbs>1||u.gradRightAbs>1)&&(u.gradDif=(u.gradLeft-u.gradRight)/2,u.gradAvg=(u.gradLeft+u.gradRight)/2,u.gradLeft>1&&u.gradRight>1||u.gradLeft<-1&&u.gradRight<-1?u.gradLeftAbs<u.gradRightAbs?(u.maxT=1,u.minT=1):(u.maxT=-1,u.minT=-1):(u.gradLeftAbs>1&&(u.gradLeft<0?u.maxT=(1+u.gradAvg)/Math.abs(u.gradDif):u.maxT=(1-u.gradAvg)/Math.abs(u.gradDif)),u.gradRightAbs>1&&(u.gradRight<0?u.minT=(1+u.gradAvg)/Math.abs(u.gradDif):u.minT=(1-u.gradAvg)/Math.abs(u.gradDif),u.minT*=-1))),u.gradAvg=(Math.abs(u.gradLat)+Math.abs(u.gradLon))/2,u.maxDif=D.maxTurnDelta+Math.abs(u.gradAvg)*.5,u.maxT>this.prevT?u.maxT=Math.min(u.maxT,this.prevT+u.maxDif):u.maxT=Math.max(u.maxT,this.prevT-u.maxDif),u.minT<this.prevT?u.minT=Math.max(u.minT,this.prevT-u.maxDif):u.minT=Math.min(u.minT,this.prevT+u.maxDif),this.byWater&&(u.gradLat<0?u.maxT>0&&(u.maxT*=1-this.waterFactor):u.minT<0&&(u.minT*=1-this.waterFactor)),u.bT=Math.max(Math.min(u.maxT,u.bT),u.minT),!this.bridging&&this.byWater&&(this.tVec.set(0,0,0),this.targetOverflow<=0&&u.gradLon<-.3&&Math.abs(u.gradLat)<.5?(this.tVec.x=this.midlineDir.x,this.tVec.z=this.midlineDir.z,this.tVec.normalize(),this.testForBridge(p.tail.prev,1,this.tVec),this.bridge.optionA.copy(this.landing)):this.bridge.optionA.set(0,0,0),g.bridgeSide=Math.sign(u.gradLat),g.bridgeTargetSide=1,g.bridgeSide==g.targetSide&&(g.bridgeTargetSide=-1),this.tVec.x=p.tail.prev.n.x*g.bridgeSide,this.tVec.z=p.tail.prev.n.z*g.bridgeSide,this.tVec.normalize(),g.targetDot+1*g.bridgeTargetSide>-1?(this.testForBridge(p.tail.prev,1,this.tVec),this.bridge.optionB.copy(this.landing)):this.bridge.optionB.set(0,0,0),g.targetDot+.7071*g.bridgeTargetSide>-1?(this.tVec.x+=this.midlineDir.x,this.tVec.z+=this.midlineDir.z,this.tVec.normalize(),this.testForBridge(p.tail.prev,1,this.tVec),this.bridge.optionC.copy(this.landing)):this.bridge.optionC.set(0,0,0)),u.gradLon2=u.gradLon*u.gradLon,u.gradLon2<=1?(!this.byWater||u.gradLon>0)&&(u.bT*=u.gradLon2):u.bT<0?u.bT=u.minT:u.bT=u.maxT,u.bT=Math.max(Math.min(u.maxT,u.bT),u.minT),this.antiWeight=0,this.antiTargetRange>0&&(g.d=p.tail.p.x-this.antiTarget.x,g.d=g.d*g.d+(p.tail.p.z-this.antiTarget.z)*(p.tail.p.z-this.antiTarget.z),this.antiDir.set(this.antiTarget.x-p.tail.p.x,0,this.antiTarget.z-p.tail.p.z),this.antiDir.normalize(),g.antiDot=this.midlineDir.dot(this.antiDir),g.d<this.antiTargetRange?(this.antiWeight=1-g.d/this.antiTargetRange,g.antiSide=this.midlineOrth.dot(this.antiDir),g.antiRedirect=D.feelAng*2*g.antiSide,g.antiAdjust=(g.antiDot+1)/2,this.antiWeight*=g.antiAdjust,g.antiRedirect=Math.max(Math.min(u.maxT,g.antiRedirect),u.minT),u.bT=this.antiWeight*g.antiRedirect+(1-this.antiWeight)*u.bT):g.antiDot<-.707&&(this.antiTargetRange=0,this.revertTrackerIndex=null,this.trackRevertCount=0,this.antiTargetTriggerCount=0,this.allowEmergencyBridge=!1)),g.targetAdjust=(1-(g.targetDot+1)/2)*(1-this.waterFactor*this.waterFactor),g.targetAdjust*=1-this.antiWeight,g.targetRedirect=g.targetAng*g.targetSide/D.feelAng,g.targetRedirect=Math.max(Math.min(u.maxT,g.targetRedirect),u.minT),u.bT=g.targetAdjust*g.targetRedirect+(1-g.targetAdjust)*u.bT,g.violatedOverflow=(this.accumulatedOverflow>pg||this.targetOverflow>3)&&!this.bridging,g.shouldBridge=!1,!this.bridging&&this.bridge.spawnNode&&(g.bridgeRevertNodes=p.tail.i-this.bridge.spawnNode.i,g.bridgeRevertNodes>_t&&this.resetBridgeState(),g.bridgeQualityThreshold=g.targetDot<0?.5+g.targetDot/2:.5+g.targetDot*.25,g.bridgeQualityThreshold-=this.antiTargetTriggerCount*.1,this.targetOverflow>0&&(g.bridgeQualityThreshold=0),g.bridgeRevertMinNodes=(1-this.bridge.quality)*20,g.bridgeRevertMaxNodes=(1-g.bridgeQualityThreshold)*150,g.shouldBridge=!this.bridging&&this.bridge.quality>=g.bridgeQualityThreshold&&g.bridgeRevertNodes>=g.bridgeRevertMinNodes&&g.bridgeRevertNodes<=g.bridgeRevertMaxNodes),g.violatedTurnback=!1;for(g.tracker of this.turnTrackers)if(g.tracker.da+=p.tail.da,g.tracker.n.i<=p.tail.i-g.tracker.m&&(g.tracker.da-=g.tracker.n.da,g.tracker.n=g.tracker.n.next),g.tracker.daThreshold=g.tracker.a,Math.abs(g.tracker.da)>g.tracker.daThreshold&&(g.trackerDir.copy(p.tail.p).sub(g.tracker.n.p).normalize(),g.tracker.targetDot=g.trackerDir.dot(this.targetDir),g.tracker.daThreshold=g.tracker.a,g.tracker.tolerance=(g.tracker.targetDot+g.targetDot)/2,((g.targetDot<0||g.tracker.targetDot<0)&&this.byWater||this.targetOverflow>0)&&(g.tracker.tolerance=0),g.tracker.tolerance>0&&(g.tracker.daThreshold=g.tracker.a+g.tracker.tolerance*g.tracker.toleranceFactor)),Math.abs(g.tracker.da)>g.tracker.daThreshold||g.shouldBridge||g.tracker.gThreshold&&Math.abs(p.tail.g)>g.tracker.gThreshold||Math.abs(u.gradLon)>5){this.trackerViolation=g.tracker.i+": "+(Math.abs(g.tracker.da)/g.tracker.a*100).toFixed(1)+"%, "+(g.targetDot.toFixed(1)+" vs "+g.tracker.o),g.violatedTurnback=!0;break}if(!D.isStraight&&(g.violatedTurnback||g.shouldBridge||g.violatedOverflow)){if(this.bridging&&(g.shouldBridge=!1,this.bridging=!1,this.antiBridgePoint.copy(this.bridge.landing),this.resetBridgeState()),g.revertDistance=0,g.violatedTurnbackMulti=!1,this.didExtend=!1,g.violatedTurnback?this.lastResetIndex>0&&Math.abs(this.lastResetIndex-p.tail.i)<g.tracker.m*2||this.revertTrackerIndex==g.tracker.i&&this.antiWeight>0?(g.violatedTurnbackMulti=!0,g.revertDistance=Math.max(g.tracker.m,this.antiTargetRevert+g.tracker.r*(this.antiTargetTriggerCount+1)),p.tail.i-g.revertDistance<this.maxRetractIndex&&(g.revertDistance=p.tail.i-this.maxRetractIndex+(this.antiTargetTriggerCount+1))):g.revertDistance=g.tracker.m:g.violatedOverflow&&(g.revertDistance=this.antiTargetRevert+25,g.revertDistance>_t&&(g.revertDistance=_t),g.revertDistance=Math.max(50,g.revertDistance)),g.shouldBridge||!this.bridging&&this.bridge.spawnNode&&this.bridge.quality>0&&g.bridgeRevertNodes<g.revertDistance?(this.bridging=!0,this.onBridgeApproach=!0,this.bridgeApproachFactor=1,this.onBridgeDismount=!1,this.improveBridgeStartNode(),this.bridge.landing.y=this.bridge.spawnNode.p.y,this.bridge.height=this.bridge.landing.y,this.revertTrackerIndex=null,this.antiTargetRange=0,this.antiTargetTrigger=p.tail.i,g.revertDistance=p.tail.i-this.bridge.spawnNode.i,g.maxRevert=!1):g.violatedOverflow?(this.antiTargetRevert+=25,this.antiTargetRevert>_t&&(g.maxRetract=!0,this.antiTargetRevert=_t),g.revertDistance=Math.max(50,this.antiTargetRevert),this.antiTarget.lerp(p.tail.p,1/(this.antiTargetTriggerCount+1)),this.allowEmergencyBridge=!0):(this.antiTargetTriggerPoint.copy(p.tail.p),g.violatedTurnbackMulti?(this.antiTargetTriggerCount++,this.antiTargetRevert=Math.max(g.tracker.m,this.antiTargetRevert+g.tracker.r*this.antiTargetTriggerCount),p.tail.i-this.antiTargetRevert<this.maxRetractIndex?(this.antiTarget.lerp(p.tail.p,this.rand()),this.antiTargetRevert=p.tail.i-this.maxRetractIndex+this.antiTargetTriggerCount,this.allowEmergencyBridge=!0,g.maxRevert=!0):this.antiTarget.lerp(p.tail.p,1/(this.antiTargetTriggerCount+1)),g.revertDistance=this.antiTargetRevert):(this.revertTrackerIndex=g.tracker.i,this.antiTarget.copy(p.tail.p).add(g.tracker.n.p).multiplyScalar(.5),this.antiTargetRevert=g.tracker.m,this.antiTargetTriggerPoint.copy(this.antiTarget),this.antiTargetTriggerCount=0,g.revertDistance=this.antiTargetRevert,g.maxRevert=!1)),g.resetIndex=p.tail.i-g.revertDistance,g.resetIndex<p.head.i+at)return this.restartGeneration(),!1;for(;p.tail.i>g.resetIndex;){if(!p.tail.bridge&&((e=p.tail.prev)!=null&&e.bridge)){for(g.bn=p.tail.prev;(i=g.bn)!=null&&i.bridge;)g.bn=g.bn.prev;if(g.bn.i<g.resetIndex)break;this.antiBridgePoint.copy(p.tail.p)}if(p.tail.prev==null||p.tail.i-p.head.i<at||p.tail.d>0&&p.tail.gfa<.1&&Math.abs(p.tail.g)<.1&&Math.abs(p.tail.i-this.lastResetIndex)>this.antiTargetRevert/4)break;p.tail.o&&(p.tail.o<0?this.accumulatedOverflow+=p.tail.o:this.accumulatedOverflow-=p.tail.o),this.totalDA-=Math.abs(p.tail.da),p.tail=p.tail.prev,delete p.tail.next,p.tail.next=null}if(this.smoothWindowHead.i>p.tail.i-at)for(g.startI=0,this.smoothWindowHead.i<=p.tail.i?g.startI=Math.max(0,p.tail.i-this.smoothWindowHead.i):(this.smoothWindowHead=p.tail,this.smoothWindowHead.p.y+=this.smoothWindowHead.h),g.i=g.startI;g.i<=at;g.i++)this.smoothWindowHead.prev&&(this.smoothWindowHead=this.smoothWindowHead.prev,this.smoothWindowHead.p.y+=this.smoothWindowHead.h);if(this.bridging||(this.antiTargetRange=this.antiTarget.distanceToSquared(p.tail.p)*4,this.lastResetIndex=p.tail.i),!this.bridging&&this.bridge.spawnNode&&this.bridge.spawnNode.i>p.tail.i&&this.resetBridgeState(),p.vehicleIndex>p.tail.i)return console.error("Midline has somehow reverted behind car?"),console.error("Vehicle index, tail index:",p.vehicleIndex,p.tail.i),p.vehicleIndex=p.tail.i,p.vehicleNode=p.tail,this.restartGeneration(),!1;this.hasInitGeneration&&p.tail.i-Vt+100<p.vehicleIndex;for(g.tracker2 of this.turnTrackers)for(g.tracker2.n=p.tail,g.tracker2.da=p.tail.da,g.i=0;g.i<g.tracker2.m&&g.tracker2.n.prev;g.i++)g.tracker2.n=g.tracker2.n.prev,g.tracker2.da+=g.tracker2.n.da;return this.prevT=p.tail.t,this.waterFactor=Math.max(Math.min(1,1-(p.tail.p.y-D.minElev)/(D.minElev*2)),0),"o"in p.tail?p.tail.o<0?(this.prevTargetSide=-1,this.targetOverflow=-p.tail.o):(this.prevTargetSide=1,this.targetOverflow=p.tail.o):(this.midlineDir.set(Math.cos(p.tail.a),0,Math.sin(p.tail.a)),this.midlineOrth.set(-this.midlineDir.z,0,this.midlineDir.x),g.targetDot=this.midlineDir.dot(this.targetDir),g.targetSide=this.midlineOrth.dot(this.targetDir)*-1,g.targetSide!=0&&(g.targetSide/=Math.abs(g.targetSide)),this.prevTargetSide=g.targetSide,this.targetOverflow=0,this.accumulatedOverflow=0,this.inOverflow=!1),!1}if(this.bridging)if(this.onBridgeApproach){g.vecA.set(this.bridge.landing.x-this.bridge.spawnNode.p.x,0,this.bridge.landing.z-this.bridge.spawnNode.p.z).normalize();let n=Math.atan2(g.vecA.z,g.vecA.x),t=p.tail.a-n;t<-Math.PI?t+=Math.PI*2:t>Math.PI&&(t-=Math.PI*2);let c=t/D.feelAng;u.bT=Math.min(Math.max(-this.bridgeApproachFactor,c),this.bridgeApproachFactor),this.bridgeApproachFactor<1.4&&(this.bridgeApproachFactor=1.4),Math.abs(u.bT)<.25&&(u.bT=0)}else u.bT=0;D.isStraight&&(u.bT=0),this.bridging||(u.bT*=D.smoothFactor),D.squared&&u.bT<1&&u.bT>-1&&(u.bT<0?u.bT=u.bT*u.bT*-1:u.bT*=u.bT),this.prevT=u.bT,u.bDir=p.tail.a-u.bT*D.feelAng,u.bDir<-Math.PI?u.bDir+=Math.TAU:u.bDir>Math.PI&&(u.bDir-=Math.TAU),g.roadSinkFactor=D.roadSink,u.feelAvg<10?g.roadSinkFactor=0:u.feelAvg<20&&(g.roadSinkFacotr*=(u.feelAvg-10)/10),g.x=Math.cos(u.bDir)*D.nodeSpacing+p.tail.p.x,g.z=Math.sin(u.bDir)*D.nodeSpacing+p.tail.p.z,g.nx=g.x-p.tail.p.x,g.nz=g.z-p.tail.p.z,g.nxz=Math.sqrt(g.nx*g.nx+g.nz*g.nz),p.tail.n={x:-g.nz/g.nxz,z:g.nx/g.nxz};let s={i:p.tail.i+1,p:new f(g.x,Math.max(this.heightmap.getXZ(g.x,g.z,this.heightmap.midlineDepth),D.minElev)-g.roadSinkFactor,g.z),a:u.bDir,d:g.targetDot,da:u.bT*D.feelAng,h:0,t:u.bT,n:{x:0,z:1},g:u.gradLat,gf:u.gradLon,gfa:Math.abs(u.gradLon),next:null,prev:p.tail};return this.totalDA+=Math.abs(s.da),this.bridging&&(this.onBridgeApproach?(s.p.y<=this.bridge.height&&u.bT==0&&(p.tail.bridge=!0,this.onBridgeApproach=!1),s.p.y>this.bridge.height?s.p.y=(this.bridge.height+s.p.y)/2:s.p.y=Math.max(s.p.y,this.bridge.height)):s.p.y>D.minElev&&s.p.y>this.bridge.height-1?(this.onBridgeDismount=!1,this.bridging=!1,this.allowEmergencyBridge=!1,this.resetBridgeState(),s.p.y=(s.p.y+this.bridge.height)/2):s.p.y=Math.max(s.p.y,this.bridge.height)),(this.bridging&&!this.onBridgeApproach&&!this.onBridgeDismount||D.isStraight&&s.p.y<=2)&&(s.bridge=!0),this.targetOverflow>0&&(s.o=this.targetOverflow*g.targetSide),p.tail.next=s,isNaN(g.x)?(G.add("MIDLINE: NaN at index "+s.i),console.log("NAN x AT INDEX "+s.i),console.log("bT ",u.bT),console.log("bDir ",u.bDir),console.log("E.targetDot ",g.targetDot),console.log("originAdjust ",g.targetAdjust),console.log("TargetRedirect ",g.targetRedirect),console.log("TargetSide ",g.targetSide),console.log("originAng ",g.targetAng),console.log("Targetdir ",this.targetDir),console.log("Min max ",u.minT,u.maxT),console.log("Gradlat, lon ",u.gradLat,u.gradLon),console.log("gradAVg ",u.gradAvg),console.log("antiWeight ",this.antiWeight),console.log("feelL, feelR ",u.feelL,u.feelR),console.log("feelAvg ",u.feelAvg),console.log("feelDif ",u.feelDif),console.log("waterFactor ",this.waterFactor),console.log("maxDif ",u.maxDif),!1):(p.tail=s,this.maxRetractIndex=Math.max(this.maxRetractIndex,p.tail.i-_t),D.spiralise&&(this.tVec.copy(p.tail.p).negate().normalize(),this.targetDir.set(-this.tVec.z,0,this.tVec.x).normalize(),g.factor=0,D.isStraight||(g.rad=p.tail.p.length(),g.rad<this.targetRadius?(g.rad<this.targetRadiusMin?g.factor=1:g.factor=1-(g.rad-this.targetRadiusMin)/this.targetMargin,g.factor*=g.factor,this.targetDir.lerp(this.tVec.negate(),g.factor).normalize()):(g.rad>this.targetRadiusMax?g.factor=1:g.factor=(g.rad-this.targetRadius)/this.targetMargin,g.factor*=g.factor,this.targetDir.lerp(this.tVec,g.factor).normalize()))),this.smoothWindowHead.i<p.tail.i-at&&(this.smoothHeight(),this.smoothCurves()),D.spiralise&&this.checkUpdateTailHeightmap(),!0)}resetBridgeState(){this.bridge.spawnNode=null,this.bridge.distance=0,this.bridge.quality=0,this.bridge.landing.set(0,0,0)}improveBridgeStartNode(){let s,e,i=this.bridge.spawnNode,n=this.bridge.spawnNode.p.distanceToSquared(this.bridge.landing),t=n+225,c=new ga,m=new ga;m.x=i.p.x-i.prev.p.x,m.y=i.p.z-i.prev.p.z,m.normalize(),c.set(this.bridge.landing.x-i.p.x,this.bridge.landing.z-i.p.z).normalize(),e=m.dot(c);let w=m.dot(c);if(i=i.prev,!!i)for(let S=0;S<10&&!(!i.prev||i.p.y>this.bridge.landing.y+4);S++)s=i.p.distanceToSquared(this.bridge.landing),m.x=i.p.x-i.prev.p.x,m.y=i.p.z-i.prev.p.z,m.normalize(),c.set(this.bridge.landing.x-i.p.x,this.bridge.landing.z-i.p.z).normalize(),e=m.dot(c),s<n&&(n=s,this.bridge.spawnNode=i),e>w&&(e>.707||s<t)&&(w=e,this.bridge.spawnNode=i),e<.707&&(this.bridge.spawnNode=i),i=i.prev}testForBridge(s,e,i){let n=0,t=Gt,c=5,m=t/2,w=!1;if(this.landing.x=s.p.x+i.x*t*e,this.landing.z=s.p.z+i.z*t*e,this.landing.y=this.heightmap.getXZ(this.landing.x,this.landing.z,this.heightmap.midlineDepth),this.landing.y<2&&(this.landing.y=0,n=Gt,w=!0),this.allowEmergencyBridge&&g.targetDot<0&&!Tt){w=!1;do this.landing.x=s.p.x+i.x*t*e,this.landing.z=s.p.z+i.z*t*e,this.landing.y=this.heightmap.getXZ(this.landing.x,this.landing.z,this.heightmap.midlineDepth),t+=Gt/2,c+=.51;while(this.landing.y<2)}for(let C=0;C<c;C++){if(this.landing.x=s.p.x+i.x*m*e,this.landing.z=s.p.z+i.z*m*e,this.landing.y=this.heightmap.getXZ(this.landing.x,this.landing.z,this.heightmap.midlineDepth),this.landing.y<2){if(w)return;n=m,m=n*.5+t*.5}else t=m,m=n*.5+t*.5;w=!1}if(m<Ji||this.landing.distanceTo(this.antiBridgePoint)<vg)return;let S=this.checkBridgeQuality(s.p,this.landing,m);S>0&&(S>this.bridge.quality||this.bridge.spawnNode&&this.bridge.spawnNode.i<p.tail.i-50)&&(this.bridge.quality=S,this.bridge.spawnNode=s,this.bridge.distance=m,this.bridge.landing.copy(this.landing))}checkBridgeQuality(s,e,i){g.bridgeMid.copy(s).add(e).multiplyScalar(.5);let n=1-(i-Ji)/Gt,t=1-Math.min(1,Math.abs(s.y-e.y)/4),c=this.heightmap.getXZ(g.bridgeMid.x,g.bridgeMid.z,this.heightmap.midlineDepth);if(c>0)return-1;c>-2?c=c/-2:c=1,g.bridgeDir.copy(e).sub(s),g.bridgeDir.y=0,g.bridgeDir.normalize();let m=(g.bridgeDir.dot(this.targetDir)+1)/2;if(g.bridgeDir.y=g.bridgeDir.x,g.bridgeDir.x=-g.bridgeDir.z,g.bridgeDir.z=g.bridgeDir.y,g.bridgeDir.y=0,g.bridgeTest.copy(g.bridgeDir).multiplyScalar(i).add(g.bridgeMid),g.bridgeCheckRight=this.heightmap.getXZ(g.bridgeTest.x,g.bridgeTest.z,this.heightmap.midlineDepth),g.bridgeCheckRight>0||(g.bridgeCheckRight>-4?g.bridgeCheckRight=g.bridgeCheckRight/-4:g.bridgeCheckRight=1,g.bridgeTest.copy(g.bridgeDir).multiplyScalar(-i).add(g.bridgeMid),g.bridgeCheckLeft=this.heightmap.getXZ(g.bridgeTest.x,g.bridgeTest.z,this.heightmap.midlineDepth),g.bridgeCheckLeft>0))return-1;g.bridgeCheckLeft>-4?g.bridgeCheckLeft=g.bridgeCheckLeft/-4:g.bridgeCheckLeft=1;let w=(g.bridgeCheckLeft+g.bridgeCheckRight)/2;return g.bridgeTest.copy(g.bridgeDir).multiplyScalar(i/2).add(g.bridgeMid),g.bridgeCheckRight=this.heightmap.getXZ(g.bridgeTest.x,g.bridgeTest.z,this.heightmap.midlineDepth),g.bridgeCheckRight>0||(g.bridgeTest.copy(g.bridgeDir).multiplyScalar(-i/2).add(g.bridgeMid),g.bridgeCheckLeft=this.heightmap.getXZ(g.bridgeTest.x,g.bridgeTest.z,this.heightmap.midlineDepth),g.bridgeCheckLeft>0)?-1:(n+t+c+m+w)/5}smoothCurves(){if(this.config.smoothingStrength==0)return;this.smoothCurvesD();let s=this.smoothWindowHead;if(!s.prev)return;let e=s.prev,i=Math.atan2(s.p.z-e.p.z,s.p.x-e.p.x);s.a=i;let n=e.a-s.a;n>Math.PI?n-=Math.TAU:n<-Math.PI&&(n+=Math.TAU),s.da=n}smoothCurvesA(){let s=this.smoothWindowHead;if(!s.prev)return;let e=s.prev,i=s.next,n=Math.sign(e.da),t=Math.sign(s.da),c=Math.sign(i.da),m=e.da+s.da+i.da,w=e.da*n+s.da*t+i.da*c,S=1-Math.abs(m)/w,C=s.n.x,F=s.n.z,_=10*Math.sin(e.da/2)*S*.5;this.smoothWindowHead.p.x+=C*_,this.smoothWindowHead.p.z+=F*_}smoothCurvesB(){let s=this.smoothWindowHead;if(!s.prev)return;let e=s.prev,i=s.next,n=(e.p.x+i.p.x)/2,t=(e.p.z+i.p.z)/2,c=Math.max(.25,Math.min(1,Math.abs(e.da-i.da)/1.2));s.p.x=s.p.x*(1-c)+n*c,s.p.z=s.p.z*(1-c)+t*c}smoothCurvesD(){let s=this.smoothWindowHead;if(!s.prev)return;let e=s.prev,i=s.next,n=(e.p.x+i.p.x)/2,t=(e.p.z+i.p.z)/2,c=(e.da+s.da+i.da)/3,m=1-Math.max(.25,Math.min(1,Math.abs(c)/.4));m*=this.config.smoothingStrength,s.p.x=s.p.x*(1-m)+n*m,s.p.z=s.p.z*(1-m)+t*m}smoothCurvesC(){let s=this.smoothWindowHead;if(!s.prev)return;let e=s.prev,i=s.next,n=(e.da+i.da)/2,t=s.da-n,c=Math.abs(t)/(Math.abs(e.da)+Math.abs(i.da)/2),m=10*Math.sin(e.da/2)*c,w=s.n.x,S=s.n.z;this.smoothWindowHead.p.x+=w*m,this.smoothWindowHead.p.z+=S*m}smoothHeight(){for(g.avg=0,g.n=this.smoothWindowHead,g.windowHasBridge=!1,g.bridgeLerp=1,g.i=0;g.i<at;g.i++)g.n.bridge&&(g.windowHasBridge=!0,g.bridgeLerp=Math.min(g.bridgeLerp,Math.abs(g.i-Qi)/Qi)),g.avg+=g.n.p.y,g.n=g.n.next,g.i<=Qi&&(g.s=g.n);g.avg/=at,g.r=g.s.prev,g.q=g.r.prev,g.s.h=g.s.p.y-g.avg,g.windowHasBridge,this.smoothWindowHead.p.y-=this.smoothWindowHead.h,this.smoothWindowHead=this.smoothWindowHead.next}update(){return this.didExtend=!1,p.tail.i<p.vehicleIndex+fi&&(this.didExtend=this.extendMidline(),this.smoothWindowHead.i<p.tail.i-at&&this.smoothHeight()),this.didExtend&&p.tail.i-p.head.i>fi+fg&&(u.n=p.head.next,delete p.head,p.head=u.n,p.head.prev=null,delete p.head.prevFine,this.checkUpdateHeadHeightmap()),p.fineTail.i<p.vehicleIndex+D.fineHorizon&&p.fineTail.i<p.tail.i-Vt&&this.extendFine(),this.didExtend}}export{Xg as $,cc as A,nn as B,ke as C,Ve as D,ee as E,Pg as F,R as G,nc as H,Tt as I,ln as J,dn as K,ni as L,p as M,cn as N,hn as O,Ig as P,gn as Q,Ae as R,tn as S,an as T,Rn as U,r as V,ue as W,jg as X,Ts as Y,ks as Z,ba as _,ci as a,Fc as a$,Zg as a0,Sa as a1,ts as a2,Pn as a3,fe as a4,Fs as a5,X as a6,we as a7,Cs as a8,Cn as a9,ig as aA,io as aB,Uc as aC,ze as aD,so as aE,Xc as aF,Wc as aG,Bc as aH,Vc as aI,ao as aJ,Yr as aK,Z as aL,Dc as aM,Lc as aN,Ac as aO,cs as aP,_r as aQ,oe as aR,Cc as aS,Mc as aT,gs as aU,ve as aV,kc as aW,$r as aX,me as aY,qr as aZ,Rc as a_,Ng as aa,Ue as ab,He as ac,Mg as ad,Eg as ae,Zi as af,D as ag,ua as ah,tu as ai,fa as aj,Hg as ak,Ug as al,Lg as am,Nn as an,ds as ao,qg as ap,Yg as aq,Kr as ar,yo as as,bo as at,Mi as au,br as av,sg as aw,eg as ax,Do as ay,ag as az,Xe as b,Xd as b$,Jr as b0,Tc as b1,Pc as b2,Rg as b3,fs as b4,us as b5,$s as b6,oo as b7,no as b8,iu as b9,rg as bA,Xr as bB,uo as bC,As as bD,_c as bE,Ki as bF,Qr as bG,Oc as bH,wo as bI,lt as bJ,lg as bK,jr as bL,fo as bM,mo as bN,Gr as bO,Tr as bP,Nr as bQ,Or as bR,zr as bS,Et as bT,sa as bU,Dt as bV,aa as bW,Hr as bX,Ur as bY,og as bZ,ng as b_,Di as ba,Hc as bb,to as bc,ra as bd,Ii as be,zc as bf,xs as bg,Zc as bh,ps as bi,vs as bj,ms as bk,ws as bl,Js as bm,ys as bn,Li as bo,lo as bp,ho as bq,Ar as br,Kd as bs,Qc as bt,Ss as bu,co as bv,Ia as bw,Kg as bx,Qg as by,Ot as bz,_g as c,go as c0,N as c1,$g as c2,Bd as c3,po as c4,Mr as c5,Rr as c6,Zr as c7,ns as c8,xo as c9,Cr as cA,eo as cB,mc as cC,yc as cD,eu as cE,Oh as cF,zh as cG,Hh as cH,Uh as cI,wt as cJ,Bt as cK,Bg as cL,Vg as cM,La as cN,hs as ca,Yc as cb,A as cc,Fr as cd,Jg as ce,uc as cf,xi as cg,Qt as ch,gg as ci,ea as cj,Ir as ck,vc as cl,xc as cm,Pr as cn,Er as co,ls as cp,kr as cq,wc as cr,bs as cs,Wr as ct,Br as cu,Sc as cv,bc as cw,vo as cx,_i as cy,Fi as cz,Cg as d,Dg as e,ht as f,xr as g,Wi as h,Fg as i,Lr as j,Dn as k,fn as l,Is as m,zg as n,In as o,vr as p,nr as q,kg as r,Wg as s,_n as t,Gg as u,wr as v,Si as w,Og as x,Tg as y,Pi as z};
