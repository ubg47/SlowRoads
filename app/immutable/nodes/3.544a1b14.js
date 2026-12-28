var On=Object.defineProperty;var Vn=(s,e,t)=>e in s?On(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>(Vn(s,typeof e!="symbol"?e+"":e,t),t);import{f as js,s as Xe,n as me,h as Tt,i as Fa,r as at,c as ke,o as lt,b as St,j as Hn,k as Ci,l as zn}from"../chunks/scheduler.05185c5f.js";import{S as Qe,i as Ze,g as _,s as k,e as De,h as b,j as C,f as g,c as I,y as W,k as f,l as re,a as P,x as c,z as q,A as yt,m as $,n as ee,B as R,o as _e,H as Ga,C as Ba,d as Y,t as te,r as Ne,u as xe,v as Re,w as Ue,p as Fe,b as Ge,D as Ys,E as Yl,F as ii,G as Vs,I as Hs,J as qa,K as Wa}from"../chunks/index.2e86b85f.js";import{V as gi,E as Fn,O as fs,G as je,a as de,A as hs,I as Le,M as st,L as Kl,T as $e,b as Gt,S as Aa,D as Gn,c as $i,d as Di,e as Bn,l as Bt,f as At,g as Es,h as Oi,C as As,i as Js,n as Xl,j as ja,N as qn,k as Wn,m as jn,o as Ya,p as _i,q as Kt,r as Ql,B as Ka,F as es,s as Yn,t as Zl,P as Kn,R as Mo,u as Xn,v as Qn,W as Zn,w as Jn,x as ti,y as Xa,z as Jl,H as $l,J as en,K as $n,Q as Ta,U as Qa,X as tn,Y as sn,Z as an,_ as on,$ as rn,a0 as Za,a1 as Pa,a2 as Li,a3 as Ks,a4 as _s,a5 as ed,a6 as td,a7 as id,a8 as sd,a9 as ad,aa as od,ab as ln,ac as nn,ad as dn,ae as rd,af as ld,ag as nd,ah as Eo,ai as dd}from"../chunks/conifers.26f84295.js";import{C as Ae,P as xi,u as Ao,F as Ke,I as cd,N as hd,R as cn,a as hn,T as To,H as fd,O as ud,D as vd,b as Po,c as Ai,S as zs,d as Xi,e as Mi,f as md}from"../chunks/SettingsManager.221f0f27.js";import{V as H,a as ys,C as hi,G as pe,L as fi,c as fn,E as No,M as Ee,I as un,b as Ye,R as Fs,S as Na,i as Ja,d as $a,e as Da,s as xa,f as Ra,P as We,W as Ve,g as vn,h as mn,j as gn,u as Ss,k as us,p as gd,v as pd,l as _d,m as $s,H as bd,A as wd,n as yd,o as Sd,D as Dd,q as bs,r as mi,U as xo,t as Ei,w as Ts,x as Ld,y as Cd,z as eo,B as Ri,F as Jt,J as Ro,K as si,N as Xs,O as pn,Q as kd,T as Id,X as Ua,Y as Qs,Z as _n,_ as Oa,$ as bn,a0 as Uo,a1 as Oo,a2 as tt,a3 as qs,a4 as La,a5 as Md,a6 as Ds,a7 as Ed,a8 as Ad,a9 as Va,aa as Ha,ab as Td,ac as ei,ad as Pd,ae as wt,af as Ni,ag as Nd,ah as Vo,ai as Qi,aj as xd,ak as Rd,al as Ud,am as Od,an as wn,ao as Ho}from"../chunks/DevMidlineGenerator.ad2d0ad1.js";import{Q as yn,a as ts}from"../chunks/DriftmasMidlineGenerator.d79b58db.js";import"../chunks/IsStaticRoute.ed7acde0.js";import{w as Vd}from"../chunks/index.205d685d.js";import{e as Oe}from"../chunks/each.e59479a4.js";const zo=["Chase","ChaseFar","FirstPerson","Bonnet","Bumper"],Fo={pitch:{near:.25,far:.15},yOffset:{near:1,far:2},posOffset:new gi(0,0,0),range:{min:2,near:7,far:10,max:50},hasCollisions:!1,farSpeed:45,smoothFactor:1.25,nearPlane:.35,yawLimit:0,minPitch:0,maxPitch:1.57,invertDrag:!1,firstPerson:!1},Hd=new gi(-4,3,0),zd=68;let Ti=.95,Zi=1-Ti,ws=Zi/4,Ca=1-ws;const Go=()=>{};class Fd{constructor(e){F(this,"container");F(this,"cameraWrapper");F(this,"seatPosition",0);F(this,"seatHeight",0);F(this,"orientation",new Fn(0,0,0,"YXZ"));F(this,"vCenter",new gi);F(this,"camFwd",new gi);F(this,"uLerpA",0);F(this,"uLerpB",0);F(this,"uDist",0);F(this,"uSmoothA",0);F(this,"uSmoothB",0);F(this,"uH",0);F(this,"w",1);F(this,"h",1);F(this,"driverSide",1);F(this,"mode",Fo);F(this,"minGroundPitch",0);F(this,"groundPitchUpdateTimer",0);F(this,"vehicleYaw",0);F(this,"vehiclePitch",0);F(this,"vehicleTargets",{x:0,y:0,z:0});F(this,"userYaw",0);F(this,"userYawTarget",0);F(this,"userPitch",0);F(this,"userPitchTarget",0);F(this,"userSmooth",.8);F(this,"userSmoothA",1-this.userSmooth);F(this,"userZoom",0);F(this,"userZoomTarget",0);F(this,"groundPitch",0);F(this,"dragSense",2.5);F(this,"tppDragSense",2);F(this,"fppDragSense",.8);F(this,"yawSense",3);F(this,"pitchSense",2);F(this,"isCinecam",!1);F(this,"cinecam",{targetPos:new gi,targetRot:new gi,uiWasHidden:!1,baseSpeed:120,boostFactor:2,speed:20,verticalSpeed:20,smoothMode:!1,sense:.001,zoomSense:4,targetZoom:1,curZoom:1,maxZoom:Math.sqrt(8),minZoom:Math.sqrt(.75)});F(this,"profileGeneration",0);F(this,"tHeading");F(this,"tDif");F(this,"smoothSpeed",0);F(this,"isRotated",!1);F(this,"fovTarget",0);F(this,"fovLerped",0);F(this,"lockChangeAlertBound",this.lockChangeAlert.bind(this));F(this,"onMouseMoveBound",this.onMouseMove.bind(this));F(this,"onDriverSideBound",this.onDriverSide.bind(this));F(this,"onNextCameraModeBound",this.onNextCameraMode.bind(this));this.cameraWrapper=new fs,this.camera=Ae,this.cameraWrapper.add(this.camera),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.camera.rotation.y=Math.PI,this.container=new fs,this.container.add(this.cameraWrapper),this.container.rotation.order="ZYX",Ae.rotation.order="ZYX",e.requestPointerLock=e.requestPointerLock||e.mozRequestPointerLock,document.exitPointerLock=document.exitPointerLock||document.mozExitPointerLock||Go,this.cinecam.canvas=e,H.addListener(ys.Reset,this.reset.bind(this)),H.addListener(ys.Ready,this.refreshSettings.bind(this)),H.addListener(ys.ModelChanged,this.onVehicleChanged.bind(this)),je.addListener("verticalFov",this.setFov.bind(this)),je.addListener("fovEffectStrength",this.setFovEffectStrength.bind(this)),de.addListener("cameraMode",this.onCameraModeChanged.bind(this)),de.addListener("hideUI",()=>this.onToggleUI()),de.addListener("touchscreen",()=>this.setSize(this.w,this.h)),de.addListener("seatPosition",this.onSeatPosChanged.bind(this)),de.addListener("seatHeight",this.onSeatPosChanged.bind(this)),de.addListener("driverSide",this.onDriverSideBound),xi.addListener(this.refreshSettings.bind(this)),hi.set("isCinecam",!1),pe.addListener("CameraMode",this.onNextCameraModeBound),pe.addListener("ToggleCinecam",this.onCinecamChanged.bind(this)),fi.addListener(t=>{t==1&&this.refreshSettings(!0)}),fn.subscribe(t=>{t>0&&this.onNextCameraMode()})}init(){this.reset(),hs.hasInit?this.initAudio():hs.addInitListener(this.initAudio.bind(this))}initAudio(){this.camera.add(hs.listener)}refreshSettings(e=!1){!e&&this.profileGeneration==xi.value||(this.profileGeneration=xi.value,this.setFov(je.verticalFov),this.setFovEffectStrength(je.verticalFov),this.onCameraModeChanged(de.cameraMode),this.onToggleUI(de.hideUI),this.setSize(this.w,this.h),this.onSeatPosChanged(),this.onDriverSide(de.driverSide),this.isCinecam&&this.onCinecamChanged())}reset(){let e=0;isNaN(this.vehicleYaw+this.vehicleTargets.y)||(e=this.vehicleTargets.y-this.vehicleYaw),e%=Math.TAU,this.smoothSpeed=H.speed,this.uLerpA=this.smoothLerp(H.speed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-H.pitch,this.vehiclePitch=this.vehicleTargets.x,this.vehicleTargets.y=H.heading+Math.HALFPI,this.vehicleYaw=this.vehicleTargets.y,this.vehicleTargets.y-=e,this.vehicleTargets.z=0,this.mode.rollFactor&&(this.vehicleTargets.z=H.roll*this.mode.rollFactor),this.orientation.x=this.vehiclePitch,this.orientation.y=this.vehicleYaw,this.orientation.z=this.vehicleTargets.z,this.updateVehicleVisibility(),this.updateFov(!0),this.updateNear(),fi.value>=1&&this.update(.1),this.orientation.x-=this.groundPitch,this.groundPitch=0,this.camera.updateProjectionMatrix()}updateVehicleVisibility(){H.container.visible=!this.mode.hideVehicle||hi.isCinecam}handleInput(e){(pe.signal.CameraLeft>0||pe.signal.CameraRight>0)&&(this.mode.isInterior?this.userYawTarget+=(pe.signal.CameraLeft-pe.signal.CameraRight)*this.yawSense*e*.5:this.userYawTarget+=(pe.signal.CameraLeft-pe.signal.CameraRight)*this.yawSense*e),(pe.signal.CameraUp>0||pe.signal.CameraDown>0)&&(this.mode.isInterior?this.userPitchTarget+=(pe.signal.CameraDown-pe.signal.CameraUp)*this.pitchSense*e*.3:this.userPitchTarget+=(pe.signal.CameraDown-pe.signal.CameraUp)*this.pitchSense*e,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.drag.x!=0&&(this.userYawTarget!==0||Math.abs(Le.drag.x)>.003)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userYawTarget+=Le.drag.x*this.yawSense*this.dragSense:this.userYawTarget-=Le.drag.x*this.yawSense*this.dragSense),this.userYawTarget<-Math.PI?(this.userYawTarget+=Math.TAU,this.userYaw+=Math.TAU):this.userYawTarget>Math.PI&&(this.userYawTarget-=Math.TAU,this.userYaw-=Math.TAU),Le.drag.y!=0&&(this.userPitchTarget!==0||Math.abs(Le.drag.y)>.005)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userPitchTarget-=Le.drag.y*this.pitchSense*this.dragSense:this.userPitchTarget+=Le.drag.y*this.pitchSense*this.dragSense,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.mouseEnabled&&Le.scroll!==0&&Le.scrollLock=="cam"&&(this.userZoomTarget+=Le.scrollDelta*Math.max(.1,Math.sqrt((this.userZoomTarget-this.mode.range.min)/(this.mode.range.max-this.mode.range.min))*3),this.userZoomTarget=Math.min(Math.max(this.mode.range.min,this.userZoomTarget),this.mode.range.max)),this.mode.yawLimit>=0&&(this.userYawTarget=Math.min(Math.max(-this.mode.yawLimit,this.userYawTarget),this.mode.yawLimit)),this.userYaw=this.userYaw*this.userSmooth+this.userYawTarget*this.userSmoothA,this.userPitch=this.userPitch*this.userSmooth+this.userPitchTarget*this.userSmoothA,this.userZoom=this.userZoom*this.userSmooth+this.userZoomTarget*this.userSmoothA}update(e){if(fi.value<1)return;if(hi.isCinecam)return this.updateCinecam(e);if(st.useMouse||this.handleInput(e),this.mode.isInterior)return this.updateFirstPerson(e);this.smoothSpeed=this.smoothSpeed*.9+H.speed*.1,this.uLerpA=this.smoothLerp(this.smoothSpeed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.uSmoothA=Math.min(e/(je.cameraSmoothing*this.mode.smoothFactor),1),this.uSmoothC=this.uSmoothA/2,this.uSmoothB=1-this.uSmoothA,this.uSmoothD=1-this.uSmoothC,this.vCenter.set(this.mode.posOffset.x,this.mode.posOffset.y,this.mode.posOffset.z*this.driverSide).applyQuaternion(H.quaternion).add(H.position),this.vCenter.y+=this.mode.yOffset.near*this.uLerpA+this.mode.yOffset.far*this.uLerpB,this.cameraWrapper.position.copy(this.vCenter),this.tHeading=H.heading+Math.HALFPI,this.tHeading>Math.PI&&(this.tHeading-=Math.TAU),this.mHeading=Math.atan2(H.motionDir.z,-H.motionDir.x)-Math.HALFPI,this.mHeading<-Math.PI&&(this.mHeading+=Math.TAU);let t=this.mHeading-this.tHeading;if(t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),H.speed<2){if(H.speed>1){let i=(H.speed-1)*je.motionDirBlend;this.tHeading=this.mHeading*i+(1-i)*this.tHeading,this.tHeading-=t*je.steerDirBlend*(H.speed-1)}}else this.tHeading-=t*je.steerDirBlend,this.tHeading=this.tHeading*(1-je.motionDirBlend)+je.motionDirBlend*this.mHeading;if(this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleYaw=this.vehicleTargets.y*this.uSmoothA+this.vehicleYaw*this.uSmoothB,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-H.pitch,this.vehiclePitch=this.vehicleTargets.x*this.uSmoothC+this.vehiclePitch*this.uSmoothD,this.vehicleTargets.z=H.roll*this.mode.rollFactor,this.orientation.z=this.vehicleTargets.z*this.uSmoothA+this.orientation.z*this.uSmoothB,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.uDist=this.mode.range.near*this.uLerpA+this.mode.range.far*this.uLerpB+this.userZoom,this.mode.hasCollisions){let a=No.getXZ(Ae.worldPos.x,Ae.worldPos.z,Ee.vehicleNode)-this.vCenter.y+1+this.uDist/10;this.minGroundPitch=Math.atan(a/this.uDist),this.groundContact=!1,this.orientation.x<this.minGroundPitch?(this.groundContact=!0,this.groundPitch=this.groundPitch*.9+.1*(this.minGroundPitch-this.orientation.x)):this.groundPitch*=.9,this.orientation.x+=this.groundPitch}this.updateWrapperState(),this.cameraWrapper.position.add(this.camFwd.multiplyScalar(-this.uDist)),this.cameraWrapper.getWorldDirection(this.camFwd),!this.isCinecam&&je.fovEffectStrength>0&&this.updateFov(),this.updateCamState()}updateCinecam(e){this.cinecam.dx=Math.cos(-Ae.rotation.y-Math.PI/2),this.cinecam.dz=Math.sin(-Ae.rotation.y-Math.PI/2),this.cinecam.useVehicleHeading&&(this.cinecam.dx=Math.cos(-H.rotation.y),this.cinecam.dz=Math.sin(-H.rotation.y));let t=No.getXZ(Ae.worldPos.x,Ae.worldPos.z),a=(Ae.worldPos.y-t)/100;a<.01&&(a=.01),a>1&&(a=1),Le.key.Digit1?(this.cinecam.baseSpeed/=2,Le.key.Digit1=!1,this.cinecam.useVehicleSpeed=!1):Le.key.Digit3?(this.cinecam.baseSpeed*=2,Le.key.Digit3=!1,this.cinecam.useVehicleSpeed=!1):Le.key.CapsLock?(Le.key.CapsLock=!1,this.cinecam.useVehicleSpeed=!this.cinecam.useVehicleSpeed):Le.key.Tab&&(Le.key.Tab=!1,this.cinecam.smoothMode=!this.cinecam.smoothMode,this.cinecam.smoothMode?Ti=.95:Ti=.8,Zi=1-Ti,ws=Zi/2,Ca=1-ws),this.cinecam.useVehicleSpeed?(this.cinecam.baseSpeed=H.speed,this.cinecam.speed=this.cinecam.baseSpeed):this.cinecam.speed=Math.max(.1,a)*this.cinecam.baseSpeed,this.cinecam.smoothMode?this.cinecam.verticalSpeed=this.cinecam.speed/2:this.cinecam.verticalSpeed=this.cinecam.speed,pe.signal.Boost&&(this.cinecam.speed*=this.cinecam.boostFactor);let r=0,o=0;pe.signal.Forward&&(r=this.cinecam.dx,o=this.cinecam.dz),pe.signal.Backward&&(r-=this.cinecam.dx,o-=this.cinecam.dz),pe.signal.Left&&(this.cinecam.useVehicleHeading?(r+=this.cinecam.dz*.4,o-=this.cinecam.dx*.4):(r+=this.cinecam.dz,o-=this.cinecam.dx)),pe.signal.Right&&(this.cinecam.useVehicleHeading?(r-=this.cinecam.dz*.4,o+=this.cinecam.dx*.4):(r-=this.cinecam.dz,o+=this.cinecam.dx));let n=Math.sqrt(r*r+o*o);n>0&&(r=r/n,o=o/n,this.cinecam.targetPos.x+=r*e*this.cinecam.speed,this.cinecam.targetPos.z+=o*e*this.cinecam.speed),pe.signal.CinecamUp&&(this.cinecam.targetPos.y+=e*this.cinecam.verticalSpeed),pe.signal.CinecamDown&&(this.cinecam.targetPos.y-=e*this.cinecam.verticalSpeed),Ae.rotation.x=Ae.rotation.x*Ti+this.cinecam.targetRot.x*Zi,Ae.rotation.y=Ae.rotation.y*Ti+this.cinecam.targetRot.y*Zi,pe.signal.CameraZoom!=0&&(this.cinecam.targetZoom-=this.cinecam.zoomSense*e*pe.signal.CinecamZoom,this.cinecam.targetZoom=Math.max(Math.min(this.cinecam.maxZoom,this.cinecam.targetZoom),this.cinecam.minZoom)),this.cinecam.curZoom=this.cinecam.curZoom*.95+this.cinecam.targetZoom*.05,this.cinecam.curZoom!=Ae.zoom&&(Ae.zoom=this.cinecam.curZoom*this.cinecam.curZoom,Ae.near=.1+(Ae.zoom-.75),Ae.updateProjectionMatrix()),Ae.position.x=Ae.position.x*Ti+this.cinecam.targetPos.x*Zi,this.cinecam.useVehicleHeading?Ae.position.y=Ae.position.y*Ca+(H.position.y+this.cinecam.targetPos.y)*ws:Ae.position.y=Ae.position.y*Ca+this.cinecam.targetPos.y*ws,Ae.position.z=Ae.position.z*Ti+this.cinecam.targetPos.z*Zi,this.updateWrapperState(),this.updateCamState()}updateFirstPerson(e){this.vCenter.set(this.mode.posOffset.x+this.seatPosition,this.mode.posOffset.y+this.seatHeight,this.mode.posOffset.z*this.driverSide-H.roll*this.mode.rollFactor*.5).applyQuaternion(H.quaternion).add(H.position),this.cameraWrapper.position.copy(this.vCenter),this.tHeading=H.heading+Math.HALFPI,this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleTargets.x=-H.pitch+this.mode.pitch.near,this.vehicleYaw=this.vehicleTargets.y*.2+this.vehicleYaw*.8,this.vehiclePitch=this.vehicleTargets.x*.1+this.vehiclePitch*.9,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.orientation.z=this.orientation.z*.9+H.roll*this.mode.rollFactor*.1,this.updateWrapperState(),this.updateCamState()}updateWrapperState(){this.cameraWrapper.setRotationFromEuler(this.orientation),this.cameraWrapper.getWorldDirection(this.camFwd)}updateCamState(){Ae.fwd.copy(this.camFwd).normalize().negate(),Ae.speed=H.speed,Ae.updateMatrixWorld(),Ae.worldPos.setFromMatrixPosition(Ae.matrixWorld)}setSize(e,t){this.w=e,this.h=t,e<t&&de.touchscreen?(this.camera.rotation.z=-Math.PI/2,this.isRotated=!0):(this.isRotated=!1,this.camera.rotation.z=0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setFovEffectStrength(e){e==0&&this.setFov(je.verticalFov)}updateFov(e=!1){je.fovEffectStrength==0||un?this.fovLerped=0:(this.fovTarget=(1-this.smoothLerp(H.speedLerp))*H.tuning.topSpeed*this.mode.fovFactor,e?this.fovLerped=this.fovTarget:this.fovLerped=this.fovLerped*.95+this.fovTarget*.05),this.setFov(je.verticalFov+this.fovLerped*je.fovEffectStrength)}setFov(e){this.camera.aspect<1?(e*=Math.D2R,e=2*Math.atan(Math.tan(e/2)/this.camera.aspect),e*=Math.R2D,Ao(e,this.camera.far,1/this.camera.aspect)):Ao(e,this.camera.far,this.camera.aspect),this.camera.fov=e,this.updateNear(),this.camera.updateProjectionMatrix()}updateNear(){this.mode.isInterior?this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/1e3:this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/200}onToggleUI(){this.isCinecam&&!de.hideUI&&document.exitPointerLock(),de.hideUI&&this.isCinecam&&this.cinecam.canvas.requestPointerLock()}onCinecamChanged(){this.isCinecam=!this.isCinecam,hi.set("isCinecam",this.isCinecam),Ae.isCinecam=this.isCinecam,this.isCinecam?(this.hadMouseControl=st.useMouse,st.set("useMouse",!1)):this.hadMouseControl&&st.set("useMouse",!0),this.isCinecam?(this.setFov(zd),this.cameraWrapper.remove(Ae),this.container.add(Ae),this.cinecam.uiWasHidden=de.hideUI,de.set("hideUI",!0),this.cinecam.curZoom=1,this.cinecam.targetZoom=1,this.cinecam.targetPos.copy(Hd).applyQuaternion(H.quaternion).add(H.position),this.cinecam.targetRot.x=-.25,this.cinecam.targetRot.y=H.heading-1.57,this.cinecam.useVehicleSpeed=!1,this.cinecam.useVehicleHeading=!1,Ae.position.copy(this.cinecam.targetPos),Ae.rotation.x=this.cinecam.targetRot.x,Ae.rotation.y=this.cinecam.targetRot.y,this.cinecam.canvas.onclick=e=>{e.target.id=="ui-fixed"&&this.cinecam.canvas.requestPointerLock()},document.addEventListener("pointerlockchange",this.lockChangeAlertBound,!1)):(this.setFov(je.verticalFov),this.cinecam.uiWasHidden||de.set("hideUI",!1),document.exitPointerLock(),this.cinecam.canvas.onclick=Go,document.removeEventListener("pointerlockchange",this.lockChangeAlertBound),document.removeEventListener("mousemove",this.onMouseMoveBound),this.container.remove(Ae),this.cameraWrapper.add(Ae),this.camera.zoom=1,this.camera.updateProjectionMatrix(),Ae.position.set(0,0,0),Ae.rotation.set(0,Math.PI,0),this.reset()),this.updateVehicleVisibility()}lockChangeAlert(){document.pointerLockElement===this.cinecam.canvas||document.mozPointerLockElement===this.cinecam.canvas?document.addEventListener("mousemove",this.onMouseMoveBound,!1):document.removeEventListener("mousemove",this.onMouseMoveBound,!1)}onMouseMove(e){this.cinecam.targetRot.y-=e.movementX*this.cinecam.sense/this.cinecam.curZoom,this.cinecam.targetRot.x-=e.movementY*this.cinecam.sense*Ae.aspect/this.cinecam.curZoom}onCameraModeChanged(){let e=H.cameras[zo[de.cameraMode]];e?this.mode={...e}:this.mode={...Fo},this.mode.posOffset=new gi().fromArray(this.mode.posOffset),this.mode.isInterior?(hi.set("isInterior",!0),this.dragSense=this.fppDragSense):(hi.set("isInterior",!1),this.dragSense=this.tppDragSense),this.mode.firstPerson&&(this.dragSense=this.fppDragSense),this.mode.invertDrag&&(this.dragSense*=-1),this.mode.range.max?Le.lockScroll("cam"):Le.unlockScroll("cam"),this.updateFov(),this.updateNear(),this.camera.updateProjectionMatrix(),this.reset()}onVehicleChanged(){this.onCameraModeChanged()}onSeatPosChanged(){this.seatHeight=(de.seatHeight-.5)*.1,this.seatPosition=(de.seatPosition-.5)*.2}onDriverSide(){this.driverSide=de.driverSide*2-1}onNextCameraMode(){if(!hi.isCinecam){if(this.userPitchTarget!==0||this.userYawTarget!==0||this.userZoomTarget!==0){this.userPitchTarget=0,this.userYawTarget=0,this.userZoomTarget=0;return}de.set("cameraMode",(de.cameraMode+1)%zo.length)}}smoothLerp(e){return e=Math.min(1,e),-1*(3-e*2)*e*e+1}}const Te={None:0,Intro:1,Reset:2,Boost:3,UTurn:4,Onward:5};let Ws=!!localStorage.getItem("skip-controls");localStorage.setItem("skip-controls",!1);const et=new Kl(Ws?Te.None:Te.Intro);function Sn(s,e=5e3){setTimeout(()=>{et.value==s&&et.set(Te.None)},e)}Ws||fi.addListener(s=>{!Ws&&s==1&&(et.set(Te.Intro),Sn(Te.Intro,7e3),Ws=!0)});const Gd=20*20,Bd=120*120,gt={};class qd{constructor(){F(this,"targetVehicleNodeIndex",0);F(this,"wrongWay",!1);F(this,"isRogue",!1);F(this,"hasAutodrive",!1);F(this,"prompts",{reset:{timerStarted:!1,didPrompt:!1,startTime:null},boost:{didPrompt:!1}});F(this,"profileGeneration",0);F(this,"hasInit",!1);F(this,"sceneReady",!1);F(this,"maxPhysDT",.05);F(this,"minPhysDT",.001);F(this,"physDT",0);F(this,"canDisableAutodrive",!0);F(this,"nodeCheckFrame",0);F(this,"reversingTooFar",!1);F(this,"update",this.updatePending);$e.addSlowListener(this.updateUI.bind(this)),H.addListener(ys.Reset,this.onReset.bind(this)),H.addListener(ys.Ready,this.onVehicleReady.bind(this)),Ye.addListener("mode",H.setDriveMode.bind(H),!0),Ye.addListener("speedControl",this.updateSpeedControl.bind(this)),Ye.addListener("speedControlTarget",this.updateSpeedControl.bind(this)),Ye.addListener("speedControlMode",this.updateSpeedControl.bind(this)),Gt.addListener(this.onAutodrive.bind(this)),hi.addListener("isInterior",H.onCameraInteriorChangedBound),hi.addListener("isCinecam",H.onCameraInteriorChangedBound),de.addListener("touchscreen",this.updateSpeedControl.bind(this)),de.addListener("units",this.updateSpeedControl.bind(this)),de.addListener("showWheel",H.setShowWheel.bind(H)),de.addListener("driverSide",H.setDriverSide.bind(H)),de.addListener("gripFactor",this.updateGripFactor.bind(this)),de.addListener("speedFactor",this.updateSpeedFactor.bind(this)),de.addListener("driveLane",this.updateDriveLane.bind(this)),Fs.addListener("lanes",this.updateDriveLane.bind(this))}applySettings(){this.profileGeneration!=xi.value&&(this.profileGeneration=xi.value,H.setDriveMode(Ye.mode),this.updateSpeedControl(),H.onCameraInteriorChanged(),H.setShowWheel(de.showWheel),H.setDriverSide(de.driverSide),console.log("Apply settings",de.driverSide),this.updateGripFactor(de.gripFactor),this.updateSpeedFactor(de.speedFactor),this.updateDriveLane())}updateGripFactor(e){H.setGripFactor(e)}updateSpeedFactor(e){H.setSpeedFactor(e)}updateSpeedControl(){H.hasSpeedControl=Ye.speedControl&&!de.touchscreen,H.hasCruiseTarget=H.hasSpeedControl&&Ye.speedControlMode==Na.Cruise,H.hasSpeedLimit=H.hasSpeedControl&&Ye.speedControlMode==Na.Max,H.speedControlTarget=Ye.speedControlTarget/3.6,H.speedControlTarget*=Aa[de.units],H.speedControlTarget/=5,H.speedControlTarget=Math.round(H.speedControlTarget),H.speedControlTarget*=5,H.speedControlTarget/=Aa[de.units],Ye.set("speedControlTargetMS",H.speedControlTarget)}updateDriveLane(){Fs.lanes<=1||de.driveLane==Gn.CENTER?H.driveLaneOffset=0:H.driveLaneOffset=(de.driveLane*2-1)*Fs.width/2,Fs.lanes>1&&H.inAutodrive&&Ee.vehicleNode&&this.reset()}onAutodrive(e){this.hasAutodrive=e,H.setAutodrive(this.hasAutodrive)}init(){this.targetVehicleNodeIndex=Ee.vehicleIndex,this.hasInit?(this.applySettings(),this.reset()):(Ye.addListener("type",H.setVehicle.bind(H)),this.sceneReady=!0,this.hasInit=!0)}onSceneLoading(){this.sceneReady=!1,this.update=this.updatePending}onSceneReady(){this.sceneReady=!0,H.setVehicle(Ye.type)}onVehicleReady(){this.applySettings()}updatePending(e,t){H.hasInit&&this.sceneReady&&(this.update=this.updateLive,this.update(e,t))}updateLive(e,t){pe.signal.Reset&&(Ke.hasUsedReset||(Ke.set("hasUsedReset",!0),et.value==Te.Reset&&et.set(Te.None)),this.reset()),pe.signal.Headlights&&H.setHeadlights(!H.headlights,!0),pe.signal.Autodrive?Le.key.ShiftLeft||Le.key.ShiftRight?de.set("autodriveMode",(de.autodriveMode+1)%3):(Gt.set(!this.hasAutodrive),this.canDisableAutodrive=!1):this.hasAutodrive&&(!pe.hasScreenInput&&!hi.isCinecam&&(de.autodriveMode==$i.STEER&&(pe.signal.Left||pe.signal.Right)||de.autodriveMode==$i.FULL&&(pe.gamepadSignal.Forward||pe.gamepadSignal.Backward||pe.signal.Forward||pe.signal.Backward||pe.signal.Left||pe.signal.Right))?this.canDisableAutodrive&&(this.hasAutodrive=!1,Gt.set(this.hasAutodrive),H.setAutodrive(this.hasAutodrive)):this.canDisableAutodrive||(this.canDisableAutodrive=!0)),pe.signal.ToggleSpeedControl&&Ye.set("speedControl",!Ye.speedControl),H.hasSpeedControl&&Le.scrollDelta!=0&&Le.scrollLock==null&&(Le.scrollDelta<0?Ja():$a(),Le.scrollDelta=0),!Ke.hasUsedReset&&!H.onRoad?this.prompts.reset.timerStarted?!this.prompts.reset.didPrompt&&$e.appTime-this.prompts.reset.startTime>3&&(this.prompts.reset.didPrompt=!0,et.set(Te.Reset)):(this.prompts.reset.timerStarted=!0,this.prompts.reset.startTime=$e.appTime):this.prompts.reset.timerStarted&&(this.prompts.reset.timerStarted=!1,this.prompts.reset.didPrompt=!1),et.value==Te.None?!H.inAutodrive&&!Ke.hasUsedBoost&&H.pitch>.12&&H.onRoad&&H.speed>5&&!this.prompts.boost.didPrompt&&(this.prompts.boost.didPrompt=!0,et.set(Te.Boost),Sn(Te.Boost,3e3)):et.value==Te.Reset&&H.onRoad&&H.onRoad&&et.set(Te.None),H.update(e,t),this.updateProgress(),this.updateVehicleState(e),this.updateUI()}updateProgress(){if(Ee.vehicleNodeDidChange=!1,Ee.vehicleNode.i<this.targetVehicleNodeIndex){this.wrongWay=!1,Ee.vehicleNode=Ee.vehicleNode.next,Ee.vehicleIndex=Ee.vehicleNode.i,Ee.vehicleNodeDidChange=!0;return}gt.d1=H.position.distanceToSquared(Ee.vehicleNode.p),gt.d2=H.position.distanceToSquared(Ee.vehicleNode.next.next.p),H.isRogue=!1,gt.d2>Bd?(H.isRogue=!0,this.nodeCheckFrame--,this.nodeCheckFrame<=0&&(this.nodeCheckFrame=60,gt.closest=Da(H.position.x,H.position.z,Ee.vehicleNode),gt.closest.n.i>Ee.vehicleNode.i&&gt.closest.n.i<Ee.vehicleNode.i+100&&(this.targetVehicleNodeIndex!==gt.closest.n.i&&Di.add("VEHICLE: Leaping ahead to node "+gt.closest.n.i),this.targetVehicleNodeIndex=gt.closest.n.i))):gt.d2<gt.d1?(this.wrongWay=!1,(et.value==Te.UTurn||et.value==Te.Onward)&&et.set(Te.None),Ee.vehicleNode=Ee.vehicleNode.next,Ee.vehicleIndex=Ee.vehicleNode.i,Ee.vehicleNodeDidChange=!0):gt.d1>Gd&&H.onRoad?(H.isRogue=!0,gt.closest=Da(H.position.x,H.position.z,Ee.vehicleNode),gt.alignment=Math.abs(gt.closest.n.a+H.heading),this.wrongWay?gt.alignment<.5&&(this.wrongWay=!1,et.value==Te.UTurn&&et.set(Te.None)):gt.alignment>1.8&&(this.wrongWay=!0,et.set(Te.UTurn)),!this.wrongWay&&gt.alignment<1&&H.direction<0&&H.speed>5&&(this.reversingTooFar=!0,et.set(Te.Onward)),this.reversingTooFar&&H.direction>0&&(this.reversingTooFar=!1,et.set(Te.None))):this.wrongWay?(gt.closest=Da(H.position.x,H.position.z,Ee.vehicleNode),gt.alignment=Math.abs(gt.closest.n.a+H.heading),gt.alignment<1?(this.wrongWay=!1,et.value==Te.UTurn&&et.set(Te.None)):H.isRogue=!0):this.reversingTooFar&&(this.reversingTooFar=!1,et.value==Te.Onward&&et.set(Te.None))}updateVehicleState(e){H.dS=Math.sqrt((H.pPosition.x-H.position.x)**2+(H.pPosition.z-H.position.z)**2),H.speed=H.dS/e,H.speedLerp=Math.min(H.speed/H.tuning.topSpeed),H.velocity.subVectors(H.position,H.pPosition).multiplyScalar(1/e),H.accel.subVectors(H.velocity,H.pVelocity).multiplyScalar(1/e),H.motionDir.copy(H.velocity).normalize(),H.motionHeading=Math.atan2(H.motionDir.z,H.motionDir.x),H.pitch=H.rotation.z,H.roll=H.rotation.x,H.pPosition.copy(H.position),H.pVelocity.copy(H.velocity)}updateUI(){H.hasSpeedControl&&Math.abs(H.speed-H.speedControlTarget)<Math.max(.1,H.speed*.004)?xa.set(H.speedControlTarget):xa.set(H.speed),de.odomMode==Bn.TOTAL?Ra.set((We.totalDist+We.sr1Distance)/1e3):Ra.set((Ee.vehicleNode.i-Ee.initIndex)/100+Ve.accumulatedDistance),vn.set(H.hasBoost),!Ke.hasUsedBoost&&H.hasBoost&&(Ke.set("hasUsedBoost",!0),et.value==Te.Boost&&et.set(Te.None)),mn.set(pe.toggled.Handbrake),gn.set(pe.toggled.StickySteer),Ee.vehicleNodeDidChange&&Ss(Ee.vehicleNode.i),st.useMouse&&st.set("currentSteer",pe.gamepadSignal.Left-pe.gamepadSignal.Right)}onCrash(){}reset(){H.reset()}onReset(){this.wrongWay=!1,et.set(Te.None),Ss(Ee.vehicleNode.i,!0),this.updateVehicleState(1)}}var Ls=function(){var s=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(h){h.preventDefault(),i(++s%e.children.length)},!1);function t(h){return e.appendChild(h.dom),h}function i(h){for(var u=0;u<e.children.length;u++)e.children[u].style.display=u===h?"block":"none";s=h}var a=(performance||Date).now(),r=a,o=0,n=t(new Ls.Panel("FPS","#0ff","#002")),l=t(new Ls.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=t(new Ls.Panel("MB","#f08","#201"));return i(0),{REVISION:16,dom:e,addPanel:t,showPanel:i,begin:function(){a=(performance||Date).now()},end:function(){o++;var h=(performance||Date).now();if(l.update(h-a,200),h>=r+1e3&&(n.update(o*1e3/(h-r),100),r=h,o=0,d)){var u=performance.memory;d.update(u.usedJSHeapSize/1048576,u.jsHeapSizeLimit/1048576)}return h},update:function(){a=this.end()},domElement:e,setMode:i}};Ls.Panel=function(s,e,t){var i=1/0,a=0,r=Math.round,o=r(window.devicePixelRatio||1),n=80*o,l=48*o,d=3*o,h=2*o,u=3*o,v=15*o,p=74*o,m=30*o,w=document.createElement("canvas");w.width=n,w.height=l,w.style.cssText="width:80px;height:48px";var y=w.getContext("2d");return y.font="bold "+9*o+"px Helvetica,Arial,sans-serif",y.textBaseline="top",y.fillStyle=t,y.fillRect(0,0,n,l),y.fillStyle=e,y.fillText(s,d,h),y.fillRect(u,v,p,m),y.fillStyle=t,y.globalAlpha=.9,y.fillRect(u,v,p,m),{dom:w,update:function(D,L){i=Math.min(i,D),a=Math.max(a,D),y.fillStyle=t,y.globalAlpha=1,y.fillRect(0,0,n,v),y.fillStyle=e,y.fillText(r(D)+" "+s+" ("+r(i)+"-"+r(a)+")",d,h),y.drawImage(w,u+o,v,p-o,m,u,v,p-o,m),y.fillRect(u+p-o,v,o,m),y.fillStyle=t,y.globalAlpha=.9,y.fillRect(u+p-o,v,o,r((1-D/L)*m))}}};const Wd=Ls,jd=`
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

`,Yd=`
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
`,Kd=`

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
`,Xd=`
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
`,Qd=`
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
`,Zd=`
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
`,Jd=`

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

`,$d=`

attribute float roadProximity;
attribute float treeMask;
attribute vec2 roadUv;
attribute float overlap;

varying float height;
varying float steepness;
varying float roadProx;
varying float vTreeMask;
varying vec2 vUv;
varying vec2 vUUv;
varying vec2 vWv;
varying vec2 vWWv;
varying vec2 rUv;
varying float vLightGrass;
varying float vDarkGrass;
varying float vShadow;
varying float vCamDepth;

float wuvSize = 800.0;

uniform sampler2D displacementMap;
uniform sampler2D fadeFine;
uniform float sinkDist;
uniform float vehicleIndex;
uniform float shadowFactor;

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

`,ec=`

vec4 wPos = modelMatrix * vec4( position, 1.0 );

vFresnelPos = wPos.xyz;
vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

height = wPos.y;

// Set UVs from world pos
vUv.x = wPos.x / 10.0;
vUv.y = wPos.z / 10.0;

vUUv.x = vUv.x / 8.0;
vUUv.y = vUv.y / 8.0;

// 0 is perfectly flat, 1 is 90 degrees
steepness = 1.0 - dot(normal, upvec);
steepness = clamp(steepness * 1.25, 0.0, 1.0); // was multiplied by 2 before..?

vWv.x = wPos.x / wuvSize;
vWv.y = wPos.z / wuvSize;

vWWv.x = vWv.x / 8.0;
vWWv.y = vWv.y / 8.0;

rUv = roadUv;


//// GET FADES

float fade0 = texture2D(fadeFine, vWv).r;
float fade1 = texture2D(fadeFine, vWWv).r;



//// GRASSES

float heightVal = min(1.0, max(0.0, (height - (20.0 + fade1 * 40.0))/160.0));

vLightGrass = min(1.0, heightVal * (fade0 + heightVal * 0.5));

// Keep it green close to road?
if(roadProximity > 0.0 && roadProximity < 0.5 + fade1) {
  vLightGrass *= roadProximity / (0.5 + fade1);
}

vDarkGrass = min(max(0.0,(fade1 - 0.25) * 2.0), 1.0);

//// ROAD PROX

roadProx = roadProximity;

// Prevent rocks forming below the road, e.g. at bridges.
// Not perfect...
if(roadProx < 0.0) {
  steepness = 0.0;
}



//// SHADOW

vShadow = min(1.0, treeMask * min(1.0, max(0.0, height / 4.0)));


//// TREE MASK

vTreeMask = vShadow;

if(vTreeMask > 0.1) {
  vTreeMask = max(0.2, vTreeMask);
} else {
  vTreeMask = 0.0;
}

// if(roadProx > 0.0 && roadProx < 2.0) {
//   vTreeMask *= roadProx / 2.0;
// } else if(roadProx < 0.0) {
//   vTreeMask = 0.0;
// }

// Experimenting with displacement map
if(roadProx > 0.0 && roadProx < 20.0) {
  transformed += normalize( objectNormal ) * ( (texture2D( displacementMap, vUv ).x - 0.3) * steepness * 3.0 );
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


`,tc=`

varying float height;
varying float steepness;
varying float roadProx;
varying float vTreeMask;
varying vec2 vUv;
varying vec2 vUUv;
varying vec2 vWv;
varying vec2 vWWv;
varying vec2 rUv;
varying float vLightGrass;
varying float vDarkGrass;
varying float vShadow;
varying float vCamDepth;

uniform int seasonIndex;

uniform sampler2D grassMap;
uniform sampler2D sandMap;
uniform sampler2D rockMap;
uniform sampler2D rockMapBump;
uniform sampler2D gravelMap;
uniform sampler2D forestMap;
uniform sampler2D roadMap;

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

`,ic=`

// if(vFresnelPos.y < 0.0) {
//   discard;
// }

// TODO Pack multiple resolutions into one to prevent this nonsense
float fade0 = texture2D(fadeFine, vUv).r;
float fade1 = texture2D(fadeFine, vUUv).r;
float fade2 = texture2D(fadeFine, vWv).r;

//// PREP MAP

vec4 texelColor = texture2D( grassMap, vUv );

//// SCALED TEXTURE

float blendVal = fade2 * (0.5 + vLightGrass);

float depthLerp = 0.0;
if(vCamDepth > 500.0) {
  depthLerp = 1.0;
} else {
  depthLerp = 0.5 + (vCamDepth / 2.0) / 500.0;
}

texelColor *= 1.0 - (blendVal * depthLerp);

//// GRASS BASE

// Blend them into two colours

float grassBlend = (screen(fade1, fade0) + vDarkGrass) / 2.0;

vec3 grassCol = mix(
  mix(grassColA, grassColB, grassBlend),
  mix(peakColA, peakColB, grassBlend),
  vLightGrass
);

//// APPLY GRASS COLOUR

texelColor.rgb *= grassCol;

texelColor.r = max(0.0, min(1.0, texelColor.r));
texelColor.g = max(0.0, min(1.0, texelColor.g));
texelColor.b = max(0.0, min(1.0, texelColor.b));

//// TREE MASK

vec4 forestCol = texture2D(forestMap, vUv);
forestCol.a = forestCol.r * 2.0 * fade2;

float fTreeMask = min(1.0, vTreeMask);

if(fTreeMask > 0.0) {
  // texelColor.a = texelColor.g - 0.2;
  texelColor = terrainBlend(
    texelColor,
    1.0-fTreeMask,
    forestCol,
    fTreeMask,
    0.1 + (1.0 - fTreeMask) * fade0 * 0.9
  );
  // texelColor = mix(texelColor, forestCol, fTreeMask);

  texelColor.a = 1.0;
}


//// SAND BLEND

float vHeight = height + min(1.0, height+0.5) * (fade2 * 2.0 + (fade0 + fade2) * 0.5);

if(vHeight < 4.0) {

  float dark = 1.0;

  if(vHeight < 0.0) {
    texelColor = texture2D(sandMap, vUv) * 0.75;
  } else {

    if(vHeight < 2.0) {

      // Darken toward water
      dark = min(dark, 1.0 - (2.0 - vHeight) / 8.0);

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

//// ROAD GRAVEL

if(seasonIndex < 3) {

  if(roadProx != 0.0 && roadProx < 0.25 + fade0 * 2.0) {

    float rp = roadProx / (0.25 + fade0 * 2.0);

    // Mix into forest colour if we're under trees
    if(seasonIndex == 2 && vShadow > 0.0) {

      texelColor = mix(

        mix(texture2D(gravelMap, vUv*2.0), forestCol, min(1.0, vShadow * 2.0)),

        texelColor,
        smoothstep(
          rp + 0.35,
          rp - 0.35,
          1.0 - texelColor.g
        )
      );

    } else {

      texelColor = mix(
        texture2D(gravelMap, vUv*2.0),
        texelColor,
        smoothstep(
          0.0,
          1.0,
          rp
        )
      );

    }

  }

}

//// ROAD SURFACE?

if(roadProx < 0.0) {

  vec4 roadSurface = texture2D(roadMap, rUv);

  if(roadProx < -1.0) {
    texelColor = mix(texelColor, roadSurface, roadSurface.a);
  } else {
    texelColor = mix(texelColor, roadSurface, roadSurface.a * abs(roadProx));//roadSurface.a * (abs(roadProx)); / -0.5));
  }
}

//// STEEPNESS CLIFF


// Oh here's where I do the distance thing?
if(roadProx == 0.0) {
  rockTex = texture2D(rockMap, vWv) * (1.0 - fTreeMask * 0.5);
  rockTex.a = (1.0 - texture2D(rockMapBump, vWv).r) * 0.95;
} else {
  rockTex = texture2D(rockMap, vUv) * (1.0 - fTreeMask * 0.5);
  rockTex.a = texture2D(rockMapBump, vUv).r;
}


  texelColor.a = 0.2 + fade2 * 0.2;
texelColor = terrainBlend(texelColor,0.6, rockTex, steepness, 0.05);
texelColor.a = 1.0;

//// PREP EMISSIVE?

// NOTE this must match the grass sprites. Ideally share a chunk?


totalEmissiveRadiance = texelColor.rgb * radiance;

//// FINAL COMPOSITION

diffuseColor *= texelColor;

// DEBUG COLOURS
// diffuseColor.rgb = vNormal.rgb;

// Clamp to reduce glittering pixels? Needs a better fix though... this is a last resort

// diffuseColor.r = min(max(0.0, diffuseColor.r), 1.0);
// diffuseColor.g = min(max(0.0, diffuseColor.g), 1.0);
// diffuseColor.b = min(max(0.0, diffuseColor.b), 1.0);



`,sc=`
    uniform sampler2D noiseMap;
	uniform float dissolveFar;
    uniform float dissolveNear;
    uniform float dissolveInterval;
	uniform float shadowFactor;
	uniform float discolourationFactor;
    // uniform float time;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;
    varying vec3 vCenterNormal;

    float distanceSq(vec3 a, vec3 b) {
        return (b.x - a.x)*(b.x - a.x) + (b.y - a.y)*(b.y - a.y) + (b.z - a.z)*(b.z - a.z);
    }

    float distanceSqFlat(vec3 a, vec3 b) {
        return (b.x - a.x)*(b.x - a.x) + (b.z - a.z)*(b.z - a.z);
    }

    // vec2 getRotatePivot2d(vec2 uv, float rotation, vec2 pivot) {
    //     return vec2(
    //         cos(rotation) * (uv.x - pivot.x) + sin(rotation) * (uv.y - pivot.y) + pivot.x,
    //         cos(rotation) * (uv.y - pivot.y) - sin(rotation) * (uv.x - pivot.x) + pivot.y
    //     );
    // }

`,ac=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;

	// SPECIAL HANDLING FOR CYPRESS TO AVOID IT BEING TOO DARK
	if(vMapUv.x > 0.76) {
	  discolouration = (discolouration / 2.0) + 0.5;
	}
`,oc=`

	// Cone effect on the shadow
	// TODO - set up different parameters for different trees, they have different coniness.

	// Heightlerp controls how high up the effect takes hold
	float shadowRadius = 3.2 - max(0.2,heightLerp*1.4) * 1.8;
	vShadow = shadowRadius - centerDist;

	// Assume trunk sunk, handle it specially
	if(heightLerp < 0.0 && centerDist < 0.5) {
		vShadow = 0.5;
	}

	// vShadow *= shadowFactor;
`,rc=`

	// Note - can use instance matrix 1, 1 for scale proxy?

    vec4 wPos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

    // Assumes trees are 10m tall
    // float heightLerp = min(1.0, (position.y - instanceMatrix[1][1]) / 10.0);
	float heightLerp = position.y / 10.0;

    float centerDist = sqrt(position.x*position.x + position.z*position.z);

	// Angled upwards in a constant cone
	if(centerDist < 0.0001) {
		// Trunk
		vCenterNormal = normalize(normalMatrix * mat3(instanceMatrix) * vec3(position.x, 1.0, position.z));
	} else {
	    if(position.y < 0.0) {
			vCenterNormal = normalize(normalMatrix * mat3(instanceMatrix) * vec3(position.x,0.0, position.z));
		} else {
			vCenterNormal = normalize(normalMatrix * mat3(instanceMatrix) * vec3(position.x, max(0.5, heightLerp*1.5)*centerDist, position.z));
		}
	}

	if(heightLerp > 1.0) { heightLerp = 1.0; }

	// Straight up
	// vCenterNormal = normalize(normalMatrix * mat3(instanceMatrix) * vec3(0.0,1.0,0.0));


`+oc+`



`+ac+`

    // IF WEIGHED DOWN BY SNOW UNCOMMENT THIS!?
	// if(centerDist > 0.1) {
	// 	transformed.y -= centerDist / 2.0 + heightLerp * 1.0;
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

`,lc=`

    uniform sampler2D noiseMap;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;

    float fShadow;

`,nc=`

if(vMapUv.x > 0.125) {
	diffuseColor.g *= discolouration;
	// if(diffuseColor.g > diffuseColor.r) {
}

`,dc=`

	diffuseColor.g *= discolouration;

`,cc=`

	if(vDissolve == 1.0 || texture2D(noiseMap, vMapUv).r < vDissolve) {
		discard;
	}

    fShadow = max(0.0, min(1.0, vShadow));

	fShadow = sqrt(fShadow) * 0.65;


`+nc+`

	diffuseColor.rgb *= 1.0 - fShadow;
	// totalEmissiveRadiance = vec3(0.5, diffuseColor.gb * 8.0);//diffuseColor.rgb;

`,hc=`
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

		// spot lights shine through the shadow
		directLight.color *= 1.0 + fShadow;

		RE_DirectSpot( directLight, geometry, material, reflectedLight );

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

        // if(fShadow > 0.5) {
            // directLight.color *= 1.0 - fShadow;
        // }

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

        // Problem is we still want it lit up to like -0.1 dot

        // directLight.color *= min(1.0, max(0.25, dot(directLight.direction, vCenterNormal) * -2.0));

        // directLight.color *= max(0.0, min(1.0, dot(directLight.direction, vCenterNormal) + 0.25));


        // Direct normal (bit severe)
        directLight.color *= max(0.0, dot(directLight.direction, vCenterNormal));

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

	if(fShadow > 0.25) {
		// irradiance *= 1.25 - fShadow;
	}

	////

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,fc=`

float faceDirection = gl_FrontFacing ? 1.0 :  1.0;

#ifdef FLAT_SHADED

	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vCenterNormal );

	#ifdef DOUBLE_SIDED

		normal *= faceDirection;

	#endif

#endif

#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )

	#ifdef USE_TANGENT

		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;

	#endif

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	#ifdef USE_TANGENT

		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

	#else

		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

	#endif

	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 geometryNormal = normal;
`,uc=`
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

	float dotNL = saturate( min(1.0, dot( geometry.normal, directLight.direction ) + 0.25) );
	vec3 irradiance = dotNL * directLight.color;

	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}


void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Lambert
#define RE_DirectSpot           RE_Direct_Lambert_Spot
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert

`,vc=`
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

    float distanceSq(vec3 a, vec3 b) {
        return (b.x - a.x)*(b.x - a.x) + (b.y - a.y)*(b.y - a.y) + (b.z - a.z)*(b.z - a.z);
    }

    // vec2 getRotatePivot2d(vec2 uv, float rotation, vec2 pivot) {
    //     return vec2(
    //         cos(rotation) * (uv.x - pivot.x) + sin(rotation) * (uv.y - pivot.y) + pivot.x,
    //         cos(rotation) * (uv.y - pivot.y) - sin(rotation) * (uv.x - pivot.x) + pivot.y
    //     );
    // }

`,Dn=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;
`,mc=`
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


`,gc=`

    vec4 wPos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);

    vShadow = 0.0;
    // What if we say all trees are 10m tall by default? center at 5.0?

    // Fake shadow by testing against direction to center..?
    // Works nicely but not great for directional light and normal light

    float distToCenter = distanceSq(position, vec3(0.0, 5.0, 0.0));//min(position.y, 5.0), 0.0));

    if(distToCenter < 36.0) {
        if(distToCenter < 8.0) {
            vShadow = 1.0;
        } else {
            // distToCenter = sqrt(distToCenter);
            // vShadow = 1.0 - (distToCenter - 3.0) / 3.0;
            vShadow = 1.0 - (distToCenter - 8.0) / 28.0;
        }
    }
    if(position.y < 1.0) {
        vShadow = min(1.0, 1.0 - position.y);
    }


`+mc+`
`+Dn+`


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


    float vShadowFade = 0.0;

    if(-mvPosition.z < 25.0) {
        vShadowFade = 1.0;
    } else {
        vShadowFade = 1.0 - (-mvPosition.z - 25.0) / 125.0;
    }

    vShadow *= vShadowFade * shadowFactor;



`,pc=`

    uniform sampler2D noiseMap;
    uniform float radiance;
    uniform bool hasSnow;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;
    varying vec3 vCameraUp;
    varying float vAlphaTest;


`,_c=`

    if(vDissolve == 1.0 || texture2D(noiseMap, vMapUv).r < vDissolve) {
        discard;
    }

    if(diffuseColor.g > diffuseColor.b * 1.5) {
        // We have a leaf? Not very reliable.. might need a leafmap eventually

        // Recolour...
        diffuseColor.rg *= discolouration;

        // Emissive...
        totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance;
    }
`,bc=`
    if(diffuseColor.a < vAlphaTest) discard;
`,wc=`

    // Use the normal to blend with snow colours

    // ONLY DO THIS ON SNOW VIBES
    if(hasSnow) {
        float dotUp = dot(normal, vCameraUp );
        if(dotUp > 0.1) {
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(min(1.0, 0.5 + dotUp)), min(1.0, (dotUp - 0.1) * 8.0));
        }
    }


`,yc=`

    if(vType < 0.5) {
        // We have a leaf
        // if(diffuseColor.g > diffuseColor.b * 1.5) { // For some reason it looks better if it's darker than regular tree?
            diffuseColor.rg *= discolouration;
            // Emissive... unclear why this needs to be different to the regular tree emissive. Suspicious. Just a shadowmap diff?
            totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance;
        // }
    } else {
        `+dc+`
    }
`,Sc=`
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
`,Dc=`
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

`,Lc=`

    uniform sampler2D noiseMap;

    attribute float variant;
    attribute float type;
    attribute float orientation;
    attribute float dissolve;

    varying vec2 vUv;
    varying vec2 vUvOffset;
    varying float vDissolve;
    varying float vAngleBlend;
    varying vec3 vCameraUp;
    varying float vType;
    // varying float vDist;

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
`,Cc=`
    // Use the world position of the camera to derive the angle
    vec4 wPos = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float angleToCamera = atan(wPos.x - cameraPosition.x, wPos.z - cameraPosition.z);
`,kc=`

    vUv = uv;

    vType = type;

`+Dn,Ic=`

    vec3 objectNormal = normalize(vec3( (cameraPosition.x - wPos.x), 0.0, (cameraPosition.z - wPos.z)));

`,Mc=`


    // Rotate the vertices to face the camera
    transformed.xz = getRotatePivot2d(transformed.xz, angleToCamera, vec2(0.0,0.0));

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
    #include <project_vertex>

    if(-mvPosition.z > 500.0) {
        vAngleBlend = 0.0;
    } else {
        vAngleBlend = (tileIndex - floor(tileIndex));
    }


    if(-mvPosition.z < dissolveNear) {
        vDissolve = 1.0;
    } else {
        if(-mvPosition.z > dissolveFar) {
            vDissolve = 0.0;
        } else {
            vDissolve = 1.0 - (-mvPosition.z - dissolveNear) / dissolveInterval;
        }
    }

    // vDist = min(0.75, max(0.4, 1.0 - -mvPosition.z / 1000.0));

    vDissolve *= dissolve;

    vCameraUp = normalMatrix * vec3(0.0, 1.0, 0.0);
`,Ec=`

    varying vec2 vUv;
    varying vec2 vUvOffset;
    varying float vDissolve;
    varying float vAngleBlend;
    varying vec3 vCameraUp;
    varying float vType;
    // varying float vDist;

    varying float discolouration;

    uniform sampler2D noiseMap;
    uniform sampler2D mapB;
    uniform sampler2D normalMapB;
    uniform float radiance;
    uniform bool hasSnow;
`,Ac=`


    vec4 texelColor;

    if(vType < 0.5) {
        texelColor = texture2D( map, vUv + vUvOffset );
    } else {
        // Map B
        texelColor = texture2D( mapB, vUv + vUvOffset );
    }

    // Transform uvs to square to  sample from noise texture
    float blendNoise = texture2D(noiseMap, vec2(vUv.x*5.33*4.0, vUv.y*4.0)).r;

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

    if(blendNoise < vDissolve) {
        texelColor.a = 0.0;
    }

    diffuseColor *= texelColor;

`+yc,Tc=`
    vec2 vNormalMapUvOffset = vNormalMapUv + vUvOffset;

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
`,Pc=`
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
`,Nc=`
    // attribute float variant;
    attribute vec3 groundNormal;
    attribute float shadow;
    attribute float roadProx;

    uniform float sproutNear;
    uniform float sproutFar;
    uniform sampler2D noiseMap;
    uniform float shadowFactor;
    // uniform float time;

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

    // Must match the ground shader
    float wuvSize = 800.0;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }
`,xc=`

    vUv = uv;

    vec4 wPos = modelMatrix * instanceMatrix * vec4(1.0);

    vFresnelPos = wPos.xyz;
    vFresnelPos.y -= 1.5; // Subtract the sprite midpoint to get the ground position?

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

    float fade0 = texture2D(noiseMap, vWv).r;
    float fade1 = texture2D(noiseMap, vWWv).r;
    float v = texture2D(noiseMap, vGGv).r;

    float variant = 1.0;

    // CHECK HEATHER - has to match the ground function
    // Might want to find something cheaper to do here?
    float heather = smoothstep(0.4, 1.0, ((wPos.y + fade1 * 350.0) - 60.0) / 500.0);
    heather *= screen(fade1, fade0);
    // heather = smoothstep(0.3, 0.6, heather);
    if(vShadow < 0.1 && heather > 0.4 + v / 5.0 ) {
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


        float heightVal = min(1.0, max(0.0, (wPos.y - (20.0 + fade1 * 40.0))/160.0));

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

    if(dist > sproutNear) {

        transformed.y -= (dist - sproutNear) / (sproutFar - sproutNear) * 0.5;

        if(dist > sproutFar) {
            doDiscard = 1.0;
        }
    }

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

`,Rc=`

    uniform sampler2D noiseMap;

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

    uniform float radiance;

    float screen(float a, float b) {
        return 1.0 - ((1.0 - a) * (1.0 - b));
    }


`,Uc=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Oc=`

    // Don't draw grass beyond view dist
    if(doDiscard > 0.0) {
        discard;
    }

    // Need to alter vLightGrass
    vec4 texelColor = texture2D( map, vUv + vUvOffset );// * (1.0 - vLightGrass * 0.25);

    // Limit darkness by distance?
    // texelColor.rgb = vec3(max(texelColor.r, darkness));

    if(doColor > 0.5) {

        // Shared with ground.glsl - TODO share a chunk instead?

        float grassBlend = (screen(texture2D(noiseMap, vGv).r, texture2D(noiseMap, vGGv).r) + vDarkGrass) / 2.0;

        vec3 grassCol = mix(
            mix(grassColA, grassColB, grassBlend),
            mix(peakColA, peakColB, grassBlend),
            vLightGrass
        );

        texelColor.rgb *= grassCol;

    } else if(texelColor.a < 0.98) {
        // Lazy fix for heather white pixels
        discard;
        // texelColor.rgb = vec3(0.05, 0.04, 0.03);
    }

    diffuseColor *= texelColor;


    //// PREP EMISSIVE?

    // NOTE this must match the ground. Ideally share a chunk?
    totalEmissiveRadiance = texelColor.rgb * radiance;


`,Vc=`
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
`,Hc=`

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


`,zc=`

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


`,Fc=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Gc=`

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

`,to=`
    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;
`,Bc=`
    vFresnelPos = vec4(modelMatrix * vec4( position, 1.0 )).xyz;
    vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

`,io=`

    uniform float fresnelIntensity;

    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;

`,so=`
    float fresnel = 1.0 - max( 0.0, dot( normalize(cameraPosition - vFresnelPos), vFresnelNorm ) );

    if(fresnel > 0.75) {

        // Highlights

        fresnel = (fresnel - 0.75) * 4.0;
        fresnel *= fresnel * fresnel;

        diffuseColor.rgb *= 1.0 + fresnel * fresnelIntensity * (1.0 - vShadow);

    } else {

        // Lowlights

        // fresnel = 1.0 - max(0.0, (fresnel - 0.25) * 2.0);

        fresnel = 1.0 - fresnel * 1.3333;

        // fresnel *= fresnel;

        fresnel *= fresnelIntensity;

        if(fresnel > 0.25) {
            fresnel = 0.25 + (fresnel - 0.25) * 0.5;
            if(fresnel > 0.5) {
                fresnel = 0.5;
            }
        }

        diffuseColor.rgb *= 1.0 - fresnel;

    }
`,qc=`
    attribute float bridge;
    varying float vBridge;
`,Wc=`
    vBridge = bridge;
`,jc=`
    uniform sampler2D shadowMap;
    uniform bool useShadowBlend;
    uniform sampler2D bridgeMap;
    uniform bool useBridgeBlend;

    varying float vBridge;
`,Yc=`

#ifdef USE_MAP

	vec4 texelColor = texture2D( map, vMapUv );

    if(useBridgeBlend && vBridge > 0.0) {
        texelColor = mix(texelColor, texture2D( bridgeMap, vMapUv), vBridge);
    }

    if(useShadowBlend && vShadow > 0.0) {
        texelColor = mix(texelColor, texture2D(shadowMap, vMapUv), vShadow);
    }

    totalEmissiveRadiance = texelColor.rgb * radiance;

	diffuseColor *= texelColor;

#endif
`,Ln=`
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
`,Cn=`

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
`,Kc=""+new URL("../assets/noise_fine.9cdaf478.webp",import.meta.url).href,Xc=""+new URL("../assets/noise_finer.56c77b62.webp",import.meta.url).href,Ui="data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAAAAAAAAAAAAAAVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABAAAAJrDyABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Qc=""+new URL("../assets/sea_waves.63ff8729.webp",import.meta.url).href,Bo=""+new URL("../assets/signs.c90afd62.webp",import.meta.url).href,Zc="data:image/webp;base64,UklGRlgBAABXRUJQVlA4WAoAAAAQAAAADwAADwAAQUxQSMQAAAANgGPb2rHnPO/7f7/tKlZnlU6mmiH8bezKSWnbH97fGUNETAD1IiCmTGN/vqcn9X57fXHn1MUnZnK/tj8Vu1o8tkFPzv2Vwe9P9vct7/2SnrfLgDL4Z/pKJ1JMGk+EsnLN64J/u6yEMmBEBbWEH3mRuAYoG239eAHeLnpFKc8nLr6HR833fmcsiMZWnn85DM6mmfNALPPFsQWcb420aLzf8M9SVAB7bXu2zTJvKycRP/VvpSUrgolZQuPvs5M3pfh3uUxTVlA4IBgAAAAwAQCdASoQABAAAUAmJaQAA3AA/vz0AABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Jc=`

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
`,Ut=Bt(Ui),Ms=Bt(Kc,4,void 0,ja),$c=Bt(Xc,4,void 0,ja);Bt(Zc,1);const Ie=new At({map:Bt(Ui),displacementMap:Bt(Ui),fog:!0});Ie.needsCameraPosition=!0;Ie.userData.grassMap={value:null};Ie.userData.sandMap={value:null};Ie.userData.rockMap={value:null};Ie.userData.rockMapBump={value:null};Ie.userData.gravelMap={value:null};Ie.userData.roadMap={value:null};Ie.userData.forestMap={value:null};Ie.userData.fadeFine={value:Ms};Ie.userData.roadCol={value:[]};Ie.userData.fresnelIntensity={value:.5};Ie.userData.radiance={value:0};Ie.userData.grassColA={value:[]};Ie.userData.grassColB={value:[]};Ie.userData.peakColA={value:[]};Ie.userData.peakColB={value:[]};Ie.userData.vehicleIndex={value:0};Ie.userData.sinkDist={value:400};Ie.userData.seasonIndex={value:1};Ie.onBeforeCompile=s=>(s.uniforms.grassMap=Ie.userData.grassMap,s.uniforms.sandMap=Ie.userData.sandMap,s.uniforms.rockMap=Ie.userData.rockMap,s.uniforms.rockMapBump=Ie.userData.rockMapBump,s.uniforms.gravelMap=Ie.userData.gravelMap,s.uniforms.roadMap=Ie.userData.roadMap,s.uniforms.forestMap=Ie.userData.forestMap,s.uniforms.fadeFine=Ie.userData.fadeFine,s.uniforms.grassColA=Ie.userData.grassColA,s.uniforms.grassColB=Ie.userData.grassColB,s.uniforms.peakColA=Ie.userData.peakColA,s.uniforms.peakColB=Ie.userData.peakColB,s.uniforms.roadCol=Ie.userData.roadCol,s.uniforms.fresnelIntensity=Ie.userData.fresnelIntensity,s.uniforms.radiance=Ie.userData.radiance,s.uniforms.sinkDist=Ie.userData.sinkDist,s.uniforms.vehicleIndex=Ie.userData.vehicleIndex,s.uniforms.shadowFactor=us,s.uniforms.seasonIndex=Ie.userData.seasonIndex,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",$d+to),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",ec),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",tc+io),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",ic+so),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const pi=new At({map:Bt(Ui),alphaTest:.75});pi.needsCameraPosition=!0;pi.userData.shadowMap={value:Ut};pi.userData.bridgeMap={value:Ut};pi.userData.useShadowBlend={value:!1};pi.userData.useBridgeBlend={value:!1};pi.onBeforeCompile=s=>(s.uniforms.fresnelIntensity=Ie.userData.fresnelIntensity,s.uniforms.radiance=Ie.userData.radiance,s.uniforms.shadowMap=pi.userData.shadowMap,s.uniforms.useShadowBlend=pi.userData.useShadowBlend,s.uniforms.bridgeMap=pi.userData.bridgeMap,s.uniforms.useBridgeBlend=pi.userData.useBridgeBlend,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",`#include <displacementmap_pars_vertex>
`+qc+gd+to),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",`#include <displacementmap_vertex>
`+Wc+pd+Bc),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform float radiance;
`+jc+_d+io),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Yc+so),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const eh=new Es({depthTest:!0,fog:!0,wireframe:!1,toneMapped:!0});eh.needsCameraPosition=!0;const rt=new Es({depthTest:!1,fog:!0,map:Ut,toneMapped:!0,side:Oi});rt.needsCameraPosition=!0;rt.userData.highlight={value:new As(16777215)};rt.userData.lowlight={value:new As(15658734)};rt.userData.hasClouds={value:!0};rt.userData.camPos={value:new gi};rt.userData.time={value:0};rt.userData.shelfHeight0={value:1e3};rt.userData.shelfHeight1={value:1200};rt.userData.skyScale0={value:6e3};rt.userData.skyScale1={value:3e3};rt.userData.mode={value:0};rt.userData.altitude={value:200};rt.customProgramCacheKey=()=>"clouds";rt.onBeforeCompile=s=>(s.uniforms.highlight=rt.userData.highlight,s.uniforms.lowlight=rt.userData.lowlight,s.uniforms.hasClouds=rt.userData.hasClouds,s.uniforms.camPos=rt.userData.camPos,s.uniforms.time=rt.userData.time,s.uniforms.shelfHeight0=rt.userData.shelfHeight0,s.uniforms.shelfHeight1=rt.userData.shelfHeight1,s.uniforms.skyScale0=rt.userData.skyScale0,s.uniforms.skyScale1=rt.userData.skyScale1,s.uniforms.mode=rt.userData.mode,s.uniforms.altitude=rt.userData.altitude,s.vertexShader=s.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+jd),s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+Yd),s.vertexShader=s.vertexShader.replace("#include <fog_pars_vertex>",Xd),s.vertexShader=s.vertexShader.replace("#include <fog_vertex>",Qd),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",Kd),s.fragmentShader=s.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+Zd),s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
`+Jd),s);let ms=new Es({});ms.userData.camPos={value:new gi};ms.userData.waves={value:Bt(Qc,4,void 0,qn)};ms.userData.body={value:new As};ms.userData.highlight={value:new As};ms.userData.time={value:0};ms.needsCameraPosition=!0;const Qt={dissolveNear:{value:175},dissolveFar:{value:250},dissolveInterval:{value:75},radiance:{value:.5},discolourationFactor:{value:1},hasSnow:{value:!1}};function qo(s=!1){let e=new At({map:Ut,normalMap:s?null:Ut,alphaMap:s?Ut:null,alphaTest:s?.4:.5,side:Oi,normalMapType:s?null:Js,forceSinglePass:!0,customProgramCacheKey:()=>"tree"});return e.needsCameraPosition=!0,s?e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:Ms},t.uniforms.dissolveNear=Qt.dissolveNear,t.uniforms.dissolveFar=Qt.dissolveFar,t.uniforms.dissolveInterval=Qt.dissolveInterval,t.uniforms.discolourationFactor=Qt.discolourationFactor,t.uniforms.shadowFactor=us,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+sc),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",rc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",fc),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+lc),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+cc),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",uc),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",hc),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t):e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:Ms},t.uniforms.dissolveNear=Qt.dissolveNear,t.uniforms.dissolveFar=Qt.dissolveFar,t.uniforms.dissolveInterval=Qt.dissolveInterval,t.uniforms.radiance=Qt.radiance,t.uniforms.discolourationFactor=Qt.discolourationFactor,t.uniforms.shadowFactor=us,t.uniforms.hasSnow=Qt.hasSnow,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+vc),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",gc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",Xl),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",bc),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+pc),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+_c),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+wc),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Dc),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",Sc),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t),e}qo(),qo(!0);new At({map:Ut,alphaTest:.25,side:Oi,forceSinglePass:!0});new At({color:110832});const Ft=new At({map:Bt(Ui,0,Wn),normalMap:Bt(Ui,0,void 0,ja),normalMapType:Js,alphaTest:.5,forceSinglePass:!0});Ft.needsCameraPosition=!0;Ft.userData.noiseMap={value:Ms};Ft.userData.mapB={value:Bt(Ui)};Ft.userData.normalMapB={value:Bt(Ui)};Ft.userData.dissolveNear={value:100};Ft.userData.dissolveFar={value:200};Ft.userData.dissolveInterval={value:100};Ft.onBeforeCompile=s=>{s.uniforms.noiseMap=Ft.userData.noiseMap,s.uniforms.mapB=Ft.userData.mapB,s.uniforms.normalMapB=Ft.userData.normalMapB,s.uniforms.dissolveNear=Ft.userData.dissolveNear,s.uniforms.dissolveFar=Ft.userData.dissolveFar,s.uniforms.dissolveInterval=Ft.userData.dissolveInterval,s.uniforms.radiance=Qt.radiance,s.uniforms.discolourationFactor=Qt.discolourationFactor,s.uniforms.hasSnow=Qt.hasSnow,s.vertexShader=s.vertexShader.replace("#define LAMBERT",`#define LAMBERT
`+Lc),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+kc),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",Cc+`
`+Ic),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",Mc),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Xl),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",Tc),s.fragmentShader=s.fragmentShader.replace("#define LAMBERT",`#define LAMBERT
`+Ec),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Ac),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Pc),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular * totalEmissiveRadiance;")};let th=.25;const bi=new At({map:Ut,alphaTest:th,side:Oi,forceSinglePass:!0});bi.needsCameraPosition=!0;bi.userData.noiseMap={value:Ms};bi.userData.sproutNear={value:100*100};bi.userData.sproutFar={value:200*200};bi.customProgramCacheKey=()=>"grass";bi.onBeforeCompile=s=>{s.uniforms.noiseMap=bi.userData.noiseMap,s.uniforms.sproutNear=bi.userData.sproutNear,s.uniforms.sproutFar=bi.userData.sproutFar,s.uniforms.grassColA=Ie.userData.grassColA,s.uniforms.grassColB=Ie.userData.grassColB,s.uniforms.peakColA=Ie.userData.peakColA,s.uniforms.peakColB=Ie.userData.peakColB,s.uniforms.fresnelIntensity=Ie.userData.fresnelIntensity,s.uniforms.radiance=Ie.userData.radiance,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Nc+to),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+xc),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Rc+io),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Oc+`
`+so),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Uc),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ln),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Cn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};let ih=.5;const Zt=new At({map:Ut,alphaTest:ih,side:Oi,forceSinglePass:!0});Zt.needsCameraPosition=!0;Zt.userData.noiseMap={value:$c};Zt.userData.sproutNear={value:100*100};Zt.userData.sproutFar={value:200*200};Zt.userData.sproutMargin={value:Zt.userData.sproutFar.value-Zt.userData.sproutNear.value};Zt.onBeforeCompile=s=>{s.uniforms.noiseMap=Zt.userData.noiseMap,s.uniforms.sproutNear=Zt.userData.sproutNear,s.uniforms.sproutFar=Zt.userData.sproutFar,s.uniforms.sproutMargin=Zt.userData.sproutMargin,s.uniforms.radiance=Ie.userData.radiance,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Vc),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+Hc),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+zc),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Gc),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Fc),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",Ln),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Cn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};const kn=new At({map:Ut,normalMap:Ut,alphaTest:.5,side:Oi,normalMapType:Js,forceSinglePass:!0,customProgramCacheKey:()=>"barrier"});kn.onBeforeCompile=$s();kn.needsCameraPosition=!0;const In=new At({map:Ut,flatShading:!0});In.onBeforeCompile=$s();In.needsCameraPosition=!0;const Mn=new At({map:Ut,normalMap:Ut,flatShading:!0,alphaTest:.25,side:Oi,normalMapType:Js,forceSinglePass:!0,customProgramCacheKey:()=>"fence"});Mn.onBeforeCompile=$s();Mn.needsCameraPosition=!0;const En=new At({map:Ut,flatShading:!0});En.onBeforeCompile=$s();En.needsCameraPosition=!0;const sh=new At({map:Ut,flatShading:!0,side:Oi});sh.needsCameraPosition=!0;const ao={white:new At({color:16777215,emissive:16777215,emissiveIntensity:.2}),black:new At({color:3355443,flatShading:!0}),reflect:new At({color:16720418,emissive:16720418,emissiveIntensity:.2})};ao.white.needsCameraPosition=!0;ao.black.needsCameraPosition=!0;ao.reflect.needsCameraPosition=!0;const oo=new At({map:Bt(Bo,4),flatShading:!0,alphaTest:.75,emissive:16777215,emissiveMap:Bt(Bo,4),emissiveIntensity:0});oo.onBeforeCompile=s=>(s.fragmentShader=s.fragmentShader.replace("#include <lights_pars_begin>",Jc),s);oo.needsCameraPosition=!0;const ah=new At({map:Ut,color:12303291,flatShading:!0});ah.needsCameraPosition=!0;const oh=new Es({color:0,transparent:!0,opacity:.4});oh.needsCameraPosition=!0;let Wo,jo=16,rh=0,Ki=5e3,ka=11,Yo=4,lh=2,gs=1e4,Ia=.8,ps=4e3;const S={id:0},Ct={},kt={};class nh extends bd{constructor(t={}){super(t);F(this,"debug",!0);F(this,"config",{seed:"a",scale:1,offset:0,resolution:5,upresFactor:2,depth:3,depthHeightFactor:1,layerResolutions:[],squared:!1,temper:!1,temperBelow:100,temperMin:.25,spiralise:!0,maxCached:32,tileScaleRandom:0,tileSize:3e3,repeated:!1});F(this,"distortMap");this.config={...this.config,...t},this.config.layerResolutions.length?this.config.depth=this.config.layerResolutions.length:this.generateLayerResolutions()}generateLayerResolutions(){let t=this.config.resolution;for(let i=0;i<this.config.depth;i++)this.layerResolutions.push(t),t=t+this.config.upresFactor*(i+1)}generateTile(t,i){let a=[],r=new window.alea(this.config.seed+"#"+this.curLayer[t<0?0:1]+"#"+t+"#"+i),o=1+r()*this.config.tileScaleRandom-this.config.tileScaleRandom/2,n,l,d,h=this.config.depthHeightFactor;for(n=0;n<this.config.depth;n++){l=this.config.layerResolutions[n],d=this.config.resolution/l*h,h*=this.config.depthHeightFactor;let u=[],v=1/l,p;for(Ct.i=0;Ct.i<l;Ct.i++){for(p=[],Ct.j=0;Ct.j<l;Ct.j++)Ct.h=r()*2-1,this.config.squared&&(Ct.h<0?Ct.h*=-(Ct.h*(1+Ct.h))*4:Ct.h*=Ct.h*(1-Ct.h)*4),Ct.h*=d,p.push({x:(Ct.i+.5)/l,y:Ct.h*this.config.scale*o,z:(Ct.j+.5)/l,r:v,r2:v*v});u.push(p)}a.push(u)}return a}getRoadBlendedXZ(t,i,a){return kt.h=0,a.h=a.n.h+a.t*(a.n.next.h-a.n.h),a.gfa=a.n.gfa+a.t*(a.n.next.gfa-a.n.gfa),a.ga=Math.max(Math.abs(a.g),Math.abs(a.h))/3.6,a.w=Wo+rh+a.ga,a.y-=.01+.01*a.gfa,a.ga=1-a.ga*a.ga,kt.rm=jo*.25+jo*Math.min(.75,Math.max(.4,a.ga)),a.d<a.w+S.rm?a.d<Wo&&!a.n.bridge?a.y:(kt.lt=Math.max(0,Math.min(1,2*(a.d-a.w)/S.rm)),kt.lt=this.roadLerp(kt.lt),kt.h=this.getXZ(t,i),a.n.bridge&&kt.h<0&&(kt.h>-a.y?kt.lt=Math.max(kt.lt,kt.h/-a.y):kt.lt=1),kt.h*kt.lt+a.y*(1-kt.lt)):this.getXZ(t,i)}roadLerp(t){return t>.3333?(kt.lerp=1-(t-.3333)/.6667,1-kt.lerp*kt.lerp*.5):t*1.5}getCurvature(t,i){return 0}getTile(t,i){return this.config.repeated?super.getTile(0,0):super.getTile(t,i)}getXZ(t,i,a=null,r=!1){S.d=0,S.h=0,S.heightFactor=1,S.sq=this.config.layerResolutions[0],S.sqb=S.sq-1,S.wx=t/this.config.tileSize,S.wz=i/this.config.tileSize,S.ox=Math.floor(S.wx),S.oz=Math.floor(S.wz),S.px=S.wx-S.ox,S.pz=S.wz-S.oz,S.tile=this.getTile(S.ox,S.oz),a=a||this.config.depth,S.depth=0;for(S.layer of S.tile){if(S.depth==a)break;S.ix=Math.floor(S.px*S.sq-.5),S.iz=Math.floor(S.pz*S.sq-.5),S.th=0,S.ix>=0?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz+1,this.getTile(S.ox-1,S.oz-1)[S.depth][S.sqb][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz-1,this.getTile(S.ox-1,S.oz+1)[S.depth][S.sqb][0])),S.ix<S.sqb?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix+1][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix+1][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz+1,this.getTile(S.ox+1,S.oz-1)[S.depth][0][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz-1,this.getTile(S.ox+1,S.oz+1)[S.depth][0][0])),S.temper=1,this.config.temper&&S.depth>0&&(S.temper=Math.min(Math.max(this.config.temperMin,(S.h+this.config.offset+this.config.temperBase)/this.config.temperBelow),1)),S.h+=S.th*S.temper,S.depth++,S.sq=this.config.layerResolutions[S.depth],S.sqb=S.sq-1}return S.h+this.config.offset}getXZLayer(t,i,a,r=this.config.depth){S.d=0,S.h=0,S.heightFactor=1,S.sq=this.config.layerResolutions[0],S.sqb=S.sq-1,S.wx=t/this.config.tileSize,S.wz=i/this.config.tileSize,S.ox=Math.floor(S.wx),S.oz=Math.floor(S.wz),S.px=S.wx-S.ox,S.pz=S.wz-S.oz,S.tile=this.getTile(S.ox,S.oz),r=r||this.config.depth,S.depth=0,S.i=0;for(S.layer of S.tile){if(S.depth==r)break;if(S.i++!==a){S.depth++,S.sq=this.config.layerResolutions[S.depth],S.sqb=S.sq-1;continue}S.ix=Math.floor(S.px*S.sq-.5),S.iz=Math.floor(S.pz*S.sq-.5),S.th=0,S.ix>=0?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz+1,this.getTile(S.ox-1,S.oz-1)[S.depth][S.sqb][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz-1,this.getTile(S.ox-1,S.oz+1)[S.depth][S.sqb][0])),S.ix<S.sqb?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix+1][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix+1][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz+1,this.getTile(S.ox+1,S.oz-1)[S.depth][0][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz-1,this.getTile(S.ox+1,S.oz+1)[S.depth][0][0])),S.h+=S.th*S.temper;break}return S.h+this.config.offset}lerpHeight(t,i,a,r){return t=(r.x-i)*(r.x-i)+(r.z-a)*(r.z-a),t<r.r2?this.smootherLerp(t/r.r2)*r.y:0}}const vi=new jn,ks=class ks extends cd{constructor(t){super(t);F(this,"container",new fs);F(this,"treeMesh");F(this,"instanceVariant");F(this,"instanceOrientation");F(this,"instanceDissolve");F(this,"maxCount",Ki);F(this,"curIndex",0);F(this,"isFull",!1);this.treeMesh=new Ya(ks.protoGeo.clone(),Ft,Ki),this.treeMesh.renderOrder=20,this.treeMesh.geometry.setAttribute("variant",new _i(new Float32Array(Ki),1)),this.treeMesh.geometry.setAttribute("orientation",new _i(new Float32Array(Ki),1)),this.treeMesh.geometry.setAttribute("dissolve",new _i(new Float32Array(Ki),1)),this.treeMesh.geometry.setAttribute("type",new _i(new Float32Array(Ki),1)),this.instanceVariant=this.treeMesh.geometry.attributes.variant,this.instanceVariant.setUsage(Kt),this.instanceOrientation=this.treeMesh.geometry.attributes.orientation,this.instanceOrientation.setUsage(Kt),this.instanceDissolve=this.treeMesh.geometry.attributes.dissolve,this.instanceDissolve.setUsage(Kt),this.instanceType=this.treeMesh.geometry.attributes.type,this.instanceType.setUsage(Kt),this.instanceMatrix=this.treeMesh.instanceMatrix,this.treeMesh.instanceMatrix.setUsage(Kt),this.treeMesh.boundingSphere=new Ql,this.treeMesh.computeBoundingSphere=()=>{},this.treeMesh.geometry.computeBoundingSphere=()=>{},this.container.add(this.treeMesh)}reset(){this.curIndex=0,this.treeMesh.count=0,this.isFull=!1}retire(){super.retire(),this.reset()}destroy(){super.destroy(),this.treeMesh.geometry.dispose(),delete this.instanceVariant,delete this.instanceOrientation,delete this.instanceDissolve,delete this.instanceType,delete this.instanceMatrix}setBoundingSphere(t){this.treeMesh.boundingSphere.center.copy(t.center),this.treeMesh.boundingSphere.radius=t.radius}addInstance(t,i,a,r=0,o=0){this.isFull||(this.treeMesh.setMatrixAt(this.curIndex,t),this.instanceVariant.array[this.curIndex]=i,this.instanceOrientation.array[this.curIndex]=a,this.instanceType.array[this.curIndex]=r,this.instanceDissolve.array[this.curIndex]=o,this.curIndex++,this.isFull=this.curIndex>=Ki)}hideInstance(t){this.treeMesh.getMatrixAt(t,vi),vi.setPosition(vi.elements[12],-1e5,vi.elements[14]),this.treeMesh.setMatrixAt(t,vi),this.instanceMatrix.needsUpdate=!0}prepCellInstance(t,i,a){this.treeMesh.getMatrixAt(t,vi),vi.setPosition(vi.elements[12],i,vi.elements[14]),this.treeMesh.setMatrixAt(t,vi),a?this.instanceDissolve.array[t]=1:this.instanceDissolve.array[t]=0}finalise(){this.instanceMatrix.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.instanceOrientation.needsUpdate=!0,this.instanceType.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0,this.treeMesh.count=Math.min(this.maxCount,Math.max(0,this.curIndex)),this.treeMesh.count==0?this.treeMesh.visible=!1:this.treeMesh.visible=!0}finaliseChunk(){this.instanceMatrix.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0}static makeProtoGeo(){let t=new Ka,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0]);t.setAttribute("position",new es(i,3));let a=new Float32Array([.0625,0,.0625,1/Yo-.002,0,1/Yo-.002,0,0]);t.setAttribute("uv",new es(a,2));let r=[0,1,2,0,2,3];return t.setIndex(r),t.scale(ka,ka,ka),t}};F(ks,"protoGeo",ks.makeProtoGeo());let Ko=ks;const dh=3,ch=20,hh=Math.PI*2,Xo=2,fe={};class fh{constructor(e=dh,t=ch,i="perlin"){F(this,"layers",[]);F(this,"amplitudeFactor",1);this.depth=e,this.res=t;let a=new wd(i);for(let n=0;n<e;n++){let l=[];for(let d=0;d<t;d++){let h=[];for(let u=0;u<t;u++){let v=a.next()*hh;h.push({x:Math.cos(v),y:Math.sin(v)})}h.push({...h[0]}),l.push(h)}l.push([...l[0]]),this.layers.push(l),t*=Xo}let r=0,o=1;for(let n=0;n<e;n++)r+=o,o/=2;this.amplitudeFactor=1/r,this.amplitudeFactor=.5+this.amplitudeFactor*.5}get(e,t){fe.x=e-Math.floor(e),fe.z=t-Math.floor(t),fe.res=this.res,fe.v=0,fe.a=this.amplitudeFactor;for(fe.l of this.layers)fe.sx=fe.x*fe.res,fe.sz=fe.z*fe.res,fe.ix=Math.floor(fe.sx),fe.ix1=fe.ix+1,fe.iz=Math.floor(fe.sz),fe.iz1=fe.iz+1,fe.qx=fe.sx-fe.ix,fe.qz=fe.sz-fe.iz,fe.n0=this.dotGridGradient(fe.l[fe.ix][fe.iz],fe.ix,fe.iz,fe.sx,fe.sz),fe.n1=this.dotGridGradient(fe.l[fe.ix1][fe.iz],fe.ix1,fe.iz,fe.sx,fe.sz),fe.int0=this.smoothLerp(fe.n0,fe.n1,fe.qx),fe.n2=this.dotGridGradient(fe.l[fe.ix][fe.iz1],fe.ix,fe.iz1,fe.sx,fe.sz),fe.n3=this.dotGridGradient(fe.l[fe.ix1][fe.iz1],fe.ix1,fe.iz1,fe.sx,fe.sz),fe.int1=this.smoothLerp(fe.n2,fe.n3,fe.qx),fe.v+=this.smoothLerp(fe.int0,fe.int1,fe.qz)*fe.a,fe.a/=2,fe.res*=Xo;return fe.v+.5}dotGridGradient(e,t,i,a,r){return(a-t)*e.x+(r-i)*e.y}smootherLerp(e,t,i){return(t-e)*((i*(i*6-15)+10)*i*i*i)+e}smoothLerp(e,t,i){return e+(t-e)*(i*i*(3-2*i))}}const Qo=new Kl([0,0]);let Zo=[[[5.28,8.81],[4.07,4.7],[8.36,8.29],[.73,6.62]],[[4.81,3.69],[2.11,6.46],[8.58,2.78],[7.66,8.88]],[[2.04,2.85],[5.76,7.39],[6.07,2.44],[3.46,5.57]],[[3.91,7.36],[3.93,2.11],[7.27,9.11],[7.9,4.54]],[[4.81,7.08],[1.42,8.06],[1.36,4.91],[8.31,7.76]],[[4.77,4.89],[1.14,2.74],[7.4,2.45],[7.49,9.23]],[[1.64,8.36],[5.85,2.37],[6.85,7.86],[2.42,2.18]],[[7.25,6.91],[3.67,4.08],[7.77,2.79],[2.88,6.94]]],Jo=[[[.97,1.21],[4.37,1.4],[3.03,1.17],[.33,1.77]],[[1.91,1.11],[5.23,1.17],[5.35,1.08],[2.88,1.51]],[[4.78,1.12],[5.24,1.27],[.42,1.48],[1.46,1.51]],[[3.26,1.16],[1.42,1.3],[6.06,1.34],[.08,1.48]]],$o=[[1,3,0,0],[0,2,1,0],[2,3,1,2],[3,1,3,2],[2,0,3,0],[3,3,0,1]];const uh=[[[0,0,1,0],[0,3,0,0],[0,0,0,0],[0,0,2,0]],[[1,3,1,1],[1,3,1,0],[3,1,0,1],[0,1,1,1]],[[2,2,0,2],[1,2,2,2],[2,3,2,2],[2,2,2,2]],[[3,1,3,3],[0,3,3,3],[3,0,2,3],[1,3,3,3]]];let vh=[[[2,2,2,1],[2,0,2,2],[2,2,2,2],[0,2,2,2]],[[3,0,3,3],[3,3,3,0],[1,3,3,3],[3,3,3,3]],[[0,0,1,0],[1,0,0,0],[2,0,0,0],[0,0,0,0]],[[1,0,1,0],[0,1,3,1],[1,1,3,1],[1,1,1,1]]],mh=.46,gh=.58,ph=.7,_h=.46,bh=.58,wh=.7,yh=4;const Cs=[];for(let s=0;s<lh;s++){let e=[];for(let t=0;t<Zo.length;t++)for(let i=0;i<Jo.length;i++)for(let a=0;a<$o.length;a++)e.push({t:Zo[t],p:Jo[i],v:$o[a]});Cs.push(e)}const er=Cs[0].length,tr=new fh(4,4),ir=new yn("slowroads",er*3,er),sr=new yn("slowroads",31,yh),Sh=new ts("slowroads",101),Se={get:{i:0,a:[],c:0,t:0},vs:[0,0,0,0]};class Dh{constructor(){F(this,"map");F(this,"onHeightmapLayersChangedBound",this.onHeightmapLayersChanged.bind(this));Qo.addListener(this.onHeightmapLayersChangedBound)}onHeightmapLayersChanged(e){this.map&&this.map.setLayers(e)}init(e,t){this.map=new nh({seed:e,...t}),this.map.setLayers(Qo.value),this.typeMap=new yd({seed:e,scale:1,resolution:11,depth:4,upscale:2,offset:.45})}getDensityAt(e,t){return 1-Math.max(Math.min(1,this.map.getXZ(e,t)),0)}getShadowDensityAt(e,t){return Se.d=1-Math.max(Math.min(1,this.map.getXZ(e,t)),0),Se.d>.05?Math.min(1,Se.d*1.5+.3):0}getTypeAt(e,t){return Math.max(Math.min(1,Math.round(this.typeMap.getXZ(e,t))),0)}getTreesAt(e,t){return Se.get.d=this.getDensityAt(e,t),Se.dd=(Se.get.d-.001)*4,Se.ddd=Se.dd%1,Se.dd*=.8,Se.dd=Math.floor(Se.dd),Sh.next()<Se.ddd&&Se.dd++,Se.get.c=Se.dd,Se.get.c<=0?(Se.get.c=0,Se.get):(je.detail<2&&Se.get.c>2?Se.get.c=2:Se.get.c>3&&(Se.get.c=3),Se.get.i=ir.next(),Se.get.y=this.getTypeAt(e,t),Se.get.a=Cs[Se.get.y][Se.get.i],Se.get.y==0?(Se.pn=tr.get(e/1e3,t/1e3),Se.vn=0,Se.pn>mh&&(Se.pn<gh?Se.vn=1:Se.pn<ph?Se.vn=2:Se.vn=3),Se.get.v=uh[Se.vn][sr.next()]):(Se.pn=tr.get(e/2e3,t/2e3),Se.get.c<2&&je.detail>0&&(Se.get.c=2),Se.vn=0,Se.pn>_h&&(Se.pn<bh?Se.vn=1:Se.pn<wh?Se.vn=2:Se.vn=3),Se.get.v=vh[Se.vn][sr.next()]),Se.get.t=0,Se.get)}getArrangementIndex(e,t){return 0}getArrangement(e,t=0){return Cs[t][e]}getTreesForDensity(e,t=0){return e<.2?[]:Cs[t][ir.next()]}addExtraTree(e,t,i,a,r,o,n){return-1}removeExtraTree(e,t,i){}}new Dh;new ts("slowroads",119,Math.PI*2);new ts("slowroads",97,.4,-.8);new hd;const Pi=new fs;Pi.rotation.order="XZY";const Ji=class Ji extends cn{constructor(){super(...arguments);F(this,"matrixNeedsUpdate",!1)}init(t){this.maxCount=gs,this.mesh=new Ya(Ji.protoGeo.clone(),bi,gs),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("groundNormal",new _i(new Float32Array(gs*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Kt),this.mesh.geometry.setAttribute("shadow",new _i(new Float32Array(gs*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Kt),this.mesh.geometry.setAttribute("roadProx",new _i(new Float32Array(gs*1),1)),this.instanceRoadProx=this.mesh.geometry.attributes.roadProx,this.instanceRoadProx.setUsage(Kt),this.mesh.instanceMatrix.setUsage(Kt),this.mesh.receiveShadow=!0,t.add(this.mesh),this.reset(),this.postInit()}addGrass(t,i,a,r,o,n,l,d,h,u,v){this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=a),v>this.retireIndex&&(this.retireIndex=v),Pi.position.set(t-this.ox,i,a-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=o,this.instanceNormal.array[this.curIndex*3+2]=n,this.instanceShadow.array[this.curIndex]=h,this.instanceRoadProx.array[this.curIndex]=u,Pi.rotation.y=l,Pi.rotation.z=-Math.asin(r),Pi.rotation.x=Math.asin(n),Pi.scale.set(d,d,d),Pi.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,Pi.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,a-this.oz)}update(){super.update(),this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceRoadProx.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix())}static makeProtoGeo(){let t=new Ka,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0,0,0,.5,0,1,.5,0,1,-.5,0,0,-.5]);t.setAttribute("position",new es(i,3));let a=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]);t.setAttribute("normal",new es(a,3));let r=new Float32Array([.01,0,.01,.99,.24,.99,.24,0,.01,0,.01,.99,.24,.99,.24,0]);t.setAttribute("uv",new es(r,2));let o=[0,1,2,0,2,3,4,5,6,4,6,7];return t.setIndex(o),t.scale(Ia,Ia,Ia),t.computeBoundingSphere=()=>{},t.boundingSphere=new Ql,t}destroy(){Ji.protoGeo&&Ji.protoGeo.dispose(),this.mesh.geometry.dispose()}};F(Ji,"protoGeo",Ji.makeProtoGeo());let za=Ji;class Lh extends hn{addGrass(e,t,i,a,r,o,n,l,d,h,u){this.curInstance.addGrass(e,t,i,a,r,o,n,l,d,h,u),this.checkCycleInstances()}}new Lh(za,3,"grass");const Ch="data:model/obj;base64,IyBCbGVuZGVyIDMuNi4yCiMgd3d3LmJsZW5kZXIub3JnCm8gQ3ViZQp2IDAuMDAwMDAwIC0wLjI1OTQ1MiAtMC4wMDQwNjcKdiAtMC41MDY4ODcgMS4wNzIzOTIgLTAuNzE5MTk1CnYgMC41MDkzMDMgMS4yMTM2NTYgMC43MTU5ODYKdiAwLjAwMDAwMCAtMC4yMzE4ODggLTAuMDA0MDY4CnYgLTAuNjg5MjEyIDEuMDY4NjAxIDAuNTc1ODA0CnYgMC42ODkyMTIgMS4wNjg2MDAgLTAuNTgzOTM5CnYgMC40ODU3MDggMS4wMzYzNDQgMC40MDA5MDIKdiAtMC4wNDY2MTkgMC44OTM1ODMgLTAuNjMxODEzCnYgMC4wNzgwMjAgLTAuMjg5ODA3IC0wLjEwMzM5Nwp2IC0wLjUzNjYzOCAwLjg4MzQ0OSAwLjI1MTQwNwp2IDAuMDUwMTA0IDAuODc2MDc5IC0wLjYyODgwNgp2IC0wLjEzMjYxNCAtMC4yMjQ3NjkgLTAuMDIxODc5CnYgLTAuNjc5MDg2IDAuOTI3NDgwIDAuMjg0ODUzCnYgMC42Njc2MTYgMS4wNTI2NDEgMC4yODU3NjcKdiAwLjA0NDc4MyAtMC4zNzk2MTQgMC4wNTkyODkKdm4gLTAuODE2MSAtMC4wMDAzIDAuNTc3OQp2biAwLjY0MzggLTAuMDAwMCAwLjc2NTIKdm4gMC44ODk4IC0wLjEwNDYgLTAuNDQ0Mgp2biAwLjgyMTMgMC4xNjQ4IDAuNTQ2MQp2biAwLjAxNDQgLTAuMTYyMyAwLjk4NjYKdnQgMC4wMzIzOTggMC44NzA2NjkKdnQgMC4wMDAxMTQgMC4wMDE1NTYKdnQgMC4yMTc3NjUgMC4xMjkyODUKdnQgMC4wNjg5NjQgMC43MjQwNjkKdnQgMC4xODA2NDQgMC4yNzQ4NTgKdnQgMC4yNTEzNjQgMS4wMDI3MDEKcyAwCmYgMi8xLzEgMS8yLzEgMy8zLzEKZiA1LzEvMiA0LzIvMiA2LzMvMgpmIDgvNC8zIDcvNS8zIDkvNi8zCmYgMTEvNC80IDEwLzUvNCAxMi82LzQKZiAxNC80LzUgMTMvNS81IDE1LzYvNQo=",ds=new fs;ds.rotation.order="XZY";const kh=new Yn;let Ih=0;const ci=class ci extends cn{constructor(){super();F(this,"matrixNeedsUpdate",!1);F(this,"parent");F(this,"hasInit",!1);this.id=Ih++,ci.protoGeo===void 0&&ci.makeProtoGeo()}init(t){this.parent=t,this.hasInit&&(this.maxCount=ps,this.mesh=new Ya(ci.protoGeo.clone(),Zt,ps),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("variant",new _i(new Float32Array(ps),1)),this.instanceVariant=this.mesh.geometry.attributes.variant,this.instanceVariant.setUsage(Kt),this.mesh.geometry.setAttribute("groundNormal",new _i(new Float32Array(ps*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Kt),this.mesh.geometry.setAttribute("shadow",new _i(new Float32Array(ps*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Kt),this.mesh.instanceMatrix.setUsage(Kt),t.add(this.mesh),this.reset(),this.postInit())}addBush(t,i,a,r,o,n,l,d,h,u,v=0){this.hasInit||(this.hasInit=!0,this.init(this.parent)),this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=a),u>this.retireIndex&&(this.retireIndex=u),ds.position.set(t-this.ox,i,a-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=o,this.instanceNormal.array[this.curIndex*3+2]=n,this.instanceShadow.array[this.curIndex]=h,this.instanceVariant.array[this.curIndex]=v,ds.rotation.y=l,ds.scale.set(d,d,d),ds.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,ds.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,a-this.oz)}update(){this.hasInit&&(this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix()),super.update())}static makeProtoGeo(){ci.protoGeo===void 0&&(ci.protoGeo=null,kh.load(Ch,t=>{let i=t.children[0].geometry;i.computeBoundingSphere(),ci.protoGeo=i}))}destroy(){ci.protoGeo&&ci.protoGeo.dispose(),this.mesh&&this.mesh.geometry.dispose()}};F(ci,"protoGeo");let Zs=ci;class Mh extends hn{constructor(){super(...arguments);F(this,"bushesAwaiting",[]);F(this,"addBush",this.addBushLoading)}addBushLoading(...t){if(this.bushesAwaiting.push(t),Zs.protoGeo){this.addBush=this.addBushLive;for(let i of this.bushesAwaiting)this.addBush(...i);delete this.bushesAwaiting}}addBushLive(t,i,a,r,o,n,l,d,h,u,v){this.curInstance.addBush(t,i,a,r,o,n,l,d,h,u,v),this.checkCycleInstances()}}new Mh(Zs,3,"bush");new ts(Ve.seed,251);new ts;const ar={Left:0,Right:1,LeftDouble:2,RightDouble:3,Uphill15:4,Uphill20:5,Downhill15:6,Downhill20:7,ChevronLeft:8,ChevronRight:9},Yt=1/6,It=1/2,Gs=.7,li=.7/2,Ma=-.2,ni=1.8,Mt=.04,Is=class Is{constructor(){F(this,"mesh");this.geo=Is.protoGeo.clone(),this.uvs=this.geo.attributes.uv.array,this.mesh=new Zl(this.geo,oo),this.curVariant=null}static makeProtoGeo(){let e=[-li,ni+Gs,Mt,li,ni+Gs,Mt,-li,ni,Mt,li,ni,Mt,li,ni+Gs,Mt,-li,ni+Gs,Mt,li,ni,Mt,-li,ni,Mt,Mt,ni+li,Mt-.01,-Mt,ni+li,Mt-.01,0,ni+li,-Mt,Mt,Ma,Mt-.01,-Mt,Ma,Mt-.01,0,Ma,-Mt],t=[Yt,It*2,Yt*2,It*2,Yt,It,Yt*2,It,0,It*2,Yt,It*2,0,It,Yt,It,.06,.48,.08,.48,.1,.48,.06,0,.08,0,.1,0],i=[0,2,1,1,2,3,4,6,5,5,6,7,8,9,11,11,9,12,9,10,12,12,10,13,10,8,13,13,8,11],a=new Ka;return a.setAttribute("position",new es(e,3)),a.setAttribute("uv",new es(t,2)),a.attributes.uv.setUsage(Kt),a.setIndex(i),a}setVariant(e){if(e==this.curVariant)return;let t,i;e%2==0?i=1:i=0,t=1+Math.floor(e/2),this.uvs[0]=Yt*t,this.uvs[1]=It*(i+1),this.uvs[2]=Yt*(t+1),this.uvs[3]=It*(i+1),this.uvs[4]=Yt*t,this.uvs[5]=It*i,this.uvs[6]=Yt*(t+1),this.uvs[7]=It*i,e==ar.ChevronLeft||e==ar.ChevronRight?(this.uvs[8]=0,this.uvs[9]=It,this.uvs[10]=Yt,this.uvs[11]=It,this.uvs[12]=0,this.uvs[13]=0,this.uvs[14]=Yt,this.uvs[15]=0):(this.uvs[8]=0,this.uvs[9]=It*2,this.uvs[10]=Yt,this.uvs[11]=It*2,this.uvs[12]=0,this.uvs[13]=It,this.uvs[14]=Yt,this.uvs[15]=It),this.curVariant=e,this.geo.attributes.uv.needsUpdate=!0}};F(Is,"protoGeo",Is.makeProtoGeo());let or=Is;new ts;new ts("wall",31,.2,.1);new gi;new As(0);const An=new Vd,Eh=""+new URL("../assets/noentry.71ff3d6f.webp",import.meta.url).href;class Ah extends fs{constructor(){super();F(this,"d");F(this,"opacity",0);hi.addListener("isCinecam",()=>{})}init(){this.matrixAutoUpdate=!1,this.mesh=new Zl(new Kn(2.4,2.4,1,1),new Es({map:Bt(Eh),transparent:!0,opacity:0})),this.mesh.material.needsCameraPosition=!0,this.mesh.position.y=1.3,this.add(this.mesh),this.mesh.matrixAutoUpdate=!1,this.mesh.updateMatrix()}update(){this.position.copy(Ee.head.p),this.rotation.y=-Ee.head.a+Math.PI/2,this.updateMatrix()}updateVisibility(){this.visible&&(this.d=this.position.distanceToSquared(H.position),this.d<1e4?this.d<2500?(this.mesh.material.opacity=1,this.opacity=1):(this.mesh.material.opacity=Math.max(0,1-(Math.sqrt(this.d)-50)/50),this.opacity=this.mesh.material.opacity):this.mesh.material.opacity!=this.opacity&&(this.mesh.material.opacity=0,this.opacity=0))}}const Bs=new Ah,cs=new Sd({fps:!1,hwa:!1});function Tn(){return(navigator.userAgent.indexOf("Opera")||navigator.userAgent.indexOf("OPR"))!=-1?"Opera":navigator.userAgent.indexOf("Edg")!=-1?"Edge":navigator.userAgent.indexOf("Chrome")!=-1?"Chrome":navigator.userAgent.indexOf("Safari")!=-1?"Safari":navigator.userAgent.indexOf("Firefox")!=-1?"Firefox":navigator.userAgent.indexOf("MSIE")!=-1||document.documentMode?"IE":"Unknown"}const rr=[fd,ud,vd];class Th{constructor(){F(this,"canvas");F(this,"dom");F(this,"renderScene");F(this,"renderer");F(this,"debug",!1);F(this,"scene");F(this,"curSettings",{});F(this,"subs",[]);F(this,"stats");F(this,"hasInit",!1);F(this,"confirmHWA",!1);F(this,"updatePixelRatio",()=>{je.useNativeRenderScale?(this.renderer.setPixelRatio(window.devicePixelRatio),Di.add("Setting device pixel ratio "+window.devicePixelRatio)):(this.renderer.setPixelRatio(Mo[je.renderScale]),Di.add("Setting device pixel ratio "+Mo[je.renderScale]))});F(this,"updateMaxFramerate",()=>{je.maxFramerate>0&&(this.targetFrameTime=1e3/Xn[je.maxFramerate])});F(this,"pausedInterval",null);F(this,"onTickerStateBound",this.onTickerState.bind(this));F(this,"onWorldSettingsChangedBound",this.onWorldSettingsChanged.bind(this));F(this,"frameCounter",0);F(this,"targetFrameTime",1e3/60);F(this,"updateBound",this.rawUpdate.bind(this));F(this,"update",()=>{});F(this,"maxPhysDT",.05);F(this,"minPhysDT",.001);F(this,"physDT",0);F(this,"debugUpdateTimer",.1);F(this,"debugFrameTimer",1);F(this,"debugFrame",0);F(this,"lastTimeCheck",Date.now());F(this,"lastVehicleIndexCheck",0);F(this,"driveTimer",0);F(this,"driveStartIndex",0);F(this,"onSceneInit");F(this,"profileGeneration",0);Math.TAU=Math.PI*2,Math.HALFPI=Math.PI/2,Math.D2R=Math.PI/180,Math.R2D=180/Math.PI,Math.getHeading=(e,t)=>{}}onMount(e,t,i){var a,r;this.canvas=e,this.dom=t,this.uiDom=i,this.renderScene=new Qn,this.renderScene.add(Dd),this.cameraController=new Fd(t),this.camera=Ae,this.renderScene.add(this.cameraController.container),this.vehicleManager=new qd,this.renderScene.add(H),this.stats=new Wd,this.stats.dom.style.left="282px",this.stats.dom.style.zIndex="9999",document.body.appendChild(this.stats.dom),de.addListener("showDebug",o=>{this.stats&&(this.stats.dom.style.display=o?"block":"none")}),de.addListener("roadWidth",o=>{var n;if(this.initLoad(),js(bs)){this.setScene(Ve.scene);return}(n=this.scene)==null||n.onRoadWidthChanged(),this.vehicleManager.reset()},!0),de.addListener("fullscreen",o=>{o?t.requestFullscreen&&t.requestFullscreen():document.fullscreenElement&&document.exitFullscreen()},!0),de.set("fullscreen",!1),this.renderer=new Zn({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1,logarithmicDepthBuffer:!1}),this.renderer.setClearColor(4473924),this.toneMapped=!0,this.renderer.toneMapping=Jn,this.renderer.shadowMap.enabled=!0,je.addListener("renderScale",this.updatePixelRatio),je.addListener("useNativeRenderScale",this.updatePixelRatio),je.addListener("viewDistance",this.onGraphicsSettingsChanged.bind(this),!0),je.addListener("detail",this.onGraphicsSettingsChanged.bind(this),!0),je.addListener("maxFramerate",this.updateMaxFramerate),$e.init(),$e.addListener(this.updateBound),Le.init(t,e,i),pe.initialise(),pe.addListener(mi.NextScene,()=>{var o;(o=this.scene)==null||o.nextStyle()}),pe.addListener(mi.PrevScene,()=>{var o;(o=this.scene)==null||o.prevStyle()}),pe.addListener(mi.ToggleUI,()=>{de.set("hideUI",!de.hideUI)}),pe.addListener(mi.Pause,()=>{$e.toggle()}),pe.addListener(mi.IncSpeedControl,()=>Ja()),pe.addListener(mi.DecSpeedControl,()=>$a()),pe.addListener(mi.ToggleSpeedControlMode,()=>{Ye.set("speedControlMode",(Ye.speedControlMode+1)%2)}),pe.addListener(mi.AutodriveMode,()=>{de.set("autodriveMode",(de.autodriveMode+1)%3)}),$e.addStateListener(this.onTickerStateBound),xo.onMount(),xo.registerAction(this.onBeforeUnload.bind(this)),fi.addListener(o=>{o<1?Le.lockKeys("load"):(Le.unlockKeys("load"),this.vehicleManager.onSceneReady(),this.prevRender=performance.now(),this.update=this.updateLive,this.render=this.renderLive,bs.set(!1))}),Ei.onInitialiseFinished=()=>{this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera),!ti&&!Ke.hasSeenHWAWarning&&(this.confirmHWA=!0,this.confirmHWATime=performance.now(),this.confirmHWACount=5),Ke.hasSeenSettings||this.initFPSCheck(),Ei.addJob(()=>$e.initSample(),0,"Ticket.initSample")},Ve.addListener("any",this.onWorldSettingsChangedBound),Ss(Ve.startNode),Bs.init(),this.renderScene.add(Bs),setInterval(this.onMinutePassed.bind(this),6e4),this.hasInit=!0,Ts.set(!0),Di.add("HW: Browser is "+Tn()),Di.add("HW: Screen res is "+((a=window.screen)==null?void 0:a.width)+" x "+((r=window.screen)==null?void 0:r.height))}initComp(){this.initLoad(),this.setScene(Ld.Driftmas)}initFPSCheck(){clearTimeout(this.fpsTimeout),this.fpsTimeout=setTimeout(()=>{$e.paused||$e.blurred||Ke.hasSeenSettings||this.fps*$e.speedFactor<40&&cs.set("fps",!0)},1e4)}onTickerState(e){clearInterval(this.pausedInterval),e&&(this.pausedInterval=setInterval(()=>{pe.update(.01)},10)),this.fpsTimeout&&(clearTimeout(this.fpsTimeout),this.initFPSCheck())}onWorldSettingsChanged(e){this.hasInit&&this.onCheckJourney(),this.initLoad(),bs.set(!0),this.curSettings.scene!=e.scene?this.setScene(Ve.scene):this.curSettings.roadStyle!=e.roadStyle||this.curSettings.seed!=e.seed?this.setScene(Ve.scene):this.curSettings.startNode!=e.startNode&&this.setScene(Ve.scene),this.curSettings={...e}}onGraphicsSettingsChanged(){var e;if(this.initLoad(),js(bs)){this.setScene(Ve.scene);return}(e=this.scene)==null||e.onGraphicsSettingsChanged()}initLoad(){this.update=this.updateLoad,this.render=this.renderLoad,Ei.reset(),clearTimeout(this.fpsTimeout)}setScene(e){if(e>=rr.length){console.error("Attempting to load unknown scene ",e);return}let t=rr[e];this.scene&&(this.scene.destroy(),Cd(this.scene.container),this.renderScene.remove(this.scene.container),delete this.scene),this.scene=new t(this.renderer,this.renderScene),this.renderScene.add(this.scene.container),this.scene.initialise(this.onMidlineReady.bind(this),this.onSceneReady.bind(this)),this.vehicleManager.onSceneLoading(),Ss(Ve.startNode)}render(){}renderLive(){if(je.maxFramerate>0){if(this.renderDT=performance.now()-this.prevRender,this.frameCounter+this.renderDT<this.targetFrameTime)return;this.frameCounter=this.frameCounter+this.renderDT-this.targetFrameTime,this.frameCounter%=this.targetFrameTime}this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera)}renderLoad(){}rawUpdate(e){this.update($e.smoothDT),de.showDebug&&this.stats.update()}updateLoad(e){try{Ei.update(e*1e3),this.scene.updateLoad(e)}catch(t){this.onCrash("SCENE LOAD",t)}}updateScene(e){this.scene.update(e)}onCrash(e,t){this.update=()=>{},$e.destroy(),this.vehicleManager.onCrash(),console.error(e),console.error(t),console.log(Di.get()),An.set({type:e,msg:t.message,log:Di.get()})}updateLive(e,t){if(this.confirmHWA){let i=performance.now()-this.confirmHWATime;i>100?(this.confirmHWACount++,i>250&&this.confirmHWACount++):(this.confirmHWACount--,i<30&&this.confirmHWACount--),this.confirmHWACount<0?(this.confirmHWA=!1,Ke.set("hasSeenHWAWarning",!0)):this.confirmHWACount>10&&(this.confirmHWA=!1,Ke.set("hasSeenHWAWarning",!0),cs.set("hwa",!0),$e.lock()),this.confirmHWATime=performance.now()}pe.update(e);try{this.vehicleManager.update(e,t)}catch(i){this.onCrash("VEHICLE UPDATE",i);return}try{this.cameraController.update(e)}catch(i){this.onCrash("CAMERA UPDATE",i);return}try{this.updateScene(e)}catch(i){this.onCrash("SCENE UPDATE",i);return}if(this.render(),this.debugFrameTimer-=e,this.debugFrameTimer<0&&(this.fps=this.renderer.info.render.frame-this.debugFrame,this.vehicleManager.fps=this.fps,Xa.set(this.renderer.info.render.frame-this.debugFrame),this.debugFrame=this.renderer.info.render.frame,this.debugFrameTimer+=1),this.debugUpdateTimer-=e,this.debugUpdateTimer<0){Jl.set(this.renderer.info.render.calls),$l.set(Math.floor(this.renderer.info.render.triangles)),en.set(this.renderer.info.memory.geometries),$n.set(this.renderer.info.memory.textures),Ta.set(Ei.priority.length),Qa.set(Ee.vehicleNode),tn.set(Ee.tail),sn.set(Ee.head),an.set(H.position.x.toFixed(1)+", "+H.position.y.toFixed(1)+", "+H.position.z.toFixed(1));let i=H.position.x/To,a=Math.floor(i),r=Math.floor((i-a)*Po),o=H.position.z/To,n=Math.floor(o),l=Math.floor((o-n)*Po);on.set(a+", "+n),rn.set(r+", "+l),Za.set(Ei.queue.length),Ta.set(Ei.priority.length),this.debugUpdateTimer=.1}try{Ei.update(e*1e3)}catch(i){this.onCrash("SCENE LOAD",i)}this.postUpdate()}postUpdate(){Le.resetState(),Ee.vehicleNodeDidChange&&this.onVehicleNodeChanged(),(!H.onRoad||H.isRogue)&&Bs.updateVisibility(),Ee.vehicleNodeDidChange=!1}onMinutePassed(){let e=Math.min(61e4,Date.now()-this.lastTimeCheck);H.speed>0&&(Gt.value?We.set("autodriveTime",We.autodriveTime+e):We.set("manualTime",We.manualTime+e),We.set("totalTime",We.autodriveTime+We.manualTime),this.driveTimer+=e),this.lastTimeCheck=Date.now()}onVehicleNodeChanged(){Gt.value?We.set("autodriveDist",We.autodriveDist+(Ee.vehicleNode.i-this.lastVehicleIndexCheck)*10):We.set("manualDist",We.manualDist+(Ee.vehicleNode.i-this.lastVehicleIndexCheck)*10),We.set("totalDist",We.manualDist+We.autodriveDist),this.onCheckJourney(),Ss(Ee.vehicleNode.i),Bs.update(),this.lastVehicleIndexCheck=Ee.vehicleNode.i}onCheckJourney(){let e=this.driveTimer,t=(this.lastVehicleIndexCheck-this.driveStartIndex)*10;e>We.longestDrive&&We.set("longestDrive",e),t>We.furthestDrive&&We.set("furthestDrive",t)}onBeforeUnload(){this.onCheckJourney()}onMidlineReady(){return Di.add("Midline ready"),!0}onSceneReady(){return this.vehicleManager.init(),this.cameraController.init(),this.update=this.updateLive,localStorage.removeItem("loading-flag"),this.profileGeneration!==xi.value&&(this.updatePixelRatio(),this.updateMaxFramerate(),this.profileGeneration=xi.value),this.driveStartTime=Date.now(),this.driveStartIndex=Ve.startNode,this.driveTimer=0,this.lastVehicleIndexCheck=Ve.startNode,!0}setSize(e,t){this.cameraController.setSize(e,t),this.renderer.setSize(e,t),Le.setSize(e,t),this.render()}onDestroy(){for(;this.renderScene.children.length;)this.renderScene.remove(this.renderScene.children[this.renderScene.children.length-1]);for(this.renderer&&(this.renderer.dispose(),this.renderer.forceContextLoss());this.subs.length;)this.subs.pop()();$e.destroy(),Le.destroy()}}function Ph(s,e,t){const i=s.slice();return i[3]=e[t],i[5]=t,i}function Nh(s,e,t){const i=s.slice();return i[6]=e[t],i}function xh(s){let e=s[3].version+"",t;return{c(){t=$(e)},l(i){t=ee(i,e)},m(i,a){P(i,t,a)},d(i){i&&g(t)}}}function Rh(s){let e,t=s[3].version+"",i;return{c(){e=_("a"),i=$(t),this.h()},l(a){e=b(a,"A",{class:!0,href:!0});var r=C(e);i=ee(r,t),r.forEach(g),this.h()},h(){f(e,"class","changelog-version-number-link svelte-bsztam"),f(e,"href",s[3].permalink)},m(a,r){P(a,e,r),c(e,i)},d(a){a&&g(e)}}}function Uh(s){let e,t,i="-",a,r,o,n;return{c(){e=_("div"),t=_("span"),t.textContent=i,a=k(),r=_("span"),o=$(s[6]),n=k(),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);t=b(d,"SPAN",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-zrnetw"&&(t.textContent=i),a=I(d),r=b(d,"SPAN",{});var h=C(r);o=ee(h,s[6]),h.forEach(g),n=I(d),d.forEach(g),this.h()},h(){f(t,"class","list-dot svelte-bsztam"),f(e,"class","changelog-list-item svelte-bsztam")},m(l,d){P(l,e,d),c(e,t),c(e,a),c(e,r),c(r,o),c(e,n)},p:me,d(l){l&&g(e)}}}function Oh(s){let e,t,i,a,r,o=s[3].date+"",n,l,d,h;function u(y,D){return y[3].permalink&&!Pa?Rh:xh}let p=u(s)(s),m=Oe(s[3].changes),w=[];for(let y=0;y<m.length;y+=1)w[y]=Uh(Nh(s,m,y));return{c(){e=_("div"),t=_("div"),i=_("div"),p.c(),a=k(),r=_("div"),n=$(o),l=k(),d=_("div");for(let y=0;y<w.length;y+=1)w[y].c();h=k(),this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);t=b(D,"DIV",{class:!0});var L=C(t);i=b(L,"DIV",{class:!0});var T=C(i);p.l(T),T.forEach(g),a=I(L),r=b(L,"DIV",{class:!0});var A=C(r);n=ee(A,o),A.forEach(g),L.forEach(g),l=I(D),d=b(D,"DIV",{class:!0});var E=C(d);for(let x=0;x<w.length;x+=1)w[x].l(E);E.forEach(g),h=I(D),D.forEach(g),this.h()},h(){f(i,"class","changelog-version-number svelte-bsztam"),R(i,"changelog-version-new",Ri&&s[5]==0),f(r,"class","changelog-date svelte-bsztam"),f(t,"class","changelog-title svelte-bsztam"),f(d,"class","changelog-list svelte-bsztam"),f(e,"class","changelog "+(Ri&&s[5]==0?"new-version":"")+" svelte-bsztam")},m(y,D){P(y,e,D),c(e,t),c(t,i),p.m(i,null),c(t,a),c(t,r),c(r,n),c(e,l),c(e,d);for(let L=0;L<w.length;L+=1)w[L]&&w[L].m(d,null);c(e,h)},p:me,d(y){y&&g(e),p.d(),yt(w,y)}}}function lr(s){let e,t,i;return{c(){e=_("div"),this.h()},l(a){e=b(a,"DIV",{class:!0}),C(e).forEach(g),this.h()},h(){f(e,"class","splash-changelog-close svelte-bsztam")},m(a,r){P(a,e,r),t||(i=q(e,"mousedown",s[1]),t=!0)},p:me,d(a){a&&g(e),t=!1,i()}}}function Vh(s){let e,t,i,a,r="Close",o,n,l,d,h=Oe(eo),u=[];for(let p=0;p<h.length;p+=1)u[p]=Oh(Ph(s,h,p));let v=s[0]&&lr(s);return{c(){e=_("div"),t=_("div");for(let p=0;p<u.length;p+=1)u[p].c();i=k(),a=_("div"),a.textContent=r,o=k(),v&&v.c(),n=De(),this.h()},l(p){e=b(p,"DIV",{id:!0,style:!0,class:!0});var m=C(e);t=b(m,"DIV",{class:!0});var w=C(t);for(let y=0;y<u.length;y+=1)u[y].l(w);w.forEach(g),i=I(m),a=b(m,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-1la5l1i"&&(a.textContent=r),m.forEach(g),o=I(p),v&&v.l(p),n=De(),this.h()},h(){f(t,"class","changelog-scrollable svelte-bsztam"),f(a,"class","changelog-close svelte-bsztam"),f(e,"id","splash-changelog"),re(e,"transform","translateX("+(s[0]?0:100)+"%)"),f(e,"class","svelte-bsztam")},m(p,m){P(p,e,m),c(e,t);for(let w=0;w<u.length;w+=1)u[w]&&u[w].m(t,null);c(e,i),c(e,a),P(p,o,m),v&&v.m(p,m),P(p,n,m),l||(d=q(a,"click",s[1]),l=!0)},p(p,[m]){m&1&&re(e,"transform","translateX("+(p[0]?0:100)+"%)"),p[0]?v?v.p(p,m):(v=lr(p),v.c(),v.m(n.parentNode,n)):v&&(v.d(1),v=null)},i:me,o:me,d(p){p&&(g(e),g(o),g(n)),yt(u,p),v&&v.d(p),l=!1,d()}}}function Hh(s,e,t){let{showChangelog:i=!1}=e,{onShowChangelog:a=()=>{}}=e;function r(){t(0,i=!1),a(!1)}return s.$$set=o=>{"showChangelog"in o&&t(0,i=o.showChangelog),"onShowChangelog"in o&&t(2,a=o.onShowChangelog)},[i,r,a]}class Pn extends Qe{constructor(e){super(),Ze(this,e,Hh,Vh,Xe,{showChangelog:0,onShowChangelog:2})}}function zh(s){let e;return{c(){e=$("-")},l(t){e=ee(t,"-")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function Fh(s){let e,t="+";return{c(){e=_("span"),e.textContent=t,this.h()},l(i){e=b(i,"SPAN",{style:!0,"data-svelte-h":!0}),W(e)!=="svelte-1y249x7"&&(e.textContent=t),this.h()},h(){re(e,"transform","rotate(45deg)")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function nr(s){let e,t;return{c(){e=_("div"),t=new Ga(!1),this.h()},l(i){e=b(i,"DIV",{class:!0});var a=C(e);t=Ba(a,!1),a.forEach(g),this.h()},h(){t.a=null,f(e,"class","faq-a svelte-1ka7nal")},m(i,a){P(i,e,a),t.m(s[1],e)},p(i,a){a&2&&t.p(i[1])},d(i){i&&g(e)}}}function Gh(s){let e,t,i,a,r,o,n;function l(v,p){return v[2]?Fh:zh}let d=l(s),h=d(s),u=!s[2]&&nr(s);return{c(){e=_("div"),t=_("div"),i=$(s[0]),a=_("div"),h.c(),r=k(),u&&u.c(),this.h()},l(v){e=b(v,"DIV",{class:!0});var p=C(e);t=b(p,"DIV",{class:!0});var m=C(t);i=ee(m,s[0]),a=b(m,"DIV",{class:!0});var w=C(a);h.l(w),w.forEach(g),m.forEach(g),r=I(p),u&&u.l(p),p.forEach(g),this.h()},h(){f(a,"class","faq-expand svelte-1ka7nal"),f(t,"class","faq-q svelte-1ka7nal"),f(e,"class","faq-qa svelte-1ka7nal")},m(v,p){P(v,e,p),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r),u&&u.m(e,null),o||(n=q(t,"mousedown",s[3]),o=!0)},p(v,[p]){p&1&&_e(i,v[0]),d!==(d=l(v))&&(h.d(1),h=d(v),h&&(h.c(),h.m(a,null))),v[2]?u&&(u.d(1),u=null):u?u.p(v,p):(u=nr(v),u.c(),u.m(e,null))},i:me,o:me,d(v){v&&g(e),h.d(),u&&u.d(),o=!1,n()}}}function Bh(s,e,t){let{q:i="Question?"}=e,{a="Answer"}=e,r=!0;const o=()=>t(2,r=!r);return s.$$set=n=>{"q"in n&&t(0,i=n.q),"a"in n&&t(1,a=n.a)},[i,a,r,o]}class qh extends Qe{constructor(e){super(),Ze(this,e,Bh,Gh,Xe,{q:0,a:1})}}const Wh=[{q:"Why do I get such a poor performance?",a:"Make sure you have hardware acceleration enabled in your browser, and in your OS settings if necessary. If you're on a laptop, check power settings to make sure your browser performance isn't being throttled."},{q:"Will the web version remain available and receive updates?",a:"Yes! The Steam version will have extra features and higher-quality assets, but the web version will remain freely available and continue to get the same core updates."},{q:"Can I transfer my progress from the web version to the Steam version?",a:"Not currently, but I'm hoping to work out a convenient way to do this in future."},{q:"Is there an offline version of the web game that I can play without an internet connection?",a:"Yes, it's called Slow Roads: Web Edition and is available on itch.io for a small price. Find it on the <a style='color: #418fa4' href='https://topographinteractive.itch.io/slow-roads'>Slow Roads itch.io page</a>"},{q:"What's the background on the game's development?",a:"I wanted a simple, relaxing driving game to play while listening to podcasts or music, but the existing options were too serious and ended too soon. At the time I had been working on a vehicle physics engine in a separate project, and at some point became interested in the idea of procedurally-generated environments. I realised I could combine the two, and within a week I had a basic version of Slow Roads working."},{q:"Is AI used for any development?",a:"No, I'm strongly opposed to generative AI and will never use it - not for code, not for assets, not for generating anything about the game. Even ignoring all the negatives surrounding LLMs, this is largely a passion project for me, and makes no sense to automate any part of it; there would be no joy in that. I take pride in developing this with diligence and care."},{q:"Who's the developer?",a:"Hi, I'm Anslo, a creative generalist developer interested in graphics programming, procedural generation, and 3D design. Slow Roads began as one of my hobby projects, and I'm developing it solo. You can find some details on my other projects at anslo.dev. The Slow Roads property is owned by my independent, solo-owned company, Topograph Interactive Ltd, for the purpose of publishing via Steam."},{q:"How and why is the web version free, and without ads?",a:"Slow Roads is a game about escapism and peace, letting you take a break from the stress of the modern world, and intrusive ads don't belong in this context. In general I think web advertising has spiralled into something of a capitalist hellscape which makes everyone's experience online worse, all in the name of greed. It's unfortunate that so many talented creators depend on these broken systems to earn revenue for their work, and I think there's a lot of room for reform in online advertising. I want to use this small platform to remind people that there is a better way - it can be a choice, and there can be a simpler, more human-centric approach. If you'd like to support me, aside from wishlisting/purchasing the Steam version you can also pay an optional price for the Web Edition on itch.io"},{q:"Have you thought about adding a competitive or rally mode?",a:"Yes, I've run multiple community rally events over the past few winters - check out driftmas.slowroads.io. I may bring more competitive modes in future, especially to the Steam version."},{q:"Why can I drive through trees, or glitch into the sky by going backwards?",a:"The game engine only really works on the assumption that you stay on the road and follow it in the correct direction. Making that assumption allows for critical performance savings for rendering, environment generation, and physics calculations. I decided it would be no fun to force-reset people for driving offroad, though; sometimes glitches are the best part of a game."},{q:"Why are all the cars electric?",a:"They're a lot more peaceful and simple to drive, which suits the context of the game. That said, combustion engines are a highly-requested feature, so are available as an option in the Steam version."},{q:"Can you add a radio or music player, or connect to Spotify etc.?",a:"The Steam version has a player for local files and radio streams, and I can likely support radio streams in the web version eventually too - but I can't estimate when. Integrations with services like Spotify are tricky, but may be possible in the future."},{q:"I have a great idea for a feature, how can I tell you?",a:"It's probably already on the list - I have a lot of things I want to work on already, so it's unlikely I'll be adding new things to the list now, sorry. If you think it's something I truly haven't thought of, you can mention it in the Discord and I'm sure someone will let you know."},{q:"Can I contribute to the development of the game?",a:"This is still mostly a hobby project for me, so I'm not looking for contributors at this stage. In the future I might be looking for certain specialists, so make sure you follow on social media for updates there."},{q:"Can I have permission to host the game on my own site, make an app of the game with a web-view, or otherwise distribute the game myself?",a:"No, sorry. Unfortunately many are abusing the BY-NC-ND license and I now prefer people not to rehost the game in any context. However, if you would like to purchase a commercial license, please email hello@topograph.io"},{q:"Will you make it open-source?",a:"There are no plans at this stage to open-source the game, but I may look into supporting mods for the Steam version in future."},{q:"Which tech/language was used to make Slow Roads?",a:"The whole thing is written in plain JavaScript, using Three.js as a rendering library and SvelteKit as an SPA framework. It all runs client-side, in a WebGL canvas. The core engine is custom-written to be optimised for efficient environment generation, realistic road generation, and minimal physics computation. As for why - I think the browser is underrated as a platform for interactive 3D apps, and I wanted to make a point of that with Slow Roads. Plus JS dev is super accessible and flexible, and that suits my style."},{q:"How does the environment generation algorithm work?",a:"It uses a modified noise generator, similar to Perlin Noise, and then traces a road in 10m increments by testing gradients and choosing the best direction to go at each step. That decision is weighted by a lot of factors, like curvature, gradient, progress, water avoidance, self-intersection avoidance, and so on. There's a lot more complexity to it, but that's the gist - one day I'll get around to writing some proper devlogs!"},{q:"I miss the old slow roads - is there a way to still play it?",a:"Yes, it's still live at old.slowroads.io"},{q:"I miss a specific previous version - is there a way to still play it?",a:"Yes, click the version number in the lower-right of the main splash page to open the changelog, then click the version number for the version you wish to play. It will link to the specific version on slowroads-io.pages.dev. You may receive a warning from your browser about navigating to this page, but it is safe to do so."},{q:"Will there ever be an SR3?",a:"Right now I don't plan to make any significant changes to the underlying engine, so updates for the foreseeable future will simple be expansions of version 2."}];function jh(s,e,t){const i=s.slice();return i[19]=e[t],i}function dr(s,e,t){const i=s.slice();return i[22]=e[t],i}function cr(s){let e,t="Failed to initialise - please ensure your system supports WebGL2";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),W(e)!=="svelte-jv3955"&&(e.textContent=t),this.h()},h(){f(e,"id","splash-error"),f(e,"class","svelte-1ea8uiu")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Yh(s){let e,t,i,a,r,o,n,l,d,h,u="See full details",v,p,m=Oe(s[3]),w=[];for(let y=0;y<m.length;y+=1)w[y]=hr(dr(s,m,y));return{c(){e=_("div"),t=$("New version - "),i=$(Jt),a=k(),r=_("hr"),o=k();for(let y=0;y<w.length;y+=1)w[y].c();n=k(),l=_("hr"),d=k(),h=_("div"),h.textContent=u,this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);t=ee(D,"New version - "),i=ee(D,Jt),a=I(D),r=b(D,"HR",{class:!0}),o=I(D);for(let L=0;L<w.length;L+=1)w[L].l(D);n=I(D),l=b(D,"HR",{class:!0}),d=I(D),h=b(D,"DIV",{class:!0,"data-svelte-h":!0}),W(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(g),this.h()},h(){f(r,"class","svelte-1ea8uiu"),f(l,"class","svelte-1ea8uiu"),f(h,"class","splash-version-see-more svelte-1ea8uiu"),f(e,"class","splash-new-version svelte-1ea8uiu")},m(y,D){P(y,e,D),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o);for(let L=0;L<w.length;L+=1)w[L]&&w[L].m(e,null);c(e,n),c(e,l),c(e,d),c(e,h),v||(p=q(h,"click",s[10]),v=!0)},p(y,D){if(D&8){m=Oe(y[3]);let L;for(L=0;L<m.length;L+=1){const T=dr(y,m,L);w[L]?w[L].p(T,D):(w[L]=hr(T),w[L].c(),w[L].m(e,n))}for(;L<w.length;L+=1)w[L].d(1);w.length=m.length}},d(y){y&&g(e),yt(w,y),v=!1,p()}}}function hr(s){let e,t=s[22]+"",i;return{c(){e=_("div"),i=$(t),this.h()},l(a){e=b(a,"DIV",{class:!0});var r=C(e);i=ee(r,t),r.forEach(g),this.h()},h(){f(e,"class","splash-version-change svelte-1ea8uiu")},m(a,r){P(a,e,r),c(e,i)},p(a,r){r&8&&t!==(t=a[22]+"")&&_e(i,t)},d(a){a&&g(e)}}}function fr(s){let e,t='<div style="opacity: 1; padding-bottom: 0.5rem;"><div class="splash-steam-promo-title svelte-1ea8uiu">Driftmas 2026 is live!</div> <div class="splash-steam-promo-bullet svelte-1ea8uiu" style="margin-top: 1rem">- 5km <span style="color: var(--sr-white); font-weight: 400;">winter rally</span> event!</div> <div class="splash-steam-promo-bullet svelte-1ea8uiu">- New <span style="color: var(--sr-white); font-weight: 400;">Alps location!</span></div> <div class="splash-steam-promo-bullet svelte-1ea8uiu">- New <span style="color: var(--sr-white); font-weight: 400;">vehicle</span> for drifting!</div> <br/> <br/> <a class="splash-steam-promo-bullet dmlink svelte-1ea8uiu" style="text-align: center; margin: 1rem; padding: 1rem 1.5rem; border-radius: 2rem; " href="https://driftmas.slowroads.io">Play at <span style="color: var(--sr-white); font-weight: 400;">driftmas.slowroads.io!</span></a> <br/> <br/> <br/></div> <a class="splash-steam-promo-visit svelte-1ea8uiu" target="_blank" rel="noopener noreferrer" href="https://driftmas.slowroads.io/" alt=""><div class="splash-steam-bundle-bottom svelte-1ea8uiu"><img class="splash-bundle-thumb svelte-1ea8uiu" src="/dm26.jpg"/></div></a>';return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-38guf9"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-steam-promo svelte-1ea8uiu")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Kh(s){let e,t;return e=new Pn({props:{showChangelog:s[2],onShowChangelog:s[11]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&4&&(r.showChangelog=i[2]),a&4&&(r.onShowChangelog=i[11]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Xh(s){let e,t='<span style="font-size: 1.2rem; color: var(--sr-primary)">Prefer the old version?</span> <br/> <span style="font-size: 0.9rem">Find it at <a class="splash-smallprint-link svelte-1ea8uiu" href="https://old.slowroads.io">old.slowroads.io</a></span>',i,a;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(r){e=b(r,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-fgyrc"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-old svelte-1ea8uiu")},m(r,o){P(r,e,o),i||(a=q(e,"mouseover",s[12]),i=!0)},p:me,d(r){r&&g(e),i=!1,a()}}}function Qh(s){let e,t,i=`<img src="./img/icon_discord_white.svg" alt="" class="splash-main-button-icon svelte-1ea8uiu"/> <br/>
                    Join the Discord`,a,r,o='<span style="font-size: 1.5rem">About</span> <br/> <span style="font-size: 2rem">▾</span>',n,l,d,h,u,v,p,m,w=Ua&&Zh();return{c(){e=_("div"),t=_("a"),t.innerHTML=i,a=k(),r=_("a"),r.innerHTML=o,n=k(),l=_("a"),w&&w.c(),d=k(),h=_("img"),v=k(),p=_("br"),m=$(`\r
                    Now on Steam`),this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);t=b(D,"A",{target:!0,rel:!0,href:!0,alt:!0,class:!0,"data-svelte-h":!0}),W(t)!=="svelte-n3njxv"&&(t.innerHTML=i),a=I(D),r=b(D,"A",{href:!0,class:!0,style:!0,"data-svelte-h":!0}),W(r)!=="svelte-16do8f5"&&(r.innerHTML=o),n=I(D),l=b(D,"A",{target:!0,rel:!0,href:!0,alt:!0,class:!0});var L=C(l);w&&w.l(L),d=I(L),h=b(L,"IMG",{src:!0,alt:!0,class:!0}),v=I(L),p=b(L,"BR",{}),m=ee(L,`\r
                    Now on Steam`),L.forEach(g),D.forEach(g),this.h()},h(){f(t,"target","_blank"),f(t,"rel","noopener noreferrer"),f(t,"href","https://discord.gg/TNf9bBrZmR"),f(t,"alt",""),f(t,"class","splash-main-button svelte-1ea8uiu"),f(r,"href","#about"),f(r,"class","splash-main-button svelte-1ea8uiu"),re(r,"padding-top","2rem"),Tt(h.src,u="./img/icon_steam_white.svg")||f(h,"src",u),f(h,"alt",""),f(h,"class","splash-main-button-icon svelte-1ea8uiu"),f(l,"target","_blank"),f(l,"rel","noopener noreferrer"),f(l,"href","https://store.steampowered.com/app/3431300/Slow_Roads/"),f(l,"alt",""),f(l,"class","splash-main-button svelte-1ea8uiu"),R(l,"splash-main-button-highlight",Ua),f(e,"class","splash-main-buttons svelte-1ea8uiu")},m(y,D){P(y,e,D),c(e,t),c(e,a),c(e,r),c(e,n),c(e,l),w&&w.m(l,null),c(l,d),c(l,h),c(l,v),c(l,p),c(l,m)},d(y){y&&g(e),w&&w.d()}}}function Zh(s){let e,t="-20% Winter Sale!";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1wwau9x"&&(e.textContent=t),this.h()},h(){f(e,"class","splash-main-steam-notice svelte-1ea8uiu")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Jh(s){let e,t;return e=new qh({props:{q:s[19].q,a:s[19].a}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function ur(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(a){e=b(a,"DIV",{id:!0,class:!0}),C(e).forEach(g),t=I(a),i=b(a,"DIV",{id:!0,style:!0,class:!0});var r=C(i);r.forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-1ea8uiu"),R(e,"splash-bg-overlay-corner",s[7]),f(i,"id","splash-bg"),re(i,"background-image","url("+s[6]+")"),f(i,"class","svelte-1ea8uiu")},m(a,r){P(a,e,r),P(a,t,r),P(a,i,r)},p:me,d(a){a&&(g(e),g(t),g(i))}}}function $h(s){let e,t,i,a,r,o,n,l,d="endless driving zen",h,u,v=s[5]?"continue":"begin",p,m,w,y,D,L,T,A,E,x,j="CC BY-NC-ND 4.0 International License",K,U,Z,Q,O,B,V=`from <a class="splash-smallprint-link svelte-1ea8uiu" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2026 	
                <span style="margin: 0 0.5rem;">·</span> <a class="splash-smallprint-link svelte-1ea8uiu" href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a> <span style="margin: 0 0.5rem;">·</span> <a class="splash-smallprint-link svelte-1ea8uiu" href="https://topograph.io/slowroads" target="_blank" rel="noopener noreferrer">press kit</a>`,z,M,N,G,se='<div class="splash-body-wrapper svelte-1ea8uiu" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-1ea8uiu"></div> <div class="splash-blurb-corner-tr svelte-1ea8uiu"></div> <div class="splash-blurb svelte-1ea8uiu"><strong>Slow Roads</strong> is a casual driving game designed for long, cathartic journeys on quiet, scenic roads. Simply chase the horizon through endless, procedurally-generated landscapes, with no ads, distractions, or goals. Set the weather to suit your mood, throw on some music, and <strong>just drive.</strong></div> <div class="splash-blurb-corner-bl svelte-1ea8uiu"></div> <div class="splash-blurb-corner-br svelte-1ea8uiu"></div></div>',ne,le,be=`<div class="splash-body-wrapper svelte-1ea8uiu" style="color: var(--sr-secondary)"><div class="splash-body-header svelte-1ea8uiu" style="color: #6dcff6; text-shadow: 0 0 1rem #6dcff688">Available now on Steam
                        <a class="splash-visit-steam svelte-1ea8uiu" target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/"><img src="./img/icon_steam_white.svg" class="splash-body-steam-icon svelte-1ea8uiu" alt=""/>
                            Visit store page</a></div> <video src="./img/letterbox-general.mp4" class="steam-banner svelte-1ea8uiu" autoplay="" muted="" loop=""></video> <div class="splash-body-text svelte-1ea8uiu">For those who want a little more than the web version, Slow Roads is now available in an expanded edition on Steam - there you&#39;ll find dozens of new features and improved quality, with all the elements that have been most highly-requested over the years. The web version will remain freely available, and will continue to get small updates, but will stay as a more minimal representation of the game. Sales on Steam will help to fund ongoing development and keep the web version free and ad-free for all. Read on to find out more.</div> <div class="splash-body-subheader svelte-1ea8uiu" style="color: #6dcff6; position: relative">Steam-exclusive features:
                        <a class="splash-try-demo svelte-1ea8uiu" target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/"><img src="./img/icon_steam_white.svg" class="splash-body-steam-icon svelte-1ea8uiu" alt=""/>
                            Try the demo</a></div> <div class="splash-body-bullets svelte-1ea8uiu"><div class="splash-body-bullet svelte-1ea8uiu">More locations, starting with the new California Coast</div> <div class="splash-body-bullet svelte-1ea8uiu">More road styles, including off-road trails and multi-lane highways</div> <div class="splash-body-bullet svelte-1ea8uiu">More vehicles, starting with a sports car and rally hatchback</div> <video src="./img/letterbox-vehicles.mp4" autoplay="" muted="" loop="" class="steam-banner svelte-1ea8uiu"></video> <div class="splash-body-bullet svelte-1ea8uiu">Combustion engines and manual transmission for all vehicles</div> <div class="splash-body-bullet svelte-1ea8uiu">Vehicle tuning</div> <div class="splash-body-bullet svelte-1ea8uiu">Vehicle customisation</div> <video src="./img/letterbox-customisation.mp4" autoplay="" muted="" loop="" class="steam-banner svelte-1ea8uiu"></video> <div class="splash-body-bullet svelte-1ea8uiu">A music interface for playing local tracks or public radio streams</div> <div class="splash-body-bullet svelte-1ea8uiu">Improved graphics options and detail</div> <div class="splash-body-bullet svelte-1ea8uiu">Configurable traffic modes</div> <video src="./img/letterbox-cockpit.mp4" autoplay="" muted="" loop="" class="steam-banner svelte-1ea8uiu"></video> <div class="splash-body-bullet svelte-1ea8uiu">Achievements and profile stats</div> <div class="splash-body-bullet svelte-1ea8uiu">High definition assets</div> <div class="splash-body-bullet svelte-1ea8uiu">...and more to be added in future updates</div></div> <div class="splash-body-text svelte-1ea8uiu">The Steam version is now live! Please consider purchasing if you&#39;d like to support the project and enjoy the bonus features. I&#39;ll be continuing with content updates for both versions into the future - the main focus for the coming months will be adding weather effects and a new location to the Steam version. Join the Discord for the latest news and updates.</div> <a class="splash-visit-store svelte-1ea8uiu" target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/">Visit the store page for full details</a> <div class="splash-body-subheader svelte-1ea8uiu" style="color: #6dcff6;">Targets for upcoming updates</div> <div class="splash-body-bullets svelte-1ea8uiu"><div class="splash-body-bullet svelte-1ea8uiu">Force feedback support for controllers</div> <div class="splash-body-bullet svelte-1ea8uiu">Rain and dynamic weather effects</div> <div class="splash-body-bullet svelte-1ea8uiu">Day-night cycle and time sync features</div> <div class="splash-body-bullet svelte-1ea8uiu">New locations, e.g. a mountainous Alps location (see WIP below)</div> <div class="splash-body-bullet svelte-1ea8uiu">A world config tool giving control over procedural generation parameters</div> <div class="splash-body-bullet svelte-1ea8uiu">...and more</div></div> <img src="./img/about_dev_04.jpg" class="steam-banner svelte-1ea8uiu"/> <div class="splash-body-text svelte-1ea8uiu">If this sounds good to you, please support the project&#39;s future development by <a class="splash-body-link svelte-1ea8uiu" href="https://store.steampowered.com/app/3431300/Slow_Roads/" target="_blank" rel="noopener noreferrer">purchasing Slow Roads on Steam!</a></div> <div class="splash-body-header svelte-1ea8uiu" style="text-align: left; position: relative; color: #6dcff6; margin-top: 2rem; text-shadow: 0 0 1rem #6dcff688">Slow Roads: Web Edition
                        <a class="splash-visit-steam svelte-1ea8uiu" style="top:-0.5rem;" target="_blank" rel="noopener noreferrer" href="https://topographinteractive.itch.io/slow-roads"><img src="./img/icon_itch_white.svg" class="splash-body-steam-icon svelte-1ea8uiu" style="width: 1.5rem; margin-left: 0.5rem;" alt=""/>
                            Purchase here</a></div> <div class="splash-body-text svelte-1ea8uiu">If you only want to play the web version offline without the extra expense, you can find the downloadable Slow Roads: Web Edition available for a small price on the <a class="splash-body-link svelte-1ea8uiu" href="https://topographinteractive.itch.io/slow-roads" target="_blank" rel="noopener noreferrer">Slow Roads page on itch.io</a>. This version won&#39;t receive the Steam-exclusive features, but does include the high-resolution textures unavailable on the web. Available for Windows, Linux, and MacOS.
                        <br/> <br/>
                        Note that if you want to transfer your progress and settings from slowroads.io to the Web Edition, you can download your save file from the Profile settings and upload that in the app.</div></div>`,we,he,X='<div class="splash-body-wrapper svelte-1ea8uiu"><div class="splash-body-header svelte-1ea8uiu">Background</div> <div class="splash-body-text svelte-1ea8uiu">Hey, I&#39;m <a class="splash-body-link svelte-1ea8uiu" href="https://anslo.dev">Anslo</a>, a creative generalist interested in 3D graphics and procedural generation. Slow Roads began as my hobby project to generate endless scenic landscapes, packaged as a chill driving game. I made it partly as an experiment in procedural generation, partly to show how capable browsers can be with 3D, and partly to scratch a very specific itch to mindlessly drive forever, as a kind of active meditation.</div> <div class="splash-body-text svelte-1ea8uiu">I started the project in July 2021, released a rough version 1.0 in October 2022, rewrote the whole engine over the next two years, and am now busy developing all sorts of new features. The original goal has always been to support dozens of different locations, I expect to keep working on the game until I fulfil that. But, ultimately, my hope is that those in need of a simple escape will find it here.</div> <div class="splash-body-text svelte-1ea8uiu">You can read a few more details on the <a href="https://topograph.io/slowroads" target="_blank" rel="noopener noreferrer" class="splash-body-link svelte-1ea8uiu">press kit page here</a></div></div>',oe,ce,ae='<div class="splash-body-wrapper svelte-1ea8uiu"><div class="splash-body-header svelte-1ea8uiu">Development Roadmap</div> <div class="splash-body-text svelte-1ea8uiu">Slow Roads is a living project under continuous development. Here&#39;s a look at where the focus will be for the next little while. As a solo developer, it&#39;s impossible to estimate when or whether these features will be finished, but know that I&#39;m now working on the game full-time. I post regular updates to the #dev-log channel in the <a class="splash-body-link svelte-1ea8uiu" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Discord server</a>, so check there for the latest.</div> <div class="splash-body-subheader svelte-1ea8uiu">Near-term goals:</div> <div class="splash-body-bullets svelte-1ea8uiu"><div class="splash-body-bullet svelte-1ea8uiu">Post-release support and updates for the Steam version</div> <div class="splash-body-bullet svelte-1ea8uiu">Rain and dynamic weather (Steam feature)</div> <div class="splash-body-bullet svelte-1ea8uiu">Time-of-day cycle controls (Steam feature)</div> <div class="splash-body-bullet svelte-1ea8uiu">Web version 2.5 upgrades, e.g. new UI and improved graphics (will not include Steam-exclusive features)</div> <div class="splash-body-bullet svelte-1ea8uiu">Driftmas 2026</div></div> <div class="splash-body-subheader svelte-1ea8uiu">Future goals:</div> <div class="splash-body-bullets svelte-1ea8uiu"><div class="splash-body-bullet svelte-1ea8uiu">New locations, including mountains, tunnels, forests, and more</div> <div class="splash-body-bullet svelte-1ea8uiu">Improved environmental detail with wildlife, structures, etc.</div> <div class="splash-body-bullet svelte-1ea8uiu">Development of new vehicles</div> <div class="splash-body-bullet svelte-1ea8uiu">Regular community events</div> <div class="splash-body-bullet svelte-1ea8uiu">Gradual development of both the Steam and Web version in parallel</div></div> <div class="splash-body-text svelte-1ea8uiu"><a class="splash-body-link svelte-1ea8uiu" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the Discord</a> or <a class="splash-body-link svelte-1ea8uiu" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">follow slowroads.io on Bluesky</a> to keep updated and share feedback!</div></div>',ie,J,ge,Ce,Be="FAQ",He,ct,ze,ht=`<div class="splash-body-wrapper svelte-1ea8uiu"><div class="splash-body-header svelte-1ea8uiu">Contact</div> <div class="splash-body-text svelte-1ea8uiu" style="text-align:center; user-select: default;">Email
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white); user-select: all;">hello@slowroads.io</span> <br/> <br/>
                        Discord
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-1ea8uiu" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the server here</a></span> <br/> <br/>
                        Bluesky
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-1ea8uiu" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">Follow slowroads.io here</a></span></div></div>`,ut,Ot,qt=`<div class="splash-body-wrapper svelte-1ea8uiu"><div class="splash-body-header svelte-1ea8uiu">Attributions</div> <div class="splash-body-text svelte-1ea8uiu" style="text-align: center">Rendering library - <a class="splash-body-link svelte-1ea8uiu" href="https://threejs.org/">three.js</a> <br/>
                        Brand design - <a class="splash-body-link svelte-1ea8uiu" href="https://benj-design.com">benj-design.com</a> <br/>
                        Off-world textures - <a class="splash-body-link svelte-1ea8uiu" href="https://mars.nasa.gov/mars2020/multimedia/raw-images/">Nasa Perseverance</a> <br/>
                        Brake audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/WavJunction.com/sounds/456764/">WavJunction.com on freesound.org</a> <br/>
                        Ambient audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/InspectorJ/sounds/401543/">InspectorJ on freesound.org</a> <br/>
                        Tyre audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/fractanimal/sounds/614627/">fractanimal on freesound.org</a> <br/>
                        Gravel audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/seth-m/sounds/341069/">seth-m on freesound.org</a> <br/>
                        Boost audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/YleArkisto/sounds/342892/">YleArkisto on freesound.org</a> <br/>
                        Suspension audio - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/ingudios/sounds/119468/">ingudios on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/jakobthiesen/sounds/174836/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/jakobthiesen/sounds/174837/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/SubwaySandwitch420/sounds/538947/">SubwaySandwitch420 on freesound.org</a> <br/>
                        Barrier scrape sound - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/eyenorth/sounds/464846/">eyenorth on freesound.org</a> <br/>
                        Misc sound effects - <a class="splash-body-link svelte-1ea8uiu" href="https://freesound.org/people/HECKFRICKER/sounds/625312/">HECKFRICKER on freesound.org</a> <br/></div></div>`,ye,qe,Vt='<div class="splash-body-wrapper svelte-1ea8uiu"><div class="splash-body-header svelte-1ea8uiu" style="font-size: 1rem">Thank you for playing</div></div>',Nt,ui,Ht,ai,wi,ot=s[1]&&cr(),_t=!ti&&Ri&&Yh(s),bt=!s[4]&&s[7]&&fr(),pt=!ti&&Kh(s),zt=Ro&&Xh(s),Wt=!ti&&Qh(),yi=Oe(Wh),nt=[];for(let dt=0;dt<yi.length;dt+=1)nt[dt]=Jh(jh(s,yi,dt));let it=!s[5]&&ur(s);return{c(){e=_("div"),t=_("div"),i=_("div"),a=_("div"),r=_("img"),n=k(),l=_("div"),l.textContent=d,h=k(),u=_("div"),p=$(v),m=k(),ot&&ot.c(),w=k(),y=_("div"),D=_("span"),L=$(Jt),T=k(),A=_("br"),E=$(`\r
                This work is licensed under a `),x=_("a"),x.textContent=j,K=k(),_t&&_t.c(),U=k(),bt&&bt.c(),Z=k(),pt&&pt.c(),Q=k(),zt&&zt.c(),O=k(),B=_("div"),B.innerHTML=V,z=k(),Wt&&Wt.c(),M=k(),N=_("div"),G=_("div"),G.innerHTML=se,ne=k(),le=_("div"),le.innerHTML=be,we=k(),he=_("div"),he.innerHTML=X,oe=k(),ce=_("div"),ce.innerHTML=ae,ie=k(),J=_("div"),ge=_("div"),Ce=_("div"),Ce.textContent=Be,He=k();for(let dt=0;dt<nt.length;dt+=1)nt[dt].c();ct=k(),ze=_("div"),ze.innerHTML=ht,ut=k(),Ot=_("div"),Ot.innerHTML=qt,ye=k(),qe=_("div"),qe.innerHTML=Vt,Nt=k(),it&&it.c(),this.h()},l(dt){e=b(dt,"DIV",{id:!0,class:!0});var Je=C(e);t=b(Je,"DIV",{id:!0,class:!0});var Dt=C(t);i=b(Dt,"DIV",{id:!0,class:!0});var vt=C(i);a=b(vt,"DIV",{id:!0,class:!0});var Lt=C(a);r=b(Lt,"IMG",{class:!0,src:!0,alt:!0}),n=I(Lt),l=b(Lt,"DIV",{class:!0,"data-svelte-h":!0}),W(l)!=="svelte-1fl8x43"&&(l.textContent=d),h=I(Lt),u=b(Lt,"DIV",{id:!0,class:!0});var $t=C(u);p=ee($t,v),$t.forEach(g),m=I(Lt),ot&&ot.l(Lt),Lt.forEach(g),w=I(vt),y=b(vt,"DIV",{class:!0});var oi=C(y);D=b(oi,"SPAN",{class:!0});var ri=C(D);L=ee(ri,Jt),ri.forEach(g),T=I(oi),A=b(oi,"BR",{}),E=ee(oi,`\r
                This work is licensed under a `),x=b(oi,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),W(x)!=="svelte-u8p6bq"&&(x.textContent=j),oi.forEach(g),K=I(vt),_t&&_t.l(vt),U=I(vt),bt&&bt.l(vt),Z=I(vt),pt&&pt.l(vt),Q=I(vt),zt&&zt.l(vt),O=I(vt),B=b(vt,"DIV",{class:!0,"data-svelte-h":!0}),W(B)!=="svelte-1os97po"&&(B.innerHTML=V),z=I(vt),Wt&&Wt.l(vt),vt.forEach(g),M=I(Dt),N=b(Dt,"DIV",{id:!0,class:!0});var ft=C(N);G=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(G)!=="svelte-pdwk63"&&(G.innerHTML=se),ne=I(ft),le=b(ft,"DIV",{class:!0,"data-svelte-h":!0}),W(le)!=="svelte-1sgbrm"&&(le.innerHTML=be),we=I(ft),he=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(he)!=="svelte-vhfs9x"&&(he.innerHTML=X),oe=I(ft),ce=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(ce)!=="svelte-1c5onoy"&&(ce.innerHTML=ae),ie=I(ft),J=b(ft,"DIV",{class:!0,style:!0});var ki=C(J);ge=b(ki,"DIV",{class:!0});var jt=C(ge);Ce=b(jt,"DIV",{class:!0,"data-svelte-h":!0}),W(Ce)!=="svelte-1oguvct"&&(Ce.textContent=Be),He=I(jt);for(let Xt=0;Xt<nt.length;Xt+=1)nt[Xt].l(jt);jt.forEach(g),ki.forEach(g),ct=I(ft),ze=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(ze)!=="svelte-164ar8c"&&(ze.innerHTML=ht),ut=I(ft),Ot=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(Ot)!=="svelte-1krubna"&&(Ot.innerHTML=qt),ye=I(ft),qe=b(ft,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(qe)!=="svelte-omq68c"&&(qe.innerHTML=Vt),ft.forEach(g),Nt=I(Dt),it&&it.l(Dt),Dt.forEach(g),Je.forEach(g),this.h()},h(){f(r,"class","splash-logo svelte-1ea8uiu"),Tt(r.src,o="./img/logo-stacked-white.svg")||f(r,"src",o),f(r,"alt",""),f(l,"class","splash-subtitle svelte-1ea8uiu"),f(u,"id","splash-begin"),f(u,"class","svelte-1ea8uiu"),f(a,"id","splash-title"),f(a,"class","svelte-1ea8uiu"),f(D,"class","splash-smallprint-link svelte-1ea8uiu"),f(x,"rel","license noopener noreferrer"),f(x,"class","splash-smallprint-link svelte-1ea8uiu"),f(x,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(x,"target","_blank"),f(y,"class","splash-smallprint splash-lr svelte-1ea8uiu"),f(B,"class","splash-smallprint splash-ll svelte-1ea8uiu"),f(i,"id","splash-main"),f(i,"class","svelte-1ea8uiu"),f(G,"class","splash-body-section svelte-1ea8uiu"),re(G,"background","var(--sr-black)"),f(le,"class","splash-body-section splash-steam-bg svelte-1ea8uiu"),f(he,"class","splash-body-section svelte-1ea8uiu"),re(he,"background","none"),f(ce,"class","splash-body-section svelte-1ea8uiu"),re(ce,"background","var(--sr-black)"),f(Ce,"class","splash-body-header svelte-1ea8uiu"),f(ge,"class","splash-body-wrapper svelte-1ea8uiu"),f(J,"class","splash-body-section svelte-1ea8uiu"),re(J,"background","none"),f(ze,"class","splash-body-section svelte-1ea8uiu"),re(ze,"background","var(--sr-black)"),f(Ot,"class","splash-body-section svelte-1ea8uiu"),re(Ot,"background","none"),f(qe,"class","splash-body-section svelte-1ea8uiu"),re(qe,"background","var(--sr-black)"),f(N,"id","about"),f(N,"class","svelte-1ea8uiu"),f(t,"id",ui=s[4]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-1ea8uiu"),f(e,"id","splash"),f(e,"class","svelte-1ea8uiu")},m(dt,Je){P(dt,e,Je),c(e,t),c(t,i),c(i,a),c(a,r),c(a,n),c(a,l),c(a,h),c(a,u),c(u,p),c(a,m),ot&&ot.m(a,null),c(i,w),c(i,y),c(y,D),c(D,L),c(y,T),c(y,A),c(y,E),c(y,x),c(i,K),_t&&_t.m(i,null),c(i,U),bt&&bt.m(i,null),c(i,Z),pt&&pt.m(i,null),c(i,Q),zt&&zt.m(i,null),c(i,O),c(i,B),c(i,z),Wt&&Wt.m(i,null),c(t,M),c(t,N),c(N,G),c(N,ne),c(N,le),c(N,we),c(N,he),c(N,oe),c(N,ce),c(N,ie),c(N,J),c(J,ge),c(ge,Ce),c(ge,He);for(let Dt=0;Dt<nt.length;Dt+=1)nt[Dt]&&nt[Dt].m(ge,null);c(N,ct),c(N,ze),c(N,ut),c(N,Ot),c(N,ye),c(N,qe),c(t,Nt),it&&it.m(t,null),Ht=!0,ai||(wi=[q(u,"touchstart",s[8],{passive:!0}),q(u,"click",function(){Fa(s[0])&&s[0].apply(this,arguments)}),q(D,"click",s[9])],ai=!0)},p(dt,[Je]){s=dt,(!Ht||Je&32)&&v!==(v=s[5]?"continue":"begin")&&_e(p,v),s[1]?ot||(ot=cr(),ot.c(),ot.m(a,null)):ot&&(ot.d(1),ot=null),!ti&&Ri&&_t.p(s,Je),!s[4]&&s[7]?bt||(bt=fr(),bt.c(),bt.m(i,Z)):bt&&(bt.d(1),bt=null),ti||pt.p(s,Je),Ro&&zt.p(s,Je),s[5]?it&&(it.d(1),it=null):it?it.p(s,Je):(it=ur(s),it.c(),it.m(t,null)),(!Ht||Je&16&&ui!==(ui=s[4]?"splash-dynamic":"splash-fixed"))&&f(t,"id",ui)},i(dt){if(!Ht){Y(pt);for(let Je=0;Je<yi.length;Je+=1)Y(nt[Je]);Ht=!0}},o(dt){te(pt),nt=nt.filter(Boolean);for(let Je=0;Je<nt.length;Je+=1)te(nt[Je]);Ht=!1},d(dt){dt&&g(e),ot&&ot.d(),_t&&_t.d(),bt&&bt.d(),pt&&pt.d(),zt&&zt.d(),Wt&&Wt.d(),yt(nt,dt),it&&it.d(),ai=!1,at(wi)}}}function ef(s,e,t){let i,a;ke(s,si,E=>t(4,i=E)),ke(s,Ts,E=>t(5,a=E));let{toggleSplash:r=()=>{}}=e,{webglError:o=!1}=e,n=!1,l=[],d=Ri&&Xs[2]==Jt[2];for(let E of eo)if(pn(E.version,Xs)>0)E.quickChanges&&(E.version[4]==0||d)&&l.push(...E.quickChanges);else break;l.length>12&&(l=l.slice(0,12));const h=["./img/about_zen_01.jpg","./img/about_road.jpg","./img/about_veh_05.jpg","./img/about_traffic.jpg","./img/about_dev_04.jpg"],u=["./img/winter_01.webp","./img/winter_05.webp","./img/winter_06.webp","./img/winter_09.webp","./img/winter_10.webp","./img/winter_13.webp","./img/winter_14.webp"];let v=Math.floor(Math.random()*h.length);h[v];let p=kd?0:Math.floor(Math.random()*u.length),m=u[p],w=Id;setInterval(()=>{v=(v+1)%h.length,h[v]},2e3);const y=()=>{de.set("touchscreen",!0)},D=()=>t(2,n=!n),L=()=>t(2,n=!n),T=E=>t(2,n=E),A=()=>{localStorage.setItem("hasSeenOld",!0)};return s.$$set=E=>{"toggleSplash"in E&&t(0,r=E.toggleSplash),"webglError"in E&&t(1,o=E.webglError)},[r,o,n,l,i,a,m,w,y,D,L,T,A]}class tf extends Qe{constructor(e){super(),Ze(this,e,ef,$h,Xe,{toggleSplash:0,webglError:1})}}function sf(s){let e,t,i,a,r,o,n,l,d,h,u,v,p,m,w,y="RESET",D,L;return{c(){e=_("div"),t=_("div"),i=k(),a=_("div"),r=k(),o=_("div"),n=k(),l=_("div"),d=_("div"),h=k(),u=_("div"),v=k(),p=_("div"),m=k(),w=_("div"),w.textContent=y,this.h()},l(T){e=b(T,"DIV",{class:!0});var A=C(e);t=b(A,"DIV",{class:!0,style:!0});var E=C(t);E.forEach(g),i=I(A),a=b(A,"DIV",{class:!0}),C(a).forEach(g),r=I(A),o=b(A,"DIV",{class:!0,style:!0}),C(o).forEach(g),A.forEach(g),n=I(T),l=b(T,"DIV",{class:!0});var x=C(l);d=b(x,"DIV",{class:!0,style:!0});var j=C(d);j.forEach(g),h=I(x),u=b(x,"DIV",{class:!0}),C(u).forEach(g),v=I(x),p=b(x,"DIV",{class:!0,style:!0}),C(p).forEach(g),x.forEach(g),m=I(T),w=b(T,"DIV",{class:!0,"data-svelte-h":!0}),W(w)!=="svelte-jv83gf"&&(w.textContent=y),this.h()},h(){f(t,"class","steer-slider-thumb svelte-1fln1t4"),re(t,"top",s[0]*100+"%"),R(t,"steer-dragging",s[4]),f(a,"class","steer-slider-track svelte-1fln1t4"),f(o,"class","steer-slider-zero svelte-1fln1t4"),re(o,"top",Et*100+"%"),f(e,"class","steer-slider left-steer svelte-1fln1t4"),f(d,"class","steer-slider-thumb svelte-1fln1t4"),re(d,"top",s[1]*100+"%"),R(d,"steer-dragging",s[5]),f(u,"class","steer-slider-track svelte-1fln1t4"),f(p,"class","steer-slider-zero svelte-1fln1t4"),re(p,"top",Et*100+"%"),f(l,"class","steer-slider right-steer svelte-1fln1t4"),f(w,"class","touch-reset svelte-1fln1t4")},m(T,A){P(T,e,A),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o),s[12](e),P(T,n,A),P(T,l,A),c(l,d),c(l,h),c(l,u),c(l,v),c(l,p),s[15](l),P(T,m,A),P(T,w,A),D||(L=[q(e,"mousedown",s[13]),q(e,"touchstart",s[14]),q(l,"mousedown",s[16]),q(l,"touchstart",s[17]),q(w,"click",s[18])],D=!0)},p(T,A){A[0]&1&&re(t,"top",T[0]*100+"%"),A[0]&16&&R(t,"steer-dragging",T[4]),A[0]&2&&re(d,"top",T[1]*100+"%"),A[0]&32&&R(d,"steer-dragging",T[5])},i:me,o:me,d(T){T&&(g(e),g(n),g(l),g(m),g(w)),s[12](null),s[15](null),D=!1,at(L)}}}const Et=.9;function vr(s=[],e){for(let t of s)if(t.target==e)return t;return null}function af(s,e,t){let{enabled:i=!0}=e,a=null,r=null,o=0,n=0,l=!1,d=!1,h=Et,u=Et,v,p,m=window.innerWidth<window.innerHeight;function w(){m=window.innerWidth<window.innerHeight}function y(V){vr(V.changedTouches,a)&&(t(4,l=!0),v=a.getBoundingClientRect(),A(V))}function D(V){vr(V.changedTouches,r)&&(t(5,d=!0),p=r.getBoundingClientRect(),A(V))}function L(V,z){}function T(V){t(4,l=!1),h>Et&&t(0,h=Et),t(5,d=!1),u>Et&&t(1,u=Et)}function A(V){if(i){for(let z of V.changedTouches)l&&z.target==a&&(m?t(0,h=Math.max(Math.min(1,(v.right-z.clientX)/v.width),0)):t(0,h=Math.max(Math.min(1,(z.clientY-v.top)/v.height),0))),d&&z.target==r&&(m?t(1,u=Math.max(Math.min(1,(p.right-z.clientX)/p.width),0)):t(1,u=Math.max(Math.min(1,(z.clientY-p.top)/p.height),0)));V.preventDefault(),V.stopImmediatePropagation()}}function E(V){for(let z of V.changedTouches)l&&z.target==a&&(t(4,l=!1),h>Et&&t(0,h=Et)),d&&z.target==r&&(t(5,d=!1),u>Et&&t(1,u=Et))}function x(V){l?t(0,h=Math.max(Math.min(1,(V.clientY-v.top)/v.height),0)):d&&t(1,u=Math.max(Math.min(1,(V.clientY-p.top)/p.height),0))}lt(()=>(window.addEventListener("mousemove",x),window.addEventListener("mouseup",T),window.addEventListener("touchmove",A,{passive:!1}),window.addEventListener("touchend",E),window.addEventListener("resize",w),Qs.set(!0),()=>{window.removeEventListener("mousemove",x),window.removeEventListener("mouseup",T),window.removeEventListener("touchmove",A),window.removeEventListener("touchend",E),window.removeEventListener("resize",w),Qs.set(!1)}));function j(V){St[V?"unshift":"push"](()=>{a=V,t(2,a)})}const K=V=>{},U=V=>{y(V)};function Z(V){St[V?"unshift":"push"](()=>{r=V,t(3,r)})}const Q=V=>{},O=V=>{D(V)},B=()=>{t(0,h=Et),t(1,u=Et),bn.update(V=>V+1)};return s.$$set=V=>{"enabled"in V&&t(9,i=V.enabled)},s.$$.update=()=>{s.$$.dirty[0]&3075&&(t(10,o=(Et-h)/Et),t(11,n=(Et-u)/Et),_n.set((o+n)/2),Oa.set(o-n))},[h,u,a,r,l,d,y,D,L,i,o,n,j,K,U,Z,Q,O,B]}class of extends Qe{constructor(e){super(),Ze(this,e,af,sf,Xe,{enabled:9},null,[-1,-1])}}function rf(s){let e,t,i,a,r,o,n,l,d,h,u,v='<div class="steer-thumb svelte-if0uoq"></div>',p,m,w="",y,D,L="RESET",T,A,E="BRAKE",x,j,K="BOOST",U,Z,Q="CAM",O,B;return{c(){e=_("div"),t=_("div"),i=_("div"),a=k(),r=_("div"),o=k(),n=_("div"),l=k(),d=_("div"),h=_("div"),u=_("div"),u.innerHTML=v,p=k(),m=_("div"),m.innerHTML=w,y=k(),D=_("div"),D.textContent=L,T=k(),A=_("div"),A.textContent=E,x=k(),j=_("div"),j.textContent=K,U=k(),Z=_("div"),Z.textContent=Q,this.h()},l(V){e=b(V,"DIV",{class:!0});var z=C(e);t=b(z,"DIV",{class:!0});var M=C(t);i=b(M,"DIV",{class:!0,style:!0});var N=C(i);N.forEach(g),a=I(M),r=b(M,"DIV",{class:!0}),C(r).forEach(g),o=I(M),n=b(M,"DIV",{class:!0,style:!0}),C(n).forEach(g),M.forEach(g),l=I(z),d=b(z,"DIV",{class:!0});var G=C(d);h=b(G,"DIV",{class:!0});var se=C(h);u=b(se,"DIV",{class:!0,"data-svelte-h":!0}),W(u)!=="svelte-htckc0"&&(u.innerHTML=v),p=I(se),m=b(se,"DIV",{class:!0,"data-svelte-h":!0}),W(m)!=="svelte-1npfju5"&&(m.innerHTML=w),se.forEach(g),G.forEach(g),y=I(z),D=b(z,"DIV",{class:!0,"data-svelte-h":!0}),W(D)!=="svelte-leux23"&&(D.textContent=L),T=I(z),A=b(z,"DIV",{class:!0,"data-svelte-h":!0}),W(A)!=="svelte-10pe3fz"&&(A.textContent=E),x=I(z),j=b(z,"DIV",{class:!0,"data-svelte-h":!0}),W(j)!=="svelte-6q7fx7"&&(j.textContent=K),U=I(z),Z=b(z,"DIV",{class:!0,"data-svelte-h":!0}),W(Z)!=="svelte-cjqwr0"&&(Z.textContent=Q),z.forEach(g),this.h()},h(){f(i,"class","slider-thumb svelte-if0uoq"),re(i,"top",s[0]*100+"%"),R(i,"slider-dragging",s[4]),f(r,"class","accel-slider-track svelte-if0uoq"),f(n,"class","accel-slider-zero svelte-if0uoq"),re(n,"top",di*100+"%"),f(t,"class","accel-slider svelte-if0uoq"),f(u,"class","steer-thumb-container svelte-if0uoq"),f(m,"class","steer-bar-zero svelte-if0uoq"),f(h,"class","steer-bar svelte-if0uoq"),f(d,"class","steer svelte-if0uoq"),f(D,"class","touch-btn touch-reset svelte-if0uoq"),f(A,"class","touch-btn touch-brake svelte-if0uoq"),f(j,"class","touch-btn touch-boost svelte-if0uoq"),f(Z,"class","touch-btn touch-cam svelte-if0uoq"),f(e,"class","touch-visible svelte-if0uoq"),R(e,"touch-hidden",s[5])},m(V,z){P(V,e,z),c(e,t),c(t,i),c(t,a),c(t,r),c(t,o),c(t,n),s[13](t),c(e,l),c(e,d),c(d,h),c(h,u),s[16](u),c(h,p),c(h,m),s[17](d),c(e,y),c(e,D),c(e,T),c(e,A),c(e,x),c(e,j),c(e,U),c(e,Z),O||(B=[q(t,"mousedown",s[14]),q(t,"touchstart",s[15]),q(d,"mousedown",s[18]),q(d,"touchstart",s[19]),q(D,"click",s[20]),q(A,"touchstart",s[21],{passive:!0}),q(A,"touchend",s[22],{passive:!0}),q(j,"touchstart",s[23],{passive:!0}),q(j,"touchend",s[24],{passive:!0}),q(Z,"click",s[25])],O=!0)},p(V,z){z[0]&1&&re(i,"top",V[0]*100+"%"),z[0]&16&&R(i,"slider-dragging",V[4]),z[0]&32&&R(e,"touch-hidden",V[5])},i:me,o:me,d(V){V&&g(e),s[13](null),s[16](null),s[17](null),O=!1,at(B)}}}const di=.9;function mr(s=[],e){for(let t of s)if(t.target==e)return t;return null}function lf(s,e,t){let{enabled:i=!0}=e;const a=Math.PI/4,r=Math.PI/2;let o=null,n=null,l=null,d=0,h=0,u=!1,v=!1,p=di,m,w,y=window.innerWidth<window.innerHeight;function D(){y=window.innerWidth<window.innerHeight}function L(X){U(),mr(X.changedTouches,o)&&(t(4,u=!0),m=o.getBoundingClientRect(),x(X))}function T(X){U(),mr(X.changedTouches,n)&&(v=!0,w=n.getBoundingClientRect(),x(X))}function A(X,oe){}function E(X){t(4,u=!1),p>di&&t(0,p=di),v=!1,Ai.sticky||(t(12,h=0),t(3,l.style.transform="rotate(-"+a+"rad)",l))}function x(X){if(i){for(let oe of X.changedTouches)if(u&&oe.target==o&&(y?t(0,p=Math.max(Math.min(1,(m.right-oe.clientX)/m.width),0)):t(0,p=Math.max(Math.min(1,(oe.clientY-m.top)/m.height),0))),v&&oe.target==n){let ce,ae;y?(ce=(w.bottom-oe.clientY)/w.width,ae=(oe.clientX-w.left)/w.width):(ce=(w.right-oe.clientX)/w.height,ae=1-(oe.clientY-w.top)/w.height);let ie=Math.atan2(ae,ce);ie=Math.min(Math.max(0,ie),r),t(12,h=(ie-a)/a),t(3,l.style.transform="rotate(-"+(r-ie)+"rad)",l)}X.preventDefault(),X.stopImmediatePropagation()}}function j(X){for(let oe of X.changedTouches)u&&oe.target==o&&(t(4,u=!1),p>di&&t(0,p=di)),v&&oe.target==n&&(v=!1,Ai.sticky||(t(12,h=0),t(3,l.style.transform="rotate(-"+a+"rad)",l)))}function K(X){u&&t(0,p=Math.max(Math.min(1,(X.clientY-m.top)/m.height),0))}function U(){hs.hasInit||hs.init()}let Z=!1;function Q(X){t(5,Z=Gt.value&&de.autodriveMode==$i.FULL),Gt.value&&de.autodriveMode!=$i.STEER&&t(0,p=di)}lt(()=>(window.addEventListener("mousemove",K),window.addEventListener("mouseup",E),window.addEventListener("touchmove",x,{passive:!1}),window.addEventListener("touchend",j),window.addEventListener("resize",D),Gt.addListener(Q),de.addListener("autodriveMode",Q),Qs.set(!0),()=>{window.removeEventListener("mousemove",K),window.removeEventListener("mouseup",E),window.removeEventListener("touchmove",x),window.removeEventListener("touchend",j),window.removeEventListener("resize",D),Gt.removeListener(Q),de.removeListener("autodriveMode",Q),Qs.set(!1)}));function O(X){St[X?"unshift":"push"](()=>{o=X,t(1,o)})}const B=X=>{},V=X=>{L(X)};function z(X){St[X?"unshift":"push"](()=>{l=X,t(3,l)})}function M(X){St[X?"unshift":"push"](()=>{n=X,t(2,n)})}const N=X=>{},G=X=>{T(X)},se=()=>{U(),Ai.resetMaintainsAccel||t(0,p=di),bn.update(X=>X+1)},ne=()=>{U(),Uo.set(1)},le=()=>Uo.set(0),be=()=>{U(),Oo.set(1)},we=()=>Oo.set(0),he=()=>{U(),fn.update(X=>X+1)};return s.$$set=X=>{"enabled"in X&&t(10,i=X.enabled)},s.$$.update=()=>{s.$$.dirty[0]&2049&&(t(11,d=(di-p)/di),d<0?t(11,d*=di*10):t(11,d=d*d),_n.set(d)),s.$$.dirty[0]&4096&&(h<0?Oa.set(h*h*-(1-Ai.linearity)+h*Ai.linearity):Oa.set(h*h*(1-Ai.linearity)+h*Ai.linearity))},[p,o,n,l,u,Z,L,T,A,U,i,d,h,O,B,V,z,M,N,G,se,ne,le,be,we,he]}class nf extends Qe{constructor(e){super(),Ze(this,e,lf,rf,Xe,{enabled:10},null,[-1,-1])}}function gr(s,e,t){const i=s.slice();return i[5]=e[t],i}function pr(s){let e,t,i,a,r,o;function n(){return s[3](s[5])}return{c(){e=_("div"),t=_("img"),a=k(),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);t=b(d,"IMG",{class:!0,src:!0}),a=I(d),d.forEach(g),this.h()},h(){f(t,"class","option-icon svelte-lk6ame"),Tt(t.src,i=s[5].icon)||f(t,"src",i),R(t,"option-icon-selected",s[2]==s[5].key),f(e,"class","style-selection-option svelte-lk6ame"),R(e,"style-selection-option-selected",s[2]==s[5].key)},m(l,d){P(l,e,d),c(e,t),c(e,a),r||(o=q(e,"mousedown",n),r=!0)},p(l,d){s=l,d&1&&!Tt(t.src,i=s[5].icon)&&f(t,"src",i),d&5&&R(t,"option-icon-selected",s[2]==s[5].key),d&5&&R(e,"style-selection-option-selected",s[2]==s[5].key)},d(l){l&&g(e),r=!1,o()}}}function df(s){let e,t=Oe(s[0].options),i=[];for(let a=0;a<t.length;a+=1)i[a]=pr(gr(s,t,a));return{c(){e=_("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=b(a,"DIV",{class:!0});var r=C(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","style-selection svelte-lk6ame")},m(a,r){P(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,[r]){if(r&7){t=Oe(a[0].options);let o;for(o=0;o<t.length;o+=1){const n=gr(a,t,o);i[o]?i[o].p(n,r):(i[o]=pr(n),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},i:me,o:me,d(a){a&&g(e),yt(i,a)}}}function cf(s,e,t){let{meta:i}=e,{live:a}=e,r="";function o(l){t(2,r=l)}lt(()=>(t(2,r=a[i.key]),a.addListener(i.key,o),()=>{a.removeListener(i.key,o)}));const n=l=>a.set(i.key,l.key);return s.$$set=l=>{"meta"in l&&t(0,i=l.meta),"live"in l&&t(1,a=l.live)},[i,a,r,n]}class hf extends Qe{constructor(e){super(),Ze(this,e,cf,df,Xe,{meta:0,live:1})}}function _r(s,e,t){const i=s.slice();return i[5]=e[t],i}function ff(s){let e,t,i=s[5].type+"",a;return{c(){e=_("div"),t=$("Unrecognised type "),a=$(i)},l(r){e=b(r,"DIV",{});var o=C(e);t=ee(o,"Unrecognised type "),a=ee(o,i),o.forEach(g)},m(r,o){P(r,e,o),c(e,t),c(e,a)},p(r,o){o&1&&i!==(i=r[5].type+"")&&_e(a,i)},i:me,o:me,d(r){r&&g(e)}}}function uf(s){let e,t;return e=new hf({props:{meta:s[5],live:s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.meta=i[5]),a&2&&(r.live=i[1]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function br(s){let e,t,i=s[5].readable+"",a,r,o,n,l,d;const h=[uf,ff],u=[];function v(p,m){return p[5].type==Li.Selection?0:1}return o=v(s),n=u[o]=h[o](s),{c(){e=_("div"),t=_("div"),a=$(i),r=k(),n.c(),l=k(),this.h()},l(p){e=b(p,"DIV",{class:!0});var m=C(e);t=b(m,"DIV",{class:!0});var w=C(t);a=ee(w,i),w.forEach(g),r=I(m),n.l(m),l=I(m),m.forEach(g),this.h()},h(){f(t,"class","style-subtitle svelte-p9ui73"),f(e,"class","style-group svelte-p9ui73")},m(p,m){P(p,e,m),c(e,t),c(t,a),c(e,r),u[o].m(e,null),c(e,l),d=!0},p(p,m){(!d||m&1)&&i!==(i=p[5].readable+"")&&_e(a,i);let w=o;o=v(p),o===w?u[o].p(p,m):(Fe(),te(u[w],1,1,()=>{u[w]=null}),Ge(),n=u[o],n?n.p(p,m):(n=u[o]=h[o](p),n.c()),Y(n,1),n.m(e,l))},i(p){d||(Y(n),d=!0)},o(p){te(n),d=!1},d(p){p&&g(e),u[o].d()}}}function vf(s){let e,t,i=Oe(s[0]),a=[];for(let o=0;o<i.length;o+=1)a[o]=br(_r(s,i,o));const r=o=>te(a[o],1,1,()=>{a[o]=null});return{c(){e=_("div");for(let o=0;o<a.length;o+=1)a[o].c();this.h()},l(o){e=b(o,"DIV",{class:!0});var n=C(e);for(let l=0;l<a.length;l+=1)a[l].l(n);n.forEach(g),this.h()},h(){f(e,"class","style-main svelte-p9ui73")},m(o,n){P(o,e,n);for(let l=0;l<a.length;l+=1)a[l]&&a[l].m(e,null);t=!0},p(o,[n]){if(n&3){i=Oe(o[0]);let l;for(l=0;l<i.length;l+=1){const d=_r(o,i,l);a[l]?(a[l].p(d,n),Y(a[l],1)):(a[l]=br(d),a[l].c(),Y(a[l],1),a[l].m(e,null))}for(Fe(),l=i.length;l<a.length;l+=1)r(l);Ge()}},i(o){if(!t){for(let n=0;n<i.length;n+=1)Y(a[n]);t=!0}},o(o){a=a.filter(Boolean);for(let n=0;n<a.length;n+=1)te(a[n]);t=!1},d(o){o&&g(e),yt(a,o)}}}function mf(s,e,t){let i=[],a;function r(n){let l=[];for(let d in n)d!="presets"&&l.push(n[d]);t(0,i=l)}function o(n){t(1,a=n)}return lt(()=>(zs.addListener("metaConfig",r),zs.addListener("liveConfig",o),()=>{zs.removeListener("metaConfig",r),zs.removeListener("liveConfig",o)})),[i,a]}class gf extends Qe{constructor(e){super(),Ze(this,e,mf,vf,Xe,{})}}function wr(s,e,t){const i=s.slice();return i[9]=e[t],i[11]=t,i}function pf(s){let e=s[9].label+"",t;return{c(){t=$(e)},l(i){t=ee(i,e)},m(i,a){P(i,t,a)},p(i,a){a&1&&e!==(e=i[9].label+"")&&_e(t,e)},d(i){i&&g(t)}}}function _f(s){let e,t;return{c(){e=_("img"),this.h()},l(i){e=b(i,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","enum-option-icon svelte-1ey7984"),Tt(e.src,t=s[9].icon)||f(e,"src",t),R(e,"icon-selected",s[2]==s[11]&&!s[1])},m(i,a){P(i,e,a)},p(i,a){a&1&&!Tt(e.src,t=i[9].icon)&&f(e,"src",t),a&6&&R(e,"icon-selected",i[2]==i[11]&&!i[1])},d(i){i&&g(e)}}}function yr(s){let e,t,i,a;function r(d,h){return d[9].icon?_f:pf}let o=r(s),n=o(s);function l(){return s[7](s[11])}return{c(){e=_("div"),n.c(),t=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);n.l(h),t=I(h),h.forEach(g),this.h()},h(){f(e,"class","enum-option svelte-1ey7984"),R(e,"selected",s[2]==s[11]&&!s[1])},m(d,h){P(d,e,h),n.m(e,null),c(e,t),i||(a=q(e,"click",l),i=!0)},p(d,h){s=d,o===(o=r(s))&&n?n.p(s,h):(n.d(1),n=o(s),n&&(n.c(),n.m(e,t))),h&6&&R(e,"selected",s[2]==s[11]&&!s[1])},d(d){d&&g(e),n.d(),i=!1,a()}}}function bf(s){let e,t=Oe(s[0]),i=[];for(let a=0;a<t.length;a+=1)i[a]=yr(wr(s,t,a));return{c(){e=_("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=b(a,"DIV",{class:!0});var r=C(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","enum-container svelte-1ey7984")},m(a,r){P(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,[r]){if(r&15){t=Oe(a[0]);let o;for(o=0;o<t.length;o+=1){const n=wr(a,t,o);i[o]?i[o].p(n,r):(i[o]=yr(n),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},i:me,o:me,d(a){a&&g(e),yt(i,a)}}}function wf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{options:o}=e,{disabled:n=!1}=e,l=i[a];const d=v=>{t(2,l=v)},h=v=>{i.set(a,v)};lt(()=>(i.addListener(a,d),()=>{i.removeListener(a,d)}));const u=v=>{h(v)};return s.$$set=v=>{"liveSetting"in v&&t(4,i=v.liveSetting),"settingKey"in v&&t(5,a=v.settingKey),"settingLabel"in v&&t(6,r=v.settingLabel),"options"in v&&t(0,o=v.options),"disabled"in v&&t(1,n=v.disabled)},[o,n,l,h,i,a,r,u]}class yf extends Qe{constructor(e){super(),Ze(this,e,wf,bf,Xe,{liveSetting:4,settingKey:5,settingLabel:6,options:0,disabled:1})}}function Sf(s){let e,t,i="▲",a,r,o=(s[3]?"1.0":s[4].toFixed(s[2]))+"",n,l,d,h,u="▼",v,p;return{c(){e=_("div"),t=_("div"),t.textContent=i,a=k(),r=_("div"),n=$(o),l=$("x"),d=k(),h=_("div"),h.textContent=u,this.h()},l(m){e=b(m,"DIV",{class:!0});var w=C(e);t=b(w,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-iy1368"&&(t.textContent=i),a=I(w),r=b(w,"DIV",{class:!0});var y=C(r);n=ee(y,o),l=ee(y,"x"),y.forEach(g),d=I(w),h=b(w,"DIV",{class:!0,"data-svelte-h":!0}),W(h)!=="svelte-cd1zbb"&&(h.textContent=u),w.forEach(g),this.h()},h(){f(t,"class","range-arrow svelte-zwoxeg"),f(r,"class","range-value svelte-zwoxeg"),f(h,"class","range-arrow svelte-zwoxeg"),f(e,"class","range-container svelte-zwoxeg")},m(m,w){P(m,e,w),c(e,t),c(e,a),c(e,r),c(r,n),c(r,l),c(e,d),c(e,h),v||(p=[q(t,"mousedown",s[8]),q(h,"mousedown",s[9])],v=!0)},p(m,[w]){w&28&&o!==(o=(m[3]?"1.0":m[4].toFixed(m[2]))+"")&&_e(n,o)},i:me,o:me,d(m){m&&g(e),v=!1,at(p)}}}function Df(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{min:o=0}=e,{max:n=1}=e,{precision:l=1}=e,{disabled:d=!1}=e,h=i[a];const u=m=>{t(4,h=m)};lt(()=>(i.addListener(a,u),()=>{i.removeListener(a,u)}));const v=()=>i.set(a,h+1/Math.pow(10,l)),p=()=>i.set(a,h-1/Math.pow(10,l));return s.$$set=m=>{"liveSetting"in m&&t(0,i=m.liveSetting),"settingKey"in m&&t(1,a=m.settingKey),"settingLabel"in m&&t(5,r=m.settingLabel),"min"in m&&t(6,o=m.min),"max"in m&&t(7,n=m.max),"precision"in m&&t(2,l=m.precision),"disabled"in m&&t(3,d=m.disabled)},[i,a,l,d,h,r,o,n,v,p]}class Lf extends Qe{constructor(e){super(),Ze(this,e,Df,Sf,Xe,{liveSetting:0,settingKey:1,settingLabel:5,min:6,max:7,precision:2,disabled:3})}}function Sr(s,e,t){const i=s.slice();return i[3]=e[t],i}function Cf(s){let e,t,i=tt[s[3]].label+"",a,r,o,n,l;return o=new Lf({props:{liveSetting:Ye,settingKey:s[3],settingLabel:tt[s[3]].label,min:tt[s[3]].min,max:tt[s[3]].max,precision:tt[s[3]].precision,disabled:tt[s[3]].disabledForBike&&s[1]==2}}),{c(){e=_("div"),t=_("div"),a=$(i),r=k(),Ne(o.$$.fragment),n=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);t=b(h,"DIV",{class:!0});var u=C(t);a=ee(u,i),u.forEach(g),r=I(h),xe(o.$$.fragment,h),n=I(h),h.forEach(g),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),R(e,"config-group-disabled",tt[s[3]].disabledForBike&&s[1]==2)},m(d,h){P(d,e,h),c(e,t),c(t,a),c(e,r),Re(o,e,null),c(e,n),l=!0},p(d,h){(!l||h&1)&&i!==(i=tt[d[3]].label+"")&&_e(a,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=tt[d[3]].label),h&1&&(u.min=tt[d[3]].min),h&1&&(u.max=tt[d[3]].max),h&1&&(u.precision=tt[d[3]].precision),h&3&&(u.disabled=tt[d[3]].disabledForBike&&d[1]==2),o.$set(u),(!l||h&3)&&R(e,"config-group-disabled",tt[d[3]].disabledForBike&&d[1]==2)},i(d){l||(Y(o.$$.fragment,d),l=!0)},o(d){te(o.$$.fragment,d),l=!1},d(d){d&&g(e),Ue(o)}}}function kf(s){let e,t,i=tt[s[3]].label+"",a,r,o,n,l;return o=new yf({props:{liveSetting:Ye,settingKey:s[3],settingLabel:tt[s[3]].label,options:tt[s[3]].options,disabled:tt[s[3]].disabledForBike&&s[1]==2}}),{c(){e=_("div"),t=_("div"),a=$(i),r=k(),Ne(o.$$.fragment),n=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);t=b(h,"DIV",{class:!0});var u=C(t);a=ee(u,i),u.forEach(g),r=I(h),xe(o.$$.fragment,h),n=I(h),h.forEach(g),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),R(e,"config-group-disabled",tt[s[3]].disabledForBike&&s[1]==2)},m(d,h){P(d,e,h),c(e,t),c(t,a),c(e,r),Re(o,e,null),c(e,n),l=!0},p(d,h){(!l||h&1)&&i!==(i=tt[d[3]].label+"")&&_e(a,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=tt[d[3]].label),h&1&&(u.options=tt[d[3]].options),h&3&&(u.disabled=tt[d[3]].disabledForBike&&d[1]==2),o.$set(u),(!l||h&3)&&R(e,"config-group-disabled",tt[d[3]].disabledForBike&&d[1]==2)},i(d){l||(Y(o.$$.fragment,d),l=!0)},o(d){te(o.$$.fragment,d),l=!1},d(d){d&&g(e),Ue(o)}}}function Dr(s){let e,t,i,a;const r=[kf,Cf],o=[];function n(l,d){return tt[l[3]].type==Li.Enum?0:tt[l[3]].type==Li.Range?1:-1}return~(e=n(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(l){t&&t.l(l),i=De()},m(l,d){~e&&o[e].m(l,d),P(l,i,d),a=!0},p(l,d){let h=e;e=n(l),e===h?~e&&o[e].p(l,d):(t&&(Fe(),te(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(l,d):(t=o[e]=r[e](l),t.c()),Y(t,1),t.m(i.parentNode,i)):t=null)},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),~e&&o[e].d(l)}}}function If(s){let e,t,i=Oe(s[0]),a=[];for(let o=0;o<i.length;o+=1)a[o]=Dr(Sr(s,i,o));const r=o=>te(a[o],1,1,()=>{a[o]=null});return{c(){e=_("div");for(let o=0;o<a.length;o+=1)a[o].c();this.h()},l(o){e=b(o,"DIV",{class:!0});var n=C(e);for(let l=0;l<a.length;l+=1)a[l].l(n);n.forEach(g),this.h()},h(){f(e,"class","config-main svelte-yoqhax")},m(o,n){P(o,e,n);for(let l=0;l<a.length;l+=1)a[l]&&a[l].m(e,null);t=!0},p(o,[n]){if(n&3){i=Oe(o[0]);let l;for(l=0;l<i.length;l+=1){const d=Sr(o,i,l);a[l]?(a[l].p(d,n),Y(a[l],1)):(a[l]=Dr(d),a[l].c(),Y(a[l],1),a[l].m(e,null))}for(Fe(),l=i.length;l<a.length;l+=1)r(l);Ge()}},i(o){if(!t){for(let n=0;n<i.length;n+=1)Y(a[n]);t=!0}},o(o){a=a.filter(Boolean);for(let n=0;n<a.length;n+=1)te(a[n]);t=!1},d(o){o&&g(e),yt(a,o)}}}function Mf(s,e,t){let i=[],a=0;return lt(()=>{t(0,i=Object.keys(tt));const r=o=>{t(1,a=o)};return Ye.addListener("type",r),()=>{Ye.removeListener("type",r)}}),[i,a]}class Ef extends Qe{constructor(e){super(),Ze(this,e,Mf,If,Xe,{})}}function Lr(s){let e,t,i;return{c(){e=_("div"),this.h()},l(a){e=b(a,"DIV",{class:!0}),C(e).forEach(g),this.h()},h(){f(e,"class","conf-mouseover svelte-101otrq")},m(a,r){P(a,e,r),t||(i=[q(e,"mouseenter",s[30]),q(e,"mouseleave",s[31])],t=!0)},p:me,d(a){a&&g(e),t=!1,at(i)}}}function Af(s){let e,t;return e=new Ef({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Tf(s){let e,t;return e=new gf({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Pf(s){let e,t,i,a,r="LOCATION",o,n,l,d,h="◂",u,v,p="▸",m,w=Va[s[2]]+"",y,D,L,T,A="ROAD STYLE",E,x,j,K,U="◂",Z,Q,O="▸",B,V=Ha[s[3]]+"",z,M,N,G,se,ne,le,be="GENERATE",we,he,X=s[6]&&Cr(s),oe=s[19]==!1&&kr(s);return{c(){e=_("div"),t=_("div"),i=_("div"),a=_("div"),a.textContent=r,o=k(),n=_("div"),l=_("div"),d=_("div"),d.textContent=h,u=k(),v=_("div"),v.textContent=p,m=k(),y=$(w),D=k(),L=_("div"),T=_("div"),T.textContent=A,E=k(),x=_("div"),j=_("div"),K=_("div"),K.textContent=U,Z=k(),Q=_("div"),Q.textContent=O,B=k(),z=$(V),M=k(),X&&X.c(),N=k(),G=_("div"),se=_("div"),oe&&oe.c(),ne=k(),le=_("div"),le.textContent=be,this.h()},l(ce){e=b(ce,"DIV",{class:!0});var ae=C(e);t=b(ae,"DIV",{class:!0});var ie=C(t);i=b(ie,"DIV",{class:!0});var J=C(i);a=b(J,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-1qs4nti"&&(a.textContent=r),o=I(J),n=b(J,"DIV",{class:!0});var ge=C(n);l=b(ge,"DIV",{class:!0});var Ce=C(l);d=b(Ce,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(d)!=="svelte-hdk0bx"&&(d.textContent=h),u=I(Ce),v=b(Ce,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(v)!=="svelte-smravs"&&(v.textContent=p),Ce.forEach(g),m=I(ge),y=ee(ge,w),ge.forEach(g),J.forEach(g),D=I(ie),L=b(ie,"DIV",{class:!0});var Be=C(L);T=b(Be,"DIV",{class:!0,"data-svelte-h":!0}),W(T)!=="svelte-19ddluq"&&(T.textContent=A),E=I(Be),x=b(Be,"DIV",{class:!0});var He=C(x);j=b(He,"DIV",{class:!0});var ct=C(j);K=b(ct,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(K)!=="svelte-zkw8xm"&&(K.textContent=U),Z=I(ct),Q=b(ct,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(Q)!=="svelte-1bfzabd"&&(Q.textContent=O),ct.forEach(g),B=I(He),z=ee(He,V),He.forEach(g),Be.forEach(g),M=I(ie),X&&X.l(ie),ie.forEach(g),N=I(ae),G=b(ae,"DIV",{class:!0});var ze=C(G);se=b(ze,"DIV",{class:!0});var ht=C(se);oe&&oe.l(ht),ht.forEach(g),ne=I(ze),le=b(ze,"DIV",{class:!0,"data-svelte-h":!0}),W(le)!=="svelte-1usevhp"&&(le.textContent=be),ze.forEach(g),ae.forEach(g),this.h()},h(){f(a,"class","wld-option-label svelte-101otrq"),f(d,"class","wld-option-arrow svelte-101otrq"),re(d,"text-align","left"),f(v,"class","wld-option-arrow svelte-101otrq"),re(v,"text-align","right"),f(l,"class","wld-option-arrows svelte-101otrq"),f(n,"class","wld-option-tile svelte-101otrq"),R(n,"wld-option-tile-changed",s[14]),f(i,"class","wld-option svelte-101otrq"),f(T,"class","wld-option-label svelte-101otrq"),f(K,"class","wld-option-arrow svelte-101otrq"),re(K,"text-align","left"),f(Q,"class","wld-option-arrow svelte-101otrq"),re(Q,"text-align","right"),f(j,"class","wld-option-arrows svelte-101otrq"),f(x,"class","wld-option-tile svelte-101otrq"),R(x,"wld-option-tile-changed",s[13]),f(L,"class","wld-option svelte-101otrq"),f(t,"class","wld-options svelte-101otrq"),f(se,"class","wld-hash-box svelte-101otrq"),f(le,"class","ui-btn"),R(le,"ui-btn-active",s[11]),f(G,"class","wld-generate svelte-101otrq"),f(e,"class","wld-main svelte-101otrq")},m(ce,ae){P(ce,e,ae),c(e,t),c(t,i),c(i,a),c(i,o),c(i,n),c(n,l),c(l,d),c(l,u),c(l,v),c(n,m),c(n,y),c(t,D),c(t,L),c(L,T),c(L,E),c(L,x),c(x,j),c(j,K),c(j,Z),c(j,Q),c(x,B),c(x,z),c(t,M),X&&X.m(t,null),c(e,N),c(e,G),c(G,se),oe&&oe.m(se,null),c(G,ne),c(G,le),we||(he=[q(d,"click",s[43]),q(v,"click",s[44]),q(K,"click",s[45]),q(Q,"click",s[46]),q(le,"click",s[28])],we=!0)},p(ce,ae){ae[0]&4&&w!==(w=Va[ce[2]]+"")&&_e(y,w),ae[0]&16384&&R(n,"wld-option-tile-changed",ce[14]),ae[0]&8&&V!==(V=Ha[ce[3]]+"")&&_e(z,V),ae[0]&8192&&R(x,"wld-option-tile-changed",ce[13]),ce[6]?X?X.p(ce,ae):(X=Cr(ce),X.c(),X.m(t,null)):X&&(X.d(1),X=null),ce[19]==!1?oe?oe.p(ce,ae):(oe=kr(ce),oe.c(),oe.m(se,null)):oe&&(oe.d(1),oe=null),ae[0]&2048&&R(le,"ui-btn-active",ce[11])},i:me,o:me,d(ce){ce&&g(e),X&&X.d(),oe&&oe.d(),we=!1,at(he)}}}function Cr(s){let e,t,i,a,r="randomise",o,n,l,d,h=s[5]?"Invalid seed":"",u,v,p;return{c(){e=_("div"),t=_("div"),i=$("SEED"),a=_("span"),a.textContent=r,o=k(),n=_("input"),l=k(),d=_("div"),u=$(h),this.h()},l(m){e=b(m,"DIV",{class:!0});var w=C(e);t=b(w,"DIV",{class:!0});var y=C(t);i=ee(y,"SEED"),a=b(y,"SPAN",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-nkzfel"&&(a.textContent=r),y.forEach(g),o=I(w),n=b(w,"INPUT",{type:!0,maxlength:!0,onkeydown:!0,class:!0}),l=I(w),d=b(w,"DIV",{class:!0});var D=C(d);u=ee(D,h),D.forEach(g),w.forEach(g),this.h()},h(){f(a,"class","wld-option-label-btn svelte-101otrq"),f(t,"class","wld-option-label svelte-101otrq"),f(n,"type","text"),f(n,"maxlength","16"),f(n,"onkeydown","return /[a-z]|[0-9]/i.test(event.key)"),f(n,"class","wld-option-tile wld-option-seed svelte-101otrq"),n.value=s[4],R(n,"wld-option-tile-changed",s[12]),f(d,"class","seed-warn svelte-101otrq"),f(e,"class","wld-option svelte-101otrq")},m(m,w){P(m,e,w),c(e,t),c(t,i),c(t,a),c(e,o),c(e,n),c(e,l),c(e,d),c(d,u),v||(p=[q(a,"click",s[22]),q(n,"input",s[23]),q(n,"focus",s[26]),q(n,"blur",s[27])],v=!0)},p(m,w){w[0]&16&&n.value!==m[4]&&(n.value=m[4]),w[0]&4096&&R(n,"wld-option-tile-changed",m[12]),w[0]&32&&h!==(h=m[5]?"Invalid seed":"")&&_e(u,h)},d(m){m&&g(e),v=!1,at(p)}}}function kr(s){let e,t,i,a,r="COPY",o,n,l,d,h=s[10]&&Ir();return{c(){e=$(`CODE:\r
                        `),t=_("input"),i=k(),a=_("div"),a.textContent=r,o=k(),h&&h.c(),n=De(),this.h()},l(u){e=ee(u,`CODE:\r
                        `),t=b(u,"INPUT",{type:!0,disable:!0,maxlength:!0,class:!0,id:!0,key:!0}),i=I(u),a=b(u,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-1fyfy5j"&&(a.textContent=r),o=I(u),h&&h.l(u),n=De(),this.h()},h(){f(t,"type","text"),f(t,"disable",s[19]),f(t,"maxlength","26"),f(t,"class","wld-hash svelte-101otrq"),f(t,"id",s[7]),f(t,"key",s[7]),t.value=s[7],R(t,"wld-hash-invalid",s[8]),R(t,"wld-hash-changed",s[9]&&!s[8]),f(a,"class","wld-hash-copy svelte-101otrq")},m(u,v){P(u,e,v),P(u,t,v),P(u,i,v),P(u,a,v),P(u,o,v),h&&h.m(u,v),P(u,n,v),l||(d=[q(t,"keydown",s[32]),q(t,"input",s[24]),q(t,"focus",s[26]),q(t,"blur",s[27]),q(a,"click",s[25])],l=!0)},p(u,v){v[0]&524288&&f(t,"disable",u[19]),v[0]&128&&f(t,"id",u[7]),v[0]&128&&f(t,"key",u[7]),v[0]&128&&t.value!==u[7]&&(t.value=u[7]),v[0]&256&&R(t,"wld-hash-invalid",u[8]),v[0]&768&&R(t,"wld-hash-changed",u[9]&&!u[8]),u[10]?h||(h=Ir(),h.c(),h.m(n.parentNode,n)):h&&(h.d(1),h=null)},d(u){u&&(g(e),g(t),g(i),g(a),g(o),g(n)),h&&h.d(u),l=!1,at(d)}}}function Ir(s){let e,t="copied";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1y72z4c"&&(e.textContent=t),this.h()},h(){f(e,"class","wld-hash-copied svelte-101otrq")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Nf(s){let e,t,i,a,r,o,n="-",l,d,h="-",u,v,p,m,w,y,D="-",L,T,A="-",E,x,j,K,U,Z,Q="-",O,B,V="-",z,M,N,G,se,ne,le,be,we,he=s[19]==!1&&Lr(s);const X=[Pf,Tf,Af],oe=[];function ce(ae,ie){return ae[1]==0?0:ae[1]==1?1:ae[1]==2?2:-1}return~(se=ce(s))&&(ne=oe[se]=X[se](s)),{c(){he&&he.c(),e=k(),t=_("div"),i=_("div"),a=_("div"),r=_("div"),o=_("span"),o.textContent=n,l=$(" WORLD "),d=_("span"),d.textContent=h,u=k(),v=_("div"),p=k(),m=_("div"),w=_("div"),y=_("span"),y.textContent=D,L=$(" STYLE "),T=_("span"),T.textContent=A,E=k(),x=_("div"),j=k(),K=_("div"),U=_("div"),Z=_("span"),Z.textContent=Q,O=$(" VEHICLE "),B=_("span"),B.textContent=V,z=k(),M=_("div"),N=k(),G=_("div"),ne&&ne.c(),this.h()},l(ae){he&&he.l(ae),e=I(ae),t=b(ae,"DIV",{class:!0});var ie=C(t);i=b(ie,"DIV",{class:!0});var J=C(i);a=b(J,"DIV",{class:!0});var ge=C(a);r=b(ge,"DIV",{class:!0,style:!0});var Ce=C(r);o=b(Ce,"SPAN",{class:!0,"data-svelte-h":!0}),W(o)!=="svelte-1rdtb9c"&&(o.textContent=n),l=ee(Ce," WORLD "),d=b(Ce,"SPAN",{class:!0,"data-svelte-h":!0}),W(d)!=="svelte-1rdtb9c"&&(d.textContent=h),Ce.forEach(g),u=I(ge),v=b(ge,"DIV",{class:!0}),C(v).forEach(g),ge.forEach(g),p=I(J),m=b(J,"DIV",{class:!0});var Be=C(m);w=b(Be,"DIV",{class:!0,style:!0});var He=C(w);y=b(He,"SPAN",{class:!0,"data-svelte-h":!0}),W(y)!=="svelte-1krg1xv"&&(y.textContent=D),L=ee(He," STYLE "),T=b(He,"SPAN",{class:!0,"data-svelte-h":!0}),W(T)!=="svelte-1krg1xv"&&(T.textContent=A),He.forEach(g),E=I(Be),x=b(Be,"DIV",{class:!0}),C(x).forEach(g),Be.forEach(g),j=I(J),K=b(J,"DIV",{class:!0});var ct=C(K);U=b(ct,"DIV",{class:!0,style:!0});var ze=C(U);Z=b(ze,"SPAN",{class:!0,"data-svelte-h":!0}),W(Z)!=="svelte-1n9h5xc"&&(Z.textContent=Q),O=ee(ze," VEHICLE "),B=b(ze,"SPAN",{class:!0,"data-svelte-h":!0}),W(B)!=="svelte-1n9h5xc"&&(B.textContent=V),ze.forEach(g),z=I(ct),M=b(ct,"DIV",{class:!0}),C(M).forEach(g),ct.forEach(g),J.forEach(g),N=I(ie),G=b(ie,"DIV",{class:!0});var ht=C(G);ne&&ne.l(ht),ht.forEach(g),ie.forEach(g),this.h()},h(){f(o,"class","svelte-101otrq"),R(o,"invisible",!s[17]),f(d,"class","svelte-101otrq"),R(d,"invisible",!s[17]),f(r,"class","conf-tab-header-label svelte-101otrq"),re(r,"opacity",s[18]?"1":"0"),f(v,"class","conf-tab-pip svelte-101otrq"),R(v,"pip-selected",s[17]),f(a,"class","conf-tab-header svelte-101otrq"),R(a,"tab-selected",s[17]),f(y,"class","svelte-101otrq"),R(y,"invisible",!s[16]),f(T,"class","svelte-101otrq"),R(T,"invisible",!s[16]),f(w,"class","conf-tab-header-label svelte-101otrq"),re(w,"opacity",s[18]?"1":"0"),f(x,"class","conf-tab-pip svelte-101otrq"),R(x,"pip-selected",s[16]),f(m,"class","conf-tab-header svelte-101otrq"),R(m,"tab-selected",s[16]),f(Z,"class","svelte-101otrq"),R(Z,"invisible",!s[15]),f(B,"class","svelte-101otrq"),R(B,"invisible",!s[15]),f(U,"class","conf-tab-header-label svelte-101otrq"),re(U,"opacity",s[18]?"1":"0"),f(M,"class","conf-tab-pip svelte-101otrq"),R(M,"pip-selected",s[15]),f(K,"class","conf-tab-header svelte-101otrq"),R(K,"tab-selected",s[15]),f(i,"class","conf-header svelte-101otrq"),R(i,"conf-header-visible",s[0]),f(G,"class","conf-body svelte-101otrq"),R(G,"conf-body-open",s[0]),f(t,"class","conf-main svelte-101otrq"),R(t,"conf-main-active",s[0])},m(ae,ie){he&&he.m(ae,ie),P(ae,e,ie),P(ae,t,ie),c(t,i),c(i,a),c(a,r),c(r,o),c(r,l),c(r,d),c(a,u),c(a,v),c(i,p),c(i,m),c(m,w),c(w,y),c(w,L),c(w,T),c(m,E),c(m,x),c(i,j),c(i,K),c(K,U),c(U,Z),c(U,O),c(U,B),c(K,z),c(K,M),c(t,N),c(t,G),~se&&oe[se].m(G,null),le=!0,be||(we=[q(a,"mousedown",s[40]),q(m,"mousedown",s[41]),q(K,"mousedown",s[42]),q(t,"mouseenter",s[30]),q(t,"mouseleave",s[31])],be=!0)},p(ae,ie){ae[19]==!1?he?he.p(ae,ie):(he=Lr(ae),he.c(),he.m(e.parentNode,e)):he&&(he.d(1),he=null),(!le||ie[0]&131072)&&R(o,"invisible",!ae[17]),(!le||ie[0]&131072)&&R(d,"invisible",!ae[17]),(!le||ie[0]&262144)&&re(r,"opacity",ae[18]?"1":"0"),(!le||ie[0]&131072)&&R(v,"pip-selected",ae[17]),(!le||ie[0]&131072)&&R(a,"tab-selected",ae[17]),(!le||ie[0]&65536)&&R(y,"invisible",!ae[16]),(!le||ie[0]&65536)&&R(T,"invisible",!ae[16]),(!le||ie[0]&262144)&&re(w,"opacity",ae[18]?"1":"0"),(!le||ie[0]&65536)&&R(x,"pip-selected",ae[16]),(!le||ie[0]&65536)&&R(m,"tab-selected",ae[16]),(!le||ie[0]&32768)&&R(Z,"invisible",!ae[15]),(!le||ie[0]&32768)&&R(B,"invisible",!ae[15]),(!le||ie[0]&262144)&&re(U,"opacity",ae[18]?"1":"0"),(!le||ie[0]&32768)&&R(M,"pip-selected",ae[15]),(!le||ie[0]&32768)&&R(K,"tab-selected",ae[15]),(!le||ie[0]&1)&&R(i,"conf-header-visible",ae[0]);let J=se;se=ce(ae),se===J?~se&&oe[se].p(ae,ie):(ne&&(Fe(),te(oe[J],1,1,()=>{oe[J]=null}),Ge()),~se?(ne=oe[se],ne?ne.p(ae,ie):(ne=oe[se]=X[se](ae),ne.c()),Y(ne,1),ne.m(G,null)):ne=null),(!le||ie[0]&1)&&R(G,"conf-body-open",ae[0]),(!le||ie[0]&1)&&R(t,"conf-main-active",ae[0])},i(ae){le||(Y(ne),le=!0)},o(ae){te(ne),le=!1},d(ae){ae&&(g(e),g(t)),he&&he.d(ae),~se&&oe[se].d(),be=!1,at(we)}}}function xf(s,e,t){let i,a,r,o,n,l,d,h,u;ke(s,si,ye=>t(19,u=ye));let{showConfig:v}=e,{openConfig:p}=e,{closeConfig:m}=e,w=!0,y=!1,D=Ks.value,L=0,T=Ve.scene;function A(ye){js(La)||(T+ye>1?t(2,T=-1):T+ye<0&&t(2,T=2)),t(2,T=Ve._sanitise("scene",T+ye)),z()}let E=Ve.roadStyle;function x(ye){t(3,E=Ve._sanitise("roadStyle",E+ye)),z()}let j=Ve.seed,K=j,U=!1,Z=!1,Q=Ve.startNode,O=Ve.startNode==0?-1:Ve.startNode,B=!1;function V(){t(4,j=Md()),K=j,t(5,U=!1),z()}function z(){var ye,qe,Vt,Nt;(qe=(ye=Ds.history[T])==null?void 0:ye[E])!=null&&qe[j]?(t(38,Q=(Nt=(Vt=Ds.history[T])==null?void 0:Vt[E])==null?void 0:Nt[j].startNode),O=Q):(t(38,Q=0),O=-1),t(7,G=qs(T,E,j,O)),t(8,ne=!1),t(9,le=!1),t(10,we=!1)}function M(ye){N(ye.target.value)}function N(ye){let qe=Ve._sanitise("seed",ye);if(!js(La)&&qe.toLowerCase()=="unlockdriftmas"){La.set(!0),console.log("Enabling driftmas scene and vehicle");return}if(!Ve._validate("seed",qe)){t(5,U=!0),t(4,j=K),z();return}t(5,U=!1),t(4,j=qe),K=j,z()}let G=qs(T,E,j,Ee.vehicleIndex),se="",ne=!1,le=!1,be=!1,we=!1;function he(ye){let qe=Td(ye);if(!qe){t(8,ne=!0);return}t(2,T=qe.scene),t(3,E=qe.roadStyle),t(4,j=qe.seed),t(38,Q=qe.startNode)}function X(ye){let qe=Ed(ye.target.value);t(8,ne=!qe),!ne&&(he(ye.target.value),se=ye.target.value,t(9,le=se!==G))}function oe(ye){G&&(navigator.clipboard.writeText(G),t(10,we=!0))}function ce(){Le.lockKeys("config")}function ae(){Le.unlockKeys("config")}function ie(){U||B||(m(),Ad(),Ve.setMany({...Ve._value,scene:T,seed:j,startNode:Q,roadStyle:E}),pe.unlockMouse(!0))}function J(ye){if(Ke.set("hasSeenConfig",!0),ye==L&&v){m();return}Ke.set("hasSeenConfig",!0),t(35,w=!1),p(),t(1,L=ye)}lt(()=>{Ve.addListener("any",ye=>{t(4,j=Ve.seed),t(11,h=!1),t(5,U=!1)}),fi.addListener(ye=>{B=ye<1}),de.addListener("touchscreen",ye=>{t(6,Z=!ye)}),Ks.addListener(ye=>{t(37,D=ye)}),setTimeout(()=>{Ke.hasSeenConfig&&t(35,w=!1)},1e4)});const ge=()=>{t(36,y=!0),pe.lockMouse()},Ce=()=>{t(36,y=!1),pe.unlockMouse(!1)},Be=ye=>{(ye.code=="Enter"||ye.code=="NumpadEnter")&&ie()},He=()=>{J(0)},ct=()=>{J(1)},ze=()=>{J(2)},ht=()=>{A(-1)},ut=()=>{A(1)},Ot=()=>{x(-1)},qt=()=>{x(1)};return s.$$set=ye=>{"showConfig"in ye&&t(0,v=ye.showConfig),"openConfig"in ye&&t(33,p=ye.openConfig),"closeConfig"in ye&&t(34,m=ye.closeConfig)},s.$$.update=()=>{s.$$.dirty[0]&1&&(v||ae()),s.$$.dirty[0]&1|s.$$.dirty[1]&112&&t(18,i=w||y||v||D),s.$$.dirty[0]&3&&t(17,a=L==0&&v),s.$$.dirty[0]&3&&t(16,r=L==1&&v),s.$$.dirty[0]&3&&t(15,o=L==2&&v),s.$$.dirty[0]&1&&v==!1&&(t(4,j=Ve.seed),t(2,T=Ve.scene),t(3,E=Ve.roadStyle),t(5,U=!1)),s.$$.dirty[0]&4&&t(14,n=T!=Ve.scene),s.$$.dirty[0]&8&&t(13,l=E!=Ve.roadStyle),s.$$.dirty[0]&48&&t(12,d=j!=Ve.seed&&!U),s.$$.dirty[0]&60|s.$$.dirty[1]&128&&t(11,h=T!=Ve.scene||j!=Ve.seed&&!U||E!=Ve.roadStyle||Q!==Ve.startNode),s.$$.dirty[0]&29|s.$$.dirty[1]&256&&v&&(be&&(t(7,G=qs(T,E,j,Ee.vehicleIndex)),t(8,ne=!1),t(9,le=!1)),t(39,be=!1)),s.$$.dirty[0]&1&&(v||t(39,be=!0))},[v,L,T,E,j,U,Z,G,ne,le,we,h,d,l,n,o,r,a,i,u,A,x,V,M,X,oe,ce,ae,ie,J,ge,Ce,Be,p,m,w,y,D,Q,be,He,ct,ze,ht,ut,Ot,qt]}class Rf extends Qe{constructor(e){super(),Ze(this,e,xf,Nf,Xe,{showConfig:0,openConfig:33,closeConfig:34},null,[-1,-1])}}function Pt(s,{delay:e=0,duration:t=400,easing:i=Hn}={}){const a=+getComputedStyle(s).opacity;return{delay:e,duration:t,easing:i,css:r=>`opacity: ${r*a}`}}function Uf(s){let e,t,i,a,r,o,n,l="",d,h;return{c(){e=_("div"),t=_("div"),i=$(s[2]),a=k(),r=_("div"),o=_("div"),n=_("div"),n.innerHTML=l,this.h()},l(u){e=b(u,"DIV",{class:!0});var v=C(e);t=b(v,"DIV",{class:!0,title:!0});var p=C(t);i=ee(p,s[2]),p.forEach(g),a=I(v),r=b(v,"DIV",{class:!0});var m=C(r);o=b(m,"DIV",{class:!0});var w=C(o);n=b(w,"DIV",{class:!0,"data-svelte-h":!0}),W(n)!=="svelte-1h4l4io"&&(n.innerHTML=l),w.forEach(g),m.forEach(g),v.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),R(t,"setting-help",!!s[3]),f(n,"class","bool-fill svelte-1ik2n8h"),R(n,"bool-filled",s[5]),f(o,"class","bool-box svelte-1ik2n8h"),f(r,"class","setting-element"),f(e,"class","setting-row"),R(e,"setting-disabled",s[4])},m(u,v){P(u,e,v),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,n),d||(h=q(o,"click",s[6]),d=!0)},p(u,[v]){v&4&&_e(i,u[2]),v&8&&f(t,"title",u[3]),v&8&&R(t,"setting-help",!!u[3]),v&32&&R(n,"bool-filled",u[5]),v&16&&R(e,"setting-disabled",u[4])},i:me,o:me,d(u){u&&g(e),d=!1,h()}}}function Of(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{settingDesc:o=""}=e,{disabled:n=!1}=e,l=i[a];const d=u=>{t(5,l=u)};lt(()=>(i.addListener(a,d),()=>{i.removeListener(a,d)}));const h=()=>i.set(a,!l);return s.$$set=u=>{"liveSetting"in u&&t(0,i=u.liveSetting),"settingKey"in u&&t(1,a=u.settingKey),"settingLabel"in u&&t(2,r=u.settingLabel),"settingDesc"in u&&t(3,o=u.settingDesc),"disabled"in u&&t(4,n=u.disabled)},[i,a,r,o,n,l,h]}class Nn extends Qe{constructor(e){super(),Ze(this,e,Of,Uf,Xe,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4})}}function Vf(s){let e,t,i,a,r,o,n,l,d,h,u,v,p,m=s[6][s[7]]+"",w,y,D;return{c(){e=_("div"),t=_("div"),i=$(s[2]),a=k(),r=_("div"),o=_("div"),n=_("div"),l=_("div"),d=$("◂"),h=k(),u=_("div"),v=$("▸"),p=k(),w=$(m),this.h()},l(L){e=b(L,"DIV",{class:!0});var T=C(e);t=b(T,"DIV",{class:!0,title:!0});var A=C(t);i=ee(A,s[2]),A.forEach(g),a=I(T),r=b(T,"DIV",{class:!0});var E=C(r);o=b(E,"DIV",{class:!0});var x=C(o);n=b(x,"DIV",{class:!0});var j=C(n);l=b(j,"DIV",{class:!0,style:!0});var K=C(l);d=ee(K,"◂"),K.forEach(g),h=I(j),u=b(j,"DIV",{class:!0,style:!0});var U=C(u);v=ee(U,"▸"),U.forEach(g),j.forEach(g),p=I(x),w=ee(x,m),x.forEach(g),E.forEach(g),T.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),R(t,"setting-help",!!s[3]),f(l,"class","enum-arrow svelte-71g5t7"),re(l,"text-align","left"),re(l,"opacity",!s[5]&&s[7]==0?"0":"1"),f(u,"class","enum-arrow svelte-71g5t7"),re(u,"text-align","right"),re(u,"opacity",!s[5]&&s[7]==s[6].length-1?"0":"1"),f(n,"class","enum-arrows svelte-71g5t7"),f(o,"class","enum-container svelte-71g5t7"),f(r,"class","setting-element"),f(e,"class","setting-row"),R(e,"setting-disabled",s[4])},m(L,T){P(L,e,T),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,n),c(n,l),c(l,d),c(n,h),c(n,u),c(u,v),c(o,p),c(o,w),y||(D=[q(l,"click",s[8]),q(u,"click",s[9])],y=!0)},p(L,[T]){T&4&&_e(i,L[2]),T&8&&f(t,"title",L[3]),T&8&&R(t,"setting-help",!!L[3]),T&160&&re(l,"opacity",!L[5]&&L[7]==0?"0":"1"),T&224&&re(u,"opacity",!L[5]&&L[7]==L[6].length-1?"0":"1"),T&192&&m!==(m=L[6][L[7]]+"")&&_e(w,m),T&16&&R(e,"setting-disabled",L[4])},i:me,o:me,d(L){L&&g(e),y=!1,at(D)}}}function Hf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{settingDesc:o=""}=e,{disabled:n=!1}=e,{wraparound:l=!0}=e,{labels:d}=e,h=i[a];const u=m=>{t(7,h=m)};lt(()=>(i.addListener(a,u),()=>{i.removeListener(a,u)}));const v=()=>{l?i.set(a,h-1<0?d.length-1:h-1):h>0&&i.set(a,h-1)},p=()=>{l?i.set(a,(h+1)%d.length):h<d.length-1&&i.set(a,h+1)};return s.$$set=m=>{"liveSetting"in m&&t(0,i=m.liveSetting),"settingKey"in m&&t(1,a=m.settingKey),"settingLabel"in m&&t(2,r=m.settingLabel),"settingDesc"in m&&t(3,o=m.settingDesc),"disabled"in m&&t(4,n=m.disabled),"wraparound"in m&&t(5,l=m.wraparound),"labels"in m&&t(6,d=m.labels)},[i,a,r,o,n,l,d,h,v,p]}class xn extends Qe{constructor(e){super(),Ze(this,e,Hf,Vf,Xe,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4,wraparound:5,labels:6})}}function zf(s){let e,t,i,a,r,o,n,l,d,h,u,v,p,m,w,y;return{c(){e=_("div"),t=_("div"),i=$(s[0]),a=k(),r=_("div"),o=_("div"),n=_("input"),l=k(),d=_("div"),h=_("div"),u=k(),v=_("div"),p=k(),m=_("div"),this.h()},l(D){e=b(D,"DIV",{class:!0});var L=C(e);t=b(L,"DIV",{class:!0,title:!0});var T=C(t);i=ee(T,s[0]),T.forEach(g),a=I(L),r=b(L,"DIV",{class:!0});var A=C(r);o=b(A,"DIV",{class:!0});var E=C(o);n=b(E,"INPUT",{class:!0,type:!0}),l=I(E),d=b(E,"DIV",{class:!0});var x=C(d);h=b(x,"DIV",{class:!0,style:!0}),C(h).forEach(g),u=I(x),v=b(x,"DIV",{class:!0}),C(v).forEach(g),p=I(x),m=b(x,"DIV",{class:!0,style:!0}),C(m).forEach(g),x.forEach(g),E.forEach(g),A.forEach(g),L.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[1]),R(t,"setting-help",!!s[1]),n.disabled=s[6],f(n,"class","slider-val svelte-9omzwl"),f(n,"type","number"),f(h,"class","slider-left svelte-9omzwl"),re(h,"flex-basis",s[5]+"%"),re(h,"margin-right",s[5]==0?"0":"4px"),R(h,"touch-track",s[6]),f(v,"class","slider-handle svelte-9omzwl"),R(v,"touch-track",s[6]),f(m,"class","slider-right svelte-9omzwl"),re(m,"flex-basis",100-s[5]+"%"),re(m,"margin-left",s[5]==100?"0":"4px"),R(m,"touch-track",s[6]),f(d,"class","slider-track svelte-9omzwl"),R(d,"touch-track",s[6]),f(o,"class","slider-cont svelte-9omzwl"),f(r,"class","setting-element"),f(e,"class","setting-row"),R(e,"setting-disabled",s[2])},m(D,L){P(D,e,L),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,n),Ys(n,s[3]),c(o,l),c(o,d),c(d,h),c(d,u),c(d,v),c(d,p),c(d,m),s[17](d),w||(y=[q(n,"input",s[16]),q(n,"change",s[10]),q(d,"mousedown",s[7]),q(d,"touchstart",s[8]),q(d,"touchmove",s[9])],w=!0)},p(D,[L]){L&1&&_e(i,D[0]),L&2&&f(t,"title",D[1]),L&2&&R(t,"setting-help",!!D[1]),L&64&&(n.disabled=D[6]),L&8&&Yl(n.value)!==D[3]&&Ys(n,D[3]),L&32&&re(h,"flex-basis",D[5]+"%"),L&32&&re(h,"margin-right",D[5]==0?"0":"4px"),L&64&&R(h,"touch-track",D[6]),L&64&&R(v,"touch-track",D[6]),L&32&&re(m,"flex-basis",100-D[5]+"%"),L&32&&re(m,"margin-left",D[5]==100?"0":"4px"),L&64&&R(m,"touch-track",D[6]),L&64&&R(d,"touch-track",D[6]),L&4&&R(e,"setting-disabled",D[2])},i:me,o:me,d(D){D&&g(e),s[17](null),w=!1,at(y)}}}function Ff(s,e,t){let i,a;ke(s,si,N=>t(6,a=N));let{liveSetting:r}=e,{settingKey:o}=e,{settingLabel:n}=e,{settingDesc:l=""}=e,{disabled:d=!1}=e,{min:h=0}=e,{max:u=100}=e,{precision:v=1}=e,p=u-h,m=r[o];m.toFixed&&(m=m.toFixed(v));let w,y,D,L,T;const A=N=>{t(3,m=N)};let E=!1;const x=N=>{E=N};lt(()=>{r.addListener(o,A),window.addEventListener("touchend",O);let N=si.subscribe(x);return()=>{r.removeListener(o,A),window.removeEventListener("mousemove",K),window.removeEventListener("touchmove",K),window.removeEventListener("touchend",O),N()}});let j;const K=N=>{let G;!E||window.innerWidth>window.innerHeight?G=Math.max(Math.min(1,(N.clientX-y)/D),0):G=Math.max(Math.min(1,(N.clientY-L)/T),0),G=G*p+h,G=Math.round(G*10**v)/10**v,r.set(o,G)},U=N=>{window.removeEventListener("mousemove",K)},Z=N=>{j=w.getBoundingClientRect(),y=j.left,D=j.width-10,L=j.top,T=j.height-10,K(N),window.addEventListener("mousemove",K),window.addEventListener("mouseup",U,{once:!0})},Q=N=>{window.addEventListener("touchmove",B,{passive:!1}),window.addEventListener("touchend",O),j=w.getBoundingClientRect(),y=j.left,D=j.width-10,L=j.top,T=j.height-10,B(N)},O=N=>{window.removeEventListener("touchmove",B),window.removeEventListener("touchend",O)},B=N=>{N.changedTouches.length&&(N.clientX=N.changedTouches[0].clientX,N.clientY=N.changedTouches[0].clientY,N.preventDefault(),N.stopPropagation(),K(N))},V=N=>{let G=N.target.value;G=Math.round(G*10**v)/10**v,G=Math.min(Math.max(h,G),u),G=""+G,G=parseFloat(G.replace(",",".")),r._validate(o,G)?r.set(o,G):N.target.value=Math.min(Math.max(h,m),u)};function z(){m=Yl(this.value),t(3,m)}function M(N){St[N?"unshift":"push"](()=>{w=N,t(4,w)})}return s.$$set=N=>{"liveSetting"in N&&t(11,r=N.liveSetting),"settingKey"in N&&t(12,o=N.settingKey),"settingLabel"in N&&t(0,n=N.settingLabel),"settingDesc"in N&&t(1,l=N.settingDesc),"disabled"in N&&t(2,d=N.disabled),"min"in N&&t(13,h=N.min),"max"in N&&t(14,u=N.max),"precision"in N&&t(15,v=N.precision)},s.$$.update=()=>{s.$$.dirty&24584&&t(5,i=Math.max(Math.min(100,(m-h)/(u-h)*100),0))},[n,l,d,m,w,i,a,Z,Q,B,V,r,o,h,u,v,z,M]}class Rn extends Qe{constructor(e){super(),Ze(this,e,Ff,zf,Xe,{liveSetting:11,settingKey:12,settingLabel:0,settingDesc:1,disabled:2,min:13,max:14,precision:15})}}function Mr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Er(s,e,t){const i=s.slice();return i[7]=e[t][0],i[8]=e[t][1],i}function Ar(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Gf(s){let e,t,i=Oe(Object.entries(s[1])),a=[];for(let o=0;o<i.length;o+=1)a[o]=Pr(Mr(s,i,o));const r=o=>te(a[o],1,1,()=>{a[o]=null});return{c(){for(let o=0;o<a.length;o+=1)a[o].c();e=De()},l(o){for(let n=0;n<a.length;n+=1)a[n].l(o);e=De()},m(o,n){for(let l=0;l<a.length;l+=1)a[l]&&a[l].m(o,n);P(o,e,n),t=!0},p(o,n){if(n&23){i=Oe(Object.entries(o[1]));let l;for(l=0;l<i.length;l+=1){const d=Mr(o,i,l);a[l]?(a[l].p(d,n),Y(a[l],1)):(a[l]=Pr(d),a[l].c(),Y(a[l],1),a[l].m(e.parentNode,e))}for(Fe(),l=i.length;l<a.length;l+=1)r(l);Ge()}},i(o){if(!t){for(let n=0;n<i.length;n+=1)Y(a[n]);t=!0}},o(o){a=a.filter(Boolean);for(let n=0;n<a.length;n+=1)te(a[n]);t=!1},d(o){o&&g(e),yt(a,o)}}}function Bf(s){let e,t,i=Oe(Object.entries(s[1])),a=[];for(let o=0;o<i.length;o+=1)a[o]=Ur(Er(s,i,o));const r=o=>te(a[o],1,1,()=>{a[o]=null});return{c(){for(let o=0;o<a.length;o+=1)a[o].c();e=De()},l(o){for(let n=0;n<a.length;n+=1)a[n].l(o);e=De()},m(o,n){for(let l=0;l<a.length;l+=1)a[l]&&a[l].m(o,n);P(o,e,n),t=!0},p(o,n){if(n&63){i=Oe(Object.entries(o[1]));let l;for(l=0;l<i.length;l+=1){const d=Er(o,i,l);a[l]?(a[l].p(d,n),Y(a[l],1)):(a[l]=Ur(d),a[l].c(),Y(a[l],1),a[l].m(e.parentNode,e))}for(Fe(),l=i.length;l<a.length;l+=1)r(l);Ge()}},i(o){if(!t){for(let n=0;n<i.length;n+=1)Y(a[n]);t=!0}},o(o){a=a.filter(Boolean);for(let n=0;n<a.length;n+=1)te(a[n]);t=!1},d(o){o&&g(e),yt(a,o)}}}function Tr(s){let e,t,i,a;const r=[jf,Wf,qf],o=[];function n(l,d){return l[12].type==Li.Boolean?0:l[12].type==Li.Enum?1:l[12].type==Li.Range?2:-1}return~(e=n(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(l){t&&t.l(l),i=De()},m(l,d){~e&&o[e].m(l,d),P(l,i,d),a=!0},p(l,d){let h=e;e=n(l),e===h?~e&&o[e].p(l,d):(t&&(Fe(),te(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(l,d):(t=o[e]=r[e](l),t.c()),Y(t,1),t.m(i.parentNode,i)):t=null)},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),~e&&o[e].d(l)}}}function qf(s){let e,t;return e=new Rn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.min=i[12].min),a&2&&(r.max=i[12].max),a&2&&(r.precision=i[12].precision),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Wf(s){let e,t;return e=new xn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.labels=i[12].labels),a&2&&(r.wraparound=i[12].wraparound),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function jf(s){let e,t;return e=new Nn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Pr(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&Tr(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),P(a,e,r),t=!0},p(a,r){!a[4]||!a[12].hideForTouchscreen?i?(i.p(a,r),r&18&&Y(i,1)):(i=Tr(a),i.c(),Y(i,1),i.m(e.parentNode,e)):i&&(Fe(),te(i,1,1,()=>{i=null}),Ge())},i(a){t||(Y(i),t=!0)},o(a){te(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function Nr(s){let e,t=s[7]+"",i,a,r,o="reset",n,l,d,h,u;function v(){return s[6](s[7])}let p=Oe(Object.entries(s[8])),m=[];for(let y=0;y<p.length;y+=1)m[y]=Rr(Ar(s,p,y));const w=y=>te(m[y],1,1,()=>{m[y]=null});return{c(){e=_("div"),i=$(t),a=k(),r=_("div"),r.textContent=o,n=k();for(let y=0;y<m.length;y+=1)m[y].c();l=De(),this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);i=ee(D,t),a=I(D),r=b(D,"DIV",{class:!0,"data-svelte-h":!0}),W(r)!=="svelte-1buwq7v"&&(r.textContent=o),D.forEach(g),n=I(y);for(let L=0;L<m.length;L+=1)m[L].l(y);l=De(),this.h()},h(){f(r,"class","setting-section-header-reset"),f(e,"class","setting-section-header")},m(y,D){P(y,e,D),c(e,i),c(e,a),c(e,r),P(y,n,D);for(let L=0;L<m.length;L+=1)m[L]&&m[L].m(y,D);P(y,l,D),d=!0,h||(u=q(r,"click",v),h=!0)},p(y,D){if(s=y,(!d||D&2)&&t!==(t=s[7]+"")&&_e(i,t),D&31){p=Oe(Object.entries(s[8]));let L;for(L=0;L<p.length;L+=1){const T=Ar(s,p,L);m[L]?(m[L].p(T,D),Y(m[L],1)):(m[L]=Rr(T),m[L].c(),Y(m[L],1),m[L].m(l.parentNode,l))}for(Fe(),L=p.length;L<m.length;L+=1)w(L);Ge()}},i(y){if(!d){for(let D=0;D<p.length;D+=1)Y(m[D]);d=!0}},o(y){m=m.filter(Boolean);for(let D=0;D<m.length;D+=1)te(m[D]);d=!1},d(y){y&&(g(e),g(n),g(l)),yt(m,y),h=!1,u()}}}function xr(s){let e,t,i,a;const r=[Xf,Kf,Yf],o=[];function n(l,d){return l[12].type==Li.Boolean?0:l[12].type==Li.Enum?1:l[12].type==Li.Range?2:-1}return~(e=n(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(l){t&&t.l(l),i=De()},m(l,d){~e&&o[e].m(l,d),P(l,i,d),a=!0},p(l,d){let h=e;e=n(l),e===h?~e&&o[e].p(l,d):(t&&(Fe(),te(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(l,d):(t=o[e]=r[e](l),t.c()),Y(t,1),t.m(i.parentNode,i)):t=null)},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),~e&&o[e].d(l)}}}function Yf(s){let e,t;return e=new Rn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.min=i[12].min),a&2&&(r.max=i[12].max),a&2&&(r.precision=i[12].precision),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Kf(s){let e,t;return e=new xn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.labels=i[12].labels),a&2&&(r.wraparound=i[12].wraparound),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Xf(s){let e,t;return e=new Nn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Rr(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&xr(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),P(a,e,r),t=!0},p(a,r){!a[4]||!a[12].hideForTouchscreen?i?(i.p(a,r),r&18&&Y(i,1)):(i=xr(a),i.c(),Y(i,1),i.m(e.parentNode,e)):i&&(Fe(),te(i,1,1,()=>{i=null}),Ge())},i(a){t||(Y(i),t=!0)},o(a){te(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function Ur(s){let e,t,i=(!s[4]||!s[8].hideForTouchscreen)&&Nr(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),P(a,e,r),t=!0},p(a,r){!a[4]||!a[8].hideForTouchscreen?i?(i.p(a,r),r&18&&Y(i,1)):(i=Nr(a),i.c(),Y(i,1),i.m(e.parentNode,e)):i&&(Fe(),te(i,1,1,()=>{i=null}),Ge())},i(a){t||(Y(i),t=!0)},o(a){te(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function Qf(s){let e,t,i,a;const r=[Bf,Gf],o=[];function n(l,d){return l[1].oneSection?1:0}return t=n(s),i=o[t]=r[t](s),{c(){e=_("div"),i.c(),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);i.l(d),d.forEach(g),this.h()},h(){f(e,"class","settings-list")},m(l,d){P(l,e,d),o[t].m(e,null),a=!0},p(l,[d]){let h=t;t=n(l),t===h?o[t].p(l,d):(Fe(),te(o[h],1,1,()=>{o[h]=null}),Ge(),i=o[t],i?i.p(l,d):(i=o[t]=r[t](l),i.c()),Y(i,1),i.m(e,null))},i(l){a||(Y(i),a=!0)},o(l){te(i),a=!1},d(l){l&&g(e),o[t].d()}}}function Zf(s,e,t){let i;ke(s,si,h=>t(4,i=h));let{liveSetting:a}=e,{settingsMeta:r}=e,o=[],n=[];lt(()=>{let h=[],u=[];for(let v in r)for(let p in r[v]){if(r[v][p].overrides){let m=w=>{t(2,o=w?r[v][p].overrides:[])};h.push([p,m]),a.addListener(p,m)}if(r[v][p].enables){let m=w=>{t(3,n=w?[]:r[v][p].enables)};u.push([p,m]),a.addListener(p,m)}}return()=>{for(let v of h)a.removeListener(v[0],v[1]);h.length=0;for(let v of u)a.removeListener(v[0],v[1]);u.length=0}});function l(h){if(!(h in r)){console.warn("Cannot reset unknown section to default: "+h);return}for(let u in r[h])u!="hideForTouchscreen"&&a.set(u)}const d=h=>l(h);return s.$$set=h=>{"liveSetting"in h&&t(0,a=h.liveSetting),"settingsMeta"in h&&t(1,r=h.settingsMeta)},[a,r,o,n,i,l,d]}class is extends Qe{constructor(e){super(),Ze(this,e,Zf,Qf,Xe,{liveSetting:0,settingsMeta:1})}}function Or(s){let e,t,i,a,r,o;return{c(){e=_("div"),t=_("div"),i=k(),a=_("div"),this.h()},l(n){e=b(n,"DIV",{class:!0});var l=C(e);t=b(l,"DIV",{class:!0,style:!0}),C(t).forEach(g),i=I(l),a=b(l,"DIV",{class:!0}),C(a).forEach(g),l.forEach(g),this.h()},h(){f(t,"class","audio-slider-handle svelte-1hs4ew6"),re(t,"right",(100-s[4]*100)*.8+"%"),f(a,"class","audio-slider-track svelte-1hs4ew6"),f(e,"class","audio-slider svelte-1hs4ew6")},m(n,l){P(n,e,l),c(e,t),c(e,i),c(e,a),s[10](e),r||(o=[q(e,"mousedown",s[8]),q(e,"touchstart",s[8]),q(e,"touchmove",s[9])],r=!0)},p(n,l){l&16&&re(t,"right",(100-n[4]*100)*.8+"%")},d(n){n&&g(e),s[10](null),r=!1,at(o)}}}function Jf(s){let e,t,i,a,r,o,n=s[1]&&Or(s);return{c(){e=_("div"),t=_("img"),a=k(),n&&n.c(),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);t=b(d,"IMG",{class:!0,src:!0}),a=I(d),n&&n.l(d),d.forEach(g),this.h()},h(){f(t,"class","ui-settings-bar-icon"),Tt(t.src,i="./img/ico_volume_"+(s[3]?"off":"on")+".svg")||f(t,"src",i),f(e,"class","audio-control svelte-1hs4ew6")},m(l,d){P(l,e,d),c(e,t),c(e,a),n&&n.m(e,null),r||(o=[q(t,"click",s[7]),q(e,"mouseenter",s[11]),q(e,"mouseleave",s[12])],r=!0)},p(l,[d]){d&8&&!Tt(t.src,i="./img/ico_volume_"+(l[3]?"off":"on")+".svg")&&f(t,"src",i),l[1]?n?n.p(l,d):(n=Or(l),n.c(),n.m(e,null)):n&&(n.d(1),n=null)},i:me,o:me,d(l){l&&g(e),n&&n.d(),r=!1,at(o)}}}function $f(s,e,t){let i=!1,a=!1,r=!1,o=.5,n=.5,l=!1,d,h,u=!1;const v=x=>{u=x};let{onHasFocus:p=()=>{}}=e;lt(()=>{_s.addListener("master",j=>{t(3,r=j==0),t(4,n=j)}),pe.addListener(mi.Mute,m);let x=si.subscribe(v);return()=>{pe.removeListener(mi.Mute,m),x()}});const m=()=>{r?_s.set("master",o):(o=n,_s.set("master",0))},w=x=>{h=d.getBoundingClientRect(),t(5,l=!0),y(x),window.addEventListener("mousemove",L),window.addEventListener("mouseup",D,{once:!0})},y=x=>{var j;(j=x.changedTouches)!=null&&j.length&&(x.clientX=x.changedTouches[0].clientX,x.clientY=x.changedTouches[0].clientY),x.preventDefault(),x.stopPropagation(),L(x)},D=x=>{t(5,l=!1),a||t(1,i=!1),p(i),window.removeEventListener("mousemove",L)},L=x=>{let j;!u||window.innerWidth>window.innerHeight?j=(x.clientX-h.left-h.width*.2)/(h.width*.8):j=(x.clientY-h.top-h.height*.2)/(h.height*.8),_s.set("master",j)};function T(x){St[x?"unshift":"push"](()=>{d=x,t(6,d)})}const A=()=>{p(!0),t(2,a=!0),t(1,i=!0)},E=()=>{t(2,a=!1),t(1,i=l),p(i)};return s.$$set=x=>{"onHasFocus"in x&&t(0,p=x.onHasFocus)},[p,i,a,r,n,l,d,m,w,y,T,A,E]}class eu extends Qe{constructor(e){super(),Ze(this,e,$f,Jf,Xe,{onHasFocus:0})}}const vs={Forward:"Forwards",Backward:"Backwards",Left:"Left",Right:"Right",Boost:"Boost",Handbrake:"Handbrake",ToggleHandbrake:"Toggle handbrake",Autodrive:"Toggle autodrive",AutodriveMode:"Toggle autodrive mode",Reset:"Reset",Headlights:"Toggle headlights",StickySteer:"Locked steering",NextScene:"Next scene",PrevScene:"Prev scene",CameraMode:"Change camera",Mute:"Mute",Pause:"Pause",ToggleUI:"Toggle UI",ToggleCinecam:"Toggle cinecam",ToggleDebug:"Toggle debug overlay",ToggleSpeedControl:"Toggle cruise control",ToggleSpeedControlMode:"Toggle cruise control mode",IncSpeedControl:"Cruise control increase",DecSpeedControl:"Cruise control decrease",CameraLeft:"Camera left",CameraRight:"Camera right",CameraUp:"Camera up",CameraDown:"Camera down"};function Vr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function tu(s){let e;return{c(){e=$("reset")},l(t){e=ee(t,"reset")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function iu(s){let e;return{c(){e=$("confirm")},l(t){e=ee(t,"confirm")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function Hr(s){let e,t="+",i,a;function r(...o){return s[7](s[11],...o)}return{c(){e=_("div"),e.textContent=t,this.h()},l(o){e=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(o,n){P(o,e,n),i||(a=q(e,"click",r),i=!0)},p(o,n){s=o},d(o){o&&g(e),i=!1,a()}}}function zr(s){let e=(s[11]==s[0]?"Press a key":s[12].replace("Key",""))+"",t;return{c(){t=$(e)},l(i){t=ee(i,e)},m(i,a){P(i,t,a)},p(i,a){a&5&&e!==(e=(i[11]==i[0]?"Press a key":i[12].replace("Key",""))+"")&&_e(t,e)},d(i){i&&g(t)}}}function Fr(s){let e,t,i=vs[s[11]]+"",a,r,o,n,l,d,h,u,v=s[12]&&s[0]!=s[11]&&Hr(s),p=(s[12]||s[0]==s[11])&&zr(s);function m(){return s[8](s[11])}return{c(){e=_("div"),t=_("div"),a=$(i),r=k(),o=_("div"),n=_("div"),v&&v.c(),l=k(),p&&p.c(),d=k(),this.h()},l(w){e=b(w,"DIV",{class:!0});var y=C(e);t=b(y,"DIV",{class:!0});var D=C(t);a=ee(D,i),D.forEach(g),r=I(y),o=b(y,"DIV",{class:!0});var L=C(o);n=b(L,"DIV",{class:!0});var T=C(n);v&&v.l(T),l=I(T),p&&p.l(T),T.forEach(g),L.forEach(g),d=I(y),y.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(n,"class","map-element"),R(n,"map-element-mapping",s[11]==s[0]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(w,y){P(w,e,y),c(e,t),c(t,a),c(e,r),c(e,o),c(o,n),v&&v.m(n,null),c(n,l),p&&p.m(n,null),c(e,d),h||(u=q(o,"click",m),h=!0)},p(w,y){s=w,y&4&&i!==(i=vs[s[11]]+"")&&_e(a,i),s[12]&&s[0]!=s[11]?v?v.p(s,y):(v=Hr(s),v.c(),v.m(n,l)):v&&(v.d(1),v=null),s[12]||s[0]==s[11]?p?p.p(s,y):(p=zr(s),p.c(),p.m(n,null)):p&&(p.d(1),p=null),y&5&&R(n,"map-element-mapping",s[11]==s[0])},d(w){w&&g(e),v&&v.d(),p&&p.d(),h=!1,u()}}}function su(s){let e,t,i,a,r,o,n;function l(p,m){return p[1]?iu:tu}let d=l(s),h=d(s),u=Oe(Object.entries(s[2])),v=[];for(let p=0;p<u.length;p+=1)v[p]=Fr(Vr(s,u,p));return{c(){e=_("div"),t=_("div"),i=$(`Mapping\r
        `),a=_("div"),h.c(),r=k();for(let p=0;p<v.length;p+=1)v[p].c();this.h()},l(p){e=b(p,"DIV",{class:!0,style:!0});var m=C(e);t=b(m,"DIV",{class:!0});var w=C(t);i=ee(w,`Mapping\r
        `),a=b(w,"DIV",{class:!0});var y=C(a);h.l(y),y.forEach(g),w.forEach(g),r=I(m);for(let D=0;D<v.length;D+=1)v[D].l(m);m.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),re(e,"padding-top","1rem")},m(p,m){P(p,e,m),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r);for(let w=0;w<v.length;w+=1)v[w]&&v[w].m(e,null);o||(n=q(a,"click",s[6]),o=!0)},p(p,[m]){if(d!==(d=l(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(a,null))),m&29){u=Oe(Object.entries(p[2]));let w;for(w=0;w<u.length;w+=1){const y=Vr(p,u,w);v[w]?v[w].p(y,m):(v[w]=Fr(y),v[w].c(),v[w].m(e,null))}for(;w<v.length;w+=1)v[w].d(1);v.length=u.length}},i:me,o:me,d(p){p&&g(e),h.d(),yt(v,p),o=!1,n()}}}function au(s,e,t){let i=null;function a(p){if(i!=null){for(let m in ei.mapping)ei.mapping[m]==p.code&&(ei.mapping[m]=null);ei.set("mapping",{...ei.mapping,[i]:p.code}),t(0,i=null),Le.unlockKeys("keymap")}}function r(p){if(i==p){t(0,i=null),window.removeEventListener("keydown",a),Le.unlockKeys("keymap");return}i==null&&(window.addEventListener("keydown",a,{once:!0}),Le.lockKeys("keymap")),t(0,i=p)}function o(p){ei.set("mapping",{...ei.mapping,[p]:null})}let n=!1;function l(){n?(ei.set("mapping",{...Pd}),t(1,n=!1)):t(1,n=!0)}let d=ei.mapping;return lt(()=>(ei.addListener("mapping",p=>{t(2,d=p)}),()=>{window.removeEventListener("keydown",a),Le.unlockKeys("keymap")})),[i,n,d,r,o,l,()=>l(),(p,m)=>{o(p),m.stopPropagation()},p=>r(p)]}class ou extends Qe{constructor(e){super(),Ze(this,e,au,su,Xe,{})}}function Gr(s,e,t){const i=s.slice();return i[25]=e[t][0],i[26]=e[t][1],i}function ru(s){let e;return{c(){e=$("reset")},l(t){e=ee(t,"reset")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function lu(s){let e;return{c(){e=$("confirm")},l(t){e=ee(t,"confirm")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function nu(s){let e,t=Oe(Object.entries(s[3])),i=[];for(let a=0;a<t.length;a+=1)i[a]=jr(Gr(s,t,a));return{c(){for(let a=0;a<i.length;a+=1)i[a].c();e=De()},l(a){for(let r=0;r<i.length;r+=1)i[r].l(a);e=De()},m(a,r){for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(a,r);P(a,e,r)},p(a,r){if(r&32462){t=Oe(Object.entries(a[3]));let o;for(o=0;o<t.length;o+=1){const n=Gr(a,t,o);i[o]?i[o].p(n,r):(i[o]=jr(n),i[o].c(),i[o].m(e.parentNode,e))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},d(a){a&&g(e),yt(i,a)}}}function du(s){let e,t,i=s[4]+1+"",a,r;return{c(){e=_("div"),t=$("Controller "),a=$(i),r=$(" not detected"),this.h()},l(o){e=b(o,"DIV",{style:!0});var n=C(e);t=ee(n,"Controller "),a=ee(n,i),r=ee(n," not detected"),n.forEach(g),this.h()},h(){re(e,"font-weight","600"),re(e,"text-align","center"),re(e,"font-style","italic")},m(o,n){P(o,e,n),c(e,t),c(e,a),c(e,r)},p(o,n){n&16&&i!==(i=o[4]+1+"")&&_e(a,i)},d(o){o&&g(e)}}}function Br(s){let e,t="+",i,a,r,o;function n(...d){return s[16](s[25],...d)}let l=s[26].type==Ni.Axis&&qr(s);return{c(){e=_("div"),e.textContent=t,i=k(),l&&l.c(),a=De(),this.h()},l(d){e=b(d,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-14ayu74"&&(e.textContent=t),i=I(d),l&&l.l(d),a=De(),this.h()},h(){f(e,"class","map-element-delete")},m(d,h){P(d,e,h),P(d,i,h),l&&l.m(d,h),P(d,a,h),r||(o=q(e,"click",n),r=!0)},p(d,h){s=d,s[26].type==Ni.Axis?l?l.p(s,h):(l=qr(s),l.c(),l.m(a.parentNode,a)):l&&(l.d(1),l=null)},d(d){d&&(g(e),g(i),g(a)),l&&l.d(d),r=!1,o()}}}function qr(s){let e,t,i,a;function r(d,h){return d[26].sign<0?hu:cu}let o=r(s),n=o(s);function l(...d){return s[17](s[26],...d)}return{c(){e=_("div"),n.c(),this.h()},l(d){e=b(d,"DIV",{class:!0,title:!0});var h=C(e);n.l(h),h.forEach(g),this.h()},h(){f(e,"class","axis-mode-toggle svelte-6wmc2y"),f(e,"title",t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])},m(d,h){P(d,e,h),n.m(e,null),i||(a=q(e,"click",l),i=!0)},p(d,h){s=d,o===(o=r(s))&&n?n.p(s,h):(n.d(1),n=o(s),n&&(n.c(),n.m(e,null))),h&8&&t!==(t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])&&f(e,"title",t)},d(d){d&&g(e),n.d(),i=!1,a()}}}function cu(s){let e,t=s[11][s[26].mode??0]+"",i;return{c(){e=new Ga(!1),i=De(),this.h()},l(a){e=Ba(a,!1),i=De(),this.h()},h(){e.a=i},m(a,r){e.m(t,a,r),P(a,i,r)},p(a,r){r&8&&t!==(t=a[11][a[26].mode??0]+"")&&e.p(t)},d(a){a&&(g(i),e.d())}}}function hu(s){let e,t=s[12][s[26].mode??0]+"",i;return{c(){e=new Ga(!1),i=De(),this.h()},l(a){e=Ba(a,!1),i=De(),this.h()},h(){e.a=i},m(a,r){e.m(t,a,r),P(a,i,r)},p(a,r){r&8&&t!==(t=a[12][a[26].mode??0]+"")&&e.p(t)},d(a){a&&(g(i),e.d())}}}function Wr(s){let e=(s[25]==s[1]?"Press an input":s[9](s[26]))+"",t;return{c(){t=$(e)},l(i){t=ee(i,e)},m(i,a){P(i,t,a)},p(i,a){a&10&&e!==(e=(i[25]==i[1]?"Press an input":i[9](i[26]))+"")&&_e(t,e)},d(i){i&&g(t)}}}function jr(s){let e,t,i=vs[s[25]]+"",a,r,o,n,l,d,h,u,v,p,m=s[26]&&s[1]!=s[25]&&Br(s),w=(s[26]||s[1]==s[25])&&Wr(s);function y(){return s[18](s[25])}return{c(){e=_("div"),t=_("div"),a=$(i),r=k(),o=_("div"),n=_("div"),m&&m.c(),l=k(),w&&w.c(),d=k(),h=_("div"),u=k(),this.h()},l(D){e=b(D,"DIV",{class:!0});var L=C(e);t=b(L,"DIV",{class:!0});var T=C(t);a=ee(T,i),T.forEach(g),r=I(L),o=b(L,"DIV",{class:!0});var A=C(o);n=b(A,"DIV",{class:!0});var E=C(n);m&&m.l(E),l=I(E),w&&w.l(E),d=I(E),h=b(E,"DIV",{class:!0,style:!0}),C(h).forEach(g),E.forEach(g),A.forEach(g),u=I(L),L.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(h,"class","gamepad-value svelte-6wmc2y"),re(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),f(n,"class","map-element"),R(n,"map-element-mapping",s[25]==s[1]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(D,L){P(D,e,L),c(e,t),c(t,a),c(e,r),c(e,o),c(o,n),m&&m.m(n,null),c(n,l),w&&w.m(n,null),c(n,d),c(n,h),c(e,u),v||(p=q(o,"click",y),v=!0)},p(D,L){s=D,L&8&&i!==(i=vs[s[25]]+"")&&_e(a,i),s[26]&&s[1]!=s[25]?m?m.p(s,L):(m=Br(s),m.c(),m.m(n,l)):m&&(m.d(1),m=null),s[26]||s[1]==s[25]?w?w.p(s,L):(w=Wr(s),w.c(),w.m(n,d)):w&&(w.d(1),w=null),L&12&&re(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),L&10&&R(n,"map-element-mapping",s[25]==s[1])},d(D){D&&g(e),m&&m.d(),w&&w.d(),v=!1,p()}}}function fu(s){let e,t,i,a,r,o,n;function l(m,w){return m[5]?lu:ru}let d=l(s),h=d(s);function u(m,w){return m[0]==null?du:nu}let v=u(s),p=v(s);return{c(){e=_("div"),t=_("div"),i=$(`Mapping\r
        `),a=_("div"),h.c(),r=k(),p.c(),this.h()},l(m){e=b(m,"DIV",{class:!0,style:!0});var w=C(e);t=b(w,"DIV",{class:!0});var y=C(t);i=ee(y,`Mapping\r
        `),a=b(y,"DIV",{class:!0});var D=C(a);h.l(D),D.forEach(g),y.forEach(g),r=I(w),p.l(w),w.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),re(e,"padding-top","1rem")},m(m,w){P(m,e,w),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r),p.m(e,null),o||(n=q(a,"click",s[15]),o=!0)},p(m,[w]){d!==(d=l(m))&&(h.d(1),h=d(m),h&&(h.c(),h.m(a,null))),v===(v=u(m))&&p?p.p(m,w):(p.d(1),p=v(m),p&&(p.c(),p.m(e,null)))},i:me,o:me,d(m){m&&g(e),h.d(),p.d(),o=!1,n()}}}function uu(s,e,t){let i=[],a=null,r=null,o;function n(O){if(r==O){t(1,r=null);return}t(1,r=O),o={axes:[...a.axes],buttons:a.buttons.map(B=>({pressed:B.pressed,value:B.value}))}}function l(O){wt.set("mapping",{...wt.mapping,[O]:null})}let d={},h=wt.mapping;function u(O,B=!1){t(3,h=O)}let v=wt.controllerIndex;function p(O){t(4,v=O)}let m=!1;function w(){var O;if(i=((O=navigator.getGamepads)==null?void 0:O.call(navigator))||[],!m&&i.length){if(i[v])m=!0;else for(let B=0;B<i.length;B++)if(i[B]){m=!0,wt.controllerIndexWasSet||wt.set("controllerIndex",B);break}}if(t(0,a=i[wt.controllerIndex]),!a){t(1,r=!1);return}if(r){let B;for(B=0;B<a.axes.length;B++)if(o.axes[B]-a.axes[B]>.15){let V=0;o.axes[B]>.5&&(V=2),wt.set("mapping",{...wt.mapping,[r]:{type:Ni.Axis,index:B,sign:-1,max:1,mode:V}}),t(1,r=null);break}else if(o.axes[B]-a.axes[B]<-.15){let V=0;o.axes[B]<-.5&&(V=2),wt.set("mapping",{...wt.mapping,[r]:{type:Ni.Axis,index:B,sign:1,max:1,mode:V}}),t(1,r=null);break}if(r){for(B=0;B<a.buttons.length;B++)if(o.buttons[B].pressed!=a.buttons[B].pressed||Math.abs(o.buttons[B].value-a.buttons[B].value)>.2){wt.set("mapping",{...wt.mapping,[r]:{type:Ni.Button,index:B}}),t(1,r=null);break}}}else{let B={},V,z;for(V in h)if(z=h[V],z)if(z.type==Ni.Axis){let M=a.axes[z.index];z.sign<0?z.mode==2?M=1-Math.max(0,M):z.mode==1?M=1-(M+1)/2:M=Math.min(1,Math.max(0,-M)):z.mode==2?M=Math.max(0,-M):z.mode==1?M=(M+1)/2:M=Math.max(0,Math.min(1,M)),B[V]=M}else z.type==Ni.Button&&(B[V]=a.buttons[z.index].value);else B[V]=0;t(2,d=B)}}lt(()=>{wt.addListener("mapping",u),wt.addListener("controllerIndex",p),pe.lockGamepad();let O=setInterval(w,25);return()=>{clearInterval(O),wt.removeListener("mapping",u),wt.removeListener("controllerIndex",p),pe.unlockGamepad()}});let y=!1;function D(){y?(wt.set("mapping",{...Nd}),t(5,y=!1)):t(5,y=!0)}function L(O){return O.type==Ni.Axis?"Axis "+O.index+(O.sign<0?" [-]":" [+]"):"Button "+O.index}function T(O){O.mode?O.mode=(O.mode+1)%3:O.mode=1,wt.set("mapping",h,!1,!0)}return[a,r,d,h,v,y,n,l,D,L,T,["0 &#9698; 1","-1 &#9698; 1","-1 &#9698; 0"],["0 &#9698; -1","1 &#9698; -1","1 &#9698; 0"],["Axis range begins at 0 and ends at 1","Axis range begins at -1 and ends at 1","Axis range begins at -1 and ends at 0"],["Axis range begins at 0 and ends at -1","Axis range begins at 1 and ends at -1","Axis range begins at 1 and ends at 0"],()=>D(),(O,B)=>{l(O),B.stopPropagation()},(O,B)=>{T(O),B.stopPropagation()},O=>n(O)]}class vu extends Qe{constructor(e){super(),Ze(this,e,uu,fu,Xe,{})}}function Yr(s,e,t){const i=s.slice();return i[46]=e[t],i}function Kr(s,e,t){const i=s.slice();return i[49]=e[t][0],i[50]=e[t][1],i}function Xr(s,e,t){const i=s.slice();return i[53]=e[t],i}function Qr(s){let e,t,i,a="+ New profile",r,o,n=Oe(s[1]),l=[];for(let d=0;d<n.length;d+=1)l[d]=Zr(Xr(s,n,d));return{c(){e=_("div");for(let d=0;d<l.length;d+=1)l[d].c();t=k(),i=_("div"),i.textContent=a,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);for(let u=0;u<l.length;u+=1)l[u].l(h);t=I(h),i=b(h,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(i)!=="svelte-1c7vjvm"&&(i.textContent=a),h.forEach(g),this.h()},h(){f(i,"class","profile-select-list-item svelte-iyvwtm"),re(i,"font-style","italic"),re(i,"color","var(--sr-primary-75)"),f(e,"class","profile-select-list svelte-iyvwtm")},m(d,h){P(d,e,h);for(let u=0;u<l.length;u+=1)l[u]&&l[u].m(e,null);c(e,t),c(e,i),r||(o=q(i,"click",s[29]),r=!0)},p(d,h){if(h[0]&262146){n=Oe(d[1]);let u;for(u=0;u<n.length;u+=1){const v=Xr(d,n,u);l[u]?l[u].p(v,h):(l[u]=Zr(v),l[u].c(),l[u].m(e,t))}for(;u<l.length;u+=1)l[u].d(1);l.length=n.length}},d(d){d&&g(e),yt(l,d),r=!1,o()}}}function Zr(s){let e,t=s[53]+"",i,a,r;function o(...n){return s[28](s[53],...n)}return{c(){e=_("div"),i=$(t),this.h()},l(n){e=b(n,"DIV",{class:!0});var l=C(e);i=ee(l,t),l.forEach(g),this.h()},h(){f(e,"class","profile-select-list-item svelte-iyvwtm")},m(n,l){P(n,e,l),c(e,i),a||(r=q(e,"click",o),a=!0)},p(n,l){s=n,l[0]&2&&t!==(t=s[53]+"")&&_e(i,t)},d(n){n&&g(e),a=!1,r()}}}function mu(s){let e,t,i="Error: Please load a valid .roads file",a,r,o="DISMISS",n,l;return{c(){e=_("div"),t=_("div"),t.textContent=i,a=k(),r=_("div"),r.textContent=o,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);t=b(h,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-fngkdw"&&(t.textContent=i),a=I(h),r=b(h,"DIV",{class:!0,"data-svelte-h":!0}),W(r)!=="svelte-jftli3"&&(r.textContent=o),h.forEach(g),this.h()},h(){f(t,"class","profile-msg-msg svelte-iyvwtm"),f(r,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(d,h){P(d,e,h),c(e,t),c(e,a),c(e,r),n||(l=q(r,"click",s[25]),n=!0)},p:me,d(d){d&&g(e),n=!1,l()}}}function gu(s){let e,t,i,a,r,o,n,l,d="OVERWRITE",h,u,v="CANCEL",p,m;return{c(){e=_("div"),t=_("div"),i=$("Overwrite existing profile "),a=_("span"),r=$(s[8]),o=$("?"),n=k(),l=_("div"),l.textContent=d,h=k(),u=_("div"),u.textContent=v,this.h()},l(w){e=b(w,"DIV",{class:!0});var y=C(e);t=b(y,"DIV",{class:!0});var D=C(t);i=ee(D,"Overwrite existing profile "),a=b(D,"SPAN",{style:!0});var L=C(a);r=ee(L,s[8]),L.forEach(g),o=ee(D,"?"),D.forEach(g),n=I(y),l=b(y,"DIV",{class:!0,"data-svelte-h":!0}),W(l)!=="svelte-ayc6iv"&&(l.textContent=d),h=I(y),u=b(y,"DIV",{class:!0,"data-svelte-h":!0}),W(u)!=="svelte-1hop0aj"&&(u.textContent=v),y.forEach(g),this.h()},h(){re(a,"font-weight","1000"),f(t,"class","profile-msg-msg svelte-iyvwtm"),f(l,"class","profile-msg-action svelte-iyvwtm"),f(u,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(w,y){P(w,e,y),c(e,t),c(t,i),c(t,a),c(a,r),c(t,o),c(e,n),c(e,l),c(e,h),c(e,u),p||(m=[q(l,"click",s[24]),q(u,"click",s[25])],p=!0)},p(w,y){y[0]&256&&_e(r,w[8])},d(w){w&&g(e),p=!1,at(m)}}}function Jr(s){let e,t,i=s[50].readable+"",a,r,o,n=s[50].convert(s[2][s[49]])+"",l;return{c(){e=_("div"),t=_("div"),a=$(i),r=k(),o=_("div"),l=$(n),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);t=b(h,"DIV",{class:!0});var u=C(t);a=ee(u,i),u.forEach(g),r=I(h),o=b(h,"DIV",{class:!0,style:!0});var v=C(o);l=ee(v,n),v.forEach(g),h.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(o,"class","setting-value"),re(o,"font-family","Sono"),f(e,"class","setting-row")},m(d,h){P(d,e,h),c(e,t),c(t,a),c(e,r),c(e,o),c(o,l)},p(d,h){h[0]&4&&n!==(n=d[50].convert(d[2][d[49]])+"")&&_e(l,n)},d(d){d&&g(e)}}}function $r(s){let e,t="Worlds",i,a;function r(l,d){return l[10].length?_u:pu}let o=r(s),n=o(s);return{c(){e=_("div"),e.textContent=t,i=k(),n.c(),a=De(),this.h()},l(l){e=b(l,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1ak7xmu"&&(e.textContent=t),i=I(l),n.l(l),a=De(),this.h()},h(){f(e,"class","setting-section-header")},m(l,d){P(l,e,d),P(l,i,d),n.m(l,d),P(l,a,d)},p(l,d){o===(o=r(l))&&n?n.p(l,d):(n.d(1),n=o(l),n&&(n.c(),n.m(a.parentNode,a)))},d(l){l&&(g(e),g(i),g(a)),n.d(l)}}}function pu(s){let e,t="No worlds yet driven";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(e)!=="svelte-viu36h"&&(e.textContent=t),this.h()},h(){f(e,"class","setting-row"),re(e,"text-align","center"),re(e,"font-style","italic")},m(i,a){P(i,e,a)},p:me,d(i){i&&g(e)}}}function _u(s){let e,t=Oe(s[10]),i=[];for(let a=0;a<t.length;a+=1)i[a]=el(Yr(s,t,a));return{c(){e=_("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=b(a,"DIV",{class:!0});var r=C(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","worlds svelte-iyvwtm")},m(a,r){P(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,r){if(r[0]&4203520){t=Oe(a[10]);let o;for(o=0;o<t.length;o+=1){const n=Yr(a,t,o);i[o]?i[o].p(n,r):(i[o]=el(n),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},d(a){a&&g(e),yt(i,a)}}}function el(s){let e,t,i=s[46].key+"",a,r,o=s[46].dist+"",n,l,d,h,u=s[46].hash+"",v,p,m,w;function y(...D){return s[35](s[46],...D)}return{c(){e=_("div"),t=_("div"),a=$(i),r=$(" ("),n=$(o),l=$(")"),d=k(),h=_("div"),v=$(u),p=k(),this.h()},l(D){e=b(D,"DIV",{class:!0});var L=C(e);t=b(L,"DIV",{class:!0});var T=C(t);a=ee(T,i),r=ee(T," ("),n=ee(T,o),l=ee(T,")"),T.forEach(g),d=I(L),h=b(L,"DIV",{class:!0,style:!0});var A=C(h);v=ee(A,u),A.forEach(g),p=I(L),L.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(h,"class","setting-value"),re(h,"font-family","Sono"),f(e,"class","setting-row copiable svelte-iyvwtm"),R(e,"copied",s[46].i==s[13])},m(D,L){P(D,e,L),c(e,t),c(t,a),c(t,r),c(t,n),c(t,l),c(e,d),c(e,h),c(h,v),c(e,p),m||(w=q(e,"click",y),m=!0)},p(D,L){s=D,L[0]&1024&&i!==(i=s[46].key+"")&&_e(a,i),L[0]&1024&&o!==(o=s[46].dist+"")&&_e(n,o),L[0]&1024&&u!==(u=s[46].hash+"")&&_e(v,u),L[0]&9216&&R(e,"copied",s[46].i==s[13])},d(D){D&&g(e),m=!1,w()}}}function bu(s){let e,t,i,a,r,o,n="≡",l,d,h,u,v,p,m,w,y,D,L,T,A="Overview",E,x,j,K,U=s[11]&&Qr(s);function Z(M,N){if(M[7])return gu;if(M[9])return mu}let Q=Z(s),O=Q&&Q(s),B=Oe(Object.entries(Vo)),V=[];for(let M=0;M<B.length;M+=1)V[M]=Jr(Kr(s,B,M));let z=s[14]==!1&&$r(s);return{c(){e=_("div"),t=_("div"),i=_("input"),a=k(),r=_("div"),o=_("div"),o.textContent=n,l=k(),U&&U.c(),d=k(),h=_("div"),u=$(`Export\r
            `),v=_("a"),p=k(),m=_("div"),w=$(`Load\r
            `),y=_("input"),D=k(),O&&O.c(),L=k(),T=_("div"),T.textContent=A,E=k();for(let M=0;M<V.length;M+=1)V[M].c();x=k(),z&&z.c(),this.h()},l(M){e=b(M,"DIV",{class:!0});var N=C(e);t=b(N,"DIV",{class:!0});var G=C(t);i=b(G,"INPUT",{class:!0,placeholder:!0}),a=I(G),r=b(G,"DIV",{class:!0});var se=C(r);o=b(se,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(o)!=="svelte-edkqep"&&(o.textContent=n),l=I(se),U&&U.l(se),se.forEach(g),d=I(G),h=b(G,"DIV",{class:!0,title:!0});var ne=C(h);u=ee(ne,`Export\r
            `),v=b(ne,"A",{download:!0,target:!0,rel:!0,style:!0}),C(v).forEach(g),ne.forEach(g),p=I(G),m=b(G,"DIV",{class:!0,title:!0});var le=C(m);w=ee(le,`Load\r
            `),y=b(le,"INPUT",{style:!0,type:!0,accept:!0}),le.forEach(g),G.forEach(g),D=I(N),O&&O.l(N),L=I(N),T=b(N,"DIV",{class:!0,"data-svelte-h":!0}),W(T)!=="svelte-jc27zg"&&(T.textContent=A),E=I(N);for(let be=0;be<V.length;be+=1)V[be].l(N);x=I(N),z&&z.l(N),N.forEach(g),this.h()},h(){f(i,"class","profile-name profile-name-input svelte-iyvwtm"),f(i,"placeholder","Name your profile"),R(i,"profile-name-invalid",s[3]),f(o,"class","profile-btn-symbol svelte-iyvwtm"),re(o,"font-size","1.8rem"),f(r,"class","profile-btn profile-select svelte-iyvwtm"),R(r,"profile-select-active",s[11]),f(v,"download",""),f(v,"target","_blank"),f(v,"rel","noopener noreferrer"),re(v,"display","none"),f(h,"class","profile-btn profile-export svelte-iyvwtm"),f(h,"title","Export profile file to disk"),re(y,"display","none"),f(y,"type","file"),f(y,"accept",".roads"),f(m,"class","profile-btn profile-export svelte-iyvwtm"),f(m,"title","Load profile file from disk"),f(t,"class","profile-selection svelte-iyvwtm"),f(T,"class","setting-section-header"),f(e,"class","settings-list")},m(M,N){P(M,e,N),c(e,t),c(t,i),Ys(i,s[0]),c(t,a),c(t,r),c(r,o),c(r,l),U&&U.m(r,null),s[32](r),c(t,d),c(t,h),c(h,u),c(h,v),s[33](v),c(t,p),c(t,m),c(m,w),c(m,y),s[34](y),c(e,D),O&&O.m(e,null),c(e,L),c(e,T),c(e,E);for(let G=0;G<V.length;G+=1)V[G]&&V[G].m(e,null);c(e,x),z&&z.m(e,null),j||(K=[q(i,"focus",s[23]),q(i,"blur",s[16]),q(i,"keydown",wu),q(i,"input",s[15]),q(i,"input",s[27]),q(r,"click",s[17]),q(r,"mouseenter",s[30]),q(r,"mouseleave",s[31]),q(h,"click",s[19]),q(y,"change",s[21]),q(m,"click",s[20])],j=!0)},p(M,N){if(N[0]&1&&i.value!==M[0]&&Ys(i,M[0]),N[0]&8&&R(i,"profile-name-invalid",M[3]),M[11]?U?U.p(M,N):(U=Qr(M),U.c(),U.m(r,null)):U&&(U.d(1),U=null),N[0]&2048&&R(r,"profile-select-active",M[11]),Q===(Q=Z(M))&&O?O.p(M,N):(O&&O.d(1),O=Q&&Q(M),O&&(O.c(),O.m(e,L))),N[0]&4){B=Oe(Object.entries(Vo));let G;for(G=0;G<B.length;G+=1){const se=Kr(M,B,G);V[G]?V[G].p(se,N):(V[G]=Jr(se),V[G].c(),V[G].m(e,x))}for(;G<V.length;G+=1)V[G].d(1);V.length=B.length}M[14]==!1?z?z.p(M,N):(z=$r(M),z.c(),z.m(e,null)):z&&(z.d(1),z=null)},i:me,o:me,d(M){M&&g(e),U&&U.d(),s[32](null),s[33](null),s[34](null),O&&O.d(),yt(V,M),z&&z.d(),j=!1,at(K)}}}const wu=s=>{s.code=="Enter"&&s.target.blur()};function yu(s,e,t){let i;ke(s,si,J=>t(14,i=J));let a=[],r={};const o=()=>{let J=[We.name];for(let ge in Mi)J.push(ge);t(1,a=J)};let n=We.name,l=!1,d,h,u=null,v=We.name,p=!1,m="What",w=null,y=!1;lt(()=>{const J=ge=>{t(2,r=We.getCopy()),ge!==n&&(t(0,n=ge),v=ge)};return Xi.saveCurrentProgress(),o(),We.addListener("name",J),Ds.addListener("any",L),window.addEventListener("mouseup",Z),()=>{We.removeListener("name",J),Ds.removeListener("any",L),window.removeEventListener("mouseup",Z)}});let D=[];function L(){let J=Ds.history,ge=[],Ce=Object.keys(J),Be=0;for(let He of Ce){let ct=Object.keys(J[He]);for(let ze of ct){let ht=Object.keys(J[He][ze]);for(let ut of ht)ge.push({i:Be++,key:Va[He]+" - "+Ha[ze]+" - "+ut,dist:ed(J[He][ze][ut].startNode*10),hash:qs(He,ze,ut,J[He][ze][ut].startNode)})}}t(10,D=ge)}const T=()=>(t(3,l=n.length<=0||n in Mi),l),A=()=>{T()?We.set("name",v,!1,!0):We.set("name",n),o(),G()};let E=!1;const x=()=>{t(11,E=!E)},j=(J,ge)=>{J.stopPropagation(),J.preventDefault(),K(ge)},K=J=>{t(11,E=!1);let ge=J===void 0;if(J!=We.name){if(Xi.storeCurrentProfile(),ge){let Ce=a.length+1;do J="Profile "+Ce,Ce++;while(a.indexOf(J)>=0)}Xi.loadStoredProfile(J),o()}};let U=!1;const Z=J=>{U||t(11,E=!1)};function Q(J){{let ge="data:text/json;charset=utf-8,"+encodeURIComponent(Xi.getSaveFile());d.setAttribute("href",ge),d.setAttribute("download",n+".roads"),d.click()}}function O(){h.click()}function B(J){let ge=J.target.files[0],Ce=new FileReader;Ce.onload=Be=>{try{V(JSON.parse(Be.target.result))}catch(He){console.error("Failed to load profile"),console.error(He),t(9,y=!0)}},Ce.readAsText(ge)}function V(J){if(!J.profile||!J.profile.name||!J.settings||!J.version)throw new Error("Invalid file structure");let ge=J.profile.name;a.indexOf(ge)>=0?(t(8,m=ge),t(7,p=!0),w=J):(t(26,Mi[ge]=J,Mi),K(ge))}let z=-1;function M(J,ge,Ce){t(13,z=ge),navigator.clipboard.writeText(Ce)}function N(){Le.lockKeys("profile")}function G(){Le.unlockKeys("profile")}function se(){if(!p)return;let J=w.profile.name;t(26,Mi[J]=w,Mi),J!==We.name&&Xi.storeCurrentProfile(),Xi.loadStoredProfile(J),o(),ne()}function ne(){t(7,p=!1),t(8,m=null),w=null,t(9,y=!1)}function le(){n=this.value,t(0,n)}const be=(J,ge)=>j(ge,J),we=J=>j(J,void 0),he=()=>t(12,U=!0),X=()=>t(12,U=!1);function oe(J){St[J?"unshift":"push"](()=>{u=J,t(6,u)})}function ce(J){St[J?"unshift":"push"](()=>{d=J,t(4,d)})}function ae(J){St[J?"unshift":"push"](()=>{h=J,t(5,h)})}const ie=(J,ge)=>M(ge,J.i,J.hash);return s.$$.update=()=>{s.$$.dirty[0]&67108865&&t(3,l=n.length<=0||n in Mi)},[n,a,r,l,d,h,u,p,m,y,D,E,U,z,i,T,A,x,j,Q,O,B,M,N,se,ne,Mi,le,be,we,he,X,oe,ce,ae,ie]}class Su extends Qe{constructor(e){super(),Ze(this,e,yu,bu,Xe,{},null,[-1,-1])}}function tl(s,e,t){const i=s.slice();return i[14]=e[t][0],i[15]=e[t][1],i}function Du(s){let e;return{c(){e=$("reset")},l(t){e=ee(t,"reset")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function Lu(s){let e;return{c(){e=$("confirm")},l(t){e=ee(t,"confirm")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function il(s){let e,t="+",i,a;function r(...o){return s[8](s[14],...o)}return{c(){e=_("div"),e.textContent=t,this.h()},l(o){e=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(o,n){P(o,e,n),i||(a=q(e,"click",r),i=!0)},p(o,n){s=o},d(o){o&&g(e),i=!1,a()}}}function sl(s){let e=(s[14]==s[0]?"Click a mouse button":ol(s[15]))+"",t;return{c(){t=$(e)},l(i){t=ee(i,e)},m(i,a){P(i,t,a)},p(i,a){a&5&&e!==(e=(i[14]==i[0]?"Click a mouse button":ol(i[15]))+"")&&_e(t,e)},d(i){i&&g(t)}}}function al(s){let e,t,i=vs[s[14]]+"",a,r,o,n,l,d,h,u,v=s[15]!==null&&s[0]!=s[14]&&il(s),p=(s[15]!==null||s[0]==s[14])&&sl(s);function m(){return s[9](s[14])}function w(){return s[10](s[14])}return{c(){e=_("div"),t=_("div"),a=$(i),r=k(),o=_("div"),n=_("div"),v&&v.c(),l=k(),p&&p.c(),d=k(),this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);t=b(D,"DIV",{class:!0});var L=C(t);a=ee(L,i),L.forEach(g),r=I(D),o=b(D,"DIV",{class:!0});var T=C(o);n=b(T,"DIV",{class:!0});var A=C(n);v&&v.l(A),l=I(A),p&&p.l(A),A.forEach(g),T.forEach(g),d=I(D),D.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(n,"class","map-element"),R(n,"map-element-mapping",s[14]==s[0]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(y,D){P(y,e,D),c(e,t),c(t,a),c(e,r),c(e,o),c(o,n),v&&v.m(n,null),c(n,l),p&&p.m(n,null),c(e,d),h||(u=[q(o,"mousedown",m),q(o,"click",w)],h=!0)},p(y,D){s=y,D&4&&i!==(i=vs[s[14]]+"")&&_e(a,i),s[15]!==null&&s[0]!=s[14]?v?v.p(s,D):(v=il(s),v.c(),v.m(n,l)):v&&(v.d(1),v=null),s[15]!==null||s[0]==s[14]?p?p.p(s,D):(p=sl(s),p.c(),p.m(n,null)):p&&(p.d(1),p=null),D&5&&R(n,"map-element-mapping",s[14]==s[0])},d(y){y&&g(e),v&&v.d(),p&&p.d(),h=!1,at(u)}}}function Cu(s){let e,t,i,a,r,o,n;function l(p,m){return p[1]?Lu:Du}let d=l(s),h=d(s),u=Oe(Object.entries(s[2])),v=[];for(let p=0;p<u.length;p+=1)v[p]=al(tl(s,u,p));return{c(){e=_("div"),t=_("div"),i=$(`Mapping\r
        `),a=_("div"),h.c(),r=k();for(let p=0;p<v.length;p+=1)v[p].c();this.h()},l(p){e=b(p,"DIV",{class:!0,style:!0});var m=C(e);t=b(m,"DIV",{class:!0});var w=C(t);i=ee(w,`Mapping\r
        `),a=b(w,"DIV",{class:!0});var y=C(a);h.l(y),y.forEach(g),w.forEach(g),r=I(m);for(let D=0;D<v.length;D+=1)v[D].l(m);m.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),re(e,"padding-top","1rem")},m(p,m){P(p,e,m),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r);for(let w=0;w<v.length;w+=1)v[w]&&v[w].m(e,null);o||(n=q(a,"click",s[7]),o=!0)},p(p,[m]){if(d!==(d=l(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(a,null))),m&61){u=Oe(Object.entries(p[2]));let w;for(w=0;w<u.length;w+=1){const y=tl(p,u,w);v[w]?v[w].p(y,m):(v[w]=al(y),v[w].c(),v[w].m(e,null))}for(;w<v.length;w+=1)v[w].d(1);v.length=u.length}},i:me,o:me,d(p){p&&g(e),h.d(),yt(v,p),o=!1,n()}}}function ol(s){return s===null?null:s==0?"Left click":s==1?"Middle click":s==2?"Right click":"Button "+s}function ku(s,e,t){let i=null;function a(y){if(i!=null){for(let D in st.mapping)st.mapping[D]==y.button&&(st.mapping[D]=null);st.set("mapping",{...st.mapping,[i]:y.button}),t(0,i=null),y.preventDefault(),y.stopPropagation()}}let r=!1;function o(y){i!=null?r=!0:r=!1}function n(y){if(!r){if(i==y){t(0,i=null),window.removeEventListener("mousedown",a);return}i==null&&window.addEventListener("mousedown",a,{once:!0}),t(0,i=y)}}function l(y){st.set("mapping",{...st.mapping,[y]:null})}let d=!1;function h(){d?(st.set("mapping",{...td}),t(1,d=!1)):t(1,d=!0)}let u=st.mapping;return lt(()=>(st.addListener("mapping",y=>{t(2,u=y)}),()=>{window.removeEventListener("mousedown",a)})),[i,d,u,o,n,l,h,()=>h(),(y,D)=>{l(y),D.stopPropagation()},y=>o(),y=>n(y)]}class Iu extends Qe{constructor(e){super(),Ze(this,e,ku,Cu,Xe,{})}}function rl(s){let e,t,i,a="HOME",r,o,n,l="GAMEPLAY",d,h,u="GRAPHICS",v,p,m="CONTROLS",w,y,D="AUDIO",L,T,A="PROFILE",E,x,j,K,U,Z,Q,O,B="COPY DEBUG LOG",V,z,M,N="CLOSE",G,se,ne,le;const be=[Pu,Tu,Au,Eu,Mu],we=[];function he(X,oe){return X[7]==0?0:X[7]==1?1:X[7]==2?2:X[7]==3?3:X[7]==4?4:-1}return~(K=he(s))&&(U=we[K]=be[K](s)),{c(){e=_("div"),t=_("div"),i=_("div"),r=$(a),o=k(),n=_("div"),n.textContent=l,d=k(),h=_("div"),h.textContent=u,v=k(),p=_("div"),p.textContent=m,w=k(),y=_("div"),y.textContent=D,L=k(),T=_("div"),T.textContent=A,E=k(),x=_("div"),j=_("div"),U&&U.c(),Z=k(),Q=_("div"),O=_("div"),O.textContent=B,V=k(),z=k(),M=_("div"),M.textContent=N,this.h()},l(X){e=b(X,"DIV",{id:!0,class:!0});var oe=C(e);t=b(oe,"DIV",{id:!0,class:!0});var ce=C(t);i=b(ce,"DIV",{class:!0,style:!0});var ae=C(i);r=ee(ae,a),ae.forEach(g),o=I(ce),n=b(ce,"DIV",{class:!0,"data-svelte-h":!0}),W(n)!=="svelte-d9155r"&&(n.textContent=l),d=I(ce),h=b(ce,"DIV",{class:!0,"data-svelte-h":!0}),W(h)!=="svelte-1gh8wl0"&&(h.textContent=u),v=I(ce),p=b(ce,"DIV",{class:!0,"data-svelte-h":!0}),W(p)!=="svelte-1t0y255"&&(p.textContent=m),w=I(ce),y=b(ce,"DIV",{class:!0,"data-svelte-h":!0}),W(y)!=="svelte-95vled"&&(y.textContent=D),L=I(ce),T=b(ce,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(T)!=="svelte-1i1kut5"&&(T.textContent=A),ce.forEach(g),E=I(oe),x=b(oe,"DIV",{id:!0,class:!0});var ie=C(x);j=b(ie,"DIV",{id:!0,class:!0});var J=C(j);U&&U.l(J),J.forEach(g),ie.forEach(g),Z=I(oe),Q=b(oe,"DIV",{id:!0,class:!0});var ge=C(Q);O=b(ge,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(O)!=="svelte-19upzay"&&(O.textContent=B),V=I(ge),z=I(ge),M=b(ge,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(M)!=="svelte-172h0kq"&&(M.textContent=N),ge.forEach(g),oe.forEach(g),this.h()},h(){f(i,"class","settings-header svelte-1vatkls"),re(i,"flex-basis","20%"),f(n,"class","settings-header svelte-1vatkls"),R(n,"settings-selected",s[7]==0),f(h,"class","settings-header svelte-1vatkls"),R(h,"settings-selected",s[7]==1),f(p,"class","settings-header svelte-1vatkls"),R(p,"settings-selected",s[7]==2),f(y,"class","settings-header svelte-1vatkls"),R(y,"settings-selected",s[7]==3),f(T,"class","settings-header svelte-1vatkls"),re(T,"flex-basis","20%"),re(T,"text-align","right"),R(T,"settings-selected",s[7]==4),f(t,"id","ui-settings-header"),f(t,"class","svelte-1vatkls"),R(t,"ui-settings-hidden",s[13]),f(j,"id","ui-settings-body-content"),f(j,"class","svelte-1vatkls"),f(x,"id","ui-settings-body"),f(x,"class","svelte-1vatkls"),R(x,"ui-settings-hidden",s[13]),f(O,"class","ui-btn ui-btn-active"),re(O,"background","none"),re(O,"border-color","var(--sr-primary-50)"),re(O,"color","var(--sr-primary)"),re(O,"line-height","1rem"),re(O,"font-size","0.8rem"),f(M,"class","ui-btn ui-btn-active"),re(M,"line-height","1rem"),re(M,"font-size","0.8rem"),f(Q,"id","ui-settings-footer"),f(Q,"class","svelte-1vatkls"),R(Q,"ui-settings-hidden",s[13]),f(e,"id","ui-settings"),f(e,"class","svelte-1vatkls")},m(X,oe){P(X,e,oe),c(e,t),c(t,i),c(i,r),c(t,o),c(t,n),c(t,d),c(t,h),c(t,v),c(t,p),c(t,w),c(t,y),c(t,L),c(t,T),c(e,E),c(e,x),c(x,j),~K&&we[K].m(j,null),s[29](x),c(e,Z),c(e,Q),c(Q,O),c(Q,V),c(Q,z),c(Q,M),se=!0,ne||(le=[q(i,"click",s[20]),q(n,"click",s[21]),q(h,"click",s[22]),q(p,"click",s[23]),q(y,"click",s[24]),q(T,"click",s[25]),q(x,"scrollend",s[16]),q(O,"click",s[17]),q(M,"click",function(){Fa(s[2])&&s[2].apply(this,arguments)}),q(e,"mouseenter",s[30]),q(e,"mouseleave",s[31])],ne=!0)},p(X,oe){s=X,(!se||oe[0]&128)&&R(n,"settings-selected",s[7]==0),(!se||oe[0]&128)&&R(h,"settings-selected",s[7]==1),(!se||oe[0]&128)&&R(p,"settings-selected",s[7]==2),(!se||oe[0]&128)&&R(y,"settings-selected",s[7]==3),(!se||oe[0]&128)&&R(T,"settings-selected",s[7]==4),(!se||oe[0]&8192)&&R(t,"ui-settings-hidden",s[13]);let ce=K;K=he(s),K===ce?~K&&we[K].p(s,oe):(U&&(Fe(),te(we[ce],1,1,()=>{we[ce]=null}),Ge()),~K?(U=we[K],U?U.p(s,oe):(U=we[K]=be[K](s),U.c()),Y(U,1),U.m(j,null)):U=null),(!se||oe[0]&8192)&&R(x,"ui-settings-hidden",s[13]),(!se||oe[0]&8192)&&R(Q,"ui-settings-hidden",s[13])},i(X){se||(Y(U),X&&Ci(()=>{se&&(G||(G=ii(e,Pt,{duration:100},!0)),G.run(1))}),se=!0)},o(X){te(U),X&&(G||(G=ii(e,Pt,{duration:100},!1)),G.run(0)),se=!1},d(X){X&&g(e),~K&&we[K].d(),s[29](null),X&&G&&G.end(),ne=!1,at(le)}}}function Mu(s){let e,t;return e=new Su({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Eu(s){let e,t;return e=new is({props:{liveSetting:_s,settingsMeta:id}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Au(s){let e,t,i,a;const r=[xu,Nu],o=[];function n(l,d){return l[14]?0:1}return e=n(s),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(l){t.l(l),i=De()},m(l,d){o[e].m(l,d),P(l,i,d),a=!0},p(l,d){let h=e;e=n(l),e===h?o[e].p(l,d):(Fe(),te(o[h],1,1,()=>{o[h]=null}),Ge(),t=o[e],t?t.p(l,d):(t=o[e]=r[e](l),t.c()),Y(t,1),t.m(i.parentNode,i))},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),o[e].d(l)}}}function Tu(s){let e,t,i,a;function r(l,d){return Vu}let n=r()(s);return i=new is({props:{liveSetting:je,settingsMeta:sd}}),{c(){e=_("div"),n.c(),t=k(),Ne(i.$$.fragment),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);n.l(d),d.forEach(g),t=I(l),xe(i.$$.fragment,l),this.h()},h(){f(e,"class","settings-blurb svelte-1vatkls")},m(l,d){P(l,e,d),n.m(e,null),P(l,t,d),Re(i,l,d),a=!0},p:me,i(l){a||(Y(i.$$.fragment,l),a=!0)},o(l){te(i.$$.fragment,l),a=!1},d(l){l&&(g(e),g(t)),n.d(),Ue(i,l)}}}function Pu(s){let e,t;return e=new is({props:{liveSetting:de,settingsMeta:ad}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Nu(s){let e,t,i="Keyboard",a,r,o="Mouse",n,l,d="Controller",h,u,v,p,m,w,y;const D=[Ou,Uu,Ru],L=[];function T(A,E){return A[8]==0?0:A[8]==1?1:2}return u=T(s),v=L[u]=D[u](s),{c(){e=_("div"),t=_("div"),t.textContent=i,a=k(),r=_("div"),r.textContent=o,n=k(),l=_("div"),l.textContent=d,h=k(),v.c(),p=De(),this.h()},l(A){e=b(A,"DIV",{class:!0});var E=C(e);t=b(E,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-ugcogi"&&(t.textContent=i),a=I(E),r=b(E,"DIV",{class:!0,"data-svelte-h":!0}),W(r)!=="svelte-1c4vzu2"&&(r.textContent=o),n=I(E),l=b(E,"DIV",{class:!0,"data-svelte-h":!0}),W(l)!=="svelte-14igtfd"&&(l.textContent=d),E.forEach(g),h=I(A),v.l(A),p=De(),this.h()},h(){f(t,"class","settings-tab svelte-1vatkls"),R(t,"tab-selected",s[8]==0),f(r,"class","settings-tab svelte-1vatkls"),R(r,"tab-selected",s[8]==1),f(l,"class","settings-tab svelte-1vatkls"),R(l,"tab-selected",s[8]==2),f(e,"class","settings-tabs svelte-1vatkls")},m(A,E){P(A,e,E),c(e,t),c(e,a),c(e,r),c(e,n),c(e,l),P(A,h,E),L[u].m(A,E),P(A,p,E),m=!0,w||(y=[q(t,"click",s[26]),q(r,"click",s[27]),q(l,"click",s[28])],w=!0)},p(A,E){(!m||E[0]&256)&&R(t,"tab-selected",A[8]==0),(!m||E[0]&256)&&R(r,"tab-selected",A[8]==1),(!m||E[0]&256)&&R(l,"tab-selected",A[8]==2);let x=u;u=T(A),u!==x&&(Fe(),te(L[x],1,1,()=>{L[x]=null}),Ge(),v=L[u],v||(v=L[u]=D[u](A),v.c()),Y(v,1),v.m(p.parentNode,p))},i(A){m||(Y(v),m=!0)},o(A){te(v),m=!1},d(A){A&&(g(e),g(h),g(p)),L[u].d(A),w=!1,at(y)}}}function xu(s){let e,t;return e=new is({props:{liveSetting:Ai,settingsMeta:md}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Ru(s){let e,t,i,a;return e=new is({props:{liveSetting:wt,settingsMeta:xd}}),i=new vu({}),{c(){Ne(e.$$.fragment),t=k(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=I(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),P(r,t,o),Re(i,r,o),a=!0},i(r){a||(Y(e.$$.fragment,r),Y(i.$$.fragment,r),a=!0)},o(r){te(e.$$.fragment,r),te(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Uu(s){let e,t,i,a;return e=new is({props:{liveSetting:st,settingsMeta:od}}),i=new Iu({}),{c(){Ne(e.$$.fragment),t=k(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=I(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),P(r,t,o),Re(i,r,o),a=!0},i(r){a||(Y(e.$$.fragment,r),Y(i.$$.fragment,r),a=!0)},o(r){te(e.$$.fragment,r),te(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Ou(s){let e,t,i,a;return e=new is({props:{liveSetting:ei,settingsMeta:Rd}}),i=new ou({}),{c(){Ne(e.$$.fragment),t=k(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=I(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),P(r,t,o),Re(i,r,o),a=!0},i(r){a||(Y(e.$$.fragment,r),Y(i.$$.fragment,r),a=!0)},o(r){te(e.$$.fragment,r),te(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Vu(s){let e;return{c(){e=$("For good performance, ensure that your browser has hardware acceleration enabled")},l(t){e=ee(t,"For good performance, ensure that your browser has hardware acceleration enabled")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function ll(s){let e,t,i,a,r,o,n,l,d,h,u=s[0]&&nl(s),v=!s[9]&&!s[14]&&!Pa&&dl(s);return a=new eu({props:{onHasFocus:s[37]}}),{c(){u&&u.c(),e=k(),t=_("div"),v&&v.c(),i=k(),Ne(a.$$.fragment),r=k(),o=_("img"),this.h()},l(p){u&&u.l(p),e=I(p),t=b(p,"DIV",{id:!0,class:!0});var m=C(t);v&&v.l(m),i=I(m),xe(a.$$.fragment,m),r=I(m),o=b(m,"IMG",{class:!0,src:!0}),m.forEach(g),this.h()},h(){f(o,"class","ui-settings-bar-icon svelte-1vatkls"),Tt(o.src,n="./img/ico_settings.svg")||f(o,"src",n),R(o,"ui-settings-bar-icon-prompt",s[0]),f(t,"id","ui-settings-bar"),f(t,"class","svelte-1vatkls")},m(p,m){u&&u.m(p,m),P(p,e,m),P(p,t,m),v&&v.m(t,null),c(t,i),Re(a,t,null),c(t,r),c(t,o),l=!0,d||(h=[q(o,"click",s[38]),q(t,"mouseenter",s[39]),q(t,"mouseleave",s[40])],d=!0)},p(p,m){p[0]?u?(u.p(p,m),m[0]&1&&Y(u,1)):(u=nl(p),u.c(),Y(u,1),u.m(e.parentNode,e)):u&&(Fe(),te(u,1,1,()=>{u=null}),Ge()),!p[9]&&!p[14]&&!Pa?v?v.p(p,m):(v=dl(p),v.c(),v.m(t,i)):v&&(v.d(1),v=null);const w={};m[0]&512&&(w.onHasFocus=p[37]),a.$set(w),(!l||m[0]&1)&&R(o,"ui-settings-bar-icon-prompt",p[0])},i(p){l||(Y(u),Y(a.$$.fragment,p),l=!0)},o(p){te(u),te(a.$$.fragment,p),l=!1},d(p){p&&(g(e),g(t)),u&&u.d(p),v&&v.d(),Ue(a),d=!1,at(h)}}}function nl(s){let e,t='<span style="font-weight: 600">Low framerate?</span> <br/> <span style="font-size: 0.9rem">Adjust graphics settings here</span>',i,a,r,o;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(n){e=b(n,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-e8bk2z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-settings-bar-prompt svelte-1vatkls")},m(n,l){P(n,e,l),a=!0,r||(o=q(e,"click",s[32]),r=!0)},p:me,i(n){a||(n&&Ci(()=>{a&&(i||(i=ii(e,Pt,{delay:0,duration:500},!0)),i.run(1))}),a=!0)},o(n){n&&(i||(i=ii(e,Pt,{delay:0,duration:500},!1)),i.run(0)),a=!1},d(n){n&&g(e),n&&i&&i.end(),r=!1,o()}}}function dl(s){let e,t,i,a,r,o,n,l=s[18]&&s[11]&&cl(s);function d(v,p){if(Ua&&!v[12])return zu;if(!v[11])return Hu}let h=d(s),u=h&&h(s);return{c(){l&&l.c(),e=k(),t=_("a"),u&&u.c(),i=k(),a=_("img"),this.h()},l(v){l&&l.l(v),e=I(v),t=b(v,"A",{id:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var p=C(t);u&&u.l(p),i=I(p),a=b(p,"IMG",{id:!0,src:!0,alt:!0,class:!0}),p.forEach(g),this.h()},h(){f(a,"id","ui-settings-steam-icon"),Tt(a.src,r="./img/icon_steam_white.svg")||f(a,"src",r),f(a,"alt",""),f(a,"class","svelte-1vatkls"),f(t,"id","ui-settings-steam"),f(t,"target","_blank"),f(t,"rel","noopener noreferrer"),f(t,"href","https://store.steampowered.com/app/3431300/Slow_Roads/"),f(t,"alt",""),f(t,"class","svelte-1vatkls")},m(v,p){l&&l.m(v,p),P(v,e,p),P(v,t,p),u&&u.m(t,null),c(t,i),c(t,a),o||(n=q(t,"mouseup",s[36]),o=!0)},p(v,p){v[18]&&v[11]?l?l.p(v,p):(l=cl(v),l.c(),l.m(e.parentNode,e)):l&&(l.d(1),l=null),h!==(h=d(v))&&(u&&u.d(1),u=h&&h(v),u&&(u.c(),u.m(t,i)))},d(v){v&&(g(e),g(t)),l&&l.d(v),u&&u.d(),o=!1,n()}}}function cl(s){let e,t,i,a,r,o,n=!s[10]&&hl();return{c(){e=_("a"),n&&n.c(),t=k(),i=_("img"),this.h()},l(l){e=b(l,"A",{id:!0,style:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var d=C(e);n&&n.l(d),t=I(d),i=b(d,"IMG",{id:!0,src:!0,alt:!0,class:!0}),d.forEach(g),this.h()},h(){f(i,"id","ui-settings-steam-icon"),Tt(i.src,a="./img/icon_itch_white.svg")||f(i,"src",a),f(i,"alt",""),f(i,"class","svelte-1vatkls"),f(e,"id","ui-settings-steam"),re(e,"margin-right","1rem"),f(e,"target","_blank"),f(e,"rel","noopener noreferrer"),f(e,"href","https://topographinteractive.itch.io/slow-roads"),f(e,"alt",""),f(e,"class","svelte-1vatkls")},m(l,d){P(l,e,d),n&&n.m(e,null),c(e,t),c(e,i),r||(o=[q(e,"mouseenter",s[33]),q(e,"mouseleave",s[34]),q(e,"mouseup",s[35])],r=!0)},p(l,d){l[10]?n&&(n.d(1),n=null):n||(n=hl(),n.c(),n.m(e,t))},d(l){l&&g(e),n&&n.d(),r=!1,at(o)}}}function hl(s){let e;return{c(){e=$("WEB EDITION")},l(t){e=ee(t,"WEB EDITION")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function Hu(s){let e;return{c(){e=$("STEAM VERSION")},l(t){e=ee(t,"STEAM VERSION")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function zu(s){let e;return{c(){e=$("STEAM SALE")},l(t){e=ee(t,"STEAM SALE")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function Fu(s){let e,t,i,a=s[1]&&rl(s),r=s[5]&&!s[15]&&ll(s);return{c(){a&&a.c(),e=k(),r&&r.c(),t=De()},l(o){a&&a.l(o),e=I(o),r&&r.l(o),t=De()},m(o,n){a&&a.m(o,n),P(o,e,n),r&&r.m(o,n),P(o,t,n),i=!0},p(o,n){o[1]?a?(a.p(o,n),n[0]&2&&Y(a,1)):(a=rl(o),a.c(),Y(a,1),a.m(e.parentNode,e)):a&&(Fe(),te(a,1,1,()=>{a=null}),Ge()),o[5]&&!o[15]?r?(r.p(o,n),n[0]&32800&&Y(r,1)):(r=ll(o),r.c(),Y(r,1),r.m(t.parentNode,t)):r&&(Fe(),te(r,1,1,()=>{r=null}),Ge())},i(o){i||(Y(a),Y(r),i=!0)},o(o){te(a),te(r),i=!1},d(o){o&&(g(e),g(t)),a&&a.d(o),r&&r.d(o)}}}function Gu(s,e,t){let i,a,r;ke(s,Qi,ie=>t(13,i=ie)),ke(s,si,ie=>t(14,a=ie)),ke(s,bs,ie=>t(15,r=ie));let{showSettings:o=!1}=e,{showPrompt:n=!1}=e,{closeSettings:l=()=>{}}=e,{openSettings:d=()=>{}}=e,{onShowSplash:h=ie=>{}}=e,{showBar:u=!0}=e,v,p=0;function m(ie){t(19,p=ie.target.scrollTop)}let w=0,y=pe.hasGamepadInput?2:st.useMouse?1:0,D=!1;const L=()=>{navigator.clipboard.writeText("```\n"+Di.get()+"\n```"),console.log("Copied log to clipboard - paste & send in discord!")};let T=We.totalVisits>10,A=!1,E=!1,x=!1;const j=()=>{t(10,A=Ke.hasSeenItch),Ke.hasSeenSteam,t(11,E=Ke.hasSeenSteam2),t(12,x=Ke.hasSeenSteam3),Ke.hasSeenDemo};lt(()=>(Ke.addListener("any",j),()=>{Ke.removeListener("any",j)}));const K=ie=>{h(ie)},U=()=>{t(7,w=0)},Z=()=>{t(7,w=1)},Q=()=>{t(7,w=2)},O=()=>{t(7,w=3)},B=()=>{t(7,w=4)},V=()=>{t(8,y=0)},z=()=>{t(8,y=1)},M=()=>{t(8,y=2)};function N(ie){St[ie?"unshift":"push"](()=>{v=ie,t(6,v),t(19,p)})}const G=()=>{pe.lockMouse(),Le.lockScroll("settings")},se=()=>{pe.unlockMouse(!1),Le.unlockScroll("settings")},ne=()=>{t(0,n=!1),t(7,w=0)},le=()=>{t(10,A=!1)},be=()=>{t(10,A=Ke.hasSeenItch)},we=()=>{Ke.set("hasSeenItch",!0)},he=()=>{Ke.set("hasSeenSteam2",!0),Ke.set("hasSeenSteam3",!0)},X=ie=>{t(9,D=ie)},oe=()=>{o?l():d()},ce=()=>pe.lockMouse(),ae=()=>pe.unlockMouse(!1);return s.$$set=ie=>{"showSettings"in ie&&t(1,o=ie.showSettings),"showPrompt"in ie&&t(0,n=ie.showPrompt),"closeSettings"in ie&&t(2,l=ie.closeSettings),"openSettings"in ie&&t(3,d=ie.openSettings),"onShowSplash"in ie&&t(4,h=ie.onShowSplash),"showBar"in ie&&t(5,u=ie.showBar)},s.$$.update=()=>{s.$$.dirty[0]&524352&&v&&t(6,v.scrollTop=p,v),s.$$.dirty[0]&1&&n==!0&&t(7,w=1)},[n,o,l,d,h,u,v,w,y,D,A,E,x,i,a,r,m,L,T,p,K,U,Z,Q,O,B,V,z,M,N,G,se,ne,le,be,we,he,X,oe,ce,ae]}class Bu extends Qe{constructor(e){super(),Ze(this,e,Gu,Fu,Xe,{showSettings:1,showPrompt:0,closeSettings:2,openSettings:3,onShowSplash:4,showBar:5},null,[-1,-1])}}function fl(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function ul(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function vl(s){let e,t,i=s[18]+"",a,r,o=s[19]+"",n;return{c(){e=_("div"),t=_("div"),a=$(i),r=_("div"),n=$(o),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);t=b(d,"DIV",{class:!0});var h=C(t);a=ee(h,i),h.forEach(g),r=b(d,"DIV",{class:!0});var u=C(r);n=ee(u,o),u.forEach(g),d.forEach(g),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(l,d){P(l,e,d),c(e,t),c(t,a),c(e,r),c(r,n)},p(l,d){d&65536&&i!==(i=l[18]+"")&&_e(a,i),d&65536&&o!==(o=l[19]+"")&&_e(n,o)},d(l){l&&g(e)}}}function ml(s){let e,t,i=s[18]+"",a,r,o=(s[19].toFixed?s[19].toFixed(2):s[19])+"",n;return{c(){e=_("div"),t=_("div"),a=$(i),r=_("div"),n=$(o),this.h()},l(l){e=b(l,"DIV",{class:!0});var d=C(e);t=b(d,"DIV",{class:!0});var h=C(t);a=ee(h,i),h.forEach(g),r=b(d,"DIV",{class:!0});var u=C(r);n=ee(u,o),u.forEach(g),d.forEach(g),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(l,d){P(l,e,d),c(e,t),c(t,a),c(e,r),c(r,n)},p(l,d){d&131072&&i!==(i=l[18]+"")&&_e(a,i),d&131072&&o!==(o=(l[19].toFixed?l[19].toFixed(2):l[19])+"")&&_e(n,o)},d(l){l&&g(e)}}}function qu(s){let e,t,i,a="hash",r,o,n,l,d,h="pos",u,v,p,m,w,y="tile",D,L,T,A,E,x="cell",j,K,U,Z,Q="midline",O,B,V,z="vehicle index",M,N=s[4].i+"",G,se,ne,le,be="head",we,he=s[5].i+"",X,oe,ce,ae,ie="tail",J,ge=s[6].i+"",Ce,Be,He,ct="performance",ze,ht,ut,Ot="view dist",qt,ye,qe,Vt,Nt,ui="detail",Ht,ai,wi,ot,_t,bt="sim speed",pt,zt,Wt,yi,nt,it,dt="fps",Je,Dt,vt,Lt,$t,oi="draw calls",ri,ft,ki,jt,Xt,ue="triangles",mt,Ps,ea,Vi,Hi,ro="geometries",ss,Ns,ta,zi,lo="queue",ia,Fi,Gi,no="jobs",as,xs,sa,Bi,qi,co="priority jobs",os,Rs,aa,Wi,ho="scene",oa,Us,ji,fo="vehicle",ra,Os,Si,uo="Press F4 to hide this panel",rs=Oe(Object.entries(s[16])),xt=[];for(let Me=0;Me<rs.length;Me+=1)xt[Me]=vl(ul(s,rs,Me));let ls=Oe(Object.entries(s[17])),Rt=[];for(let Me=0;Me<ls.length;Me+=1)Rt[Me]=ml(fl(s,ls,Me));return{c(){e=_("div"),t=_("div"),i=_("div"),i.textContent=a,r=_("div"),o=$(s[0]),n=k(),l=_("div"),d=_("div"),d.textContent=h,u=_("div"),v=$(s[1]),p=k(),m=_("div"),w=_("div"),w.textContent=y,D=_("div"),L=$(s[2]),T=k(),A=_("div"),E=_("div"),E.textContent=x,j=_("div"),K=$(s[3]),U=k(),Z=_("div"),Z.textContent=Q,O=k(),B=_("div"),V=_("div"),V.textContent=z,M=_("div"),G=$(N),se=k(),ne=_("div"),le=_("div"),le.textContent=be,we=_("div"),X=$(he),oe=k(),ce=_("div"),ae=_("div"),ae.textContent=ie,J=_("div"),Ce=$(ge),Be=k(),He=_("div"),He.textContent=ct,ze=k(),ht=_("div"),ut=_("div"),ut.textContent=Ot,qt=_("div"),ye=$(s[7]),qe=k(),Vt=_("div"),Nt=_("div"),Nt.textContent=ui,Ht=_("div"),ai=$(s[8]),wi=k(),ot=_("div"),_t=_("div"),_t.textContent=bt,pt=_("div"),zt=$(s[9]),Wt=$("x"),yi=k(),nt=_("div"),it=_("div"),it.textContent=dt,Je=_("div"),Dt=$(s[10]),vt=k(),Lt=_("div"),$t=_("div"),$t.textContent=oi,ri=_("div"),ft=$(s[11]),ki=k(),jt=_("div"),Xt=_("div"),Xt.textContent=ue,mt=_("div"),Ps=$(s[12]),ea=k(),Vi=_("div"),Hi=_("div"),Hi.textContent=ro,ss=_("div"),Ns=$(s[13]),ta=k(),zi=_("div"),zi.textContent=lo,ia=k(),Fi=_("div"),Gi=_("div"),Gi.textContent=no,as=_("div"),xs=$(s[14]),sa=k(),Bi=_("div"),qi=_("div"),qi.textContent=co,os=_("div"),Rs=$(s[15]),aa=k(),Wi=_("div"),Wi.textContent=ho,oa=k();for(let Me=0;Me<xt.length;Me+=1)xt[Me].c();Us=k(),ji=_("div"),ji.textContent=fo,ra=k();for(let Me=0;Me<Rt.length;Me+=1)Rt[Me].c();Os=k(),Si=_("div"),Si.textContent=uo,this.h()},l(Me){e=b(Me,"DIV",{class:!0});var ve=C(e);t=b(ve,"DIV",{class:!0});var Pe=C(t);i=b(Pe,"DIV",{class:!0,"data-svelte-h":!0}),W(i)!=="svelte-1wk88r1"&&(i.textContent=a),r=b(Pe,"DIV",{class:!0});var Ii=C(r);o=ee(Ii,s[0]),Ii.forEach(g),Pe.forEach(g),n=I(ve),l=b(ve,"DIV",{class:!0});var la=C(l);d=b(la,"DIV",{class:!0,"data-svelte-h":!0}),W(d)!=="svelte-1g3ewex"&&(d.textContent=h),u=b(la,"DIV",{class:!0});var vo=C(u);v=ee(vo,s[1]),vo.forEach(g),la.forEach(g),p=I(ve),m=b(ve,"DIV",{class:!0});var na=C(m);w=b(na,"DIV",{class:!0,"data-svelte-h":!0}),W(w)!=="svelte-1jksrql"&&(w.textContent=y),D=b(na,"DIV",{class:!0});var mo=C(D);L=ee(mo,s[2]),mo.forEach(g),na.forEach(g),T=I(ve),A=b(ve,"DIV",{class:!0});var da=C(A);E=b(da,"DIV",{class:!0,"data-svelte-h":!0}),W(E)!=="svelte-l9fhq9"&&(E.textContent=x),j=b(da,"DIV",{class:!0});var go=C(j);K=ee(go,s[3]),go.forEach(g),da.forEach(g),U=I(ve),Z=b(ve,"DIV",{class:!0,"data-svelte-h":!0}),W(Z)!=="svelte-1fe9op8"&&(Z.textContent=Q),O=I(ve),B=b(ve,"DIV",{class:!0});var ca=C(B);V=b(ca,"DIV",{class:!0,"data-svelte-h":!0}),W(V)!=="svelte-nhrrjr"&&(V.textContent=z),M=b(ca,"DIV",{class:!0});var po=C(M);G=ee(po,N),po.forEach(g),ca.forEach(g),se=I(ve),ne=b(ve,"DIV",{class:!0});var ha=C(ne);le=b(ha,"DIV",{class:!0,"data-svelte-h":!0}),W(le)!=="svelte-19s95zn"&&(le.textContent=be),we=b(ha,"DIV",{class:!0});var _o=C(we);X=ee(_o,he),_o.forEach(g),ha.forEach(g),oe=I(ve),ce=b(ve,"DIV",{class:!0});var fa=C(ce);ae=b(fa,"DIV",{class:!0,"data-svelte-h":!0}),W(ae)!=="svelte-145fhfv"&&(ae.textContent=ie),J=b(fa,"DIV",{class:!0});var bo=C(J);Ce=ee(bo,ge),bo.forEach(g),fa.forEach(g),Be=I(ve),He=b(ve,"DIV",{class:!0,"data-svelte-h":!0}),W(He)!=="svelte-m5yv1e"&&(He.textContent=ct),ze=I(ve),ht=b(ve,"DIV",{class:!0});var ua=C(ht);ut=b(ua,"DIV",{class:!0,"data-svelte-h":!0}),W(ut)!=="svelte-pok5e0"&&(ut.textContent=Ot),qt=b(ua,"DIV",{class:!0});var wo=C(qt);ye=ee(wo,s[7]),wo.forEach(g),ua.forEach(g),qe=I(ve),Vt=b(ve,"DIV",{class:!0});var va=C(Vt);Nt=b(va,"DIV",{class:!0,"data-svelte-h":!0}),W(Nt)!=="svelte-1e1xn7y"&&(Nt.textContent=ui),Ht=b(va,"DIV",{class:!0});var yo=C(Ht);ai=ee(yo,s[8]),yo.forEach(g),va.forEach(g),wi=I(ve),ot=b(ve,"DIV",{class:!0});var ma=C(ot);_t=b(ma,"DIV",{class:!0,"data-svelte-h":!0}),W(_t)!=="svelte-zjyrxb"&&(_t.textContent=bt),pt=b(ma,"DIV",{class:!0});var ga=C(pt);zt=ee(ga,s[9]),Wt=ee(ga,"x"),ga.forEach(g),ma.forEach(g),yi=I(ve),nt=b(ve,"DIV",{class:!0});var pa=C(nt);it=b(pa,"DIV",{class:!0,"data-svelte-h":!0}),W(it)!=="svelte-1r6mdog"&&(it.textContent=dt),Je=b(pa,"DIV",{class:!0});var So=C(Je);Dt=ee(So,s[10]),So.forEach(g),pa.forEach(g),vt=I(ve),Lt=b(ve,"DIV",{class:!0});var _a=C(Lt);$t=b(_a,"DIV",{class:!0,"data-svelte-h":!0}),W($t)!=="svelte-1a9hcos"&&($t.textContent=oi),ri=b(_a,"DIV",{class:!0});var Do=C(ri);ft=ee(Do,s[11]),Do.forEach(g),_a.forEach(g),ki=I(ve),jt=b(ve,"DIV",{class:!0});var ba=C(jt);Xt=b(ba,"DIV",{class:!0,"data-svelte-h":!0}),W(Xt)!=="svelte-1l1j0g6"&&(Xt.textContent=ue),mt=b(ba,"DIV",{class:!0});var Lo=C(mt);Ps=ee(Lo,s[12]),Lo.forEach(g),ba.forEach(g),ea=I(ve),Vi=b(ve,"DIV",{class:!0});var wa=C(Vi);Hi=b(wa,"DIV",{class:!0,"data-svelte-h":!0}),W(Hi)!=="svelte-13w33n5"&&(Hi.textContent=ro),ss=b(wa,"DIV",{class:!0});var Co=C(ss);Ns=ee(Co,s[13]),Co.forEach(g),wa.forEach(g),ta=I(ve),zi=b(ve,"DIV",{class:!0,"data-svelte-h":!0}),W(zi)!=="svelte-1gkc7zn"&&(zi.textContent=lo),ia=I(ve),Fi=b(ve,"DIV",{class:!0});var ya=C(Fi);Gi=b(ya,"DIV",{class:!0,"data-svelte-h":!0}),W(Gi)!=="svelte-veharl"&&(Gi.textContent=no),as=b(ya,"DIV",{class:!0});var ko=C(as);xs=ee(ko,s[14]),ko.forEach(g),ya.forEach(g),sa=I(ve),Bi=b(ve,"DIV",{class:!0});var Sa=C(Bi);qi=b(Sa,"DIV",{class:!0,"data-svelte-h":!0}),W(qi)!=="svelte-1fnad0n"&&(qi.textContent=co),os=b(Sa,"DIV",{class:!0});var Io=C(os);Rs=ee(Io,s[15]),Io.forEach(g),Sa.forEach(g),aa=I(ve),Wi=b(ve,"DIV",{class:!0,"data-svelte-h":!0}),W(Wi)!=="svelte-7gmbxc"&&(Wi.textContent=ho),oa=I(ve);for(let Yi=0;Yi<xt.length;Yi+=1)xt[Yi].l(ve);Us=I(ve),ji=b(ve,"DIV",{class:!0,"data-svelte-h":!0}),W(ji)!=="svelte-zzbumo"&&(ji.textContent=fo),ra=I(ve);for(let Yi=0;Yi<Rt.length;Yi+=1)Rt[Yi].l(ve);Os=I(ve),Si=b(ve,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(Si)!=="svelte-19369qr"&&(Si.textContent=uo),ve.forEach(g),this.h()},h(){f(i,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(t,"class","debug-row svelte-1yramsp"),f(d,"class","debug-label svelte-1yramsp"),f(u,"class","debug-val svelte-1yramsp"),f(l,"class","debug-row svelte-1yramsp"),f(w,"class","debug-label svelte-1yramsp"),f(D,"class","debug-val svelte-1yramsp"),f(m,"class","debug-row svelte-1yramsp"),f(E,"class","debug-label svelte-1yramsp"),f(j,"class","debug-val svelte-1yramsp"),f(A,"class","debug-row svelte-1yramsp"),f(Z,"class","debug-section svelte-1yramsp"),f(V,"class","debug-label svelte-1yramsp"),f(M,"class","debug-val svelte-1yramsp"),f(B,"class","debug-row svelte-1yramsp"),f(le,"class","debug-label svelte-1yramsp"),f(we,"class","debug-val svelte-1yramsp"),f(ne,"class","debug-row svelte-1yramsp"),f(ae,"class","debug-label svelte-1yramsp"),f(J,"class","debug-val svelte-1yramsp"),f(ce,"class","debug-row svelte-1yramsp"),f(He,"class","debug-section svelte-1yramsp"),f(ut,"class","debug-label svelte-1yramsp"),f(qt,"class","debug-val svelte-1yramsp"),f(ht,"class","debug-row svelte-1yramsp"),f(Nt,"class","debug-label svelte-1yramsp"),f(Ht,"class","debug-val svelte-1yramsp"),f(Vt,"class","debug-row svelte-1yramsp"),f(_t,"class","debug-label svelte-1yramsp"),f(pt,"class","debug-val svelte-1yramsp"),f(ot,"class","debug-row svelte-1yramsp"),f(it,"class","debug-label svelte-1yramsp"),f(Je,"class","debug-val svelte-1yramsp"),f(nt,"class","debug-row svelte-1yramsp"),f($t,"class","debug-label svelte-1yramsp"),f(ri,"class","debug-val svelte-1yramsp"),f(Lt,"class","debug-row svelte-1yramsp"),f(Xt,"class","debug-label svelte-1yramsp"),f(mt,"class","debug-val svelte-1yramsp"),f(jt,"class","debug-row svelte-1yramsp"),f(Hi,"class","debug-label svelte-1yramsp"),f(ss,"class","debug-val svelte-1yramsp"),f(Vi,"class","debug-row svelte-1yramsp"),f(zi,"class","debug-section svelte-1yramsp"),f(Gi,"class","debug-label svelte-1yramsp"),f(as,"class","debug-val svelte-1yramsp"),f(Fi,"class","debug-row svelte-1yramsp"),f(qi,"class","debug-label svelte-1yramsp"),f(os,"class","debug-val svelte-1yramsp"),f(Bi,"class","debug-row svelte-1yramsp"),f(Wi,"class","debug-section svelte-1yramsp"),f(ji,"class","debug-section svelte-1yramsp"),f(Si,"class","debug-row debug-label svelte-1yramsp"),re(Si,"font-style","italic"),re(Si,"margin-top","1rem"),f(e,"class","debug-cont svelte-1yramsp")},m(Me,ve){P(Me,e,ve),c(e,t),c(t,i),c(t,r),c(r,o),c(e,n),c(e,l),c(l,d),c(l,u),c(u,v),c(e,p),c(e,m),c(m,w),c(m,D),c(D,L),c(e,T),c(e,A),c(A,E),c(A,j),c(j,K),c(e,U),c(e,Z),c(e,O),c(e,B),c(B,V),c(B,M),c(M,G),c(e,se),c(e,ne),c(ne,le),c(ne,we),c(we,X),c(e,oe),c(e,ce),c(ce,ae),c(ce,J),c(J,Ce),c(e,Be),c(e,He),c(e,ze),c(e,ht),c(ht,ut),c(ht,qt),c(qt,ye),c(e,qe),c(e,Vt),c(Vt,Nt),c(Vt,Ht),c(Ht,ai),c(e,wi),c(e,ot),c(ot,_t),c(ot,pt),c(pt,zt),c(pt,Wt),c(e,yi),c(e,nt),c(nt,it),c(nt,Je),c(Je,Dt),c(e,vt),c(e,Lt),c(Lt,$t),c(Lt,ri),c(ri,ft),c(e,ki),c(e,jt),c(jt,Xt),c(jt,mt),c(mt,Ps),c(e,ea),c(e,Vi),c(Vi,Hi),c(Vi,ss),c(ss,Ns),c(e,ta),c(e,zi),c(e,ia),c(e,Fi),c(Fi,Gi),c(Fi,as),c(as,xs),c(e,sa),c(e,Bi),c(Bi,qi),c(Bi,os),c(os,Rs),c(e,aa),c(e,Wi),c(e,oa);for(let Pe=0;Pe<xt.length;Pe+=1)xt[Pe]&&xt[Pe].m(e,null);c(e,Us),c(e,ji),c(e,ra);for(let Pe=0;Pe<Rt.length;Pe+=1)Rt[Pe]&&Rt[Pe].m(e,null);c(e,Os),c(e,Si)},p(Me,[ve]){if(ve&1&&_e(o,Me[0]),ve&2&&_e(v,Me[1]),ve&4&&_e(L,Me[2]),ve&8&&_e(K,Me[3]),ve&16&&N!==(N=Me[4].i+"")&&_e(G,N),ve&32&&he!==(he=Me[5].i+"")&&_e(X,he),ve&64&&ge!==(ge=Me[6].i+"")&&_e(Ce,ge),ve&128&&_e(ye,Me[7]),ve&256&&_e(ai,Me[8]),ve&512&&_e(zt,Me[9]),ve&1024&&_e(Dt,Me[10]),ve&2048&&_e(ft,Me[11]),ve&4096&&_e(Ps,Me[12]),ve&8192&&_e(Ns,Me[13]),ve&16384&&_e(xs,Me[14]),ve&32768&&_e(Rs,Me[15]),ve&65536){rs=Oe(Object.entries(Me[16]));let Pe;for(Pe=0;Pe<rs.length;Pe+=1){const Ii=ul(Me,rs,Pe);xt[Pe]?xt[Pe].p(Ii,ve):(xt[Pe]=vl(Ii),xt[Pe].c(),xt[Pe].m(e,Us))}for(;Pe<xt.length;Pe+=1)xt[Pe].d(1);xt.length=rs.length}if(ve&131072){ls=Oe(Object.entries(Me[17]));let Pe;for(Pe=0;Pe<ls.length;Pe+=1){const Ii=fl(Me,ls,Pe);Rt[Pe]?Rt[Pe].p(Ii,ve):(Rt[Pe]=ml(Ii),Rt[Pe].c(),Rt[Pe].m(e,Os))}for(;Pe<Rt.length;Pe+=1)Rt[Pe].d(1);Rt.length=ls.length}},i:me,o:me,d(Me){Me&&g(e),yt(xt,Me),yt(Rt,Me)}}}function Wu(s,e,t){let i,a,r,o,n,l,d,h,u,v,p,m,w,y,D,L,T,A;return ke(s,ln,E=>t(0,i=E)),ke(s,an,E=>t(1,a=E)),ke(s,on,E=>t(2,r=E)),ke(s,rn,E=>t(3,o=E)),ke(s,Qa,E=>t(4,n=E)),ke(s,sn,E=>t(5,l=E)),ke(s,tn,E=>t(6,d=E)),ke(s,nn,E=>t(7,h=E)),ke(s,dn,E=>t(8,u=E)),ke(s,rd,E=>t(9,v=E)),ke(s,Xa,E=>t(10,p=E)),ke(s,Jl,E=>t(11,m=E)),ke(s,$l,E=>t(12,w=E)),ke(s,en,E=>t(13,y=E)),ke(s,Za,E=>t(14,D=E)),ke(s,Ta,E=>t(15,L=E)),ke(s,ld,E=>t(16,T=E)),ke(s,nd,E=>t(17,A=E)),[i,a,r,o,n,l,d,h,u,v,p,m,w,y,D,L,T,A]}class ju extends Qe{constructor(e){super(),Ze(this,e,Wu,qu,Xe,{})}}function Yu(s){let e,t,i,a,r;return{c(){e=_("div"),t=Vs("svg"),i=Vs("g"),a=Vs("polyline"),r=Vs("circle"),this.h()},l(o){e=b(o,"DIV",{id:!0,style:!0,class:!0});var n=C(e);t=Hs(n,"svg",{viewBox:!0,width:!0,height:!0});var l=C(t);i=Hs(l,"g",{transform:!0});var d=C(i);a=Hs(d,"polyline",{style:!0,points:!0,transform:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,fill:!0}),C(a).forEach(g),r=Hs(d,"circle",{fill:!0,r:!0}),C(r).forEach(g),d.forEach(g),l.forEach(g),n.forEach(g),this.h()},h(){re(a,"filter","drop-shadow( 0px 0px 6px var(--sr-white) )"),f(a,"points",""),f(a,"transform","translate(0 0)"),f(a,"stroke","var(--sr-white)"),f(a,"stroke-width",10),f(a,"stroke-linecap","round"),f(a,"fill","none"),f(r,"fill","var(--sr-primary)"),f(r,"r","2"),f(i,"transform","translate(80 96) scale(-0.5 -0.5)"),f(t,"viewBox","0 0 160 160"),f(t,"width","100%"),f(t,"height","100%"),f(e,"id","upcoming-container"),re(e,"opacity",s[1]?"1":"0"),f(e,"class","svelte-1wl5x4o"),R(e,"upcoming-top",s[0]==1),R(e,"upcoming-bottom",s[0]==0)},m(o,n){P(o,e,n),c(e,t),c(t,i),c(i,a),s[5](a),c(i,r),s[6](r),s[7](t)},p(o,[n]){n&2&&re(e,"opacity",o[1]?"1":"0"),n&1&&R(e,"upcoming-top",o[0]==1),n&1&&R(e,"upcoming-bottom",o[0]==0)},i:me,o:me,d(o){o&&g(e),s[5](null),s[6](null),s[7](null)}}}const Ea=16,ns=16;function Ku(s,e,t){let{position:i=1}=e,a=!0,r,o,n,l;const d=1/ns;class h{constructor(D,L,T,A){F(this,"svg");F(this,"lineDOM");F(this,"underlineDOM");F(this,"points");F(this,"origin",{x:0,z:0});F(this,"seenIndex",0);F(this,"loadedNode",null);F(this,"baseA");F(this,"subNode",0);F(this,"angles",[]);F(this,"pos",{x:0,y:0});F(this,"ticking",!1);F(this,"onLoadProgressBound",this.onLoadProgress.bind(this));F(this,"lerp");F(this,"i");F(this,"l");F(this,"l1");F(this,"p");F(this,"pA");F(this,"tA");F(this,"transform");F(this,"progressCounter",0);F(this,"tickTimer",0);F(this,"onTickBound",this.tick.bind(this));this.svg=D,this.underlineDOM=L,this.lineDOM=T,this.points=this.lineDOM.points,this.circleDOM=A,this.loadedNode=Ee.vehicleNode,this.seenIndex=Ee.vehicleNode.i,this.baseA=Ee.vehicleNode.a,this.angles.push(this.baseA),this.pA=this.baseA,this.pos.x=this.loadedNode.p.x,this.pos.y=this.loadedNode.p.z,fi.addListener(this.onLoadProgressBound),this.onLoadProgress(fi.value)}onLoadProgress(D){D<1&&this.ticking?($e.removeSlowListener(this.onTickBound),this.ticking=!1):this.ticking||($e.addSlowListener(this.onTickBound),this.ticking=!0)}makePoint(D,L){let T=this.svg.createSVGPoint();return T.x=D,T.y=L,T}destroy(){$e.removeSlowListener(this.onTickBound),fi.removeListener(this.onLoadProgressBound)}tick(){if(this.lerp=Math.floor(Ud(H.position.x,H.position.z,Ee.vehicleNode)*ns),!(this.loadedNode.i==Ee.vehicleNode.i+Ea&&this.lerp<=this.subNode)){for(;this.loadedNode.i<Ee.vehicleNode.i+Ea;){for(this.i=this.subNode;this.i<ns;this.i++)this.l=this.i/ns,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);this.loadedNode=this.loadedNode.next,this.progressCounter++,this.progressCounter>100&&Math.abs(this.loadedNode.a-this.baseA)<.1&&(this.baseA=this.loadedNode.a,this.progressCounter=0),this.subNode=0}for(this.i=this.subNode;this.i<this.lerp;this.i++)this.l=this.i/ns,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);for(this.subNode=this.lerp;this.points.length>Ea*ns;)this.points.removeItem(0),this.angles.shift(),this.pos=this.points.getItem(0)}this.pA=this.pA*.95+this.angles[0]*.05,this.transform="rotate("+(90-this.pA*180/Math.PI)+")",this.transform+=" translate("+this.pos.x*-1+" "+this.pos.y*-1+")",this.lineDOM.setAttribute("transform",this.transform),this.circleDOM.setAttribute("cx",this.pos.x),this.circleDOM.setAttribute("cy",this.pos.y),this.circleDOM.setAttribute("transform",this.transform)}}function u(){t(1,a=de.showUpcomingRoad==Eo.ALWAYS||de.showUpcomingRoad==Eo.MANUAL&&!Gt.value)}let v=null;lt(()=>(v||(v=new h(r,o,n,l)),de.addListener("showUpcomingRoad",u),Gt.addListener(u),()=>{v&&v.destroy(),de.removeListener("showUpcomingRoad",u),Gt.addListener(u)}));function p(y){St[y?"unshift":"push"](()=>{n=y,t(3,n)})}function m(y){St[y?"unshift":"push"](()=>{l=y,t(4,l)})}function w(y){St[y?"unshift":"push"](()=>{r=y,t(2,r)})}return s.$$set=y=>{"position"in y&&t(0,i=y.position)},[i,a,r,n,l,p,m,w]}class Xu extends Qe{constructor(e){super(),Ze(this,e,Ku,Yu,Xe,{position:0})}}function gl(s){let e,t,i,a,r,o=s[1]==!1&&pl(s),n=s[0]==Te.UTurn&&yl(),l=s[0]==Te.Onward&&Sl();return{c(){e=_("div"),o&&o.c(),t=k(),n&&n.c(),i=k(),l&&l.c(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);o&&o.l(h),t=I(h),n&&n.l(h),i=I(h),l&&l.l(h),h.forEach(g),this.h()},h(){f(e,"class","prompt-main svelte-1bwut3z")},m(d,h){P(d,e,h),o&&o.m(e,null),c(e,t),n&&n.m(e,null),c(e,i),l&&l.m(e,null),r=!0},p(d,h){d[1]==!1?o?o.p(d,h):(o=pl(d),o.c(),o.m(e,t)):o&&(o.d(1),o=null),d[0]==Te.UTurn?n||(n=yl(),n.c(),n.m(e,i)):n&&(n.d(1),n=null),d[0]==Te.Onward?l||(l=Sl(),l.c(),l.m(e,null)):l&&(l.d(1),l=null)},i(d){r||(d&&Ci(()=>{r&&(a||(a=ii(e,Pt,{duration:500},!0)),a.run(1))}),r=!0)},o(d){d&&(a||(a=ii(e,Pt,{duration:500},!1)),a.run(0)),r=!1},d(d){d&&g(e),o&&o.d(),n&&n.d(),l&&l.d(),d&&a&&a.end()}}}function pl(s){let e,t,i,a=s[0]==Te.Intro&&_l(s),r=s[0]==Te.Reset&&bl(),o=s[0]==Te.Boost&&wl();return{c(){a&&a.c(),e=k(),r&&r.c(),t=k(),o&&o.c(),i=De()},l(n){a&&a.l(n),e=I(n),r&&r.l(n),t=I(n),o&&o.l(n),i=De()},m(n,l){a&&a.m(n,l),P(n,e,l),r&&r.m(n,l),P(n,t,l),o&&o.m(n,l),P(n,i,l)},p(n,l){n[0]==Te.Intro?a||(a=_l(n),a.c(),a.m(e.parentNode,e)):a&&(a.d(1),a=null),n[0]==Te.Reset?r||(r=bl(),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null),n[0]==Te.Boost?o||(o=wl(),o.c(),o.m(i.parentNode,i)):o&&(o.d(1),o=null)},d(n){n&&(g(e),g(t),g(i)),a&&a.d(n),r&&r.d(n),o&&o.d(n)}}}function _l(s){let e,t,i='<div class="prompt-intro-key-group svelte-1bwut3z" style="margin-top: -5.5rem; margin-bottom: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">W</div></div> <div class="prompt-intro-key-group svelte-1bwut3z" style="gap: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">A</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">S</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">D</div></div> <div class="prompt-label svelte-1bwut3z">Drive</div>',a,r,o,n='<div class="prompt-intro-key-group svelte-1bwut3z"><div class="prompt-indicator prompt-key svelte-1bwut3z">Q</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">E</div></div> <div class="prompt-label svelte-1bwut3z">Change scene</div>';function l(u,v){return Qu}let h=l()(s);return{c(){e=_("div"),t=_("div"),t.innerHTML=i,a=k(),h.c(),r=k(),o=_("div"),o.innerHTML=n,this.h()},l(u){e=b(u,"DIV",{class:!0});var v=C(e);t=b(v,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-1bhx1mg"&&(t.innerHTML=i),a=I(v),h.l(v),r=I(v),o=b(v,"DIV",{class:!0,"data-svelte-h":!0}),W(o)!=="svelte-ipq03a"&&(o.innerHTML=n),v.forEach(g),this.h()},h(){f(t,"class","prompt-intro-group svelte-1bwut3z"),f(o,"class","prompt-intro-group svelte-1bwut3z"),f(e,"class","prompt-intro svelte-1bwut3z")},m(u,v){P(u,e,v),c(e,t),c(e,a),h.m(e,null),c(e,r),c(e,o)},d(u){u&&g(e),h.d()}}}function Qu(s){let e,t='<div class="prompt-indicator prompt-key svelte-1bwut3z">F</div> <div class="prompt-label svelte-1bwut3z">Autodrive</div>';return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-14wluom"&&(e.innerHTML=t),this.h()},h(){f(e,"class","prompt-intro-group svelte-1bwut3z")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function bl(s){let e,t="R",i,a,r="Return to the road";return{c(){e=_("div"),e.textContent=t,i=k(),a=_("div"),a.textContent=r,this.h()},l(o){e=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-10ltmgr"&&(e.textContent=t),i=I(o),a=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-191j6e8"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,n){P(o,e,n),P(o,i,n),P(o,a,n)},d(o){o&&(g(e),g(i),g(a))}}}function wl(s){let e,t="Shift",i,a,r="Hold to boost";return{c(){e=_("div"),e.textContent=t,i=k(),a=_("div"),a.textContent=r,this.h()},l(o){e=b(o,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(e)!=="svelte-1io7xvc"&&(e.textContent=t),i=I(o),a=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-x75hd1"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),re(e,"max-width","100%"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,n){P(o,e,n),P(o,i,n),P(o,a,n)},d(o){o&&(g(e),g(i),g(a))}}}function yl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="./img/ico_uturn.svg"/>',i,a,r="Turn back";return{c(){e=_("div"),e.innerHTML=t,i=k(),a=_("div"),a.textContent=r,this.h()},l(o){e=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1d3i2xq"&&(e.innerHTML=t),i=I(o),a=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-138exdi"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,n){P(o,e,n),P(o,i,n),P(o,a,n)},d(o){o&&(g(e),g(i),g(a))}}}function Sl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="./img/ico_onwards.svg"/>',i,a,r="Ever onward";return{c(){e=_("div"),e.innerHTML=t,i=k(),a=_("div"),a.textContent=r,this.h()},l(o){e=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1jx2teq"&&(e.innerHTML=t),i=I(o),a=b(o,"DIV",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-miq92b"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,n){P(o,e,n),P(o,i,n),P(o,a,n)},d(o){o&&(g(e),g(i),g(a))}}}function Zu(s){let e,t=s[0]>Te.None&&gl(s);return{c(){t&&t.c(),e=De()},l(i){t&&t.l(i),e=De()},m(i,a){t&&t.m(i,a),P(i,e,a)},p(i,[a]){i[0]>Te.None?t?(t.p(i,a),a&1&&Y(t,1)):(t=gl(i),t.c(),Y(t,1),t.m(e.parentNode,e)):t&&(Fe(),te(t,1,1,()=>{t=null}),Ge())},i(i){Y(t)},o(i){te(t)},d(i){i&&g(e),t&&t.d(i)}}}function Ju(s,e,t){let i;ke(s,si,r=>t(1,i=r));let a=Te.None;return lt(()=>{function r(o){t(0,a=o)}return et.addListener(r),()=>{et.removeListener(r)}}),[a,i]}class $u extends Qe{constructor(e){super(),Ze(this,e,Ju,Zu,Xe,{})}}function ev(s){let e,t=`<br class="svelte-nq8k2y"/>
                        The live event has now ended and leaderboards are disabled.<br class="svelte-nq8k2y"/><br class="svelte-nq8k2y"/>
                        Join the Discord server to be notified of the next one!`;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1r85705"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-minititle svelte-nq8k2y")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Dl(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(a){e=b(a,"DIV",{id:!0,class:!0}),C(e).forEach(g),t=I(a),i=b(a,"DIV",{id:!0,class:!0}),C(i).forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-nq8k2y"),f(i,"id","splash-bg"),f(i,"class","svelte-nq8k2y")},m(a,r){P(a,e,r),P(a,t,r),P(a,i,r)},d(a){a&&(g(e),g(t),g(i))}}}function tv(s){let e,t,i,a,r,o,n,l,d,h,u="Driftmas 2025",v,p,m,w=s[6]?"continue":"begin",y,D,L,T,A,E,x,j,K,U,Z="CC BY-NC-ND 4.0 International License",Q,O,B='from <a class="splash-smallprint-link svelte-nq8k2y" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2025',V,z,M=`<a target="_blank" rel="noopener noreferrer" href="https://discord.gg/TNf9bBrZmR" alt="" class="splash-main-button svelte-nq8k2y"><img src="./img/icon_discord_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Join the Discord</a> <a href="#about" class="splash-main-button svelte-nq8k2y" style="padding-top: 2rem;"><span style="font-size: 1.5rem" class="svelte-nq8k2y">Rules &amp; Prizes</span> <br class="svelte-nq8k2y"/> <span style="font-size: 2rem" class="svelte-nq8k2y">▾</span></a> <a target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/" alt="" class="splash-main-button svelte-nq8k2y"><img src="./img/icon_steam_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Wishlist on Steam</a>`,N,G,se=`<div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black);"><div class="splash-body-wrapper svelte-nq8k2y" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-nq8k2y"></div> <div class="splash-blurb-corner-tr svelte-nq8k2y"></div> <div class="splash-blurb svelte-nq8k2y"><strong class="svelte-nq8k2y">Driftmas</strong> is the annual Slow Roads winter rally event. Compete to set the fastest time on the extra-slippery 5km track for a chance to win prizes and immortalisation in the game!</div> <div class="splash-blurb-corner-bl svelte-nq8k2y"></div> <div class="splash-blurb-corner-br svelte-nq8k2y"></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">The event is now over!</div> <div class="splash-body-text svelte-nq8k2y">Congratulations to the winners! This year&#39;s event was by far the biggest, with <strong class="svelte-nq8k2y">over 3,800</strong> taking part, completing <strong class="svelte-nq8k2y">over 8,500</strong> runs, and making <strong class="svelte-nq8k2y">over 75,000</strong> attempts. Thanks to all for taking part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        The server will remain active for the rest of January, at which point this page will be retired to an offline version.
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        More community events are planned for the future - make sure you join the Discord server to be notified and take part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        You can try the previous events here:
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas24.slowroads.io">Driftmas 2024</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas23.slowroads.io">Driftmas 2023</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas22.slowroads.io">Driftmas 2022</a><br class="svelte-nq8k2y"/></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black)"><div class="splash-body-wrapper svelte-nq8k2y" style="text-align: center; font-size: 1.1rem;"><div class="splash-body-header svelte-nq8k2y">Champions</div> <div class="splash-two-cols svelte-nq8k2y"><div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">GAMEPAD</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">NIIOH</span><br class="svelte-nq8k2y"/>03:23:946</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">meehdrescherstudios</span><br class="svelte-nq8k2y"/>03:25:640</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">mattsg</span><br class="svelte-nq8k2y"/>03:27:633</span></div></div> <div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">KEYBOARD + MOUSE</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">drift__</span><br class="svelte-nq8k2y"/>03:25:274</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">AccountableMenace</span><br class="svelte-nq8k2y"/>03:27:321</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">Ena</span><br class="svelte-nq8k2y"/>03:28:909</span></div></div></div> <br class="svelte-nq8k2y"/> <div class="splash-body-text svelte-nq8k2y" style="font-style: italic; font-size: 0.9rem;">Champions receive Discord Nitro and the top 20 receive keys for the Steam release of Slow Roads!</div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">Tips &amp; Tricks</div> <div class="splash-body-bullets svelte-nq8k2y"><div class="splash-body-bullet svelte-nq8k2y">Deep snow will drag your wheels - try to stay central in the road and avoid berms</div> <div class="splash-body-bullet svelte-nq8k2y">Try to drive slowly and steadily to minimise crashes</div> <div class="splash-body-bullet svelte-nq8k2y">Avoid braking while turning - brake early and accelerate through the corner</div> <div class="splash-body-bullet svelte-nq8k2y">Tap the handbrake to kick the rear out into a turn</div> <div class="splash-body-bullet svelte-nq8k2y">Combine the handbrake with regular braking to slow more quickly</div> <div class="splash-body-bullet svelte-nq8k2y">Braking early and steering around a corner is usually faster than skidding</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget you can tweak control settings to your liking</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget there is a boost button</div> <div class="splash-body-bullet svelte-nq8k2y">If you make a mistake, complete the run anyway; the best practice is through repetition of the whole route</div> <div class="splash-body-bullet svelte-nq8k2y">If you keep crashing, focus on completing entire runs slowly and carefully before gradually increasing speed</div> <div class="splash-body-bullet svelte-nq8k2y">Different camera angles or settings may feel easier to control - try a few alternatives</div> <div class="splash-body-bullet svelte-nq8k2y">Different weathers do not have different physics conditions but can affect visibility - see which you prefer (use Q and E to switch)</div> <div class="splash-body-bullet svelte-nq8k2y">Bored of the normal route? Add #samtfird to the end of the URL and refresh the page for an inverted route. You can also try #nosnow or #allsnow.</div></div></div></div>`,ne,le,be,we,he=ev(),X=!s[6]&&Dl();return{c(){e=_("div"),t=_("div"),i=_("div"),a=_("canvas"),r=k(),o=_("div"),n=_("img"),d=k(),h=_("div"),h.textContent=u,v=k(),p=k(),m=_("div"),y=$(w),D=k(),he&&he.c(),L=k(),T=_("div"),A=_("span"),E=$(Jt),x=k(),j=_("br"),K=$(`\r
                This work is licensed under a `),U=_("a"),U.textContent=Z,Q=k(),O=_("div"),O.innerHTML=B,V=k(),z=_("div"),z.innerHTML=M,N=k(),G=_("div"),G.innerHTML=se,ne=k(),X&&X.c(),this.h()},l(oe){e=b(oe,"DIV",{id:!0,class:!0});var ce=C(e);t=b(ce,"DIV",{id:!0,class:!0});var ae=C(t);i=b(ae,"DIV",{id:!0,class:!0});var ie=C(i);a=b(ie,"CANVAS",{id:!0,class:!0}),C(a).forEach(g),r=I(ie),o=b(ie,"DIV",{id:!0,class:!0});var J=C(o);n=b(J,"IMG",{class:!0,src:!0,alt:!0}),d=I(J),h=b(J,"DIV",{class:!0,"data-svelte-h":!0}),W(h)!=="svelte-fudtz6"&&(h.textContent=u),v=I(J),p=I(J),m=b(J,"DIV",{id:!0,class:!0});var ge=C(m);y=ee(ge,w),ge.forEach(g),D=I(J),he&&he.l(J),J.forEach(g),L=I(ie),T=b(ie,"DIV",{class:!0});var Ce=C(T);A=b(Ce,"SPAN",{class:!0});var Be=C(A);E=ee(Be,Jt),Be.forEach(g),x=I(Ce),j=b(Ce,"BR",{class:!0}),K=ee(Ce,`\r
                This work is licensed under a `),U=b(Ce,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),W(U)!=="svelte-u8p6bq"&&(U.textContent=Z),Ce.forEach(g),Q=I(ie),O=b(ie,"DIV",{class:!0,"data-svelte-h":!0}),W(O)!=="svelte-1078k7q"&&(O.innerHTML=B),V=I(ie),z=b(ie,"DIV",{class:!0,"data-svelte-h":!0}),W(z)!=="svelte-k9wub"&&(z.innerHTML=M),ie.forEach(g),N=I(ae),G=b(ae,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),W(G)!=="svelte-1cn4vpt"&&(G.innerHTML=se),ne=I(ae),X&&X.l(ae),ae.forEach(g),ce.forEach(g),this.h()},h(){f(a,"id","splash-canvas"),f(a,"class","svelte-nq8k2y"),f(n,"class","splash-logo svelte-nq8k2y"),Tt(n.src,l="./img/logo-stacked-white.svg")||f(n,"src",l),f(n,"alt",""),f(h,"class","splash-subtitle svelte-nq8k2y"),f(m,"id","splash-begin"),f(m,"class","svelte-nq8k2y"),R(m,"dm-disabled",!s[4]),f(o,"id","splash-title"),f(o,"class","svelte-nq8k2y"),f(A,"class","splash-smallprint-link svelte-nq8k2y"),f(j,"class","svelte-nq8k2y"),f(U,"rel","license noopener noreferrer"),f(U,"class","splash-smallprint-link svelte-nq8k2y"),f(U,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(U,"target","_blank"),f(T,"class","splash-smallprint splash-lr svelte-nq8k2y"),f(O,"class","splash-smallprint splash-ll svelte-nq8k2y"),f(z,"class","splash-main-buttons svelte-nq8k2y"),f(i,"id","splash-main"),f(i,"class","svelte-nq8k2y"),f(G,"id","about"),f(G,"class","svelte-nq8k2y"),f(t,"id",le=s[5]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-nq8k2y"),f(e,"id","splash"),f(e,"class","svelte-nq8k2y")},m(oe,ce){P(oe,e,ce),c(e,t),c(t,i),c(i,a),s[7](a),c(i,r),c(i,o),c(o,n),c(o,d),c(o,h),c(o,v),c(o,p),c(o,m),c(m,y),s[9](m),c(o,D),he&&he.m(o,null),c(i,L),c(i,T),c(T,A),c(A,E),c(T,x),c(T,j),c(T,K),c(T,U),c(i,Q),c(i,O),c(i,V),c(i,z),c(t,N),c(t,G),c(t,ne),X&&X.m(t,null),be||(we=[q(m,"touchstart",s[10],{passive:!0}),q(m,"click",s[11])],be=!0)},p(oe,[ce]){ce&64&&w!==(w=oe[6]?"continue":"begin")&&_e(y,w),ce&16&&R(m,"dm-disabled",!oe[4]),oe[6]?X&&(X.d(1),X=null):X||(X=Dl(),X.c(),X.m(t,null)),ce&32&&le!==(le=oe[5]?"splash-dynamic":"splash-fixed")&&f(t,"id",le)},i:me,o:me,d(oe){oe&&g(e),s[7](null),s[9](null),he&&he.d(),X&&X.d(),be=!1,at(we)}}}function iv(s,e,t){let i,a;ke(s,si,D=>t(5,i=D)),ke(s,Ts,D=>t(6,a=D));let{toggleSplash:r=()=>{}}=e,o,n="Player",l,d=!0;function h(D){D.code=="Enter"&&o.click()}let u;lt(()=>{window.addEventListener("keydown",h),t(3,l.width=window.innerWidth,l),t(3,l.height=window.innerHeight,l);let D=window.innerWidth,L=window.innerHeight;u=l.getContext("2d"),u.globalAlpha=.8,u.globalCompositeOperation="lighter",u.fillStyle="white";const T=()=>{t(3,l.width=window.innerWidth,l),t(3,l.height=window.innerHeight,l),D=window.innerWidth,L=window.innerHeight};window.addEventListener("resize",T);let A=[],E=.5,x=.04+E*.06,j=.1+E*.3;for(let Q=0;Q<20+E*230;Q++)A.push({x:Math.random()*D,y:Math.random()*L,s:.5+Math.random()*4,t:Math.random()*Math.PI});let K=Date.now(),U;const Z=()=>{if(!l)return;U=requestAnimationFrame(()=>Z());let Q=Date.now()-K;K=Date.now(),u.clearRect(0,0,l.width,l.height);for(let O of A)O.y+=Q*O.s*x,O.x+=Q*O.s*Math.sin(O.t*O.s)*(j/10)+Q*j,O.t+=Q*.001,O.y>l.height&&(O.y-=l.height),O.x>l.width&&(O.x-=l.width),u.fillStyle="#fffb",u.beginPath(),u.arc(O.x,O.y,O.s,0,Math.PI*2),u.fill()};return Z(),()=>{window.removeEventListener("keydown",h),cancelAnimationFrame(U),window.removeEventListener("resize",T)}});function v(D){St[D?"unshift":"push"](()=>{l=D,t(3,l)})}function p(){n=this.value,t(1,n)}function m(D){St[D?"unshift":"push"](()=>{o=D,t(2,o)})}const w=()=>{de.set("touchscreen",!0)},y=()=>{d&&r()};return s.$$set=D=>{"toggleSplash"in D&&t(0,r=D.toggleSplash)},s.$$.update=()=>{s.$$.dirty&2&&(t(4,d=(n==null?void 0:n.length)>1),Od.set("username",n),localStorage.setItem("username",n))},[r,n,o,l,d,i,a,v,p,m,w,y]}class sv extends Qe{constructor(e){super(),Ze(this,e,iv,tv,Xe,{toggleSplash:0})}}function Ll(s,e,t){const i=s.slice();return i[13]=e[t],i}function Cl(s){let e,t="Progress is saved automatically";return{c(){e=_("span"),e.textContent=t,this.h()},l(i){e=b(i,"SPAN",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-f6s17h"&&(e.textContent=t),this.h()},h(){f(e,"class","splash-quit-msg svelte-bt03iy")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function kl(s){let e,t="Failed to initialise - please ensure your system supports WebGL2";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),W(e)!=="svelte-jv3955"&&(e.textContent=t),this.h()},h(){f(e,"id","splash-error"),f(e,"class","svelte-bt03iy")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function av(s){let e,t,i,a,r,o,n,l,d,h,u="See full details",v,p,m=Oe(s[3]),w=[];for(let y=0;y<m.length;y+=1)w[y]=Il(Ll(s,m,y));return{c(){e=_("div"),t=$("New version - "),i=$(Jt),a=k(),r=_("hr"),o=k();for(let y=0;y<w.length;y+=1)w[y].c();n=k(),l=_("hr"),d=k(),h=_("div"),h.textContent=u,this.h()},l(y){e=b(y,"DIV",{class:!0});var D=C(e);t=ee(D,"New version - "),i=ee(D,Jt),a=I(D),r=b(D,"HR",{class:!0}),o=I(D);for(let L=0;L<w.length;L+=1)w[L].l(D);n=I(D),l=b(D,"HR",{class:!0}),d=I(D),h=b(D,"DIV",{class:!0,"data-svelte-h":!0}),W(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(g),this.h()},h(){f(r,"class","svelte-bt03iy"),f(l,"class","svelte-bt03iy"),f(h,"class","splash-version-see-more svelte-bt03iy"),f(e,"class","splash-new-version svelte-bt03iy")},m(y,D){P(y,e,D),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o);for(let L=0;L<w.length;L+=1)w[L]&&w[L].m(e,null);c(e,n),c(e,l),c(e,d),c(e,h),v||(p=q(h,"click",s[8]),v=!0)},p(y,D){if(D&8){m=Oe(y[3]);let L;for(L=0;L<m.length;L+=1){const T=Ll(y,m,L);w[L]?w[L].p(T,D):(w[L]=Il(T),w[L].c(),w[L].m(e,n))}for(;L<w.length;L+=1)w[L].d(1);w.length=m.length}},d(y){y&&g(e),yt(w,y),v=!1,p()}}}function Il(s){let e,t=s[13]+"",i;return{c(){e=_("div"),i=$(t),this.h()},l(a){e=b(a,"DIV",{class:!0});var r=C(e);i=ee(r,t),r.forEach(g),this.h()},h(){f(e,"class","splash-version-change svelte-bt03iy")},m(a,r){P(a,e,r),c(e,i)},p(a,r){r&8&&t!==(t=a[13]+"")&&_e(i,t)},d(a){a&&g(e)}}}function ov(s){let e,t;return e=new Pn({props:{showChangelog:s[2],onShowChangelog:s[9]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&4&&(r.showChangelog=i[2]),a&4&&(r.onShowChangelog=i[9]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function rv(s){let e,t,i=`<img src="./img/icon_discord.svg" alt="" class="splash-main-button-icon svelte-bt03iy"/> <br/>
                    Join the Discord`,a,r,o=`<img src="./img/icon_steam.svg" alt="" class="splash-main-button-icon svelte-bt03iy"/> <br/>
                    Wishlist the Steam edition`,n,l;return{c(){e=_("div"),t=_("div"),t.innerHTML=i,a=k(),r=_("div"),r.innerHTML=o,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=C(e);t=b(h,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-x64jut"&&(t.innerHTML=i),a=I(h),r=b(h,"DIV",{class:!0,"data-svelte-h":!0}),W(r)!=="svelte-3mnzb7"&&(r.innerHTML=o),h.forEach(g),this.h()},h(){f(t,"class","splash-main-button svelte-bt03iy"),f(r,"class","splash-main-button svelte-bt03iy"),f(e,"class","splash-main-buttons svelte-bt03iy")},m(d,h){P(d,e,h),c(e,t),c(e,a),c(e,r),n||(l=[q(t,"click",s[10]),q(r,"click",s[11])],n=!0)},p:me,d(d){d&&g(e),n=!1,at(l)}}}function Ml(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(a){e=b(a,"DIV",{id:!0,class:!0}),C(e).forEach(g),t=I(a),i=b(a,"DIV",{id:!0,class:!0}),C(i).forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-bt03iy"),f(i,"id","splash-bg"),f(i,"class","svelte-bt03iy")},m(a,r){P(a,e,r),P(a,t,r),P(a,i,r)},d(a){a&&(g(e),g(t),g(i))}}}function lv(s){let e,t,i,a,r,o,n,l,d="web edition",h,u,v,p=s[4]?"continue":"begin",m,w,y,D="quit",L,T,A,E,x,j,K,U,Z,Q,O,B=`from <strong>topograph.io</strong> © 2026 	
                <span style="margin: 0 0.5rem;">·</span>
                All rights reserved`,V,z,M,N,G,se=s[4]&&Cl(),ne=s[1]&&kl(),le=!ti&&Ri&&av(s),be=!ti&&ov(s),we=!ti&&rv(s),he=!s[4]&&Ml();return{c(){e=_("div"),t=_("div"),i=_("div"),a=_("div"),r=_("img"),n=k(),l=_("div"),l.textContent=d,h=k(),u=_("div"),v=_("div"),m=$(p),w=k(),y=_("div"),y.textContent=D,L=k(),se&&se.c(),T=k(),ne&&ne.c(),A=k(),E=_("div"),x=_("span"),j=$("Version "),K=$(Jt),U=k(),le&&le.c(),Z=k(),be&&be.c(),Q=k(),O=_("div"),O.innerHTML=B,V=k(),we&&we.c(),z=k(),he&&he.c(),this.h()},l(X){e=b(X,"DIV",{id:!0,class:!0});var oe=C(e);t=b(oe,"DIV",{id:!0,class:!0});var ce=C(t);i=b(ce,"DIV",{id:!0,class:!0});var ae=C(i);a=b(ae,"DIV",{id:!0,class:!0});var ie=C(a);r=b(ie,"IMG",{class:!0,src:!0,alt:!0}),n=I(ie),l=b(ie,"DIV",{class:!0,"data-svelte-h":!0}),W(l)!=="svelte-szn3l"&&(l.textContent=d),h=I(ie),u=b(ie,"DIV",{class:!0});var J=C(u);v=b(J,"DIV",{class:!0});var ge=C(v);m=ee(ge,p),ge.forEach(g),w=I(J),y=b(J,"DIV",{class:!0,"data-svelte-h":!0}),W(y)!=="svelte-1i9wxa8"&&(y.textContent=D),L=I(J),se&&se.l(J),T=I(J),ne&&ne.l(J),J.forEach(g),ie.forEach(g),A=I(ae),E=b(ae,"DIV",{class:!0});var Ce=C(E);x=b(Ce,"SPAN",{class:!0,tabindex:!0});var Be=C(x);j=ee(Be,"Version "),K=ee(Be,Jt),Be.forEach(g),Ce.forEach(g),U=I(ae),le&&le.l(ae),Z=I(ae),be&&be.l(ae),Q=I(ae),O=b(ae,"DIV",{class:!0,"data-svelte-h":!0}),W(O)!=="svelte-1p526yl"&&(O.innerHTML=B),V=I(ae),we&&we.l(ae),ae.forEach(g),z=I(ce),he&&he.l(ce),ce.forEach(g),oe.forEach(g),this.h()},h(){f(r,"class","splash-logo svelte-bt03iy"),Tt(r.src,o="./img/logo-stacked.svg")||f(r,"src",o),f(r,"alt",""),f(l,"class","splash-subtitle svelte-bt03iy"),f(v,"class","splash-btn svelte-bt03iy"),f(y,"class","splash-btn splash-btn-outline svelte-bt03iy"),f(u,"class","splash-btns svelte-bt03iy"),f(a,"id","splash-title"),f(a,"class","svelte-bt03iy"),f(x,"class","splash-smallprint-link svelte-bt03iy"),f(x,"tabindex",-1),f(E,"class","splash-smallprint splash-lr svelte-bt03iy"),f(O,"class","splash-smallprint splash-ll svelte-bt03iy"),f(i,"id","splash-main"),f(i,"class","svelte-bt03iy"),f(t,"id","splash-fixed"),f(t,"class","svelte-bt03iy"),f(e,"id","splash"),f(e,"class","svelte-bt03iy")},m(X,oe){P(X,e,oe),c(e,t),c(t,i),c(i,a),c(a,r),c(a,n),c(a,l),c(a,h),c(a,u),c(u,v),c(v,m),c(u,w),c(u,y),c(u,L),se&&se.m(u,null),c(u,T),ne&&ne.m(u,null),c(i,A),c(i,E),c(E,x),c(x,j),c(x,K),c(i,U),le&&le.m(i,null),c(i,Z),be&&be.m(i,null),c(i,Q),c(i,O),c(i,V),we&&we.m(i,null),c(t,z),he&&he.m(t,null),M=!0,N||(G=[q(v,"click",function(){Fa(s[0])&&s[0].apply(this,arguments)}),q(y,"click",s[5]),q(x,"click",s[7])],N=!0)},p(X,[oe]){s=X,(!M||oe&16)&&p!==(p=s[4]?"continue":"begin")&&_e(m,p),s[4]?se||(se=Cl(),se.c(),se.m(u,T)):se&&(se.d(1),se=null),s[1]?ne||(ne=kl(),ne.c(),ne.m(u,null)):ne&&(ne.d(1),ne=null),!ti&&Ri&&le.p(s,oe),ti||be.p(s,oe),ti||we.p(s,oe),s[4]?he&&(he.d(1),he=null):he||(he=Ml(),he.c(),he.m(t,null))},i(X){M||(Y(be),M=!0)},o(X){te(be),M=!1},d(X){X&&g(e),se&&se.d(),ne&&ne.d(),le&&le.d(),be&&be.d(),we&&we.d(),he&&he.d(),N=!1,at(G)}}}function nv(s,e,t){let i;ke(s,Ts,y=>t(4,i=y));let{toggleSplash:a=()=>{}}=e,{webglError:r=!1}=e;const o=()=>{window.api?(console.log("Quitting"),window.api.quit()):console.log("No API to quit! Please press Ctrl+W to exit")};let n=!1,l=[],d=Ri&&Xs[2]==Jt[2];for(let y of eo)if(pn(y.version,Xs)>0)y.quickChanges&&(Jt[4]==0||d)&&l.push(...y.quickChanges);else break;l.length>12&&(l=l.slice(0,12)),lt(()=>{const y=D=>{D.code=="Enter"&&a()};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y)}});const h=y=>{window.api&&window.api.openExternal(y)},u=()=>t(2,n=!n),v=()=>t(2,n=!n),p=y=>t(2,n=y),m=()=>h("https://discord.gg/TNf9bBrZmR"),w=()=>h("https://store.steampowered.com/app/3431300/Slow_Roads/");return s.$$set=y=>{"toggleSplash"in y&&t(0,a=y.toggleSplash),"webglError"in y&&t(1,r=y.webglError)},[a,r,n,l,i,o,h,u,v,p,m,w]}class dv extends Qe{constructor(e){super(),Ze(this,e,nv,lv,Xe,{toggleSplash:0,webglError:1})}}function El(s){let e,t,i,a,r;return{c(){e=_("div"),t=_("div"),i=_("div"),a=k(),r=_("div"),this.h()},l(o){e=b(o,"DIV",{class:!0,style:!0});var n=C(e);t=b(n,"DIV",{class:!0,style:!0});var l=C(t);i=b(l,"DIV",{class:!0}),C(i).forEach(g),l.forEach(g),a=I(n),r=b(n,"DIV",{class:!0}),C(r).forEach(g),n.forEach(g),this.h()},h(){f(i,"class","ui-mouse-marker svelte-1mw879"),f(t,"class","ui-mouse-marker-container svelte-1mw879"),re(t,"transform","translateX("+s[1]+"%)"),f(r,"class","ui-mouse-center svelte-1mw879"),f(e,"class","ui-mouse svelte-1mw879"),re(e,"width",s[0]*100+"%")},m(o,n){P(o,e,n),c(e,t),c(t,i),c(e,a),c(e,r)},p(o,n){n&2&&re(t,"transform","translateX("+o[1]+"%)"),n&1&&re(e,"width",o[0]*100+"%")},d(o){o&&g(e)}}}function cv(s){let e,t,i="RESET",a,r,o=s[2]&&!s[3]&&El(s);return{c(){o&&o.c(),e=k(),t=_("div"),t.textContent=i,this.h()},l(n){o&&o.l(n),e=I(n),t=b(n,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-xx5os6"&&(t.textContent=i),this.h()},h(){f(t,"class","ui-mouse-reset svelte-1mw879"),R(t,"ui-mouse-reset-interior",s[3])},m(n,l){o&&o.m(n,l),P(n,e,l),P(n,t,l),a||(r=q(t,"click",s[4]),a=!0)},p(n,[l]){n[2]&&!n[3]?o?o.p(n,l):(o=El(n),o.c(),o.m(e.parentNode,e)):o&&(o.d(1),o=null),l&8&&R(t,"ui-mouse-reset-interior",n[3])},i:me,o:me,d(n){n&&(g(e),g(t)),o&&o.d(n),a=!1,r()}}}function hv(s,e,t){let i;ke(s,wn,u=>t(3,i=u));let a=0;function r(u){t(0,a=u)}let o=0;function n(u){t(1,o=100-(u+1)/2*100)}let l=!1;function d(u){t(2,l=u)}return lt(()=>(st.addListener("steerBarWidth",r),st.addListener("currentSteer",n),st.addListener("showSteerIndicator",d),()=>{st.removeListener("steerBarWidth",r),st.removeListener("currentSteer",n),st.removeListener("showSteerIndicator",d)})),[a,o,l,i,()=>pe.resetByMouse()]}class fv extends Qe{constructor(e){super(),Ze(this,e,hv,cv,Xe,{})}}function Al(s){let e,t="<",i,a;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(e)!=="svelte-140lecd"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),re(e,"left","-0.5rem")},m(r,o){P(r,e,o),i||(a=q(e,"click",s[6]),i=!0)},p:me,d(r){r&&g(e),i=!1,a()}}}function Tl(s){let e,t=">",i,a;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),W(e)!=="svelte-1dqn5zw"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),re(e,"right","-0.5rem")},m(r,o){P(r,e,o),i||(a=q(e,"click",s[7]),i=!0)},p:me,d(r){r&&g(e),i=!1,a()}}}function uv(s){let e,t,i,a,r,o,n,l,d,h,u,v=s[2]&&s[0]&&Al(s),p=s[2]&&s[0]&&Tl(s);return{c(){e=_("div"),v&&v.c(),t=k(),i=_("div"),a=k(),r=_("div"),o=$(s[1]),n=k(),l=_("div"),d=k(),p&&p.c(),this.h()},l(m){e=b(m,"DIV",{id:!0,class:!0});var w=C(e);v&&v.l(w),t=I(w),i=b(w,"DIV",{class:!0,style:!0}),C(i).forEach(g),a=I(w),r=b(w,"DIV",{class:!0});var y=C(r);o=ee(y,s[1]),y.forEach(g),n=I(w),l=b(w,"DIV",{class:!0,style:!0}),C(l).forEach(g),d=I(w),p&&p.l(w),w.forEach(g),this.h()},h(){f(i,"class","dash-autodrive-bracket svelte-itei5"),re(i,"border-right","none"),R(i,"dash-autodrive-bracket-active",s[0]),f(r,"class","dash-autodrive-text svelte-itei5"),f(l,"class","dash-autodrive-bracket svelte-itei5"),re(l,"border-left","none"),R(l,"dash-autodrive-bracket-active",s[0]),f(e,"id","dash-autodrive"),f(e,"class","svelte-itei5"),R(e,"dash-autodrive-active",s[0])},m(m,w){P(m,e,w),v&&v.m(e,null),c(e,t),c(e,i),c(e,a),c(e,r),c(r,o),c(e,n),c(e,l),c(e,d),p&&p.m(e,null),h||(u=[q(e,"click",s[8]),q(e,"mouseenter",s[3]),q(e,"mouseleave",s[4])],h=!0)},p(m,[w]){m[2]&&m[0]?v?v.p(m,w):(v=Al(m),v.c(),v.m(e,t)):v&&(v.d(1),v=null),w&1&&R(i,"dash-autodrive-bracket-active",m[0]),w&2&&_e(o,m[1]),w&1&&R(l,"dash-autodrive-bracket-active",m[0]),m[2]&&m[0]?p?p.p(m,w):(p=Tl(m),p.c(),p.m(e,null)):p&&(p.d(1),p=null),w&1&&R(e,"dash-autodrive-active",m[0])},i:me,o:me,d(m){m&&g(e),v&&v.d(),p&&p.d(),h=!1,at(u)}}}function vv(s,e,t){let i=!1,a="AUTODRIVE",r=!1;function o(m){t(0,i=m)}function n(m){m==$i.FULL?t(1,a="AUTODRIVE"):m==$i.SPEED?t(1,a="AUTOSPEED"):m==$i.STEER&&t(1,a="AUTOSTEER")}function l(){t(2,r=!0)}function d(){t(2,r=!1)}function h(m){let y=de.autodriveMode+m;y<0?y=2:y>2&&(y=0),de.set("autodriveMode",y)}return lt(()=>(Gt.addListener(o),de.addListener("autodriveMode",n),()=>{Gt.removeListener(o),de.removeListener("autodriveMode",n)})),[i,a,r,l,d,h,m=>{m.preventDefault(),m.stopPropagation(),h(-1)},m=>{m.preventDefault(),m.stopPropagation(),h(1)},()=>Gt.set(!i)]}class Un extends Qe{constructor(e){super(),Ze(this,e,vv,uv,Xe,{})}}function Pl(s){let e,t,i,a;const r=[pv,gv,mv],o=[];function n(l,d){return 2}return e=n(),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(l){t.l(l),i=De()},m(l,d){o[e].m(l,d),P(l,i,d),a=!0},p(l,d){t.p(l,d)},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),o[e].d(l)}}}function mv(s){let e,t;return e=new tf({props:{toggleSplash:s[53],webglError:s[5]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&32785&&(r.toggleSplash=i[53]),a[0]&32&&(r.webglError=i[5]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function gv(s){let e,t;return e=new sv({props:{toggleSplash:s[52]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&1&&(r.toggleSplash=i[52]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function pv(s){let e,t;return e=new dv({props:{toggleSplash:s[51],webglError:s[5]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&32785&&(r.toggleSplash=i[51]),a[0]&32&&(r.webglError=i[5]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Nl(s){let e,t,i,a="Low Performance Detected",r,o,n,l="Dismiss",d,h;function u(m,w){return _v}let p=u()(s);return{c(){e=_("div"),t=_("div"),i=_("div"),i.textContent=a,r=k(),p.c(),o=k(),n=_("div"),n.textContent=l,this.h()},l(m){e=b(m,"DIV",{class:!0});var w=C(e);t=b(w,"DIV",{class:!0});var y=C(t);i=b(y,"DIV",{class:!0,"data-svelte-h":!0}),W(i)!=="svelte-13a2ixe"&&(i.textContent=a),r=I(y),p.l(y),o=I(y),n=b(y,"DIV",{class:!0,"data-svelte-h":!0}),W(n)!=="svelte-6a9fjy"&&(n.textContent=l),y.forEach(g),w.forEach(g),this.h()},h(){f(i,"class","hwa-title svelte-bgj4yc"),f(n,"class","hwa-dismiss svelte-bgj4yc"),f(t,"class","hwa-main svelte-bgj4yc"),f(e,"class","hwa-container svelte-bgj4yc")},m(m,w){P(m,e,w),c(e,t),c(t,i),c(t,r),p.m(t,null),c(t,o),c(t,n),d||(h=q(n,"click",s[47]),d=!0)},p:me,d(m){m&&g(e),p.d(),d=!1,h()}}}function _v(s){let e,t='Make sure you have <span style="font-weight: 600">hardware acceleration</span> enabled in your browser and OS settings, then restart your browser.';return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-1tdhr9z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","hwa-body svelte-bgj4yc")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function bv(s){let e,t="PAUSED",i,a;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-fhlkwc"&&(e.textContent=t),this.h()},h(){f(e,"class","paused svelte-bgj4yc")},m(r,o){P(r,e,o),a=!0},p:me,i(r){a||(r&&Ci(()=>{a&&(i||(i=ii(e,Pt,{duration:100},!0)),i.run(1))}),a=!0)},o(r){r&&(i||(i=ii(e,Pt,{duration:100},!1)),i.run(0)),a=!1},d(r){r&&g(e),r&&i&&i.end()}}}function wv(s){let e,t,i="Error",a,r,o,n=s[28].type+"",l,d,h,u=s[28].msg+"",v,p,m,w,y,D="Reload",L,T,A,E,x,j="COPY LOG",K,U;function Z(V,z){return yv}let O=Z()(s),B=s[29]==!1&&xl(s);return{c(){e=_("div"),t=_("div"),t.textContent=i,a=k(),r=_("div"),o=_("div"),l=$(n),d=k(),h=_("div"),v=$(u),p=k(),m=_("div"),w=$(`Sorry, something went wrong - please try reloading.
                    
                    
                    `),y=_("div"),y.textContent=D,L=k(),O.c(),T=k(),A=_("div"),B&&B.c(),E=k(),x=_("div"),x.textContent=j,this.h()},l(V){e=b(V,"DIV",{class:!0});var z=C(e);t=b(z,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-et9hky"&&(t.textContent=i),a=I(z),r=b(z,"DIV",{class:!0});var M=C(r);o=b(M,"DIV",{class:!0});var N=C(o);l=ee(N,n),N.forEach(g),d=I(M),h=b(M,"DIV",{class:!0});var G=C(h);v=ee(G,u),G.forEach(g),M.forEach(g),p=I(z),m=b(z,"DIV",{class:!0});var se=C(m);w=ee(se,`Sorry, something went wrong - please try reloading.
                    
                    
                    `),y=b(se,"DIV",{class:!0,"data-svelte-h":!0}),W(y)!=="svelte-tpxv7y"&&(y.textContent=D),L=I(se),O.l(se),se.forEach(g),T=I(z),A=b(z,"DIV",{class:!0});var ne=C(A);B&&B.l(ne),E=I(ne),x=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),W(x)!=="svelte-131fhbm"&&(x.textContent=j),ne.forEach(g),z.forEach(g),this.h()},h(){f(t,"class","error-title svelte-bgj4yc"),f(o,"class","error-type svelte-bgj4yc"),f(h,"class","error-msg svelte-bgj4yc"),f(r,"class","error-display svelte-bgj4yc"),f(y,"class","ui-btn ui-btn-active error-reload svelte-bgj4yc"),f(m,"class","error-watdo svelte-bgj4yc"),f(x,"class","error-log-copy svelte-bgj4yc"),f(A,"class","error-log svelte-bgj4yc"),f(e,"class","error svelte-bgj4yc"),R(e,"error-touch",s[29])},m(V,z){P(V,e,z),c(e,t),c(e,a),c(e,r),c(r,o),c(o,l),c(r,d),c(r,h),c(h,v),c(e,p),c(e,m),c(m,w),c(m,y),c(m,L),O.m(m,null),c(e,T),c(e,A),B&&B.m(A,null),c(A,E),c(A,x),K||(U=[q(y,"click",s[48]),q(x,"click",s[55])],K=!0)},p(V,z){z[0]&268435456&&n!==(n=V[28].type+"")&&_e(l,n),z[0]&268435456&&u!==(u=V[28].msg+"")&&_e(v,u),O.p(V,z),V[29]==!1?B?B.p(V,z):(B=xl(V),B.c(),B.m(A,E)):B&&(B.d(1),B=null),z[0]&536870912&&R(e,"error-touch",V[29])},i:me,o:me,d(V){V&&g(e),O.d(),B&&B.d(),K=!1,at(U)}}}function yv(s){let e,t,i="click here",a,r,o;return{c(){e=$("If this keeps happening, "),t=_("a"),t.textContent=i,a=$(" to try a different seed."),this.h()},l(n){e=ee(n,"If this keeps happening, "),t=b(n,"A",{href:!0,class:!0,"data-svelte-h":!0}),W(t)!=="svelte-9g2e47"&&(t.textContent=i),a=ee(n," to try a different seed."),this.h()},h(){f(t,"href","#"),f(t,"class","ui-link svelte-bgj4yc")},m(n,l){P(n,e,l),P(n,t,l),P(n,a,l),r||(o=q(t,"click",s[54]),r=!0)},p:me,d(n){n&&(g(e),g(t),g(a)),r=!1,o()}}}function xl(s){let e,t=s[28].log+"",i;return{c(){e=_("pre"),i=$(t),this.h()},l(a){e=b(a,"PRE",{id:!0,class:!0});var r=C(e);i=ee(r,t),r.forEach(g),this.h()},h(){f(e,"id","error-log-content"),f(e,"class","svelte-bgj4yc")},m(a,r){P(a,e,r),c(e,i)},p(a,r){r[0]&268435456&&t!==(t=a[28].log+"")&&_e(i,t)},d(a){a&&g(e)}}}function Rl(s){let e,t;return e=new ju({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Sv(s){let e,t=`<span style="font-size: 1.25rem">UNLICENSED EMBED</span> <br/>
                Play the original ad-free on <a class="ui-mb-a svelte-bgj4yc" href="https://slowroads.io">slowroads.io</a>`;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),W(e)!=="svelte-hmosml"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-mb svelte-bgj4yc")},m(i,a){P(i,e,a)},d(i){i&&g(e)}}}function Dv(s){let e,t,i,a,r,o,n,l,d,h,u;e=new $u({});let v=s[26]&&Ul(),p=Cv(s),m=s[9]&&Vl(s),w=s[15]&&Hl(s);const y=[Ev,Mv],D=[];function L(A,E){return A[37]==!1||A[27]?0:A[29]==!0?1:-1}~(n=L(s))&&(l=D[n]=y[n](s));let T=(s[29]||s[8]==1)&&Wl();return{c(){Ne(e.$$.fragment),t=k(),v&&v.c(),i=k(),p&&p.c(),a=k(),m&&m.c(),r=k(),w&&w.c(),o=k(),l&&l.c(),d=k(),T&&T.c(),h=De()},l(A){xe(e.$$.fragment,A),t=I(A),v&&v.l(A),i=I(A),p&&p.l(A),a=I(A),m&&m.l(A),r=I(A),w&&w.l(A),o=I(A),l&&l.l(A),d=I(A),T&&T.l(A),h=De()},m(A,E){Re(e,A,E),P(A,t,E),v&&v.m(A,E),P(A,i,E),p&&p.m(A,E),P(A,a,E),m&&m.m(A,E),P(A,r,E),w&&w.m(A,E),P(A,o,E),~n&&D[n].m(A,E),P(A,d,E),T&&T.m(A,E),P(A,h,E),u=!0},p(A,E){A[26]?v?E[0]&67108864&&Y(v,1):(v=Ul(),v.c(),Y(v,1),v.m(i.parentNode,i)):v&&(Fe(),te(v,1,1,()=>{v=null}),Ge()),p.p(A,E),A[9]?m?m.p(A,E):(m=Vl(A),m.c(),m.m(r.parentNode,r)):m&&(m.d(1),m=null),A[15]?w?(w.p(A,E),E[0]&32768&&Y(w,1)):(w=Hl(A),w.c(),Y(w,1),w.m(o.parentNode,o)):w&&(Fe(),te(w,1,1,()=>{w=null}),Ge());let x=n;n=L(A),n===x?~n&&D[n].p(A,E):(l&&(Fe(),te(D[x],1,1,()=>{D[x]=null}),Ge()),~n?(l=D[n],l?l.p(A,E):(l=D[n]=y[n](A),l.c()),Y(l,1),l.m(d.parentNode,d)):l=null),A[29]||A[8]==1?T||(T=Wl(),T.c(),T.m(h.parentNode,h)):T&&(T.d(1),T=null)},i(A){u||(Y(e.$$.fragment,A),Y(v),Y(p),Y(w),Y(l),u=!0)},o(A){te(e.$$.fragment,A),te(v),te(p),te(w),te(l),u=!1},d(A){A&&(g(t),g(i),g(a),g(r),g(o),g(d),g(h)),Ue(e,A),v&&v.d(A),p&&p.d(A),m&&m.d(A),w&&w.d(A),~n&&D[n].d(A),T&&T.d(A)}}}function Lv(s){let e,t,i,a,r=s[30]&&jl(s);return{c(){e=_("div"),r&&r.c(),this.h()},l(o){e=b(o,"DIV",{class:!0});var n=C(e);r&&r.l(n),n.forEach(g),this.h()},h(){f(e,"class","load-bar svelte-bgj4yc"),R(e,"load-bar-init",s[7])},m(o,n){P(o,e,n),r&&r.m(e,null),a=!0},p(o,n){o[30]?r?r.p(o,n):(r=jl(o),r.c(),r.m(e,null)):r&&(r.d(1),r=null),(!a||n[0]&128)&&R(e,"load-bar-init",o[7])},i(o){a||(o&&Ci(()=>{a&&(i&&i.end(1),t=qa(e,Pt,{duration:100}),t.start())}),a=!0)},o(o){t&&t.invalidate(),o&&(i=Wa(e,Pt,{delay:100,duration:300})),a=!1},d(o){o&&g(e),r&&r.d(),o&&i&&i.end()}}}function Ul(s){let e,t;return e=new fv({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Cv(s){let e,t,i=s[13]==1&&Ol(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),P(a,e,r),t=!0},p(a,r){a[13]==1?i?(i.p(a,r),r[0]&8192&&Y(i,1)):(i=Ol(a),i.c(),Y(i,1),i.m(e.parentNode,e)):i&&(Fe(),te(i,1,1,()=>{i=null}),Ge())},i(a){t||(Y(i),t=!0)},o(a){te(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function Ol(s){let e,t,i,a,r,o;return t=new Rf({props:{showConfig:s[9],openConfig:s[60],closeConfig:s[61]}}),{c(){e=_("div"),Ne(t.$$.fragment),a=k(),r=De()},l(n){e=b(n,"DIV",{});var l=C(e);xe(t.$$.fragment,l),l.forEach(g),a=I(n),r=De()},m(n,l){P(n,e,l),Re(t,e,null),P(n,a,l),P(n,r,l),o=!0},p(n,l){const d={};l[0]&512&&(d.showConfig=n[9]),l[0]&512&&(d.openConfig=n[60]),l[0]&512&&(d.closeConfig=n[61]),t.$set(d)},i(n){o||(Y(t.$$.fragment,n),n&&Ci(()=>{o&&(i||(i=ii(e,Pt,{duration:100},!0)),i.run(1))}),o=!0)},o(n){te(t.$$.fragment,n),n&&(i||(i=ii(e,Pt,{duration:100},!1)),i.run(0)),o=!1},d(n){n&&(g(e),g(a),g(r)),Ue(t),n&&i&&i.end()}}}function Vl(s){let e,t,i;return{c(){e=_("div"),this.h()},l(a){e=b(a,"DIV",{id:!0,class:!0}),C(e).forEach(g),this.h()},h(){f(e,"id","config-close"),f(e,"class","svelte-bgj4yc")},m(a,r){P(a,e,r),t||(i=q(e,"click",s[62]),t=!0)},p:me,d(a){a&&g(e),t=!1,i()}}}function Hl(s){let e,t,i,a;const r=[Iv,kv],o=[];function n(l,d){return 0}return e=n(),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(l){t.l(l),i=De()},m(l,d){o[e].m(l,d),P(l,i,d),a=!0},p(l,d){t.p(l,d)},i(l){a||(Y(t),a=!0)},o(l){te(t),a=!1},d(l){l&&g(i),o[e].d(l)}}}function kv(s){let e,t;return e=new of({props:{enabled:!s[9]&&!s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&514&&(r.enabled=!i[9]&&!i[1]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Iv(s){let e,t;return e=new nf({props:{enabled:!s[9]&&!s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&514&&(r.enabled=!i[9]&&!i[1]),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Mv(s){let e,t;return e=new Un({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:me,i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Ev(s){let e,t,i,a,r,o,n,l,d,h=(s[41]*s[21]).toFixed(1)+"",u,v,p,m,w,y,D,L=(s[42]*s[22]).toFixed(1)+"",T,A,E,x,j,K,U,Z=s[38]&&zl(),Q=s[39]&&Fl(),O=s[37]==!1&&Gl(s),B=Av(),V=s[29]==!1&&Bl(s),z=s[40]&&!s[29]&&ql();return{c(){e=_("div"),Z&&Z.c(),t=k(),Q&&Q.c(),i=k(),O&&O.c(),a=k(),B&&B.c(),r=k(),o=_("div"),V&&V.c(),n=k(),l=_("div"),z&&z.c(),d=k(),u=$(h),v=k(),p=_("div"),m=$(s[23]),w=k(),y=_("div"),D=_("div"),T=$(L),A=k(),E=_("div"),x=$(s[24]),j=k(),K=_("div"),this.h()},l(M){e=b(M,"DIV",{class:!0});var N=C(e);Z&&Z.l(N),t=I(N),Q&&Q.l(N),N.forEach(g),i=I(M),O&&O.l(M),a=I(M),B&&B.l(M),r=I(M),o=b(M,"DIV",{class:!0});var G=C(o);V&&V.l(G),n=I(G),l=b(G,"DIV",{class:!0});var se=C(l);z&&z.l(se),d=I(se),u=ee(se,h),se.forEach(g),v=I(G),p=b(G,"DIV",{class:!0});var ne=C(p);m=ee(ne,s[23]),ne.forEach(g),G.forEach(g),w=I(M),y=b(M,"DIV",{class:!0});var le=C(y);D=b(le,"DIV",{class:!0});var be=C(D);T=ee(be,L),be.forEach(g),A=I(le),E=b(le,"DIV",{class:!0});var we=C(E);x=ee(we,s[24]),we.forEach(g),le.forEach(g),j=I(M),K=b(M,"DIV",{class:!0}),C(K).forEach(g),this.h()},h(){f(e,"class","dash-icons svelte-bgj4yc"),R(e,"dash-icons-bottom",s[8]!=1),R(e,"dash-icons-top",s[29]||s[8]==1),f(l,"class","stat-value svelte-bgj4yc"),f(p,"class","stat-unit svelte-bgj4yc"),f(o,"class","stat speed svelte-bgj4yc"),R(o,"speed-touch",s[29]),R(o,"stat-bottom",s[8]!=1),R(o,"stat-top",s[29]||s[8]==1),f(D,"class","stat-value svelte-bgj4yc"),f(E,"class","stat-unit svelte-bgj4yc"),f(y,"class","stat distance svelte-bgj4yc"),R(y,"distance-touch",s[29]),R(y,"stat-bottom",s[8]==0),R(y,"stat-top",s[29]),f(K,"class","stat-underlay svelte-bgj4yc"),R(K,"underlay-top",s[29]||s[8]==1)},m(M,N){P(M,e,N),Z&&Z.m(e,null),c(e,t),Q&&Q.m(e,null),P(M,i,N),O&&O.m(M,N),P(M,a,N),B&&B.m(M,N),P(M,r,N),P(M,o,N),V&&V.m(o,null),c(o,n),c(o,l),z&&z.m(l,null),c(l,d),c(l,u),c(o,v),c(o,p),c(p,m),P(M,w,N),P(M,y,N),c(y,D),c(D,T),c(y,A),c(y,E),c(E,x),P(M,j,N),P(M,K,N),U=!0},p(M,N){M[38]?Z?N[1]&128&&Y(Z,1):(Z=zl(),Z.c(),Y(Z,1),Z.m(e,t)):Z&&(Fe(),te(Z,1,1,()=>{Z=null}),Ge()),M[39]?Q?N[1]&256&&Y(Q,1):(Q=Fl(),Q.c(),Y(Q,1),Q.m(e,null)):Q&&(Fe(),te(Q,1,1,()=>{Q=null}),Ge()),(!U||N[0]&256)&&R(e,"dash-icons-bottom",M[8]!=1),(!U||N[0]&536871168)&&R(e,"dash-icons-top",M[29]||M[8]==1),M[37]==!1?O?(O.p(M,N),N[1]&64&&Y(O,1)):(O=Gl(M),O.c(),Y(O,1),O.m(a.parentNode,a)):O&&(Fe(),te(O,1,1,()=>{O=null}),Ge()),M[29]==!1?V?V.p(M,N):(V=Bl(M),V.c(),V.m(o,n)):V&&(V.d(1),V=null),M[40]&&!M[29]?z?N[0]&536870912|N[1]&512&&Y(z,1):(z=ql(),z.c(),Y(z,1),z.m(l,d)):z&&(Fe(),te(z,1,1,()=>{z=null}),Ge()),(!U||N[0]&2097152|N[1]&1024)&&h!==(h=(M[41]*M[21]).toFixed(1)+"")&&_e(u,h),(!U||N[0]&8388608)&&_e(m,M[23]),(!U||N[0]&536870912)&&R(o,"speed-touch",M[29]),(!U||N[0]&256)&&R(o,"stat-bottom",M[8]!=1),(!U||N[0]&536871168)&&R(o,"stat-top",M[29]||M[8]==1),(!U||N[0]&4194304|N[1]&2048)&&L!==(L=(M[42]*M[22]).toFixed(1)+"")&&_e(T,L),(!U||N[0]&16777216)&&_e(x,M[24]),(!U||N[0]&536870912)&&R(y,"distance-touch",M[29]),(!U||N[0]&256)&&R(y,"stat-bottom",M[8]==0),(!U||N[0]&536870912)&&R(y,"stat-top",M[29]),(!U||N[0]&536871168)&&R(K,"underlay-top",M[29]||M[8]==1)},i(M){U||(Y(Z),Y(Q),Y(O),Y(B),Y(z),U=!0)},o(M){te(Z),te(Q),te(O),te(B),te(z),U=!1},d(M){M&&(g(e),g(i),g(a),g(r),g(o),g(w),g(y),g(j),g(K)),Z&&Z.d(),Q&&Q.d(),O&&O.d(M),B&&B.d(M),V&&V.d(),z&&z.d()}}}function zl(s){let e,t,i,a,r;return{c(){e=_("img"),this.h()},l(o){e=b(o,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),re(e,"right","3rem"),Tt(e.src,t="./img/ico_steer_lock.svg")||f(e,"src",t)},m(o,n){P(o,e,n),r=!0},i(o){r||(o&&Ci(()=>{r&&(a&&a.end(1),i=qa(e,Pt,{duration:100}),i.start())}),r=!0)},o(o){i&&i.invalidate(),o&&(a=Wa(e,Pt,{duration:400})),r=!1},d(o){o&&g(e),o&&a&&a.end()}}}function Fl(s){let e,t,i,a;return{c(){e=_("img"),this.h()},l(r){e=b(r,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),re(e,"right","0rem"),Tt(e.src,t="./img/ico_brake.svg")||f(e,"src",t)},m(r,o){P(r,e,o),a=!0},i(r){a||(r&&Ci(()=>{a&&(i||(i=ii(e,Pt,{duration:200},!0)),i.run(1))}),a=!0)},o(r){r&&(i||(i=ii(e,Pt,{duration:200},!1)),i.run(0)),a=!1},d(r){r&&g(e),r&&i&&i.end()}}}function Gl(s){let e,t;return e=new Xu({props:{position:s[29]?1:0}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&536870912&&(r.position=i[29]?1:0),e.$set(r)},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Av(s){let e,t;return e=new Un({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(Y(e.$$.fragment,i),t=!0)},o(i){te(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Bl(s){let e,t,i,a,r,o,n="▲",l,d,h,u,v="▼",p,m,w,y="▲",D,L,T,A,E="▼",x,j;return{c(){e=_("div"),t=_("img"),a=k(),r=_("div"),o=_("div"),o.textContent=n,l=k(),d=$(s[19]),h=k(),u=_("div"),u.textContent=v,p=k(),m=_("div"),w=_("div"),w.textContent=y,D=k(),L=$(s[18]),T=k(),A=_("div"),A.textContent=E,this.h()},l(K){e=b(K,"DIV",{class:!0});var U=C(e);t=b(U,"IMG",{class:!0,alt:!0,src:!0}),a=I(U),r=b(U,"DIV",{class:!0});var Z=C(r);o=b(Z,"DIV",{class:!0,"data-svelte-h":!0}),W(o)!=="svelte-178mwg7"&&(o.textContent=n),l=I(Z),d=ee(Z,s[19]),h=I(Z),u=b(Z,"DIV",{class:!0,"data-svelte-h":!0}),W(u)!=="svelte-1kexe0n"&&(u.textContent=v),Z.forEach(g),p=I(U),m=b(U,"DIV",{class:!0});var Q=C(m);w=b(Q,"DIV",{class:!0,"data-svelte-h":!0}),W(w)!=="svelte-1nsidbo"&&(w.textContent=y),D=I(Q),L=ee(Q,s[18]),T=I(Q),A=b(Q,"DIV",{class:!0,"data-svelte-h":!0}),W(A)!=="svelte-uwpd61"&&(A.textContent=E),Q.forEach(g),U.forEach(g),this.h()},h(){f(t,"class","sc-icon svelte-bgj4yc"),f(t,"alt",""),Tt(t.src,i=s[17]?"./img/ico_lock_closed.svg":"./img/ico_lock_open.svg")||f(t,"src",i),R(t,"sc-icon-active",s[17]),f(o,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),R(o,"sc-hidden",!s[20]),f(u,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),R(u,"sc-hidden",!s[20]),f(r,"class","sc-val svelte-bgj4yc"),R(r,"sc-hidden",!s[17]),f(w,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),f(A,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),f(m,"class","sc-label svelte-bgj4yc"),R(m,"sc-hidden",!s[20]||!s[17]),f(e,"class","sc-main svelte-bgj4yc")},m(K,U){P(K,e,U),c(e,t),c(e,a),c(e,r),c(r,o),c(r,l),c(r,d),c(r,h),c(r,u),c(e,p),c(e,m),c(m,w),c(m,D),c(m,L),c(m,T),c(m,A),x||(j=[q(t,"click",s[45]),q(o,"click",Ja),q(u,"click",$a),q(w,"click",s[63]),q(A,"click",s[64]),q(e,"mouseenter",s[65]),q(e,"mouseleave",s[66])],x=!0)},p(K,U){U[0]&131072&&!Tt(t.src,i=K[17]?"./img/ico_lock_closed.svg":"./img/ico_lock_open.svg")&&f(t,"src",i),U[0]&131072&&R(t,"sc-icon-active",K[17]),U[0]&1048576&&R(o,"sc-hidden",!K[20]),U[0]&524288&&_e(d,K[19]),U[0]&1048576&&R(u,"sc-hidden",!K[20]),U[0]&131072&&R(r,"sc-hidden",!K[17]),U[0]&262144&&_e(L,K[18]),U[0]&1179648&&R(m,"sc-hidden",!K[20]||!K[17])},d(K){K&&g(e),x=!1,at(j)}}}function ql(s){let e,t,i,a,r;return{c(){e=_("img"),this.h()},l(o){e=b(o,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","stat-icon svelte-bgj4yc"),Tt(e.src,t="./img/ico_boost.svg")||f(e,"src",t)},m(o,n){P(o,e,n),r=!0},i(o){r||(o&&Ci(()=>{r&&(a&&a.end(1),i=qa(e,Pt,{duration:100}),i.start())}),r=!0)},o(o){i&&i.invalidate(),o&&(a=Wa(e,Pt,{duration:400})),r=!1},d(o){o&&g(e),o&&a&&a.end()}}}function Wl(s){let e;return{c(){e=_("div"),this.h()},l(t){e=b(t,"DIV",{class:!0}),C(e).forEach(g),this.h()},h(){f(e,"class","menu-underlay svelte-bgj4yc")},m(t,i){P(t,e,i)},d(t){t&&g(e)}}}function jl(s){let e,t,i="LOADING",a,r,o,n,l,d=(s[14]??"")+"",h;return{c(){e=_("div"),t=_("div"),t.textContent=i,a=k(),r=_("div"),o=_("div"),n=k(),l=_("div"),h=$(d),this.h()},l(u){e=b(u,"DIV",{class:!0});var v=C(e);t=b(v,"DIV",{class:!0,"data-svelte-h":!0}),W(t)!=="svelte-1mn9znm"&&(t.textContent=i),a=I(v),r=b(v,"DIV",{class:!0});var p=C(r);o=b(p,"DIV",{class:!0,style:!0}),C(o).forEach(g),p.forEach(g),n=I(v),l=b(v,"DIV",{class:!0});var m=C(l);h=ee(m,d),m.forEach(g),v.forEach(g),this.h()},h(){f(t,"class","load-bar-prog svelte-bgj4yc"),f(o,"class","load-bar-bar-fill svelte-bgj4yc"),re(o,"width",s[13]*100+"%"),f(r,"class","load-bar-bar svelte-bgj4yc"),f(l,"class","load-bar-stage svelte-bgj4yc"),f(e,"class","load-bar-main svelte-bgj4yc")},m(u,v){P(u,e,v),c(e,t),c(e,a),c(e,r),c(r,o),c(e,n),c(e,l),c(l,h)},p(u,v){v[0]&8192&&re(o,"width",u[13]*100+"%"),v[0]&16384&&d!==(d=(u[14]??"")+"")&&_e(h,d)},d(u){u&&g(e)}}}function Tv(s){let e,t,i,a,r,o,n,l,d,h,u,v,p,m,w,y,D,L,T,A,E=s[0]&&Pl(s),x=s[11]&&Nl(s);const j=[wv,bv],K=[];function U(M,N){return M[28]?0:M[25]&&!M[1]?1:-1}~(r=U(s))&&(o=K[r]=j[r](s));let Z=s[12]&&Rl(),Q=s[44]&&Sv();h=new Bu({props:{showSettings:s[1],showPrompt:s[10],openSettings:s[56],closeSettings:s[57],showBar:s[6],onShowSplash:s[58]}});let O=un;const B=[Lv,Dv],V=[];function z(M,N){return M[13]<1?0:M[6]&&!M[25]&&!M[1]&&!M[2]?1:-1}return~(p=z(s))&&(m=V[p]=B[p](s)),{c(){E&&E.c(),e=k(),x&&x.c(),t=k(),i=_("div"),a=_("div"),o&&o.c(),n=k(),Z&&Z.c(),l=k(),Q&&Q.c(),d=k(),Ne(h.$$.fragment),u=k(),v=k(),m&&m.c(),y=k(),D=_("canvas"),this.h()},l(M){E&&E.l(M),e=I(M),x&&x.l(M),t=I(M),i=b(M,"DIV",{id:!0,tabindex:!0,autofocus:!0,class:!0});var N=C(i);a=b(N,"DIV",{id:!0,class:!0});var G=C(a);o&&o.l(G),n=I(G),Z&&Z.l(G),l=I(G),Q&&Q.l(G),d=I(G),xe(h.$$.fragment,G),u=I(G),v=I(G),m&&m.l(G),G.forEach(g),y=I(N),D=b(N,"CANVAS",{class:!0}),C(D).forEach(g),N.forEach(g),this.h()},h(){f(a,"id",w=s[15]?"ui-dynamic":"ui-fixed"),f(a,"class","svelte-bgj4yc"),f(D,"class","svelte-bgj4yc"),R(D,"canvas-paused",s[25]||s[1]||s[2]),f(i,"id","main"),f(i,"tabindex",-1),f(i,"autofocus",""),f(i,"class","svelte-bgj4yc")},m(M,N){E&&E.m(M,N),P(M,e,N),x&&x.m(M,N),P(M,t,N),P(M,i,N),c(i,a),~r&&K[r].m(a,null),c(a,n),Z&&Z.m(a,null),c(a,l),Q&&Q.m(a,null),c(a,d),Re(h,a,null),c(a,u),c(a,v),~p&&V[p].m(a,null),s[67](a),c(i,y),c(i,D),s[68](D),s[69](i),L=!0,i.focus(),T||(A=q(i,"contextmenu",Pv),T=!0)},p(M,N){M[0]?E?(E.p(M,N),N[0]&1&&Y(E,1)):(E=Pl(M),E.c(),Y(E,1),E.m(e.parentNode,e)):E&&(Fe(),te(E,1,1,()=>{E=null}),Ge()),M[11]?x?x.p(M,N):(x=Nl(M),x.c(),x.m(t.parentNode,t)):x&&(x.d(1),x=null);let G=r;r=U(M),r===G?~r&&K[r].p(M,N):(o&&(Fe(),te(K[G],1,1,()=>{K[G]=null}),Ge()),~r?(o=K[r],o?o.p(M,N):(o=K[r]=j[r](M),o.c()),Y(o,1),o.m(a,n)):o=null),M[12]?Z?N[0]&4096&&Y(Z,1):(Z=Rl(),Z.c(),Y(Z,1),Z.m(a,l)):Z&&(Fe(),te(Z,1,1,()=>{Z=null}),Ge());const se={};N[0]&2&&(se.showSettings=M[1]),N[0]&1024&&(se.showPrompt=M[10]),N[0]&2&&(se.openSettings=M[56]),N[0]&2&&(se.closeSettings=M[57]),N[0]&64&&(se.showBar=M[6]),h.$set(se);let ne=p;p=z(M),p===ne?~p&&V[p].p(M,N):(m&&(Fe(),te(V[ne],1,1,()=>{V[ne]=null}),Ge()),~p?(m=V[p],m?m.p(M,N):(m=V[p]=B[p](M),m.c()),Y(m,1),m.m(a,null)):m=null),(!L||N[0]&32768&&w!==(w=M[15]?"ui-dynamic":"ui-fixed"))&&f(a,"id",w),(!L||N[0]&33554438)&&R(D,"canvas-paused",M[25]||M[1]||M[2])},i(M){L||(Y(E),Y(o),Y(Z),Y(h.$$.fragment,M),Y(O),Y(m),L=!0)},o(M){te(E),te(o),te(Z),te(h.$$.fragment,M),te(O),te(m),L=!1},d(M){M&&(g(e),g(t),g(i)),E&&E.d(M),x&&x.d(M),~r&&K[r].d(),Z&&Z.d(),Q&&Q.d(),Ue(h),~p&&V[p].d(),s[67](null),s[68](null),s[69](null),T=!1,A()}}}const Pv=s=>{s.stopPropagation(),s.preventDefault()};function Nv(s,e,t){let i,a,r,o,n,l,d,h,u,v,p,m,w,y,D,L;ke(s,Qi,ue=>t(50,i=ue)),ke(s,An,ue=>t(28,a=ue)),ke(s,si,ue=>t(29,r=ue)),ke(s,Ts,ue=>t(30,o=ue)),ke(s,ln,ue=>t(31,n=ue)),ke(s,nn,ue=>t(32,l=ue)),ke(s,dn,ue=>t(33,d=ue)),ke(s,Qa,ue=>t(34,h=ue)),ke(s,Za,ue=>t(35,u=ue)),ke(s,Xa,ue=>t(36,v=ue)),ke(s,wn,ue=>t(37,p=ue)),ke(s,gn,ue=>t(38,m=ue)),ke(s,mn,ue=>t(39,w=ue)),ke(s,vn,ue=>t(40,y=ue)),ke(s,xa,ue=>t(41,D=ue)),ke(s,Ra,ue=>t(42,L=ue));const T=["KILOMETERS PER HOUR","MILES PER HOUR"],A=["KILOMETERS","MILES"],E=Tn(),x=window.self!==window.top;let j=!1,K=!0,U=i,Z=!0,Q=de.hudPosition,O=!1,B=!1,V=!1,z=!1,M=!1,N=de.showDebug,G=0,se="",ne=Ks.value,le,be,we,he,X=null,oe=!0,ce="CRUISE",ae=80,ie=!1;function J(){t(17,oe=Ye.speedControl),oe&&(t(18,ce=Ye.speedControlMode==Na.Cruise?"CRUISE":"MAX"),t(19,ae=Math.round(Math.round(Ye.speedControlTarget*ut/5)*5)))}function ge(){Ye.set("speedControl",!Ye.speedControl)}function Ce(ue){Ye.set("speedControlMode",(Ye.speedControlMode+ue+2)%2)}let Be=0,He=()=>{X.onMount(le,be,we),be.focus(),he=new ResizeObserver(mt=>{X.setSize(be.offsetWidth,be.offsetHeight)}),he.observe(be),Le.addListener("Escape",()=>{M?(t(2,M=!1),$e.resume()):U&&qe?Qi.set(!U):!B&&qe?$e.resume():t(1,B=!B)}),Le.addListener(ei.mapping.ToggleDebug,()=>{de.set("showDebug",!de.showDebug)});const ue=mt=>{si.set(mt)};de.addListener("touchscreen",ue),de.addListener("showDebug",mt=>{t(12,N=mt)}),de.addListener("hideUI",mt=>{t(6,K=!mt)}),de.addListener("hudPosition",mt=>{t(8,Q=mt)}),Ye.addListener("speedControl",J),Ye.addListener("speedControlMode",J),Ye.addListener("speedControlTarget",J),xi.addListener(mt=>{mt!=Be&&(J(),ue(de.touchscreen),t(12,N=de.showDebug),t(6,K=!de.hideUI),t(8,Q=de.hudPosition),Be=mt)}),Ke.hasSeenSettings||(cs.addListener("fps",mt=>{mt&&!Ke.hasSeenSettings&&t(10,V=!0)}),cs.addListener("hwa",mt=>{mt&&!Ke.hasSeenHWAWarning&&t(11,z=!0)}))};function ct(ue){t(13,G=ue),ue>=1&&t(7,Z=!1)}function ze(ue){t(14,se=ue)}let ht=1,ut=1,Ot=T[0],qt=A[0];function ye(ue){t(21,ht=Aa[de.units]),t(22,ut=dd[de.units]),t(23,Ot=T[de.units]),t(24,qt=A[de.units]),J()}let qe=!1;function Vt(ue){t(25,qe=ue)}let Nt=!1;function ui(ue){t(26,Nt=ue)}function Ht(ue){ue&&t(11,z=!0)}let ai=!1;function wi(ue){t(27,ai=ue)}lt(()=>(X&&He(),fi.addListener(ct),Ho.addListener(ze),de.addListener("units",ye),de.addListener("showInteriorHud",wi),$e.addStateListener(Vt),st.addListener("useMouse",ui),Ks.addListener(ue=>t(15,ne=ue)),cs.addListener("hwa",Ht),()=>{fi.removeListener(ct),Ho.removeListener(ze),de.removeListener("units",ye),de.removeListener("showInteriorHud",wi),st.removeListener("useMouse",ui),cs.removeListener("hwa",Ht),$e.removeStateListener(Vt),$e.destroy()})),zn(()=>{X&&(X.onDestroy(),he.disconnect())});function ot(){t(11,z=!1),$e.unlock()}function _t(){location.reload()}const bt=ue=>{U&&ne&&be.requestFullscreen&&be.requestFullscreen(),Qi.set(!U)},pt=ue=>{hs.init(),Qi.set(!U)},zt=ue=>{U&&ne&&be.requestFullscreen&&be.requestFullscreen(),Qi.set(!U)},Wt=()=>{Xi.forceNewSeed(),_t()},yi=ue=>{navigator.clipboard.writeText("```\n"+document.getElementById("error-log-content").innerHTML+"\n```")},nt=()=>t(1,B=!0),it=()=>t(1,B=!1),dt=ue=>{Qi.set(!0),document.fullscreenElement&&document.exitFullscreen()},Je=ue=>t(2,M=ue),Dt=()=>t(9,O=!0),vt=()=>t(9,O=!1),Lt=()=>t(9,O=!1),$t=()=>Ce(1),oi=()=>Ce(-1),ri=()=>{t(20,ie=!0)},ft=()=>{t(20,ie=!1)};function ki(ue){St[ue?"unshift":"push"](()=>{we=ue,t(16,we)})}function jt(ue){St[ue?"unshift":"push"](()=>{le=ue,t(3,le)})}function Xt(ue){St[ue?"unshift":"push"](()=>{be=ue,t(4,be)})}return s.$$.update=()=>{if(s.$$.dirty[1]&524288&&t(0,U=i),s.$$.dirty[0]&2&&B&&(Ke.set("hasSeenSettings",!0),t(10,V=!1),$e.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&2&&(B||($e.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&4&&M&&($e.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&4&&(M||($e.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&25|s.$$.dirty[1]&262144&&!U&&!X)try{t(49,X=new Th),le&&be&&He()}catch{console.log("Failed to initialise game"),t(5,j=!0),t(0,U=!0)}},[U,B,M,le,be,j,K,Z,Q,O,V,z,N,G,se,ne,we,oe,ce,ae,ie,ht,ut,Ot,qt,qe,Nt,ai,a,r,o,n,l,d,h,u,v,p,m,w,y,D,L,E,x,ge,Ce,ot,_t,X,i,bt,pt,zt,Wt,yi,nt,it,dt,Je,Dt,vt,Lt,$t,oi,ri,ft,ki,jt,Xt]}class qv extends Qe{constructor(e){super(),Ze(this,e,Nv,Tv,Xe,{},null,[-1,-1,-1])}}export{qv as component};
