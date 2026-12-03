var Nn=Object.defineProperty;var xn=(s,e,t)=>e in s?Nn(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>(xn(s,typeof e!="symbol"?e+"":e,t),t);import{f as js,s as Ye,n as ve,h as Rt,i as za,r as ot,c as ke,o as nt,b as yt,j as Rn,k as Ci,l as Un}from"../chunks/scheduler.05185c5f.js";import{S as Ke,i as Xe,g as b,s as I,e as De,h as w,j as L,f as g,c as M,y as K,k as f,l as oe,a as E,x as c,z as G,A as bt,m as ee,n as te,B as x,o as be,H as Fa,C as Ga,d as W,t as ie,r as Ne,u as xe,v as Re,w as Ue,p as Fe,b as Ge,D as Ys,E as Wl,F as ei,G as Vs,I as Hs,J as Ba,K as qa}from"../chunks/index.2e86b85f.js";import{V as vi,E as On,O as fs,G as qe,a as ne,A as hs,I as Le,M as at,L as jl,T as Je,b as Ft,S as Aa,D as Vn,c as Ji,d as Di,e as Hn,l as Gt,f as Et,g as Es,h as Ui,C as As,i as Js,n as Yl,j as Wa,N as zn,k as Fn,m as Gn,o as ja,p as mi,q as Wt,r as Kl,B as Ya,F as $i,s as Bn,t as Xl,P as qn,R as Io,u as Wn,v as jn,W as Yn,w as Kn,x as $t,y as Ka,z as Ql,H as Zl,J as Jl,K as Xn,Q as Ta,U as Xa,X as $l,Y as en,Z as tn,_ as sn,$ as an,a0 as Qa,a1 as Pa,a2 as Li,a3 as Ks,a4 as _s,a5 as Qn,a6 as Zn,a7 as Jn,a8 as $n,a9 as ed,aa as td,ab as on,ac as rn,ad as ln,ae as id,af as sd,ag as ad,ah as Mo,ai as od}from"../chunks/conifers.f40182fa.js";import{C as Ae,P as es,u as Eo,F as lt,I as rd,N as ld,R as nn,a as dn,T as Ao,H as nd,O as dd,D as cd,b as To,c as Ai,S as zs,d as Ki,e as Mi,f as hd}from"../chunks/SettingsManager.27ac507f.js";import{V as H,a as ys,C as ni,G as _e,c as cn,L as _i,E as Po,M as Me,I as hn,b as je,R as Fs,S as Na,i as Za,d as Ja,e as Da,s as xa,f as Ra,P as Be,W as Ve,g as fn,h as un,j as vn,u as Ss,k as us,p as fd,v as ud,l as vd,m as $s,H as gd,A as md,n as pd,o as _d,D as bd,q as bs,r as ui,U as No,t as Ei,w as Ts,x as wd,y as yd,z as $a,B as xi,F as Xt,J as xo,K as ti,N as Xs,O as gn,Q as Qs,T as mn,X as Ua,Y as pn,Z as Ro,_ as Uo,$ as it,a0 as qs,a1 as La,a2 as Sd,a3 as Ds,a4 as Dd,a5 as Ld,a6 as Oa,a7 as Va,a8 as Cd,a9 as Jt,aa as kd,ab as _t,ac as Ni,ad as Id,ae as Oo,af as Xi,ag as Md,ah as Ed,ai as Ad,aj as Td,ak as Vo,al as Pd}from"../chunks/DevMidlineGenerator.6a61b198.js";import{Q as _n,a as ts}from"../chunks/DriftmasMidlineGenerator.abe6866a.js";import"../chunks/IsStaticRoute.ed7acde0.js";import{w as Nd}from"../chunks/index.205d685d.js";import{e as Oe}from"../chunks/each.e59479a4.js";const Ho=["Chase","ChaseFar","FirstPerson","Bonnet","Bumper"],zo={pitch:{near:.25,far:.15},yOffset:{near:1,far:2},posOffset:new vi(0,0,0),range:{min:2,near:7,far:10,max:50},hasCollisions:!1,farSpeed:45,smoothFactor:1.25,nearPlane:.35,yawLimit:0,minPitch:0,maxPitch:1.57,invertDrag:!1,firstPerson:!1},xd=new vi(-4,3,0),Rd=68;let Ti=.95,Qi=1-Ti,ws=Qi/4,Ca=1-ws;const Fo=()=>{};class Ud{constructor(e){F(this,"container");F(this,"cameraWrapper");F(this,"seatPosition",0);F(this,"seatHeight",0);F(this,"orientation",new On(0,0,0,"YXZ"));F(this,"vCenter",new vi);F(this,"camFwd",new vi);F(this,"uLerpA",0);F(this,"uLerpB",0);F(this,"uDist",0);F(this,"uSmoothA",0);F(this,"uSmoothB",0);F(this,"uH",0);F(this,"w",1);F(this,"h",1);F(this,"driverSide",1);F(this,"mode",zo);F(this,"minGroundPitch",0);F(this,"groundPitchUpdateTimer",0);F(this,"vehicleYaw",0);F(this,"vehiclePitch",0);F(this,"vehicleTargets",{x:0,y:0,z:0});F(this,"userYaw",0);F(this,"userYawTarget",0);F(this,"userPitch",0);F(this,"userPitchTarget",0);F(this,"userSmooth",.8);F(this,"userSmoothA",1-this.userSmooth);F(this,"userZoom",0);F(this,"userZoomTarget",0);F(this,"groundPitch",0);F(this,"dragSense",2.5);F(this,"tppDragSense",2);F(this,"fppDragSense",.8);F(this,"yawSense",3);F(this,"pitchSense",2);F(this,"isCinecam",!1);F(this,"cinecam",{targetPos:new vi,targetRot:new vi,uiWasHidden:!1,baseSpeed:120,boostFactor:2,speed:20,verticalSpeed:20,smoothMode:!1,sense:.001,zoomSense:4,targetZoom:1,curZoom:1,maxZoom:Math.sqrt(8),minZoom:Math.sqrt(.75)});F(this,"profileGeneration",0);F(this,"tHeading");F(this,"tDif");F(this,"smoothSpeed",0);F(this,"isRotated",!1);F(this,"fovTarget",0);F(this,"fovLerped",0);F(this,"lockChangeAlertBound",this.lockChangeAlert.bind(this));F(this,"onMouseMoveBound",this.onMouseMove.bind(this));F(this,"onDriverSideBound",this.onDriverSide.bind(this));F(this,"onNextCameraModeBound",this.onNextCameraMode.bind(this));this.cameraWrapper=new fs,this.camera=Ae,this.cameraWrapper.add(this.camera),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.camera.rotation.y=Math.PI,this.container=new fs,this.container.add(this.cameraWrapper),this.container.rotation.order="ZYX",Ae.rotation.order="ZYX",e.requestPointerLock=e.requestPointerLock||e.mozRequestPointerLock,document.exitPointerLock=document.exitPointerLock||document.mozExitPointerLock||Fo,this.cinecam.canvas=e,H.addListener(ys.Reset,this.reset.bind(this)),H.addListener(ys.Ready,this.refreshSettings.bind(this)),H.addListener(ys.ModelChanged,this.onVehicleChanged.bind(this)),qe.addListener("verticalFov",this.setFov.bind(this)),qe.addListener("fovEffectStrength",this.setFovEffectStrength.bind(this)),ne.addListener("cameraMode",this.onCameraModeChanged.bind(this)),ne.addListener("hideUI",()=>this.onToggleUI()),ne.addListener("touchscreen",()=>this.setSize(this.w,this.h)),ne.addListener("seatPosition",this.onSeatPosChanged.bind(this)),ne.addListener("seatHeight",this.onSeatPosChanged.bind(this)),ne.addListener("driverSide",this.onDriverSideBound),ni.set("isCinecam",!1),_e.addListener("CameraMode",this.onNextCameraModeBound),_e.addListener("ToggleCinecam",this.onCinecamChanged.bind(this)),cn.subscribe(t=>{t>0&&this.onNextCameraMode()})}init(){this.reset(),hs.hasInit?this.initAudio():hs.addInitListener(this.initAudio.bind(this))}initAudio(){this.camera.add(hs.listener)}refreshSettings(){this.profileGeneration!=es.value&&(this.profileGeneration=es.value,this.setFov(qe.verticalFov),this.setFovEffectStrength(qe.verticalFov),this.onCameraModeChanged(ne.cameraMode),this.onToggleUI(ne.hideUI),this.setSize(this.w,this.h),this.onSeatPosChanged(),this.onDriverSide(ne.driverSide),this.isCinecam&&this.onCinecamChanged())}reset(){let e=0;isNaN(this.vehicleYaw+this.vehicleTargets.y)||(e=this.vehicleTargets.y-this.vehicleYaw),e%=Math.TAU,this.smoothSpeed=H.speed,this.uLerpA=this.smoothLerp(H.speed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-H.pitch,this.vehiclePitch=this.vehicleTargets.x,this.vehicleTargets.y=H.heading+Math.HALFPI,this.vehicleYaw=this.vehicleTargets.y,this.vehicleTargets.y-=e,this.vehicleTargets.z=0,this.mode.rollFactor&&(this.vehicleTargets.z=H.roll*this.mode.rollFactor),this.orientation.x=this.vehiclePitch,this.orientation.y=this.vehicleYaw,this.orientation.z=this.vehicleTargets.z,this.updateVehicleVisibility(),this.updateFov(!0),this.updateNear(),_i.value>=1&&this.update(.1),this.orientation.x-=this.groundPitch,this.groundPitch=0,this.camera.updateProjectionMatrix()}updateVehicleVisibility(){H.container.visible=!this.mode.hideVehicle||ni.isCinecam}handleInput(e){(_e.signal.CameraLeft>0||_e.signal.CameraRight>0)&&(this.mode.isInterior?this.userYawTarget+=(_e.signal.CameraLeft-_e.signal.CameraRight)*this.yawSense*e*.5:this.userYawTarget+=(_e.signal.CameraLeft-_e.signal.CameraRight)*this.yawSense*e),(_e.signal.CameraUp>0||_e.signal.CameraDown>0)&&(this.mode.isInterior?this.userPitchTarget+=(_e.signal.CameraDown-_e.signal.CameraUp)*this.pitchSense*e*.3:this.userPitchTarget+=(_e.signal.CameraDown-_e.signal.CameraUp)*this.pitchSense*e,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.drag.x!=0&&(this.userYawTarget!==0||Math.abs(Le.drag.x)>.003)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userYawTarget+=Le.drag.x*this.yawSense*this.dragSense:this.userYawTarget-=Le.drag.x*this.yawSense*this.dragSense),this.userYawTarget<-Math.PI?(this.userYawTarget+=Math.TAU,this.userYaw+=Math.TAU):this.userYawTarget>Math.PI&&(this.userYawTarget-=Math.TAU,this.userYaw-=Math.TAU),Le.drag.y!=0&&(this.userPitchTarget!==0||Math.abs(Le.drag.y)>.005)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userPitchTarget-=Le.drag.y*this.pitchSense*this.dragSense:this.userPitchTarget+=Le.drag.y*this.pitchSense*this.dragSense,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.mouseEnabled&&Le.scroll!==0&&Le.scrollLock=="cam"&&(this.userZoomTarget+=Le.scrollDelta*Math.max(.1,Math.sqrt((this.userZoomTarget-this.mode.range.min)/(this.mode.range.max-this.mode.range.min))*3),this.userZoomTarget=Math.min(Math.max(this.mode.range.min,this.userZoomTarget),this.mode.range.max)),this.mode.yawLimit>=0&&(this.userYawTarget=Math.min(Math.max(-this.mode.yawLimit,this.userYawTarget),this.mode.yawLimit)),this.userYaw=this.userYaw*this.userSmooth+this.userYawTarget*this.userSmoothA,this.userPitch=this.userPitch*this.userSmooth+this.userPitchTarget*this.userSmoothA,this.userZoom=this.userZoom*this.userSmooth+this.userZoomTarget*this.userSmoothA}update(e){if(_i.value<1)return;if(ni.isCinecam)return this.updateCinecam(e);if(at.useMouse||this.handleInput(e),this.mode.isInterior)return this.updateFirstPerson(e);this.smoothSpeed=this.smoothSpeed*.9+H.speed*.1,this.uLerpA=this.smoothLerp(this.smoothSpeed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.uSmoothA=Math.min(e/(qe.cameraSmoothing*this.mode.smoothFactor),1),this.uSmoothC=this.uSmoothA/2,this.uSmoothB=1-this.uSmoothA,this.uSmoothD=1-this.uSmoothC,this.vCenter.set(this.mode.posOffset.x,this.mode.posOffset.y,this.mode.posOffset.z*this.driverSide).applyQuaternion(H.quaternion).add(H.position),this.vCenter.y+=this.mode.yOffset.near*this.uLerpA+this.mode.yOffset.far*this.uLerpB,this.cameraWrapper.position.copy(this.vCenter),this.tHeading=H.heading+Math.HALFPI,this.tHeading>Math.PI&&(this.tHeading-=Math.TAU),this.mHeading=Math.atan2(H.motionDir.z,-H.motionDir.x)-Math.HALFPI,this.mHeading<-Math.PI&&(this.mHeading+=Math.TAU);let t=this.mHeading-this.tHeading;if(t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),H.speed<2){if(H.speed>1){let i=(H.speed-1)*qe.motionDirBlend;this.tHeading=this.mHeading*i+(1-i)*this.tHeading,this.tHeading-=t*qe.steerDirBlend*(H.speed-1)}}else this.tHeading-=t*qe.steerDirBlend,this.tHeading=this.tHeading*(1-qe.motionDirBlend)+qe.motionDirBlend*this.mHeading;if(this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleYaw=this.vehicleTargets.y*this.uSmoothA+this.vehicleYaw*this.uSmoothB,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-H.pitch,this.vehiclePitch=this.vehicleTargets.x*this.uSmoothC+this.vehiclePitch*this.uSmoothD,this.vehicleTargets.z=H.roll*this.mode.rollFactor,this.orientation.z=this.vehicleTargets.z*this.uSmoothA+this.orientation.z*this.uSmoothB,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.uDist=this.mode.range.near*this.uLerpA+this.mode.range.far*this.uLerpB+this.userZoom,this.mode.hasCollisions){let a=Po.getXZ(Ae.worldPos.x,Ae.worldPos.z,Me.vehicleNode)-this.vCenter.y+1+this.uDist/10;this.minGroundPitch=Math.atan(a/this.uDist),this.groundContact=!1,this.orientation.x<this.minGroundPitch?(this.groundContact=!0,this.groundPitch=this.groundPitch*.9+.1*(this.minGroundPitch-this.orientation.x)):this.groundPitch*=.9,this.orientation.x+=this.groundPitch}this.updateWrapperState(),this.cameraWrapper.position.add(this.camFwd.multiplyScalar(-this.uDist)),this.cameraWrapper.getWorldDirection(this.camFwd),!this.isCinecam&&qe.fovEffectStrength>0&&this.updateFov(),this.updateCamState()}updateCinecam(e){this.cinecam.dx=Math.cos(-Ae.rotation.y-Math.PI/2),this.cinecam.dz=Math.sin(-Ae.rotation.y-Math.PI/2),this.cinecam.useVehicleHeading&&(this.cinecam.dx=Math.cos(-H.rotation.y),this.cinecam.dz=Math.sin(-H.rotation.y));let t=Po.getXZ(Ae.worldPos.x,Ae.worldPos.z),a=(Ae.worldPos.y-t)/100;a<.01&&(a=.01),a>1&&(a=1),Le.key.Digit1?(this.cinecam.baseSpeed/=2,Le.key.Digit1=!1,this.cinecam.useVehicleSpeed=!1):Le.key.Digit3?(this.cinecam.baseSpeed*=2,Le.key.Digit3=!1,this.cinecam.useVehicleSpeed=!1):Le.key.CapsLock?(Le.key.CapsLock=!1,this.cinecam.useVehicleSpeed=!this.cinecam.useVehicleSpeed):Le.key.Tab&&(Le.key.Tab=!1,this.cinecam.smoothMode=!this.cinecam.smoothMode,this.cinecam.smoothMode?Ti=.95:Ti=.8,Qi=1-Ti,ws=Qi/2,Ca=1-ws),this.cinecam.useVehicleSpeed?(this.cinecam.baseSpeed=H.speed,this.cinecam.speed=this.cinecam.baseSpeed):this.cinecam.speed=Math.max(.1,a)*this.cinecam.baseSpeed,this.cinecam.smoothMode?this.cinecam.verticalSpeed=this.cinecam.speed/2:this.cinecam.verticalSpeed=this.cinecam.speed,_e.signal.Boost&&(this.cinecam.speed*=this.cinecam.boostFactor);let r=0,o=0;_e.signal.Forward&&(r=this.cinecam.dx,o=this.cinecam.dz),_e.signal.Backward&&(r-=this.cinecam.dx,o-=this.cinecam.dz),_e.signal.Left&&(this.cinecam.useVehicleHeading?(r+=this.cinecam.dz*.4,o-=this.cinecam.dx*.4):(r+=this.cinecam.dz,o-=this.cinecam.dx)),_e.signal.Right&&(this.cinecam.useVehicleHeading?(r-=this.cinecam.dz*.4,o+=this.cinecam.dx*.4):(r-=this.cinecam.dz,o+=this.cinecam.dx));let l=Math.sqrt(r*r+o*o);l>0&&(r=r/l,o=o/l,this.cinecam.targetPos.x+=r*e*this.cinecam.speed,this.cinecam.targetPos.z+=o*e*this.cinecam.speed),_e.signal.CinecamUp&&(this.cinecam.targetPos.y+=e*this.cinecam.verticalSpeed),_e.signal.CinecamDown&&(this.cinecam.targetPos.y-=e*this.cinecam.verticalSpeed),Ae.rotation.x=Ae.rotation.x*Ti+this.cinecam.targetRot.x*Qi,Ae.rotation.y=Ae.rotation.y*Ti+this.cinecam.targetRot.y*Qi,_e.signal.CameraZoom!=0&&(this.cinecam.targetZoom-=this.cinecam.zoomSense*e*_e.signal.CinecamZoom,this.cinecam.targetZoom=Math.max(Math.min(this.cinecam.maxZoom,this.cinecam.targetZoom),this.cinecam.minZoom)),this.cinecam.curZoom=this.cinecam.curZoom*.95+this.cinecam.targetZoom*.05,this.cinecam.curZoom!=Ae.zoom&&(Ae.zoom=this.cinecam.curZoom*this.cinecam.curZoom,Ae.near=.1+(Ae.zoom-.75),Ae.updateProjectionMatrix()),Ae.position.x=Ae.position.x*Ti+this.cinecam.targetPos.x*Qi,this.cinecam.useVehicleHeading?Ae.position.y=Ae.position.y*Ca+(H.position.y+this.cinecam.targetPos.y)*ws:Ae.position.y=Ae.position.y*Ca+this.cinecam.targetPos.y*ws,Ae.position.z=Ae.position.z*Ti+this.cinecam.targetPos.z*Qi,this.updateWrapperState(),this.updateCamState()}updateFirstPerson(e){this.vCenter.set(this.mode.posOffset.x+this.seatPosition,this.mode.posOffset.y+this.seatHeight,this.mode.posOffset.z*this.driverSide-H.roll*this.mode.rollFactor*.5).applyQuaternion(H.quaternion).add(H.position),this.cameraWrapper.position.copy(this.vCenter),this.tHeading=H.heading+Math.HALFPI,this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleTargets.x=-H.pitch+this.mode.pitch.near,this.vehicleYaw=this.vehicleTargets.y*.2+this.vehicleYaw*.8,this.vehiclePitch=this.vehicleTargets.x*.1+this.vehiclePitch*.9,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.orientation.z=this.orientation.z*.9+H.roll*this.mode.rollFactor*.1,this.updateWrapperState(),this.updateCamState()}updateWrapperState(){this.cameraWrapper.setRotationFromEuler(this.orientation),this.cameraWrapper.getWorldDirection(this.camFwd)}updateCamState(){Ae.fwd.copy(this.camFwd).normalize().negate(),Ae.speed=H.speed,Ae.updateMatrixWorld(),Ae.worldPos.setFromMatrixPosition(Ae.matrixWorld)}setSize(e,t){this.w=e,this.h=t,e<t&&ne.touchscreen?(this.camera.rotation.z=-Math.PI/2,this.isRotated=!0):(this.isRotated=!1,this.camera.rotation.z=0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setFovEffectStrength(e){e==0&&this.setFov(qe.verticalFov)}updateFov(e=!1){qe.fovEffectStrength==0||hn?this.fovLerped=0:(this.fovTarget=(1-this.smoothLerp(H.speedLerp))*H.tuning.topSpeed*this.mode.fovFactor,e?this.fovLerped=this.fovTarget:this.fovLerped=this.fovLerped*.95+this.fovTarget*.05),this.setFov(qe.verticalFov+this.fovLerped*qe.fovEffectStrength)}setFov(e){this.camera.aspect<1?(e*=Math.D2R,e=2*Math.atan(Math.tan(e/2)/this.camera.aspect),e*=Math.R2D,Eo(e,this.camera.far,1/this.camera.aspect)):Eo(e,this.camera.far,this.camera.aspect),this.camera.fov=e,this.updateNear(),this.camera.updateProjectionMatrix()}updateNear(){this.mode.isInterior?this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/1e3:this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/200}onToggleUI(){this.isCinecam&&!ne.hideUI&&document.exitPointerLock(),ne.hideUI&&this.isCinecam&&this.cinecam.canvas.requestPointerLock()}onCinecamChanged(){this.isCinecam=!this.isCinecam,ni.set("isCinecam",this.isCinecam),Ae.isCinecam=this.isCinecam,this.isCinecam?(this.hadMouseControl=at.useMouse,at.set("useMouse",!1)):this.hadMouseControl&&at.set("useMouse",!0),this.isCinecam?(this.setFov(Rd),this.cameraWrapper.remove(Ae),this.container.add(Ae),this.cinecam.uiWasHidden=ne.hideUI,ne.set("hideUI",!0),this.cinecam.curZoom=1,this.cinecam.targetZoom=1,this.cinecam.targetPos.copy(xd).applyQuaternion(H.quaternion).add(H.position),this.cinecam.targetRot.x=-.25,this.cinecam.targetRot.y=H.heading-1.57,this.cinecam.useVehicleSpeed=!1,this.cinecam.useVehicleHeading=!1,Ae.position.copy(this.cinecam.targetPos),Ae.rotation.x=this.cinecam.targetRot.x,Ae.rotation.y=this.cinecam.targetRot.y,this.cinecam.canvas.onclick=e=>{e.target.id=="ui-fixed"&&this.cinecam.canvas.requestPointerLock()},document.addEventListener("pointerlockchange",this.lockChangeAlertBound,!1)):(this.setFov(qe.verticalFov),this.cinecam.uiWasHidden||ne.set("hideUI",!1),document.exitPointerLock(),this.cinecam.canvas.onclick=Fo,document.removeEventListener("pointerlockchange",this.lockChangeAlertBound),document.removeEventListener("mousemove",this.onMouseMoveBound),this.container.remove(Ae),this.cameraWrapper.add(Ae),this.camera.zoom=1,this.camera.updateProjectionMatrix(),Ae.position.set(0,0,0),Ae.rotation.set(0,Math.PI,0),this.reset()),this.updateVehicleVisibility()}lockChangeAlert(){document.pointerLockElement===this.cinecam.canvas||document.mozPointerLockElement===this.cinecam.canvas?document.addEventListener("mousemove",this.onMouseMoveBound,!1):document.removeEventListener("mousemove",this.onMouseMoveBound,!1)}onMouseMove(e){this.cinecam.targetRot.y-=e.movementX*this.cinecam.sense/this.cinecam.curZoom,this.cinecam.targetRot.x-=e.movementY*this.cinecam.sense*Ae.aspect/this.cinecam.curZoom}onCameraModeChanged(){let e=H.cameras[Ho[ne.cameraMode]];e?this.mode={...e}:this.mode={...zo},this.mode.posOffset=new vi().fromArray(this.mode.posOffset),this.mode.isInterior?(ni.set("isInterior",!0),this.dragSense=this.fppDragSense):(ni.set("isInterior",!1),this.dragSense=this.tppDragSense),this.mode.firstPerson&&(this.dragSense=this.fppDragSense),this.mode.invertDrag&&(this.dragSense*=-1),this.mode.range.max?Le.lockScroll("cam"):Le.unlockScroll("cam"),this.updateFov(),this.updateNear(),this.camera.updateProjectionMatrix(),this.reset()}onVehicleChanged(){this.onCameraModeChanged()}onSeatPosChanged(){this.seatHeight=(ne.seatHeight-.5)*.1,this.seatPosition=(ne.seatPosition-.5)*.2}onDriverSide(){this.driverSide=ne.driverSide*2-1}onNextCameraMode(){if(!ni.isCinecam){if(this.userPitchTarget!==0||this.userYawTarget!==0||this.userZoomTarget!==0){this.userPitchTarget=0,this.userYawTarget=0,this.userZoomTarget=0;return}ne.set("cameraMode",(ne.cameraMode+1)%Ho.length)}}smoothLerp(e){return e=Math.min(1,e),-1*(3-e*2)*e*e+1}}const Te={None:0,Intro:1,Reset:2,Boost:3,UTurn:4,Onward:5};let Ws=!!localStorage.getItem("skip-controls");localStorage.setItem("skip-controls",!1);const tt=new jl(Ws?Te.None:Te.Intro);function bn(s,e=5e3){setTimeout(()=>{tt.value==s&&tt.set(Te.None)},e)}Ws||_i.addListener(s=>{!Ws&&s==1&&(tt.set(Te.Intro),bn(Te.Intro,7e3),Ws=!0)});const Od=20*20,Vd=120*120,vt={};class Hd{constructor(){F(this,"targetVehicleNodeIndex",0);F(this,"wrongWay",!1);F(this,"isRogue",!1);F(this,"hasAutodrive",!1);F(this,"prompts",{reset:{timerStarted:!1,didPrompt:!1,startTime:null},boost:{didPrompt:!1}});F(this,"profileGeneration",0);F(this,"hasInit",!1);F(this,"sceneReady",!1);F(this,"maxPhysDT",.05);F(this,"minPhysDT",.001);F(this,"physDT",0);F(this,"canDisableAutodrive",!0);F(this,"nodeCheckFrame",0);F(this,"reversingTooFar",!1);F(this,"update",this.updatePending);Je.addSlowListener(this.updateUI.bind(this)),H.addListener(ys.Reset,this.onReset.bind(this)),H.addListener(ys.Ready,this.onVehicleReady.bind(this)),je.addListener("mode",H.setDriveMode.bind(H),!0),je.addListener("speedControl",this.updateSpeedControl.bind(this)),je.addListener("speedControlTarget",this.updateSpeedControl.bind(this)),je.addListener("speedControlMode",this.updateSpeedControl.bind(this)),Ft.addListener(this.onAutodrive.bind(this)),ni.addListener("isInterior",H.onCameraInteriorChangedBound),ni.addListener("isCinecam",H.onCameraInteriorChangedBound),ne.addListener("touchscreen",this.updateSpeedControl.bind(this)),ne.addListener("units",this.updateSpeedControl.bind(this)),ne.addListener("showWheel",H.setShowWheel.bind(H)),ne.addListener("driverSide",H.setDriverSide.bind(H)),ne.addListener("gripFactor",this.updateGripFactor.bind(this)),ne.addListener("speedFactor",this.updateSpeedFactor.bind(this)),ne.addListener("driveLane",this.updateDriveLane.bind(this)),Fs.addListener("lanes",this.updateDriveLane.bind(this))}applySettings(){this.profileGeneration!=es.value&&(this.profileGeneration=es.value,H.setDriveMode(je.mode),this.updateSpeedControl(),H.onCameraInteriorChanged(),H.setShowWheel(ne.showWheel),H.setDriverSide(ne.driverSide),console.log("Apply settings"),this.updateGripFactor(ne.gripFactor),this.updateSpeedFactor(ne.speedFactor),this.updateDriveLane())}updateGripFactor(e){H.setGripFactor(e)}updateSpeedFactor(e){H.setSpeedFactor(e)}updateSpeedControl(){H.hasSpeedControl=je.speedControl&&!ne.touchscreen,H.hasCruiseTarget=H.hasSpeedControl&&je.speedControlMode==Na.Cruise,H.hasSpeedLimit=H.hasSpeedControl&&je.speedControlMode==Na.Max,H.speedControlTarget=je.speedControlTarget/3.6,H.speedControlTarget*=Aa[ne.units],H.speedControlTarget/=5,H.speedControlTarget=Math.round(H.speedControlTarget),H.speedControlTarget*=5,H.speedControlTarget/=Aa[ne.units]}updateDriveLane(){Fs.lanes<=1||ne.driveLane==Vn.CENTER?H.driveLaneOffset=0:H.driveLaneOffset=(ne.driveLane*2-1)*Fs.width/2,Fs.lanes>1&&H.inAutodrive&&Me.vehicleNode&&this.reset()}onAutodrive(e){this.hasAutodrive=e,H.setAutodrive(this.hasAutodrive)}init(){this.targetVehicleNodeIndex=Me.vehicleIndex,this.hasInit?(this.applySettings(),this.reset()):(je.addListener("type",H.setVehicle.bind(H)),this.sceneReady=!0,this.hasInit=!0)}onSceneLoading(){this.sceneReady=!1,this.update=this.updatePending}onSceneReady(){this.sceneReady=!0,H.setVehicle(je.type)}onVehicleReady(){this.applySettings()}updatePending(e,t){H.hasInit&&this.sceneReady&&(this.update=this.updateLive,this.update(e,t))}updateLive(e,t){_e.signal.Reset&&(lt.hasUsedReset||(lt.set("hasUsedReset",!0),tt.value==Te.Reset&&tt.set(Te.None)),this.reset()),_e.signal.Headlights&&H.setHeadlights(!H.headlights,!0),_e.signal.Autodrive?Le.key.ShiftLeft||Le.key.ShiftRight?ne.set("autodriveMode",(ne.autodriveMode+1)%3):(Ft.set(!this.hasAutodrive),this.canDisableAutodrive=!1):this.hasAutodrive&&(!_e.hasScreenInput&&!ni.isCinecam&&(ne.autodriveMode==Ji.STEER&&(_e.signal.Left||_e.signal.Right)||ne.autodriveMode==Ji.FULL&&(_e.gamepadSignal.Forward||_e.gamepadSignal.Backward||_e.signal.Forward||_e.signal.Backward||_e.signal.Left||_e.signal.Right))?this.canDisableAutodrive&&(this.hasAutodrive=!1,Ft.set(this.hasAutodrive),H.setAutodrive(this.hasAutodrive)):this.canDisableAutodrive||(this.canDisableAutodrive=!0)),_e.signal.ToggleSpeedControl&&je.set("speedControl",!je.speedControl),H.hasSpeedControl&&Le.scrollDelta!=0&&Le.scrollLock==null&&(Le.scrollDelta<0?Za():Ja(),Le.scrollDelta=0),!lt.hasUsedReset&&!H.onRoad?this.prompts.reset.timerStarted?!this.prompts.reset.didPrompt&&Je.appTime-this.prompts.reset.startTime>3&&(this.prompts.reset.didPrompt=!0,tt.set(Te.Reset)):(this.prompts.reset.timerStarted=!0,this.prompts.reset.startTime=Je.appTime):this.prompts.reset.timerStarted&&(this.prompts.reset.timerStarted=!1,this.prompts.reset.didPrompt=!1),tt.value==Te.None?!H.inAutodrive&&!lt.hasUsedBoost&&H.pitch>.12&&H.onRoad&&H.speed>5&&!this.prompts.boost.didPrompt&&(this.prompts.boost.didPrompt=!0,tt.set(Te.Boost),bn(Te.Boost,3e3)):tt.value==Te.Reset&&H.onRoad&&H.onRoad&&tt.set(Te.None),H.update(e,t),this.updateProgress(),this.updateVehicleState(e),this.updateUI()}updateProgress(){if(Me.vehicleNodeDidChange=!1,Me.vehicleNode.i<this.targetVehicleNodeIndex){this.wrongWay=!1,Me.vehicleNode=Me.vehicleNode.next,Me.vehicleIndex=Me.vehicleNode.i,Me.vehicleNodeDidChange=!0;return}vt.d1=H.position.distanceToSquared(Me.vehicleNode.p),vt.d2=H.position.distanceToSquared(Me.vehicleNode.next.next.p),H.isRogue=!1,vt.d2>Vd?(H.isRogue=!0,this.nodeCheckFrame--,this.nodeCheckFrame<=0&&(this.nodeCheckFrame=60,vt.closest=Da(H.position.x,H.position.z,Me.vehicleNode),vt.closest.n.i>Me.vehicleNode.i&&vt.closest.n.i<Me.vehicleNode.i+100&&(this.targetVehicleNodeIndex!==vt.closest.n.i&&Di.add("VEHICLE: Leaping ahead to node "+vt.closest.n.i),this.targetVehicleNodeIndex=vt.closest.n.i))):vt.d2<vt.d1?(this.wrongWay=!1,(tt.value==Te.UTurn||tt.value==Te.Onward)&&tt.set(Te.None),Me.vehicleNode=Me.vehicleNode.next,Me.vehicleIndex=Me.vehicleNode.i,Me.vehicleNodeDidChange=!0):vt.d1>Od&&H.onRoad?(H.isRogue=!0,vt.closest=Da(H.position.x,H.position.z,Me.vehicleNode),vt.alignment=Math.abs(vt.closest.n.a+H.heading),this.wrongWay?vt.alignment<.5&&(this.wrongWay=!1,tt.value==Te.UTurn&&tt.set(Te.None)):vt.alignment>1.8&&(this.wrongWay=!0,tt.set(Te.UTurn)),!this.wrongWay&&vt.alignment<1&&H.direction<0&&H.speed>5&&(this.reversingTooFar=!0,tt.set(Te.Onward)),this.reversingTooFar&&H.direction>0&&(this.reversingTooFar=!1,tt.set(Te.None))):this.wrongWay?(vt.closest=Da(H.position.x,H.position.z,Me.vehicleNode),vt.alignment=Math.abs(vt.closest.n.a+H.heading),vt.alignment<1?(this.wrongWay=!1,tt.value==Te.UTurn&&tt.set(Te.None)):H.isRogue=!0):this.reversingTooFar&&(this.reversingTooFar=!1,tt.value==Te.Onward&&tt.set(Te.None))}updateVehicleState(e){H.dS=Math.sqrt((H.pPosition.x-H.position.x)**2+(H.pPosition.z-H.position.z)**2),H.speed=H.dS/e,H.speedLerp=Math.min(H.speed/H.tuning.topSpeed),H.velocity.subVectors(H.position,H.pPosition).multiplyScalar(1/e),H.accel.subVectors(H.velocity,H.pVelocity).multiplyScalar(1/e),H.motionDir.copy(H.velocity).normalize(),H.motionHeading=Math.atan2(H.motionDir.z,H.motionDir.x),H.pitch=H.rotation.z,H.roll=H.rotation.x,H.pPosition.copy(H.position),H.pVelocity.copy(H.velocity)}updateUI(){H.hasSpeedControl&&Math.abs(H.speed-H.speedControlTarget)<Math.max(.1,H.speed*.004)?xa.set(H.speedControlTarget):xa.set(H.speed),ne.odomMode==Hn.TOTAL?Ra.set((Be.totalDist+Be.sr1Distance)/1e3):Ra.set((Me.vehicleNode.i-Me.initIndex)/100+Ve.accumulatedDistance),fn.set(H.hasBoost),!lt.hasUsedBoost&&H.hasBoost&&(lt.set("hasUsedBoost",!0),tt.value==Te.Boost&&tt.set(Te.None)),un.set(_e.toggled.Handbrake),vn.set(_e.toggled.StickySteer),Me.vehicleNodeDidChange&&Ss(Me.vehicleNode.i),at.useMouse&&at.set("currentSteer",_e.gamepadSignal.Left-_e.gamepadSignal.Right)}onCrash(){}reset(){H.reset()}onReset(){this.wrongWay=!1,tt.set(Te.None),Ss(Me.vehicleNode.i,!0),this.updateVehicleState(1)}}var Ls=function(){var s=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(h){h.preventDefault(),i(++s%e.children.length)},!1);function t(h){return e.appendChild(h.dom),h}function i(h){for(var u=0;u<e.children.length;u++)e.children[u].style.display=u===h?"block":"none";s=h}var a=(performance||Date).now(),r=a,o=0,l=t(new Ls.Panel("FPS","#0ff","#002")),n=t(new Ls.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=t(new Ls.Panel("MB","#f08","#201"));return i(0),{REVISION:16,dom:e,addPanel:t,showPanel:i,begin:function(){a=(performance||Date).now()},end:function(){o++;var h=(performance||Date).now();if(n.update(h-a,200),h>=r+1e3&&(l.update(o*1e3/(h-r),100),r=h,o=0,d)){var u=performance.memory;d.update(u.usedJSHeapSize/1048576,u.jsHeapSizeLimit/1048576)}return h},update:function(){a=this.end()},domElement:e,setMode:i}};Ls.Panel=function(s,e,t){var i=1/0,a=0,r=Math.round,o=r(window.devicePixelRatio||1),l=80*o,n=48*o,d=3*o,h=2*o,u=3*o,m=15*o,p=74*o,v=30*o,y=document.createElement("canvas");y.width=l,y.height=n,y.style.cssText="width:80px;height:48px";var _=y.getContext("2d");return _.font="bold "+9*o+"px Helvetica,Arial,sans-serif",_.textBaseline="top",_.fillStyle=t,_.fillRect(0,0,l,n),_.fillStyle=e,_.fillText(s,d,h),_.fillRect(u,m,p,v),_.fillStyle=t,_.globalAlpha=.9,_.fillRect(u,m,p,v),{dom:y,update:function(D,C){i=Math.min(i,D),a=Math.max(a,D),_.fillStyle=t,_.globalAlpha=1,_.fillRect(0,0,l,m),_.fillStyle=e,_.fillText(r(D)+" "+s+" ("+r(i)+"-"+r(a)+")",d,h),_.drawImage(y,u+o,m,p-o,v,u,m,p-o,v),_.fillRect(u+p-o,m,o,v),_.fillStyle=t,_.globalAlpha=.9,_.fillRect(u+p-o,m,o,r((1-D/C)*v))}}};const zd=Ls,Fd=`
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

`,Gd=`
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
`,Bd=`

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
`,qd=`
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
`,Wd=`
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
`,jd=`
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
`,Yd=`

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

`,Kd=`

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

`,Xd=`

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


`,Qd=`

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

`,Zd=`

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



`,Jd=`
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

`,$d=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;

	// SPECIAL HANDLING FOR CYPRESS TO AVOID IT BEING TOO DARK
	if(vMapUv.x > 0.76) {
	  discolouration = (discolouration / 2.0) + 0.5;
	}
`,ec=`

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
`,tc=`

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


`+ec+`



`+$d+`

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

`,ic=`

    uniform sampler2D noiseMap;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;

    float fShadow;

`,sc=`

if(vMapUv.x > 0.125) {
	diffuseColor.g *= discolouration;
	// if(diffuseColor.g > diffuseColor.r) {
}

`,ac=`

	diffuseColor.g *= discolouration;

`,oc=`

	if(vDissolve == 1.0 || texture2D(noiseMap, vMapUv).r < vDissolve) {
		discard;
	}

    fShadow = max(0.0, min(1.0, vShadow));

	fShadow = sqrt(fShadow) * 0.65;


`+sc+`

	diffuseColor.rgb *= 1.0 - fShadow;
	// totalEmissiveRadiance = vec3(0.5, diffuseColor.gb * 8.0);//diffuseColor.rgb;

`,rc=`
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
`,lc=`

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
`,nc=`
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

`,dc=`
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

`,wn=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;
`,cc=`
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


`,hc=`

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


`+cc+`
`+wn+`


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



`,fc=`

    uniform sampler2D noiseMap;
    uniform float radiance;
    uniform bool hasSnow;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;
    varying vec3 vCameraUp;
    varying float vAlphaTest;


`,uc=`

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
`,vc=`
    if(diffuseColor.a < vAlphaTest) discard;
`,gc=`

    // Use the normal to blend with snow colours

    // ONLY DO THIS ON SNOW VIBES
    if(hasSnow) {
        float dotUp = dot(normal, vCameraUp );
        if(dotUp > 0.1) {
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(min(1.0, 0.5 + dotUp)), min(1.0, (dotUp - 0.1) * 8.0));
        }
    }


`,mc=`

    if(vType < 0.5) {
        // We have a leaf
        // if(diffuseColor.g > diffuseColor.b * 1.5) { // For some reason it looks better if it's darker than regular tree?
            diffuseColor.rg *= discolouration;
            // Emissive... unclear why this needs to be different to the regular tree emissive. Suspicious. Just a shadowmap diff?
            totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance;
        // }
    } else {
        `+ac+`
    }
`,pc=`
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
`,_c=`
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

`,bc=`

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
`,wc=`
    // Use the world position of the camera to derive the angle
    vec4 wPos = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float angleToCamera = atan(wPos.x - cameraPosition.x, wPos.z - cameraPosition.z);
`,yc=`

    vUv = uv;

    vType = type;

`+wn,Sc=`

    vec3 objectNormal = normalize(vec3( (cameraPosition.x - wPos.x), 0.0, (cameraPosition.z - wPos.z)));

`,Dc=`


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
`,Lc=`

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
`,Cc=`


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

`+mc,kc=`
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
`,Ic=`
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
`,Mc=`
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
`,Ec=`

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

`,Ac=`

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


`,Tc=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Pc=`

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


`,Nc=`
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
`,xc=`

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


`,Rc=`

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


`,Uc=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Oc=`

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

`,eo=`
    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;
`,Vc=`
    vFresnelPos = vec4(modelMatrix * vec4( position, 1.0 )).xyz;
    vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

`,to=`

    uniform float fresnelIntensity;

    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;

`,io=`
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
`,Hc=`
    attribute float bridge;
    varying float vBridge;
`,zc=`
    vBridge = bridge;
`,Fc=`
    uniform sampler2D shadowMap;
    uniform bool useShadowBlend;
    uniform sampler2D bridgeMap;
    uniform bool useBridgeBlend;

    varying float vBridge;
`,Gc=`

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
`,yn=`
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
`,Sn=`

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
`,Bc=""+new URL("../assets/noise_fine.9cdaf478.webp",import.meta.url).href,qc=""+new URL("../assets/noise_finer.56c77b62.webp",import.meta.url).href,Ri="data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAAAAAAAAAAAAAAVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABAAAAJrDyABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Wc=""+new URL("../assets/sea_waves.63ff8729.webp",import.meta.url).href,Go=""+new URL("../assets/signs.c90afd62.webp",import.meta.url).href,jc="data:image/webp;base64,UklGRlgBAABXRUJQVlA4WAoAAAAQAAAADwAADwAAQUxQSMQAAAANgGPb2rHnPO/7f7/tKlZnlU6mmiH8bezKSWnbH97fGUNETAD1IiCmTGN/vqcn9X57fXHn1MUnZnK/tj8Vu1o8tkFPzv2Vwe9P9vct7/2SnrfLgDL4Z/pKJ1JMGk+EsnLN64J/u6yEMmBEBbWEH3mRuAYoG239eAHeLnpFKc8nLr6HR833fmcsiMZWnn85DM6mmfNALPPFsQWcb420aLzf8M9SVAB7bXu2zTJvKycRP/VvpSUrgolZQuPvs5M3pfh3uUxTVlA4IBgAAAAwAQCdASoQABAAAUAmJaQAA3AA/vz0AABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Yc=`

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
`,xt=Gt(Ri),Ms=Gt(Bc,4,void 0,Wa),Kc=Gt(qc,4,void 0,Wa);Gt(jc,1);const Ce=new Et({map:Gt(Ri),displacementMap:Gt(Ri),fog:!0});Ce.needsCameraPosition=!0;Ce.userData.grassMap={value:null};Ce.userData.sandMap={value:null};Ce.userData.rockMap={value:null};Ce.userData.rockMapBump={value:null};Ce.userData.gravelMap={value:null};Ce.userData.roadMap={value:null};Ce.userData.forestMap={value:null};Ce.userData.fadeFine={value:Ms};Ce.userData.roadCol={value:[]};Ce.userData.fresnelIntensity={value:.5};Ce.userData.radiance={value:0};Ce.userData.grassColA={value:[]};Ce.userData.grassColB={value:[]};Ce.userData.peakColA={value:[]};Ce.userData.peakColB={value:[]};Ce.userData.vehicleIndex={value:0};Ce.userData.sinkDist={value:400};Ce.userData.seasonIndex={value:1};Ce.onBeforeCompile=s=>(s.uniforms.grassMap=Ce.userData.grassMap,s.uniforms.sandMap=Ce.userData.sandMap,s.uniforms.rockMap=Ce.userData.rockMap,s.uniforms.rockMapBump=Ce.userData.rockMapBump,s.uniforms.gravelMap=Ce.userData.gravelMap,s.uniforms.roadMap=Ce.userData.roadMap,s.uniforms.forestMap=Ce.userData.forestMap,s.uniforms.fadeFine=Ce.userData.fadeFine,s.uniforms.grassColA=Ce.userData.grassColA,s.uniforms.grassColB=Ce.userData.grassColB,s.uniforms.peakColA=Ce.userData.peakColA,s.uniforms.peakColB=Ce.userData.peakColB,s.uniforms.roadCol=Ce.userData.roadCol,s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.sinkDist=Ce.userData.sinkDist,s.uniforms.vehicleIndex=Ce.userData.vehicleIndex,s.uniforms.shadowFactor=us,s.uniforms.seasonIndex=Ce.userData.seasonIndex,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",Kd+eo),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",Xd),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",Qd+to),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Zd+io),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const gi=new Et({map:Gt(Ri),alphaTest:.75});gi.needsCameraPosition=!0;gi.userData.shadowMap={value:xt};gi.userData.bridgeMap={value:xt};gi.userData.useShadowBlend={value:!1};gi.userData.useBridgeBlend={value:!1};gi.onBeforeCompile=s=>(s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowMap=gi.userData.shadowMap,s.uniforms.useShadowBlend=gi.userData.useShadowBlend,s.uniforms.bridgeMap=gi.userData.bridgeMap,s.uniforms.useBridgeBlend=gi.userData.useBridgeBlend,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",`#include <displacementmap_pars_vertex>
`+Hc+fd+eo),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",`#include <displacementmap_vertex>
`+zc+ud+Vc),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform float radiance;
`+Fc+vd+to),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Gc+io),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const Xc=new Es({depthTest:!0,fog:!0,wireframe:!1,toneMapped:!0});Xc.needsCameraPosition=!0;const rt=new Es({depthTest:!1,fog:!0,map:xt,toneMapped:!0,side:Ui});rt.needsCameraPosition=!0;rt.userData.highlight={value:new As(16777215)};rt.userData.lowlight={value:new As(15658734)};rt.userData.hasClouds={value:!0};rt.userData.camPos={value:new vi};rt.userData.time={value:0};rt.userData.shelfHeight0={value:1e3};rt.userData.shelfHeight1={value:1200};rt.userData.skyScale0={value:6e3};rt.userData.skyScale1={value:3e3};rt.userData.mode={value:0};rt.userData.altitude={value:200};rt.customProgramCacheKey=()=>"clouds";rt.onBeforeCompile=s=>(s.uniforms.highlight=rt.userData.highlight,s.uniforms.lowlight=rt.userData.lowlight,s.uniforms.hasClouds=rt.userData.hasClouds,s.uniforms.camPos=rt.userData.camPos,s.uniforms.time=rt.userData.time,s.uniforms.shelfHeight0=rt.userData.shelfHeight0,s.uniforms.shelfHeight1=rt.userData.shelfHeight1,s.uniforms.skyScale0=rt.userData.skyScale0,s.uniforms.skyScale1=rt.userData.skyScale1,s.uniforms.mode=rt.userData.mode,s.uniforms.altitude=rt.userData.altitude,s.vertexShader=s.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+Fd),s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+Gd),s.vertexShader=s.vertexShader.replace("#include <fog_pars_vertex>",qd),s.vertexShader=s.vertexShader.replace("#include <fog_vertex>",Wd),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",Bd),s.fragmentShader=s.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+jd),s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
`+Yd),s);let gs=new Es({});gs.userData.camPos={value:new vi};gs.userData.waves={value:Gt(Wc,4,void 0,zn)};gs.userData.body={value:new As};gs.userData.highlight={value:new As};gs.userData.time={value:0};gs.needsCameraPosition=!0;const Yt={dissolveNear:{value:175},dissolveFar:{value:250},dissolveInterval:{value:75},radiance:{value:.5},discolourationFactor:{value:1},hasSnow:{value:!1}};function Bo(s=!1){let e=new Et({map:xt,normalMap:s?null:xt,alphaMap:s?xt:null,alphaTest:s?.4:.5,side:Ui,normalMapType:s?null:Js,forceSinglePass:!0,customProgramCacheKey:()=>"tree"});return e.needsCameraPosition=!0,s?e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:Ms},t.uniforms.dissolveNear=Yt.dissolveNear,t.uniforms.dissolveFar=Yt.dissolveFar,t.uniforms.dissolveInterval=Yt.dissolveInterval,t.uniforms.discolourationFactor=Yt.discolourationFactor,t.uniforms.shadowFactor=us,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+Jd),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",tc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",lc),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+ic),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+oc),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",nc),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",rc),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t):e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:Ms},t.uniforms.dissolveNear=Yt.dissolveNear,t.uniforms.dissolveFar=Yt.dissolveFar,t.uniforms.dissolveInterval=Yt.dissolveInterval,t.uniforms.radiance=Yt.radiance,t.uniforms.discolourationFactor=Yt.discolourationFactor,t.uniforms.shadowFactor=us,t.uniforms.hasSnow=Yt.hasSnow,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+dc),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",hc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",Yl),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",vc),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+fc),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+uc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+gc),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",_c),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",pc),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t),e}Bo(),Bo(!0);new Et({map:xt,alphaTest:.25,side:Ui,forceSinglePass:!0});new Et({color:110832});const zt=new Et({map:Gt(Ri,0,Fn),normalMap:Gt(Ri,0,void 0,Wa),normalMapType:Js,alphaTest:.5,forceSinglePass:!0});zt.needsCameraPosition=!0;zt.userData.noiseMap={value:Ms};zt.userData.mapB={value:Gt(Ri)};zt.userData.normalMapB={value:Gt(Ri)};zt.userData.dissolveNear={value:100};zt.userData.dissolveFar={value:200};zt.userData.dissolveInterval={value:100};zt.onBeforeCompile=s=>{s.uniforms.noiseMap=zt.userData.noiseMap,s.uniforms.mapB=zt.userData.mapB,s.uniforms.normalMapB=zt.userData.normalMapB,s.uniforms.dissolveNear=zt.userData.dissolveNear,s.uniforms.dissolveFar=zt.userData.dissolveFar,s.uniforms.dissolveInterval=zt.userData.dissolveInterval,s.uniforms.radiance=Yt.radiance,s.uniforms.discolourationFactor=Yt.discolourationFactor,s.uniforms.hasSnow=Yt.hasSnow,s.vertexShader=s.vertexShader.replace("#define LAMBERT",`#define LAMBERT
`+bc),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+yc),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",wc+`
`+Sc),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",Dc),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Yl),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",kc),s.fragmentShader=s.fragmentShader.replace("#define LAMBERT",`#define LAMBERT
`+Lc),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Cc),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Ic),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular * totalEmissiveRadiance;")};let Qc=.25;const pi=new Et({map:xt,alphaTest:Qc,side:Ui,forceSinglePass:!0});pi.needsCameraPosition=!0;pi.userData.noiseMap={value:Ms};pi.userData.sproutNear={value:100*100};pi.userData.sproutFar={value:200*200};pi.customProgramCacheKey=()=>"grass";pi.onBeforeCompile=s=>{s.uniforms.noiseMap=pi.userData.noiseMap,s.uniforms.sproutNear=pi.userData.sproutNear,s.uniforms.sproutFar=pi.userData.sproutFar,s.uniforms.grassColA=Ce.userData.grassColA,s.uniforms.grassColB=Ce.userData.grassColB,s.uniforms.peakColA=Ce.userData.peakColA,s.uniforms.peakColB=Ce.userData.peakColB,s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Mc+eo),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+Ec),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Ac+to),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Pc+`
`+io),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Tc),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",yn),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Sn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};let Zc=.5;const Kt=new Et({map:xt,alphaTest:Zc,side:Ui,forceSinglePass:!0});Kt.needsCameraPosition=!0;Kt.userData.noiseMap={value:Kc};Kt.userData.sproutNear={value:100*100};Kt.userData.sproutFar={value:200*200};Kt.userData.sproutMargin={value:Kt.userData.sproutFar.value-Kt.userData.sproutNear.value};Kt.onBeforeCompile=s=>{s.uniforms.noiseMap=Kt.userData.noiseMap,s.uniforms.sproutNear=Kt.userData.sproutNear,s.uniforms.sproutFar=Kt.userData.sproutFar,s.uniforms.sproutMargin=Kt.userData.sproutMargin,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowFactor=us,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Nc),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+xc),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Rc),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Oc),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Uc),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",yn),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",Sn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};const Dn=new Et({map:xt,normalMap:xt,alphaTest:.5,side:Ui,normalMapType:Js,forceSinglePass:!0,customProgramCacheKey:()=>"barrier"});Dn.onBeforeCompile=$s();Dn.needsCameraPosition=!0;const Ln=new Et({map:xt,flatShading:!0});Ln.onBeforeCompile=$s();Ln.needsCameraPosition=!0;const Cn=new Et({map:xt,normalMap:xt,flatShading:!0,alphaTest:.25,side:Ui,normalMapType:Js,forceSinglePass:!0,customProgramCacheKey:()=>"fence"});Cn.onBeforeCompile=$s();Cn.needsCameraPosition=!0;const kn=new Et({map:xt,flatShading:!0});kn.onBeforeCompile=$s();kn.needsCameraPosition=!0;const Jc=new Et({map:xt,flatShading:!0,side:Ui});Jc.needsCameraPosition=!0;const so={white:new Et({color:16777215,emissive:16777215,emissiveIntensity:.2}),black:new Et({color:3355443,flatShading:!0}),reflect:new Et({color:16720418,emissive:16720418,emissiveIntensity:.2})};so.white.needsCameraPosition=!0;so.black.needsCameraPosition=!0;so.reflect.needsCameraPosition=!0;const ao=new Et({map:Gt(Go,4),flatShading:!0,alphaTest:.75,emissive:16777215,emissiveMap:Gt(Go,4),emissiveIntensity:0});ao.onBeforeCompile=s=>(s.fragmentShader=s.fragmentShader.replace("#include <lights_pars_begin>",Yc),s);ao.needsCameraPosition=!0;const $c=new Et({map:xt,color:12303291,flatShading:!0});$c.needsCameraPosition=!0;const eh=new Es({color:0,transparent:!0,opacity:.4});eh.needsCameraPosition=!0;let qo,Wo=16,th=0,Yi=5e3,ka=11,jo=4,ih=2,ms=1e4,Ia=.8,ps=4e3;const S={id:0},Lt={},Ct={};class sh extends gd{constructor(t={}){super(t);F(this,"debug",!0);F(this,"config",{seed:"a",scale:1,offset:0,resolution:5,upresFactor:2,depth:3,depthHeightFactor:1,layerResolutions:[],squared:!1,temper:!1,temperBelow:100,temperMin:.25,spiralise:!0,maxCached:32,tileScaleRandom:0,tileSize:3e3,repeated:!1});F(this,"distortMap");this.config={...this.config,...t},this.config.layerResolutions.length?this.config.depth=this.config.layerResolutions.length:this.generateLayerResolutions()}generateLayerResolutions(){let t=this.config.resolution;for(let i=0;i<this.config.depth;i++)this.layerResolutions.push(t),t=t+this.config.upresFactor*(i+1)}generateTile(t,i){let a=[],r=new window.alea(this.config.seed+"#"+this.curLayer[t<0?0:1]+"#"+t+"#"+i),o=1+r()*this.config.tileScaleRandom-this.config.tileScaleRandom/2,l,n,d,h=this.config.depthHeightFactor;for(l=0;l<this.config.depth;l++){n=this.config.layerResolutions[l],d=this.config.resolution/n*h,h*=this.config.depthHeightFactor;let u=[],m=1/n,p;for(Lt.i=0;Lt.i<n;Lt.i++){for(p=[],Lt.j=0;Lt.j<n;Lt.j++)Lt.h=r()*2-1,this.config.squared&&(Lt.h<0?Lt.h*=-(Lt.h*(1+Lt.h))*4:Lt.h*=Lt.h*(1-Lt.h)*4),Lt.h*=d,p.push({x:(Lt.i+.5)/n,y:Lt.h*this.config.scale*o,z:(Lt.j+.5)/n,r:m,r2:m*m});u.push(p)}a.push(u)}return a}getRoadBlendedXZ(t,i,a){return Ct.h=0,a.h=a.n.h+a.t*(a.n.next.h-a.n.h),a.gfa=a.n.gfa+a.t*(a.n.next.gfa-a.n.gfa),a.ga=Math.max(Math.abs(a.g),Math.abs(a.h))/3.6,a.w=qo+th+a.ga,a.y-=.01+.01*a.gfa,a.ga=1-a.ga*a.ga,Ct.rm=Wo*.25+Wo*Math.min(.75,Math.max(.4,a.ga)),a.d<a.w+S.rm?a.d<qo&&!a.n.bridge?a.y:(Ct.lt=Math.max(0,Math.min(1,2*(a.d-a.w)/S.rm)),Ct.lt=this.roadLerp(Ct.lt),Ct.h=this.getXZ(t,i),a.n.bridge&&Ct.h<0&&(Ct.h>-a.y?Ct.lt=Math.max(Ct.lt,Ct.h/-a.y):Ct.lt=1),Ct.h*Ct.lt+a.y*(1-Ct.lt)):this.getXZ(t,i)}roadLerp(t){return t>.3333?(Ct.lerp=1-(t-.3333)/.6667,1-Ct.lerp*Ct.lerp*.5):t*1.5}getCurvature(t,i){return 0}getTile(t,i){return this.config.repeated?super.getTile(0,0):super.getTile(t,i)}getXZ(t,i,a=null,r=!1){S.d=0,S.h=0,S.heightFactor=1,S.sq=this.config.layerResolutions[0],S.sqb=S.sq-1,S.wx=t/this.config.tileSize,S.wz=i/this.config.tileSize,S.ox=Math.floor(S.wx),S.oz=Math.floor(S.wz),S.px=S.wx-S.ox,S.pz=S.wz-S.oz,S.tile=this.getTile(S.ox,S.oz),a=a||this.config.depth,S.depth=0;for(S.layer of S.tile){if(S.depth==a)break;S.ix=Math.floor(S.px*S.sq-.5),S.iz=Math.floor(S.pz*S.sq-.5),S.th=0,S.ix>=0?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz+1,this.getTile(S.ox-1,S.oz-1)[S.depth][S.sqb][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz-1,this.getTile(S.ox-1,S.oz+1)[S.depth][S.sqb][0])),S.ix<S.sqb?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix+1][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix+1][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz+1,this.getTile(S.ox+1,S.oz-1)[S.depth][0][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz-1,this.getTile(S.ox+1,S.oz+1)[S.depth][0][0])),S.temper=1,this.config.temper&&S.depth>0&&(S.temper=Math.min(Math.max(this.config.temperMin,(S.h+this.config.offset+this.config.temperBase)/this.config.temperBelow),1)),S.h+=S.th*S.temper,S.depth++,S.sq=this.config.layerResolutions[S.depth],S.sqb=S.sq-1}return S.h+this.config.offset}getXZLayer(t,i,a,r=this.config.depth){S.d=0,S.h=0,S.heightFactor=1,S.sq=this.config.layerResolutions[0],S.sqb=S.sq-1,S.wx=t/this.config.tileSize,S.wz=i/this.config.tileSize,S.ox=Math.floor(S.wx),S.oz=Math.floor(S.wz),S.px=S.wx-S.ox,S.pz=S.wz-S.oz,S.tile=this.getTile(S.ox,S.oz),r=r||this.config.depth,S.depth=0,S.i=0;for(S.layer of S.tile){if(S.depth==r)break;if(S.i++!==a){S.depth++,S.sq=this.config.layerResolutions[S.depth],S.sqb=S.sq-1;continue}S.ix=Math.floor(S.px*S.sq-.5),S.iz=Math.floor(S.pz*S.sq-.5),S.th=0,S.ix>=0?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz+1,this.getTile(S.ox-1,S.oz-1)[S.depth][S.sqb][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px+1,S.pz,this.getTile(S.ox-1,S.oz)[S.depth][S.sqb][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px+1,S.pz-1,this.getTile(S.ox-1,S.oz+1)[S.depth][S.sqb][0])),S.ix<S.sqb?(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz]):S.th+=this.lerpHeight(S.d,S.px,S.pz+1,this.getTile(S.ox,S.oz-1)[S.depth][S.ix+1][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px,S.pz,S.layer[S.ix+1][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px,S.pz-1,this.getTile(S.ox,S.oz+1)[S.depth][S.ix+1][0])):(S.iz>=0?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz+1,this.getTile(S.ox+1,S.oz-1)[S.depth][0][S.sqb]),S.iz<S.sqb?S.th+=this.lerpHeight(S.d,S.px-1,S.pz,this.getTile(S.ox+1,S.oz)[S.depth][0][S.iz+1]):S.th+=this.lerpHeight(S.d,S.px-1,S.pz-1,this.getTile(S.ox+1,S.oz+1)[S.depth][0][0])),S.h+=S.th*S.temper;break}return S.h+this.config.offset}lerpHeight(t,i,a,r){return t=(r.x-i)*(r.x-i)+(r.z-a)*(r.z-a),t<r.r2?this.smootherLerp(t/r.r2)*r.y:0}}const fi=new Gn,ks=class ks extends rd{constructor(t){super(t);F(this,"container",new fs);F(this,"treeMesh");F(this,"instanceVariant");F(this,"instanceOrientation");F(this,"instanceDissolve");F(this,"maxCount",Yi);F(this,"curIndex",0);F(this,"isFull",!1);this.treeMesh=new ja(ks.protoGeo.clone(),zt,Yi),this.treeMesh.renderOrder=20,this.treeMesh.geometry.setAttribute("variant",new mi(new Float32Array(Yi),1)),this.treeMesh.geometry.setAttribute("orientation",new mi(new Float32Array(Yi),1)),this.treeMesh.geometry.setAttribute("dissolve",new mi(new Float32Array(Yi),1)),this.treeMesh.geometry.setAttribute("type",new mi(new Float32Array(Yi),1)),this.instanceVariant=this.treeMesh.geometry.attributes.variant,this.instanceVariant.setUsage(Wt),this.instanceOrientation=this.treeMesh.geometry.attributes.orientation,this.instanceOrientation.setUsage(Wt),this.instanceDissolve=this.treeMesh.geometry.attributes.dissolve,this.instanceDissolve.setUsage(Wt),this.instanceType=this.treeMesh.geometry.attributes.type,this.instanceType.setUsage(Wt),this.instanceMatrix=this.treeMesh.instanceMatrix,this.treeMesh.instanceMatrix.setUsage(Wt),this.treeMesh.boundingSphere=new Kl,this.treeMesh.computeBoundingSphere=()=>{},this.treeMesh.geometry.computeBoundingSphere=()=>{},this.container.add(this.treeMesh)}reset(){this.curIndex=0,this.treeMesh.count=0,this.isFull=!1}retire(){super.retire(),this.reset()}destroy(){super.destroy(),this.treeMesh.geometry.dispose(),delete this.instanceVariant,delete this.instanceOrientation,delete this.instanceDissolve,delete this.instanceType,delete this.instanceMatrix}setBoundingSphere(t){this.treeMesh.boundingSphere.center.copy(t.center),this.treeMesh.boundingSphere.radius=t.radius}addInstance(t,i,a,r=0,o=0){this.isFull||(this.treeMesh.setMatrixAt(this.curIndex,t),this.instanceVariant.array[this.curIndex]=i,this.instanceOrientation.array[this.curIndex]=a,this.instanceType.array[this.curIndex]=r,this.instanceDissolve.array[this.curIndex]=o,this.curIndex++,this.isFull=this.curIndex>=Yi)}hideInstance(t){this.treeMesh.getMatrixAt(t,fi),fi.setPosition(fi.elements[12],-1e5,fi.elements[14]),this.treeMesh.setMatrixAt(t,fi),this.instanceMatrix.needsUpdate=!0}prepCellInstance(t,i,a){this.treeMesh.getMatrixAt(t,fi),fi.setPosition(fi.elements[12],i,fi.elements[14]),this.treeMesh.setMatrixAt(t,fi),a?this.instanceDissolve.array[t]=1:this.instanceDissolve.array[t]=0}finalise(){this.instanceMatrix.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.instanceOrientation.needsUpdate=!0,this.instanceType.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0,this.treeMesh.count=Math.min(this.maxCount,Math.max(0,this.curIndex)),this.treeMesh.count==0?this.treeMesh.visible=!1:this.treeMesh.visible=!0}finaliseChunk(){this.instanceMatrix.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0}static makeProtoGeo(){let t=new Ya,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0]);t.setAttribute("position",new $i(i,3));let a=new Float32Array([.0625,0,.0625,1/jo-.002,0,1/jo-.002,0,0]);t.setAttribute("uv",new $i(a,2));let r=[0,1,2,0,2,3];return t.setIndex(r),t.scale(ka,ka,ka),t}};F(ks,"protoGeo",ks.makeProtoGeo());let Yo=ks;const ah=3,oh=20,rh=Math.PI*2,Ko=2,he={};class lh{constructor(e=ah,t=oh,i="perlin"){F(this,"layers",[]);F(this,"amplitudeFactor",1);this.depth=e,this.res=t;let a=new md(i);for(let l=0;l<e;l++){let n=[];for(let d=0;d<t;d++){let h=[];for(let u=0;u<t;u++){let m=a.next()*rh;h.push({x:Math.cos(m),y:Math.sin(m)})}h.push({...h[0]}),n.push(h)}n.push([...n[0]]),this.layers.push(n),t*=Ko}let r=0,o=1;for(let l=0;l<e;l++)r+=o,o/=2;this.amplitudeFactor=1/r,this.amplitudeFactor=.5+this.amplitudeFactor*.5}get(e,t){he.x=e-Math.floor(e),he.z=t-Math.floor(t),he.res=this.res,he.v=0,he.a=this.amplitudeFactor;for(he.l of this.layers)he.sx=he.x*he.res,he.sz=he.z*he.res,he.ix=Math.floor(he.sx),he.ix1=he.ix+1,he.iz=Math.floor(he.sz),he.iz1=he.iz+1,he.qx=he.sx-he.ix,he.qz=he.sz-he.iz,he.n0=this.dotGridGradient(he.l[he.ix][he.iz],he.ix,he.iz,he.sx,he.sz),he.n1=this.dotGridGradient(he.l[he.ix1][he.iz],he.ix1,he.iz,he.sx,he.sz),he.int0=this.smoothLerp(he.n0,he.n1,he.qx),he.n2=this.dotGridGradient(he.l[he.ix][he.iz1],he.ix,he.iz1,he.sx,he.sz),he.n3=this.dotGridGradient(he.l[he.ix1][he.iz1],he.ix1,he.iz1,he.sx,he.sz),he.int1=this.smoothLerp(he.n2,he.n3,he.qx),he.v+=this.smoothLerp(he.int0,he.int1,he.qz)*he.a,he.a/=2,he.res*=Ko;return he.v+.5}dotGridGradient(e,t,i,a,r){return(a-t)*e.x+(r-i)*e.y}smootherLerp(e,t,i){return(t-e)*((i*(i*6-15)+10)*i*i*i)+e}smoothLerp(e,t,i){return e+(t-e)*(i*i*(3-2*i))}}const Xo=new jl([0,0]);let Qo=[[[5.28,8.81],[4.07,4.7],[8.36,8.29],[.73,6.62]],[[4.81,3.69],[2.11,6.46],[8.58,2.78],[7.66,8.88]],[[2.04,2.85],[5.76,7.39],[6.07,2.44],[3.46,5.57]],[[3.91,7.36],[3.93,2.11],[7.27,9.11],[7.9,4.54]],[[4.81,7.08],[1.42,8.06],[1.36,4.91],[8.31,7.76]],[[4.77,4.89],[1.14,2.74],[7.4,2.45],[7.49,9.23]],[[1.64,8.36],[5.85,2.37],[6.85,7.86],[2.42,2.18]],[[7.25,6.91],[3.67,4.08],[7.77,2.79],[2.88,6.94]]],Zo=[[[.97,1.21],[4.37,1.4],[3.03,1.17],[.33,1.77]],[[1.91,1.11],[5.23,1.17],[5.35,1.08],[2.88,1.51]],[[4.78,1.12],[5.24,1.27],[.42,1.48],[1.46,1.51]],[[3.26,1.16],[1.42,1.3],[6.06,1.34],[.08,1.48]]],Jo=[[1,3,0,0],[0,2,1,0],[2,3,1,2],[3,1,3,2],[2,0,3,0],[3,3,0,1]];const nh=[[[0,0,1,0],[0,3,0,0],[0,0,0,0],[0,0,2,0]],[[1,3,1,1],[1,3,1,0],[3,1,0,1],[0,1,1,1]],[[2,2,0,2],[1,2,2,2],[2,3,2,2],[2,2,2,2]],[[3,1,3,3],[0,3,3,3],[3,0,2,3],[1,3,3,3]]];let dh=[[[2,2,2,1],[2,0,2,2],[2,2,2,2],[0,2,2,2]],[[3,0,3,3],[3,3,3,0],[1,3,3,3],[3,3,3,3]],[[0,0,1,0],[1,0,0,0],[2,0,0,0],[0,0,0,0]],[[1,0,1,0],[0,1,3,1],[1,1,3,1],[1,1,1,1]]],ch=.46,hh=.58,fh=.7,uh=.46,vh=.58,gh=.7,mh=4;const Cs=[];for(let s=0;s<ih;s++){let e=[];for(let t=0;t<Qo.length;t++)for(let i=0;i<Zo.length;i++)for(let a=0;a<Jo.length;a++)e.push({t:Qo[t],p:Zo[i],v:Jo[a]});Cs.push(e)}const $o=Cs[0].length,er=new lh(4,4),tr=new _n("slowroads",$o*3,$o),ir=new _n("slowroads",31,mh),ph=new ts("slowroads",101),Se={get:{i:0,a:[],c:0,t:0},vs:[0,0,0,0]};class _h{constructor(){F(this,"map");F(this,"onHeightmapLayersChangedBound",this.onHeightmapLayersChanged.bind(this));Xo.addListener(this.onHeightmapLayersChangedBound)}onHeightmapLayersChanged(e){this.map&&this.map.setLayers(e)}init(e,t){this.map=new sh({seed:e,...t}),this.map.setLayers(Xo.value),this.typeMap=new pd({seed:e,scale:1,resolution:11,depth:4,upscale:2,offset:.45})}getDensityAt(e,t){return 1-Math.max(Math.min(1,this.map.getXZ(e,t)),0)}getShadowDensityAt(e,t){return Se.d=1-Math.max(Math.min(1,this.map.getXZ(e,t)),0),Se.d>.05?Math.min(1,Se.d*1.5+.3):0}getTypeAt(e,t){return Math.max(Math.min(1,Math.round(this.typeMap.getXZ(e,t))),0)}getTreesAt(e,t){return Se.get.d=this.getDensityAt(e,t),Se.dd=(Se.get.d-.001)*4,Se.ddd=Se.dd%1,Se.dd*=.8,Se.dd=Math.floor(Se.dd),ph.next()<Se.ddd&&Se.dd++,Se.get.c=Se.dd,Se.get.c<=0?(Se.get.c=0,Se.get):(qe.detail<2&&Se.get.c>2?Se.get.c=2:Se.get.c>3&&(Se.get.c=3),Se.get.i=tr.next(),Se.get.y=this.getTypeAt(e,t),Se.get.a=Cs[Se.get.y][Se.get.i],Se.get.y==0?(Se.pn=er.get(e/1e3,t/1e3),Se.vn=0,Se.pn>ch&&(Se.pn<hh?Se.vn=1:Se.pn<fh?Se.vn=2:Se.vn=3),Se.get.v=nh[Se.vn][ir.next()]):(Se.pn=er.get(e/2e3,t/2e3),Se.get.c<2&&qe.detail>0&&(Se.get.c=2),Se.vn=0,Se.pn>uh&&(Se.pn<vh?Se.vn=1:Se.pn<gh?Se.vn=2:Se.vn=3),Se.get.v=dh[Se.vn][ir.next()]),Se.get.t=0,Se.get)}getArrangementIndex(e,t){return 0}getArrangement(e,t=0){return Cs[t][e]}getTreesForDensity(e,t=0){return e<.2?[]:Cs[t][tr.next()]}addExtraTree(e,t,i,a,r,o,l){return-1}removeExtraTree(e,t,i){}}new _h;new ts("slowroads",119,Math.PI*2);new ts("slowroads",97,.4,-.8);new ld;const Pi=new fs;Pi.rotation.order="XZY";const Zi=class Zi extends nn{constructor(){super(...arguments);F(this,"matrixNeedsUpdate",!1)}init(t){this.maxCount=ms,this.mesh=new ja(Zi.protoGeo.clone(),pi,ms),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("groundNormal",new mi(new Float32Array(ms*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Wt),this.mesh.geometry.setAttribute("shadow",new mi(new Float32Array(ms*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Wt),this.mesh.geometry.setAttribute("roadProx",new mi(new Float32Array(ms*1),1)),this.instanceRoadProx=this.mesh.geometry.attributes.roadProx,this.instanceRoadProx.setUsage(Wt),this.mesh.instanceMatrix.setUsage(Wt),this.mesh.receiveShadow=!0,t.add(this.mesh),this.reset(),this.postInit()}addGrass(t,i,a,r,o,l,n,d,h,u,m){this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=a),m>this.retireIndex&&(this.retireIndex=m),Pi.position.set(t-this.ox,i,a-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=o,this.instanceNormal.array[this.curIndex*3+2]=l,this.instanceShadow.array[this.curIndex]=h,this.instanceRoadProx.array[this.curIndex]=u,Pi.rotation.y=n,Pi.rotation.z=-Math.asin(r),Pi.rotation.x=Math.asin(l),Pi.scale.set(d,d,d),Pi.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,Pi.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,a-this.oz)}update(){super.update(),this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceRoadProx.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix())}static makeProtoGeo(){let t=new Ya,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0,0,0,.5,0,1,.5,0,1,-.5,0,0,-.5]);t.setAttribute("position",new $i(i,3));let a=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]);t.setAttribute("normal",new $i(a,3));let r=new Float32Array([.01,0,.01,.99,.24,.99,.24,0,.01,0,.01,.99,.24,.99,.24,0]);t.setAttribute("uv",new $i(r,2));let o=[0,1,2,0,2,3,4,5,6,4,6,7];return t.setIndex(o),t.scale(Ia,Ia,Ia),t.computeBoundingSphere=()=>{},t.boundingSphere=new Kl,t}destroy(){Zi.protoGeo&&Zi.protoGeo.dispose(),this.mesh.geometry.dispose()}};F(Zi,"protoGeo",Zi.makeProtoGeo());let Ha=Zi;class bh extends dn{addGrass(e,t,i,a,r,o,l,n,d,h,u){this.curInstance.addGrass(e,t,i,a,r,o,l,n,d,h,u),this.checkCycleInstances()}}new bh(Ha,3,"grass");const wh="data:model/obj;base64,IyBCbGVuZGVyIDMuNi4yCiMgd3d3LmJsZW5kZXIub3JnCm8gQ3ViZQp2IDAuMDAwMDAwIC0wLjI1OTQ1MiAtMC4wMDQwNjcKdiAtMC41MDY4ODcgMS4wNzIzOTIgLTAuNzE5MTk1CnYgMC41MDkzMDMgMS4yMTM2NTYgMC43MTU5ODYKdiAwLjAwMDAwMCAtMC4yMzE4ODggLTAuMDA0MDY4CnYgLTAuNjg5MjEyIDEuMDY4NjAxIDAuNTc1ODA0CnYgMC42ODkyMTIgMS4wNjg2MDAgLTAuNTgzOTM5CnYgMC40ODU3MDggMS4wMzYzNDQgMC40MDA5MDIKdiAtMC4wNDY2MTkgMC44OTM1ODMgLTAuNjMxODEzCnYgMC4wNzgwMjAgLTAuMjg5ODA3IC0wLjEwMzM5Nwp2IC0wLjUzNjYzOCAwLjg4MzQ0OSAwLjI1MTQwNwp2IDAuMDUwMTA0IDAuODc2MDc5IC0wLjYyODgwNgp2IC0wLjEzMjYxNCAtMC4yMjQ3NjkgLTAuMDIxODc5CnYgLTAuNjc5MDg2IDAuOTI3NDgwIDAuMjg0ODUzCnYgMC42Njc2MTYgMS4wNTI2NDEgMC4yODU3NjcKdiAwLjA0NDc4MyAtMC4zNzk2MTQgMC4wNTkyODkKdm4gLTAuODE2MSAtMC4wMDAzIDAuNTc3OQp2biAwLjY0MzggLTAuMDAwMCAwLjc2NTIKdm4gMC44ODk4IC0wLjEwNDYgLTAuNDQ0Mgp2biAwLjgyMTMgMC4xNjQ4IDAuNTQ2MQp2biAwLjAxNDQgLTAuMTYyMyAwLjk4NjYKdnQgMC4wMzIzOTggMC44NzA2NjkKdnQgMC4wMDAxMTQgMC4wMDE1NTYKdnQgMC4yMTc3NjUgMC4xMjkyODUKdnQgMC4wNjg5NjQgMC43MjQwNjkKdnQgMC4xODA2NDQgMC4yNzQ4NTgKdnQgMC4yNTEzNjQgMS4wMDI3MDEKcyAwCmYgMi8xLzEgMS8yLzEgMy8zLzEKZiA1LzEvMiA0LzIvMiA2LzMvMgpmIDgvNC8zIDcvNS8zIDkvNi8zCmYgMTEvNC80IDEwLzUvNCAxMi82LzQKZiAxNC80LzUgMTMvNS81IDE1LzYvNQo=",ds=new fs;ds.rotation.order="XZY";const yh=new Bn;let Sh=0;const li=class li extends nn{constructor(){super();F(this,"matrixNeedsUpdate",!1);F(this,"parent");F(this,"hasInit",!1);this.id=Sh++,li.protoGeo===void 0&&li.makeProtoGeo()}init(t){this.parent=t,this.hasInit&&(this.maxCount=ps,this.mesh=new ja(li.protoGeo.clone(),Kt,ps),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("variant",new mi(new Float32Array(ps),1)),this.instanceVariant=this.mesh.geometry.attributes.variant,this.instanceVariant.setUsage(Wt),this.mesh.geometry.setAttribute("groundNormal",new mi(new Float32Array(ps*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Wt),this.mesh.geometry.setAttribute("shadow",new mi(new Float32Array(ps*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Wt),this.mesh.instanceMatrix.setUsage(Wt),t.add(this.mesh),this.reset(),this.postInit())}addBush(t,i,a,r,o,l,n,d,h,u,m=0){this.hasInit||(this.hasInit=!0,this.init(this.parent)),this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=a),u>this.retireIndex&&(this.retireIndex=u),ds.position.set(t-this.ox,i,a-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=o,this.instanceNormal.array[this.curIndex*3+2]=l,this.instanceShadow.array[this.curIndex]=h,this.instanceVariant.array[this.curIndex]=m,ds.rotation.y=n,ds.scale.set(d,d,d),ds.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,ds.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,a-this.oz)}update(){this.hasInit&&(this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix()),super.update())}static makeProtoGeo(){li.protoGeo===void 0&&(li.protoGeo=null,yh.load(wh,t=>{let i=t.children[0].geometry;i.computeBoundingSphere(),li.protoGeo=i}))}destroy(){li.protoGeo&&li.protoGeo.dispose(),this.mesh&&this.mesh.geometry.dispose()}};F(li,"protoGeo");let Zs=li;class Dh extends dn{constructor(){super(...arguments);F(this,"bushesAwaiting",[]);F(this,"addBush",this.addBushLoading)}addBushLoading(...t){if(this.bushesAwaiting.push(t),Zs.protoGeo){this.addBush=this.addBushLive;for(let i of this.bushesAwaiting)this.addBush(...i);delete this.bushesAwaiting}}addBushLive(t,i,a,r,o,l,n,d,h,u,m){this.curInstance.addBush(t,i,a,r,o,l,n,d,h,u,m),this.checkCycleInstances()}}new Dh(Zs,3,"bush");new ts(Ve.seed,251);new ts;const sr={Left:0,Right:1,LeftDouble:2,RightDouble:3,Uphill15:4,Uphill20:5,Downhill15:6,Downhill20:7,ChevronLeft:8,ChevronRight:9},qt=1/6,kt=1/2,Gs=.7,ai=.7/2,Ma=-.2,oi=1.8,It=.04,Is=class Is{constructor(){F(this,"mesh");this.geo=Is.protoGeo.clone(),this.uvs=this.geo.attributes.uv.array,this.mesh=new Xl(this.geo,ao),this.curVariant=null}static makeProtoGeo(){let e=[-ai,oi+Gs,It,ai,oi+Gs,It,-ai,oi,It,ai,oi,It,ai,oi+Gs,It,-ai,oi+Gs,It,ai,oi,It,-ai,oi,It,It,oi+ai,It-.01,-It,oi+ai,It-.01,0,oi+ai,-It,It,Ma,It-.01,-It,Ma,It-.01,0,Ma,-It],t=[qt,kt*2,qt*2,kt*2,qt,kt,qt*2,kt,0,kt*2,qt,kt*2,0,kt,qt,kt,.06,.48,.08,.48,.1,.48,.06,0,.08,0,.1,0],i=[0,2,1,1,2,3,4,6,5,5,6,7,8,9,11,11,9,12,9,10,12,12,10,13,10,8,13,13,8,11],a=new Ya;return a.setAttribute("position",new $i(e,3)),a.setAttribute("uv",new $i(t,2)),a.attributes.uv.setUsage(Wt),a.setIndex(i),a}setVariant(e){if(e==this.curVariant)return;let t,i;e%2==0?i=1:i=0,t=1+Math.floor(e/2),this.uvs[0]=qt*t,this.uvs[1]=kt*(i+1),this.uvs[2]=qt*(t+1),this.uvs[3]=kt*(i+1),this.uvs[4]=qt*t,this.uvs[5]=kt*i,this.uvs[6]=qt*(t+1),this.uvs[7]=kt*i,e==sr.ChevronLeft||e==sr.ChevronRight?(this.uvs[8]=0,this.uvs[9]=kt,this.uvs[10]=qt,this.uvs[11]=kt,this.uvs[12]=0,this.uvs[13]=0,this.uvs[14]=qt,this.uvs[15]=0):(this.uvs[8]=0,this.uvs[9]=kt*2,this.uvs[10]=qt,this.uvs[11]=kt*2,this.uvs[12]=0,this.uvs[13]=kt,this.uvs[14]=qt,this.uvs[15]=kt),this.curVariant=e,this.geo.attributes.uv.needsUpdate=!0}};F(Is,"protoGeo",Is.makeProtoGeo());let ar=Is;new ts;new ts("wall",31,.2,.1);new vi;new As(0);const In=new Nd,Lh=""+new URL("../assets/noentry.71ff3d6f.webp",import.meta.url).href;class Ch extends fs{constructor(){super();F(this,"d");F(this,"opacity",0);ni.addListener("isCinecam",()=>{})}init(){this.matrixAutoUpdate=!1,this.mesh=new Xl(new qn(2.4,2.4,1,1),new Es({map:Gt(Lh),transparent:!0,opacity:0})),this.mesh.material.needsCameraPosition=!0,this.mesh.position.y=1.3,this.add(this.mesh),this.mesh.matrixAutoUpdate=!1,this.mesh.updateMatrix()}update(){this.position.copy(Me.head.p),this.rotation.y=-Me.head.a+Math.PI/2,this.updateMatrix()}updateVisibility(){this.visible&&(this.d=this.position.distanceToSquared(H.position),this.d<1e4?this.d<2500?(this.mesh.material.opacity=1,this.opacity=1):(this.mesh.material.opacity=Math.max(0,1-(Math.sqrt(this.d)-50)/50),this.opacity=this.mesh.material.opacity):this.mesh.material.opacity!=this.opacity&&(this.mesh.material.opacity=0,this.opacity=0))}}const Bs=new Ch,cs=new _d({fps:!1,hwa:!1});function Mn(){return(navigator.userAgent.indexOf("Opera")||navigator.userAgent.indexOf("OPR"))!=-1?"Opera":navigator.userAgent.indexOf("Edg")!=-1?"Edge":navigator.userAgent.indexOf("Chrome")!=-1?"Chrome":navigator.userAgent.indexOf("Safari")!=-1?"Safari":navigator.userAgent.indexOf("Firefox")!=-1?"Firefox":navigator.userAgent.indexOf("MSIE")!=-1||document.documentMode?"IE":"Unknown"}const or=[nd,dd,cd];class kh{constructor(){F(this,"canvas");F(this,"dom");F(this,"renderScene");F(this,"renderer");F(this,"debug",!1);F(this,"scene");F(this,"curSettings",{});F(this,"subs",[]);F(this,"stats");F(this,"hasInit",!1);F(this,"confirmHWA",!1);F(this,"updatePixelRatio",()=>{qe.useNativeRenderScale?(this.renderer.setPixelRatio(window.devicePixelRatio),Di.add("Setting device pixel ratio "+window.devicePixelRatio)):(this.renderer.setPixelRatio(Io[qe.renderScale]),Di.add("Setting device pixel ratio "+Io[qe.renderScale]))});F(this,"updateMaxFramerate",()=>{qe.maxFramerate>0&&(this.targetFrameTime=1e3/Wn[qe.maxFramerate])});F(this,"pausedInterval",null);F(this,"onTickerStateBound",this.onTickerState.bind(this));F(this,"onWorldSettingsChangedBound",this.onWorldSettingsChanged.bind(this));F(this,"frameCounter",0);F(this,"targetFrameTime",1e3/60);F(this,"updateBound",this.rawUpdate.bind(this));F(this,"update",()=>{});F(this,"maxPhysDT",.05);F(this,"minPhysDT",.001);F(this,"physDT",0);F(this,"debugUpdateTimer",.1);F(this,"debugFrameTimer",1);F(this,"debugFrame",0);F(this,"lastTimeCheck",Date.now());F(this,"lastVehicleIndexCheck",0);F(this,"driveTimer",0);F(this,"driveStartIndex",0);F(this,"onSceneInit");F(this,"profileGeneration",0);Math.TAU=Math.PI*2,Math.HALFPI=Math.PI/2,Math.D2R=Math.PI/180,Math.R2D=180/Math.PI,Math.getHeading=(e,t)=>{}}onMount(e,t,i){var a,r;this.canvas=e,this.dom=t,this.uiDom=i,this.renderScene=new jn,this.renderScene.add(bd),this.cameraController=new Ud(t),this.camera=Ae,this.renderScene.add(this.cameraController.container),this.vehicleManager=new Hd,this.renderScene.add(H),this.stats=new zd,this.stats.dom.style.left="282px",this.stats.dom.style.zIndex="9999",document.body.appendChild(this.stats.dom),ne.addListener("showDebug",o=>{this.stats&&(this.stats.dom.style.display=o?"block":"none")}),ne.addListener("roadWidth",o=>{var l;if(this.initLoad(),js(bs)){this.setScene(Ve.scene);return}(l=this.scene)==null||l.onRoadWidthChanged(),this.vehicleManager.reset()},!0),ne.addListener("fullscreen",o=>{o?t.requestFullscreen&&t.requestFullscreen():document.fullscreenElement&&document.exitFullscreen()},!0),ne.set("fullscreen",!1),this.renderer=new Yn({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1,logarithmicDepthBuffer:!1}),this.renderer.setClearColor(4473924),this.toneMapped=!0,this.renderer.toneMapping=Kn,this.renderer.shadowMap.enabled=!0,qe.addListener("renderScale",this.updatePixelRatio),qe.addListener("useNativeRenderScale",this.updatePixelRatio),qe.addListener("viewDistance",this.onGraphicsSettingsChanged.bind(this),!0),qe.addListener("detail",this.onGraphicsSettingsChanged.bind(this),!0),qe.addListener("maxFramerate",this.updateMaxFramerate),Je.init(),Je.addListener(this.updateBound),Le.init(t,e,i),_e.initialise(),_e.addListener(ui.NextScene,()=>{var o;(o=this.scene)==null||o.nextStyle()}),_e.addListener(ui.PrevScene,()=>{var o;(o=this.scene)==null||o.prevStyle()}),_e.addListener(ui.ToggleUI,()=>{ne.set("hideUI",!ne.hideUI)}),_e.addListener(ui.Pause,()=>{Je.toggle()}),_e.addListener(ui.IncSpeedControl,()=>Za()),_e.addListener(ui.DecSpeedControl,()=>Ja()),_e.addListener(ui.ToggleSpeedControlMode,()=>{je.set("speedControlMode",(je.speedControlMode+1)%2)}),_e.addListener(ui.AutodriveMode,()=>{ne.set("autodriveMode",(ne.autodriveMode+1)%3)}),Je.addStateListener(this.onTickerStateBound),No.onMount(),No.registerAction(this.onBeforeUnload.bind(this)),_i.addListener(o=>{o<1?Le.lockKeys("load"):(Le.unlockKeys("load"),this.vehicleManager.onSceneReady(),this.prevRender=performance.now(),this.update=this.updateLive,this.render=this.renderLive,bs.set(!1))}),Ei.onInitialiseFinished=()=>{this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera),!$t&&!lt.hasSeenHWAWarning&&(this.confirmHWA=!0,this.confirmHWATime=performance.now(),this.confirmHWACount=5),lt.hasSeenSettings||this.initFPSCheck(),Ei.addJob(()=>Je.initSample(),0,"Ticket.initSample")},Ve.addListener("any",this.onWorldSettingsChangedBound),Ss(Ve.startNode),Bs.init(),this.renderScene.add(Bs),setInterval(this.onMinutePassed.bind(this),6e4),this.hasInit=!0,Ts.set(!0),Di.add("HW: Browser is "+Mn()),Di.add("HW: Screen res is "+((a=window.screen)==null?void 0:a.width)+" x "+((r=window.screen)==null?void 0:r.height))}initComp(){this.initLoad(),this.setScene(wd.Driftmas)}initFPSCheck(){clearTimeout(this.fpsTimeout),this.fpsTimeout=setTimeout(()=>{Je.paused||Je.blurred||lt.hasSeenSettings||this.fps*Je.speedFactor<40&&cs.set("fps",!0)},1e4)}onTickerState(e){clearInterval(this.pausedInterval),e&&(this.pausedInterval=setInterval(()=>{_e.update(.01)},10)),this.fpsTimeout&&(clearTimeout(this.fpsTimeout),this.initFPSCheck())}onWorldSettingsChanged(e){this.hasInit&&this.onCheckJourney(),this.initLoad(),bs.set(!0),this.curSettings.scene!=e.scene?this.setScene(Ve.scene):this.curSettings.roadStyle!=e.roadStyle||this.curSettings.seed!=e.seed?this.setScene(Ve.scene):this.curSettings.startNode!=e.startNode&&this.setScene(Ve.scene),this.curSettings={...e}}onGraphicsSettingsChanged(){var e;if(this.initLoad(),js(bs)){this.setScene(Ve.scene);return}(e=this.scene)==null||e.onGraphicsSettingsChanged()}initLoad(){this.update=this.updateLoad,this.render=this.renderLoad,Ei.reset(),clearTimeout(this.fpsTimeout)}setScene(e){if(e>=or.length){console.error("Attempting to load unknown scene ",e);return}let t=or[e];this.scene&&(this.scene.destroy(),yd(this.scene.container),this.renderScene.remove(this.scene.container),delete this.scene),this.scene=new t(this.renderer,this.renderScene),this.renderScene.add(this.scene.container),this.scene.initialise(this.onMidlineReady.bind(this),this.onSceneReady.bind(this)),this.vehicleManager.onSceneLoading(),Ss(Ve.startNode)}render(){}renderLive(){if(qe.maxFramerate>0){if(this.renderDT=performance.now()-this.prevRender,this.frameCounter+this.renderDT<this.targetFrameTime)return;this.frameCounter=this.frameCounter+this.renderDT-this.targetFrameTime,this.frameCounter%=this.targetFrameTime}this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera)}renderLoad(){}rawUpdate(e){this.update(Je.smoothDT),ne.showDebug&&this.stats.update()}updateLoad(e){try{Ei.update(e*1e3),this.scene.updateLoad(e)}catch(t){this.onCrash("SCENE LOAD",t)}}updateScene(e){this.scene.update(e)}onCrash(e,t){this.update=()=>{},Je.destroy(),this.vehicleManager.onCrash(),console.error(e),console.error(t),console.log(Di.get()),In.set({type:e,msg:t.message,log:Di.get()})}updateLive(e,t){if(this.confirmHWA){let i=performance.now()-this.confirmHWATime;i>100?(this.confirmHWACount++,i>250&&this.confirmHWACount++):(this.confirmHWACount--,i<30&&this.confirmHWACount--),this.confirmHWACount<0?(this.confirmHWA=!1,lt.set("hasSeenHWAWarning",!0)):this.confirmHWACount>10&&(this.confirmHWA=!1,lt.set("hasSeenHWAWarning",!0),cs.set("hwa",!0),Je.lock()),this.confirmHWATime=performance.now()}_e.update(e);try{this.vehicleManager.update(e,t)}catch(i){this.onCrash("VEHICLE UPDATE",i);return}try{this.cameraController.update(e)}catch(i){this.onCrash("CAMERA UPDATE",i);return}try{this.updateScene(e)}catch(i){this.onCrash("SCENE UPDATE",i);return}if(this.render(),this.debugFrameTimer-=e,this.debugFrameTimer<0&&(this.fps=this.renderer.info.render.frame-this.debugFrame,this.vehicleManager.fps=this.fps,Ka.set(this.renderer.info.render.frame-this.debugFrame),this.debugFrame=this.renderer.info.render.frame,this.debugFrameTimer+=1),this.debugUpdateTimer-=e,this.debugUpdateTimer<0){Ql.set(this.renderer.info.render.calls),Zl.set(Math.floor(this.renderer.info.render.triangles)),Jl.set(this.renderer.info.memory.geometries),Xn.set(this.renderer.info.memory.textures),Ta.set(Ei.priority.length),Xa.set(Me.vehicleNode),$l.set(Me.tail),en.set(Me.head),tn.set(H.position.x.toFixed(1)+", "+H.position.y.toFixed(1)+", "+H.position.z.toFixed(1));let i=H.position.x/Ao,a=Math.floor(i),r=Math.floor((i-a)*To),o=H.position.z/Ao,l=Math.floor(o),n=Math.floor((o-l)*To);sn.set(a+", "+l),an.set(r+", "+n),Qa.set(Ei.queue.length),Ta.set(Ei.priority.length),this.debugUpdateTimer=.1}try{Ei.update(e*1e3)}catch(i){this.onCrash("SCENE LOAD",i)}this.postUpdate()}postUpdate(){Le.resetState(),Me.vehicleNodeDidChange&&this.onVehicleNodeChanged(),(!H.onRoad||H.isRogue)&&Bs.updateVisibility(),Me.vehicleNodeDidChange=!1}onMinutePassed(){let e=Math.min(61e4,Date.now()-this.lastTimeCheck);H.speed>0&&(Ft.value?Be.set("autodriveTime",Be.autodriveTime+e):Be.set("manualTime",Be.manualTime+e),Be.set("totalTime",Be.autodriveTime+Be.manualTime),this.driveTimer+=e),this.lastTimeCheck=Date.now()}onVehicleNodeChanged(){Ft.value?Be.set("autodriveDist",Be.autodriveDist+(Me.vehicleNode.i-this.lastVehicleIndexCheck)*10):Be.set("manualDist",Be.manualDist+(Me.vehicleNode.i-this.lastVehicleIndexCheck)*10),Be.set("totalDist",Be.manualDist+Be.autodriveDist),this.onCheckJourney(),Ss(Me.vehicleNode.i),Bs.update(),this.lastVehicleIndexCheck=Me.vehicleNode.i}onCheckJourney(){let e=this.driveTimer,t=(this.lastVehicleIndexCheck-this.driveStartIndex)*10;e>Be.longestDrive&&Be.set("longestDrive",e),t>Be.furthestDrive&&Be.set("furthestDrive",t)}onBeforeUnload(){this.onCheckJourney()}onMidlineReady(){return Di.add("Midline ready"),!0}onSceneReady(){return this.vehicleManager.init(),this.cameraController.init(),this.update=this.updateLive,localStorage.removeItem("loading-flag"),this.profileGeneration!==es.value&&(this.updatePixelRatio(),this.updateMaxFramerate(),this.profileGeneration=es.value),this.driveStartTime=Date.now(),this.driveStartIndex=Ve.startNode,this.driveTimer=0,this.lastVehicleIndexCheck=Ve.startNode,!0}setSize(e,t){this.cameraController.setSize(e,t),this.renderer.setSize(e,t),Le.setSize(e,t),this.render()}onDestroy(){for(;this.renderScene.children.length;)this.renderScene.remove(this.renderScene.children[this.renderScene.children.length-1]);for(this.renderer&&(this.renderer.dispose(),this.renderer.forceContextLoss());this.subs.length;)this.subs.pop()();Je.destroy(),Le.destroy()}}function Ih(s,e,t){const i=s.slice();return i[3]=e[t],i[5]=t,i}function Mh(s,e,t){const i=s.slice();return i[6]=e[t],i}function Eh(s){let e=s[3].version+"",t;return{c(){t=ee(e)},l(i){t=te(i,e)},m(i,a){E(i,t,a)},d(i){i&&g(t)}}}function Ah(s){let e,t=s[3].version+"",i;return{c(){e=b("a"),i=ee(t),this.h()},l(a){e=w(a,"A",{class:!0,href:!0});var r=L(e);i=te(r,t),r.forEach(g),this.h()},h(){f(e,"class","changelog-version-number-link svelte-bsztam"),f(e,"href",s[3].permalink)},m(a,r){E(a,e,r),c(e,i)},d(a){a&&g(e)}}}function Th(s){let e,t,i="-",a,r,o,l;return{c(){e=b("div"),t=b("span"),t.textContent=i,a=I(),r=b("span"),o=ee(s[6]),l=I(),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);t=w(d,"SPAN",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-zrnetw"&&(t.textContent=i),a=M(d),r=w(d,"SPAN",{});var h=L(r);o=te(h,s[6]),h.forEach(g),l=M(d),d.forEach(g),this.h()},h(){f(t,"class","list-dot svelte-bsztam"),f(e,"class","changelog-list-item svelte-bsztam")},m(n,d){E(n,e,d),c(e,t),c(e,a),c(e,r),c(r,o),c(e,l)},p:ve,d(n){n&&g(e)}}}function Ph(s){let e,t,i,a,r,o=s[3].date+"",l,n,d,h;function u(_,D){return _[3].permalink&&!Pa?Ah:Eh}let p=u(s)(s),v=Oe(s[3].changes),y=[];for(let _=0;_<v.length;_+=1)y[_]=Th(Mh(s,v,_));return{c(){e=b("div"),t=b("div"),i=b("div"),p.c(),a=I(),r=b("div"),l=ee(o),n=I(),d=b("div");for(let _=0;_<y.length;_+=1)y[_].c();h=I(),this.h()},l(_){e=w(_,"DIV",{class:!0});var D=L(e);t=w(D,"DIV",{class:!0});var C=L(t);i=w(C,"DIV",{class:!0});var A=L(i);p.l(A),A.forEach(g),a=M(C),r=w(C,"DIV",{class:!0});var R=L(r);l=te(R,o),R.forEach(g),C.forEach(g),n=M(D),d=w(D,"DIV",{class:!0});var T=L(d);for(let N=0;N<y.length;N+=1)y[N].l(T);T.forEach(g),h=M(D),D.forEach(g),this.h()},h(){f(i,"class","changelog-version-number svelte-bsztam"),x(i,"changelog-version-new",xi&&s[5]==0),f(r,"class","changelog-date svelte-bsztam"),f(t,"class","changelog-title svelte-bsztam"),f(d,"class","changelog-list svelte-bsztam"),f(e,"class","changelog "+(xi&&s[5]==0?"new-version":"")+" svelte-bsztam")},m(_,D){E(_,e,D),c(e,t),c(t,i),p.m(i,null),c(t,a),c(t,r),c(r,l),c(e,n),c(e,d);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(d,null);c(e,h)},p:ve,d(_){_&&g(e),p.d(),bt(y,_)}}}function rr(s){let e,t,i;return{c(){e=b("div"),this.h()},l(a){e=w(a,"DIV",{class:!0}),L(e).forEach(g),this.h()},h(){f(e,"class","splash-changelog-close svelte-bsztam")},m(a,r){E(a,e,r),t||(i=G(e,"mousedown",s[1]),t=!0)},p:ve,d(a){a&&g(e),t=!1,i()}}}function Nh(s){let e,t,i,a,r="Close",o,l,n,d,h=Oe($a),u=[];for(let p=0;p<h.length;p+=1)u[p]=Ph(Ih(s,h,p));let m=s[0]&&rr(s);return{c(){e=b("div"),t=b("div");for(let p=0;p<u.length;p+=1)u[p].c();i=I(),a=b("div"),a.textContent=r,o=I(),m&&m.c(),l=De(),this.h()},l(p){e=w(p,"DIV",{id:!0,style:!0,class:!0});var v=L(e);t=w(v,"DIV",{class:!0});var y=L(t);for(let _=0;_<u.length;_+=1)u[_].l(y);y.forEach(g),i=M(v),a=w(v,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-1la5l1i"&&(a.textContent=r),v.forEach(g),o=M(p),m&&m.l(p),l=De(),this.h()},h(){f(t,"class","changelog-scrollable svelte-bsztam"),f(a,"class","changelog-close svelte-bsztam"),f(e,"id","splash-changelog"),oe(e,"transform","translateX("+(s[0]?0:100)+"%)"),f(e,"class","svelte-bsztam")},m(p,v){E(p,e,v),c(e,t);for(let y=0;y<u.length;y+=1)u[y]&&u[y].m(t,null);c(e,i),c(e,a),E(p,o,v),m&&m.m(p,v),E(p,l,v),n||(d=G(a,"click",s[1]),n=!0)},p(p,[v]){v&1&&oe(e,"transform","translateX("+(p[0]?0:100)+"%)"),p[0]?m?m.p(p,v):(m=rr(p),m.c(),m.m(l.parentNode,l)):m&&(m.d(1),m=null)},i:ve,o:ve,d(p){p&&(g(e),g(o),g(l)),bt(u,p),m&&m.d(p),n=!1,d()}}}function xh(s,e,t){let{showChangelog:i=!1}=e,{onShowChangelog:a=()=>{}}=e;function r(){t(0,i=!1),a(!1)}return s.$$set=o=>{"showChangelog"in o&&t(0,i=o.showChangelog),"onShowChangelog"in o&&t(2,a=o.onShowChangelog)},[i,r,a]}class En extends Ke{constructor(e){super(),Xe(this,e,xh,Nh,Ye,{showChangelog:0,onShowChangelog:2})}}function Rh(s){let e;return{c(){e=ee("-")},l(t){e=te(t,"-")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function Uh(s){let e,t="+";return{c(){e=b("span"),e.textContent=t,this.h()},l(i){e=w(i,"SPAN",{style:!0,"data-svelte-h":!0}),K(e)!=="svelte-1y249x7"&&(e.textContent=t),this.h()},h(){oe(e,"transform","rotate(45deg)")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function lr(s){let e,t;return{c(){e=b("div"),t=new Fa(!1),this.h()},l(i){e=w(i,"DIV",{class:!0});var a=L(e);t=Ga(a,!1),a.forEach(g),this.h()},h(){t.a=null,f(e,"class","faq-a svelte-1yu3ye")},m(i,a){E(i,e,a),t.m(s[1],e)},p(i,a){a&2&&t.p(i[1])},d(i){i&&g(e)}}}function Oh(s){let e,t,i,a,r,o,l;function n(m,p){return m[2]?Uh:Rh}let d=n(s),h=d(s),u=!s[2]&&lr(s);return{c(){e=b("div"),t=b("div"),i=ee(s[0]),a=b("div"),h.c(),r=I(),u&&u.c(),this.h()},l(m){e=w(m,"DIV",{class:!0});var p=L(e);t=w(p,"DIV",{class:!0});var v=L(t);i=te(v,s[0]),a=w(v,"DIV",{class:!0});var y=L(a);h.l(y),y.forEach(g),v.forEach(g),r=M(p),u&&u.l(p),p.forEach(g),this.h()},h(){f(a,"class","faq-expand svelte-1yu3ye"),f(t,"class","faq-q svelte-1yu3ye"),f(e,"class","faq-qa svelte-1yu3ye")},m(m,p){E(m,e,p),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r),u&&u.m(e,null),o||(l=G(t,"mousedown",s[3]),o=!0)},p(m,[p]){p&1&&be(i,m[0]),d!==(d=n(m))&&(h.d(1),h=d(m),h&&(h.c(),h.m(a,null))),m[2]?u&&(u.d(1),u=null):u?u.p(m,p):(u=lr(m),u.c(),u.m(e,null))},i:ve,o:ve,d(m){m&&g(e),h.d(),u&&u.d(),o=!1,l()}}}function Vh(s,e,t){let{q:i="Question?"}=e,{a="Answer"}=e,r=!0;const o=()=>t(2,r=!r);return s.$$set=l=>{"q"in l&&t(0,i=l.q),"a"in l&&t(1,a=l.a)},[i,a,r,o]}class Hh extends Ke{constructor(e){super(),Xe(this,e,Vh,Oh,Ye,{q:0,a:1})}}const zh=[{q:"Why do I get such a poor performance?",a:"Make sure you have hardware acceleration enabled in your browser, and in your OS settings if necessary. If you're on a laptop, check power settings to make sure your browser performance isn't being throttled."},{q:"How much will the Steam version cost?",a:"It depends on how many extra features are added, but probably between $8 and $16. Could be lower, could be higher - you'll know nearer to release."},{q:"When will the Steam version be released?",a:"I'm aiming to have it out by Summer 2026 but can't be certain; solo development is just too unpredictable."},{q:"Will the web version still be freely available?",a:"Yes! The Steam version will have extra features and higher-quality assets, but the web version will continue to get the same core updates."},{q:"Is there an offline version of the web game that I can play without an internet connection?",a:"Yes, it's called Slow Roads: Web Edition and is available on itch.io for a small price. Find it on the <a style='color: #418fa4' href='https://topographinteractive.itch.io/slow-roads'>Slow Roads itch.io page</a>"},{q:"What's the background on the game's development?",a:"I wanted a simple, relaxing driving game to play while listening to podcasts or music, but the existing options were too serious and ended too soon. At the time I had been working on a vehicle physics engine in a separate project, and at some point became interested in the idea of procedurally-generated environments. I realised I could combine the two, and within a week I had a basic version of Slow Roads working."},{q:"Who's the developer?",a:"Hi, I'm Anslo, a creative generalist developer interested in graphics programming, procedural generation, and 3D design. Slow Roads began as one of my hobby projects, and I'm developing it solo. You can find some details on my other projects at anslo.dev. The Slow Roads property is owned by my independent, solo-owned company, Topograph Interactive Ltd, for the purpose of publishing via Steam."},{q:"How and why is the web version free, and without ads?",a:"Slow Roads is a game about escapism and peace, letting you take a break from the stress of the modern world, and intrusive ads don't belong in this context. In general I think web advertising has spiralled into something of a capitalist hellscape which makes everyone's experience online worse, all in the name of greed. It's unfortunate that so many talented creators depend on these broken systems to earn revenue for their work, and I think there's a lot of room for reform in online advertising. I want to use this small platform to remind people that there is a better way - it can be a choice, and there can be a simpler, more human-centric approach. If you'd like to support me, aside from wishlisting/purchasing the Steam version you can also pay an optional price for the Web Edition on itch.io"},{q:"Have you thought about adding a competitive or rally mode?",a:"Yes, I've run multiple community rally events over the past few winters - check out driftmas.slowroads.io. I may bring more competitive modes in future, especially to the Steam version."},{q:"Why can I drive through trees, or glitch into the sky by going backwards?",a:"The game engine only really works on the assumption that you stay on the road and follow it in the correct direction. Making that assumption allows for critical performance savings for rendering, environment generation, and physics calculations. I decided it would be no fun to force-reset people for driving offroad, though; sometimes glitches are the best part of a game."},{q:"Why are all the cars electric?",a:"They're a lot more peaceful and simple to drive, which suits the context of the game. Combustion engines are complex to code and design audio for, and are quickly becoming old-fashioned - EVs are just how cars are nowadays. That said, combustion engines are a highly-requested feature, so will be added as an option in the Steam version."},{q:"Can you add a radio or music player, or connect to Spotify etc.?",a:"I don't have any plans to add a radio or music player for now, to avoid the complexity of licensing or API integration. Perhaps this could come in future; it may be more worthwhile in the Steam release."},{q:"I have a great idea for a feature, how can I tell you?",a:"It's probably already on the list - I have a lot of things I want to work on already, so it's unlikely I'll be adding new things to the list now, sorry. If you think it's something I truly haven't thought of, you can mention it in the Discord and I'm sure someone will let you know."},{q:"Can I contribute to the development of the game?",a:"This is still mostly a hobby project for me, so I'm not looking for contributors at this stage. In the future I might be looking for certain specialists, so make sure you follow on social media for updates there."},{q:"Can I have permission to host the game on my own site, make an app of the game with a web-view, or otherwise distribute the game myself?",a:"No, sorry. Unfortunately many are abusing the BY-NC-ND license and I now prefer people not to rehost the game in any context. However, if you would like to purchase a commercial license, please email hello@topograph.io"},{q:"Will you make it open-source?",a:"There are no plans at this stage to open-source the game, but I may look into supporting mods for the Steam version in future."},{q:"Which tech/language was used to make Slow Roads?",a:"The whole thing is written in plain JavaScript, using Three.js as a rendering library and SvelteKit as an SPA framework. It all runs client-side, in a WebGL canvas. The core engine is custom-written to be optimised for efficient environment generation, realistic road generation, and minimal physics computation. As for why - I think the browser is underrated as a platform for interactive 3D apps, and I wanted to make a point of that with Slow Roads. Plus JS dev is super accessible and flexible, and that suits my style."},{q:"How does the environment generation algorithm work?",a:"It uses a modified noise generator, similar to Perlin Noise, and then traces a road in 10m increments by testing gradients and choosing the best direction to go at each step. That decision is weighted by a lot of factors, like curvature, gradient, progress, water avoidance, self-intersection avoidance, and so on. There's a lot more complexity to it, but that's the gist - one day I'll get around to writing some proper devlogs!"},{q:"I miss the old slow roads - is there a way to still play it?",a:"Yes, it's still live at old.slowroads.io"},{q:"I miss a specific previous version - is there a way to still play it?",a:"Yes, click the version number in the lower-right of the main splash page to open the changelog, then click the version number for the version you wish to play. It will link to the specific version on slowroads-io.pages.dev. You may receive a warning from your browser about navigating to this page, but it is safe to do so."},{q:"Will there ever be a SR3?",a:"At present I don't plan to make any significant changes to the underlying engine, so updates for the foreseeable future will simple be expansions of version 2."}];function Fh(s,e,t){const i=s.slice();return i[12]=e[t],i}function nr(s,e,t){const i=s.slice();return i[15]=e[t],i}function dr(s){let e,t="Failed to initialise - please ensure your system supports WebGL2";return{c(){e=b("div"),e.textContent=t,this.h()},l(i){e=w(i,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),K(e)!=="svelte-jv3955"&&(e.textContent=t),this.h()},h(){f(e,"id","splash-error"),f(e,"class","svelte-1gadttx")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function Gh(s){let e,t,i,a,r,o,l,n,d,h,u="See full details",m,p,v=Oe(s[3]),y=[];for(let _=0;_<v.length;_+=1)y[_]=cr(nr(s,v,_));return{c(){e=b("div"),t=ee("New version - "),i=ee(Xt),a=I(),r=b("hr"),o=I();for(let _=0;_<y.length;_+=1)y[_].c();l=I(),n=b("hr"),d=I(),h=b("div"),h.textContent=u,this.h()},l(_){e=w(_,"DIV",{class:!0});var D=L(e);t=te(D,"New version - "),i=te(D,Xt),a=M(D),r=w(D,"HR",{class:!0}),o=M(D);for(let C=0;C<y.length;C+=1)y[C].l(D);l=M(D),n=w(D,"HR",{class:!0}),d=M(D),h=w(D,"DIV",{class:!0,"data-svelte-h":!0}),K(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(g),this.h()},h(){f(r,"class","svelte-1gadttx"),f(n,"class","svelte-1gadttx"),f(h,"class","splash-version-see-more svelte-1gadttx"),f(e,"class","splash-new-version svelte-1gadttx")},m(_,D){E(_,e,D),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(e,null);c(e,l),c(e,n),c(e,d),c(e,h),m||(p=G(h,"click",s[8]),m=!0)},p(_,D){if(D&8){v=Oe(_[3]);let C;for(C=0;C<v.length;C+=1){const A=nr(_,v,C);y[C]?y[C].p(A,D):(y[C]=cr(A),y[C].c(),y[C].m(e,l))}for(;C<y.length;C+=1)y[C].d(1);y.length=v.length}},d(_){_&&g(e),bt(y,_),m=!1,p()}}}function cr(s){let e,t=s[15]+"",i;return{c(){e=b("div"),i=ee(t),this.h()},l(a){e=w(a,"DIV",{class:!0});var r=L(e);i=te(r,t),r.forEach(g),this.h()},h(){f(e,"class","splash-version-change svelte-1gadttx")},m(a,r){E(a,e,r),c(e,i)},p(a,r){r&8&&t!==(t=a[15]+"")&&be(i,t)},d(a){a&&g(e)}}}function Bh(s){let e,t;return e=new En({props:{showChangelog:s[2],onShowChangelog:s[9]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&4&&(r.showChangelog=i[2]),a&4&&(r.onShowChangelog=i[9]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function qh(s){let e,t='<span style="font-size: 1.2rem; color: var(--sr-primary)">Prefer the old version?</span> <br/> <span style="font-size: 0.9rem">Find it at <a class="splash-smallprint-link svelte-1gadttx" href="https://old.slowroads.io">old.slowroads.io</a></span>',i,a;return{c(){e=b("div"),e.innerHTML=t,this.h()},l(r){e=w(r,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-fgyrc"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-old svelte-1gadttx")},m(r,o){E(r,e,o),i||(a=G(e,"mouseover",s[10]),i=!0)},p:ve,d(r){r&&g(e),i=!1,a()}}}function Wh(s){let e,t=`<a target="_blank" rel="noopener noreferrer" href="https://discord.gg/TNf9bBrZmR" alt="" class="splash-main-button svelte-1gadttx"><img src="/img/icon_discord.svg" alt="" class="splash-main-button-icon svelte-1gadttx"/> <br/>
                    Join the Discord</a> <a href="#about" class="splash-main-button svelte-1gadttx" style="padding-top: 2rem;"><span style="font-size: 1.5rem">About</span> <br/> <span style="font-size: 2rem">▾</span></a> <a target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/" alt="" class="splash-main-button splash-main-button-highlight svelte-1gadttx"><div class="splash-main-steam-notice svelte-1gadttx">Store page is live!</div> <img src="/img/icon_steam.svg" alt="" class="splash-main-button-icon svelte-1gadttx"/> <br/>
                    Wishlist on Steam</a>`;return{c(){e=b("div"),e.innerHTML=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1tpituv"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-main-buttons svelte-1gadttx")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function jh(s){let e,t;return e=new Hh({props:{q:s[12].q,a:s[12].a}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function hr(s){let e,t,i;return{c(){e=b("div"),t=I(),i=b("div"),this.h()},l(a){e=w(a,"DIV",{id:!0,class:!0}),L(e).forEach(g),t=M(a),i=w(a,"DIV",{id:!0,class:!0}),L(i).forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-1gadttx"),f(i,"id","splash-bg"),f(i,"class","svelte-1gadttx")},m(a,r){E(a,e,r),E(a,t,r),E(a,i,r)},d(a){a&&(g(e),g(t),g(i))}}}function Yh(s){let e,t,i,a,r,o,l,n,d="endless driving zen",h,u,m=s[5]?"continue":"begin",p,v,y,_,D,C,A,R,T,N,j="CC BY-NC-ND 4.0 International License",X,O,$,Z,U,q=`from <a class="splash-smallprint-link svelte-1gadttx" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2026 	
                <span style="margin: 0 0.5rem;">·</span> <a class="splash-smallprint-link svelte-1gadttx" href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>`,V,z,k,P,B='<div class="splash-body-wrapper svelte-1gadttx" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-1gadttx"></div> <div class="splash-blurb-corner-tr svelte-1gadttx"></div> <div class="splash-blurb svelte-1gadttx"><strong>Slow Roads</strong> is a casual driving game all about finding peace in a long, scenic journey. No ads, no interruptions, and no end to the road. Set the weather to suit your mood, throw on some music, and <strong>just drive.</strong></div> <div class="splash-blurb-corner-bl svelte-1gadttx"></div> <div class="splash-blurb-corner-br svelte-1gadttx"></div></div>',se,re,le=`<div class="splash-body-wrapper svelte-1gadttx" style="color: var(--sr-secondary)"><div class="splash-body-header svelte-1gadttx" style="color: #6dcff6; text-shadow: 0 0 1rem #6dcff688">Coming soon to Steam!
                        <a class="splash-visit-steam svelte-1gadttx" target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/"><img src="/img/icon_steam_white.svg" class="splash-body-steam-icon svelte-1gadttx" alt=""/>
                            Visit store page</a></div> <div class="splash-body-text svelte-1gadttx">While Slow Roads is fundamentally designed as a lightweight web experience, and the web version will remain freely available, there&#39;s a lot of potential to go beyond the limits of the browser.
                        Over the years I&#39;ve also had a lot of requests for features which would break the core design of Slow Roads as a simple, quick get-away— and which would demand more time than I can give as a hobby.
                        That&#39;s why I&#39;m soon to be releasing an expanded version on Steam, featuring all the things that wouldn&#39;t belong in the web.</div> <div class="splash-body-subheader svelte-1gadttx" style="color: #6dcff6;">Targeted for the first release:</div> <div class="splash-body-bullets svelte-1gadttx"><div class="splash-body-bullet svelte-1gadttx">Combustion engine sounds and manual transmission</div> <div class="splash-body-bullet svelte-1gadttx">Expanded vehicle configuration for both physics and aesthetic</div> <div class="splash-body-bullet svelte-1gadttx">Optional traffic on the road</div> <div class="splash-body-bullet svelte-1gadttx">A scene editor which lets you craft your ideal road</div> <div class="splash-body-bullet svelte-1gadttx">Profiles for saving progress and customisations</div> <div class="splash-body-bullet svelte-1gadttx">Achievements</div> <div class="splash-body-bullet svelte-1gadttx">High-resolution assets</div></div> <div class="splash-body-text svelte-1gadttx">This first release is cautiously targeted for <strong>early 2026</strong> - the goal is to get a simple version out soon and then, like the web version, continue to iterate long into the future. Solo dev can be unpredictable, though, so this date could easily slip to later in the year. Check the #dev-log channel on the discord server for the latest news!</div> <div class="splash-body-subheader svelte-1gadttx" style="color: #6dcff6;">Longer-term targets:</div> <div class="splash-body-bullets svelte-1gadttx"><div class="splash-body-bullet svelte-1gadttx">Extra graphics settings, including added features like post-processing effects</div> <div class="splash-body-bullet svelte-1gadttx">Extra locations and vehicles not available in the web version</div> <div class="splash-body-bullet svelte-1gadttx">Multiplayer game modes</div> <div class="splash-body-bullet svelte-1gadttx">Competitive/rally game modes (check out <a class="splash-body-link svelte-1gadttx" href="https://driftmas.slowroads.io">driftmas.slowroads.io</a>!)</div> <div class="splash-body-bullet svelte-1gadttx">Enhanced scene editing tools for full world customisation</div></div> <div class="splash-body-text svelte-1gadttx">If this sounds good to you, please support me by <a class="splash-body-link svelte-1gadttx" href="https://store.steampowered.com/app/3431300/Slow_Roads/" target="_blank" rel="noopener noreferrer">wishlisting Slow Roads on Steam!</a></div> <div class="splash-body-header svelte-1gadttx" style="text-align: left; position: relative; color: #6dcff6; margin-top: 2rem; text-shadow: 0 0 1rem #6dcff688">Slow Roads: Web Edition
                        <a class="splash-visit-steam svelte-1gadttx" style="top:-0.5rem;" target="_blank" rel="noopener noreferrer" href="https://topographinteractive.itch.io/slow-roads"><img src="/img/icon_itch_white.svg" class="splash-body-steam-icon svelte-1gadttx" style="width: 1.5rem; margin-left: 0.5rem;" alt=""/>
                            Purchase here</a></div> <div class="splash-body-text svelte-1gadttx">In the meantime, if you want to play the web version offline, you can find the downloadable Slow Roads: Web Edition available for a small price on the <a class="splash-body-link svelte-1gadttx" href="https://topographinteractive.itch.io/slow-roads" target="_blank" rel="noopener noreferrer">Slow Roads page on itch.io</a>. This version won&#39;t receive the Steam-exclusive features, but does include the high-resolution textures unavailable on the web. Available for Windows, Linux, and MacOS.
                        <br/> <br/>
                        If you want to transfer your progress and settings from slowroads.io to the Web Edition, you can download your save file from the Profile settings and upload that in the app.</div></div>`,pe,we,ge='<div class="splash-body-wrapper svelte-1gadttx"><div class="splash-body-header svelte-1gadttx">Background</div> <div class="splash-body-text svelte-1gadttx">Hey, I&#39;m <a class="splash-body-link svelte-1gadttx" href="https://anslo.dev">Anslo</a>, a generalist developer interested in 3D graphics and procedural generation. Slow Roads is my hobby project to generate endless scenic landscapes, packaged as a chill driving game. I made it partly as an experiment in procedural generation, partly to prove that browsers are actually quite capable at 3D, and partly to scratch a very specific itch to mindlessly drive forever, as a kind of active meditation.</div> <div class="splash-body-text svelte-1gadttx">I started the project in July 2021, released a rough version 1 in October 2022, then spent the last couple of years rewriting the engine from scratch into something much more powerful. The original goal has always been to support dozens of different locations, I expect to keep working on the game until I fulfil that. But, ultimately, my hope is that those in need of a simple escape will find it here.</div></div>',Q,ae,ce='<div class="splash-body-wrapper svelte-1gadttx"><div class="splash-body-header svelte-1gadttx">Development Roadmap</div> <div class="splash-body-text svelte-1gadttx">Slow Roads is a living project under continuous development. Here&#39;s a look at what&#39;s coming in the next few months. As a solo developer, it&#39;s impossible to estimate when these features will be finished, but know that I&#39;m working on the game every week. I post regular updates to the #dev-log channel in the <a class="splash-body-link svelte-1gadttx" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Discord server</a>, so check there for the latest.</div> <div class="splash-body-subheader svelte-1gadttx">Next up:</div> <div class="splash-body-bullets svelte-1gadttx"><div class="splash-body-bullet svelte-1gadttx">Development and release of the Steam version</div></div> <div class="splash-body-subheader svelte-1gadttx">Future goals:</div> <div class="splash-body-bullets svelte-1gadttx"><div class="splash-body-bullet svelte-1gadttx">Improved weather effects, including rain</div> <div class="splash-body-bullet svelte-1gadttx">Continued environmental detail upgrades, such as structures, buildings, and wildlife</div> <div class="splash-body-bullet svelte-1gadttx">Development of new locations</div> <div class="splash-body-bullet svelte-1gadttx">Development of new vehicles</div> <div class="splash-body-bullet svelte-1gadttx">Regular community events</div></div> <div class="splash-body-text svelte-1gadttx"><a class="splash-body-link svelte-1gadttx" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the Discord</a> or <a class="splash-body-link svelte-1gadttx" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">follow slowroads.io on Bluesky</a> to keep updated and share feedback!</div></div>',Y,de,J,me,Ee="FAQ",ze,He,Qe,$e=`<div class="splash-body-wrapper svelte-1gadttx"><div class="splash-body-header svelte-1gadttx">Contact</div> <div class="splash-body-text svelte-1gadttx" style="text-align:center; user-select: default;">Email
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white); user-select: all;">hello@slowroads.io</span> <br/> <br/>
                        Discord
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-1gadttx" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the server here</a></span> <br/> <br/>
                        Bluesky
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-1gadttx" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">Follow slowroads.io here</a></span></div></div>`,dt,et,di=`<div class="splash-body-wrapper svelte-1gadttx"><div class="splash-body-header svelte-1gadttx">Attributions</div> <div class="splash-body-text svelte-1gadttx" style="text-align: center">Rendering library - <a class="splash-body-link svelte-1gadttx" href="https://threejs.org/">three.js</a> <br/>
                        Brand design - <a class="splash-body-link svelte-1gadttx" href="https://benj-design.com">benj-design.com</a> <br/>
                        Off-world textures - <a class="splash-body-link svelte-1gadttx" href="https://mars.nasa.gov/mars2020/multimedia/raw-images/">Nasa Perseverance</a> <br/>
                        Brake audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/WavJunction.com/sounds/456764/">WavJunction.com on freesound.org</a> <br/>
                        Ambient audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/InspectorJ/sounds/401543/">InspectorJ on freesound.org</a> <br/>
                        Tyre audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/fractanimal/sounds/614627/">fractanimal on freesound.org</a> <br/>
                        Gravel audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/seth-m/sounds/341069/">seth-m on freesound.org</a> <br/>
                        Boost audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/YleArkisto/sounds/342892/">YleArkisto on freesound.org</a> <br/>
                        Suspension audio - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/ingudios/sounds/119468/">ingudios on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/jakobthiesen/sounds/174836/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/jakobthiesen/sounds/174837/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/SubwaySandwitch420/sounds/538947/">SubwaySandwitch420 on freesound.org</a> <br/>
                        Barrier scrape sound - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/eyenorth/sounds/464846/">eyenorth on freesound.org</a> <br/>
                        Misc sound effects - <a class="splash-body-link svelte-1gadttx" href="https://freesound.org/people/HECKFRICKER/sounds/625312/">HECKFRICKER on freesound.org</a> <br/></div></div>`,Vt,ye,st='<div class="splash-body-wrapper svelte-1gadttx"><div class="splash-body-header svelte-1gadttx" style="font-size: 1rem">Thank you for playing</div></div>',Tt,St,Qt,jt,ci,ht=s[1]&&dr(),wt=!$t&&xi&&Gh(s),ft=!$t&&Bh(s),Bt=xo&&qh(s),Dt=!$t&&Wh(),hi=Oe(zh),pt=[];for(let We=0;We<hi.length;We+=1)pt[We]=jh(Fh(s,hi,We));let gt=!s[5]&&hr();return{c(){e=b("div"),t=b("div"),i=b("div"),a=b("div"),r=b("img"),l=I(),n=b("div"),n.textContent=d,h=I(),u=b("div"),p=ee(m),v=I(),ht&&ht.c(),y=I(),_=b("div"),D=b("span"),C=ee(Xt),A=I(),R=b("br"),T=ee(`\r
                This work is licensed under a `),N=b("a"),N.textContent=j,X=I(),wt&&wt.c(),O=I(),ft&&ft.c(),$=I(),Bt&&Bt.c(),Z=I(),U=b("div"),U.innerHTML=q,V=I(),Dt&&Dt.c(),z=I(),k=b("div"),P=b("div"),P.innerHTML=B,se=I(),re=b("div"),re.innerHTML=le,pe=I(),we=b("div"),we.innerHTML=ge,Q=I(),ae=b("div"),ae.innerHTML=ce,Y=I(),de=b("div"),J=b("div"),me=b("div"),me.textContent=Ee,ze=I();for(let We=0;We<pt.length;We+=1)pt[We].c();He=I(),Qe=b("div"),Qe.innerHTML=$e,dt=I(),et=b("div"),et.innerHTML=di,Vt=I(),ye=b("div"),ye.innerHTML=st,Tt=I(),gt&&gt.c(),this.h()},l(We){e=w(We,"DIV",{id:!0,class:!0});var Ze=L(e);t=w(Ze,"DIV",{id:!0,class:!0});var Ut=L(t);i=w(Ut,"DIV",{id:!0,class:!0});var ct=L(i);a=w(ct,"DIV",{id:!0,class:!0});var Ht=L(a);r=w(Ht,"IMG",{class:!0,src:!0,alt:!0}),l=M(Ht),n=w(Ht,"DIV",{class:!0,"data-svelte-h":!0}),K(n)!=="svelte-1fl8x43"&&(n.textContent=d),h=M(Ht),u=w(Ht,"DIV",{id:!0,class:!0});var ki=L(u);p=te(ki,m),ki.forEach(g),v=M(Ht),ht&&ht.l(Ht),Ht.forEach(g),y=M(ct),_=w(ct,"DIV",{class:!0});var Ot=L(_);D=w(Ot,"SPAN",{class:!0});var Zt=L(D);C=te(Zt,Xt),Zt.forEach(g),A=M(Ot),R=w(Ot,"BR",{}),T=te(Ot,`\r
                This work is licensed under a `),N=w(Ot,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),K(N)!=="svelte-u8p6bq"&&(N.textContent=j),Ot.forEach(g),X=M(ct),wt&&wt.l(ct),O=M(ct),ft&&ft.l(ct),$=M(ct),Bt&&Bt.l(ct),Z=M(ct),U=w(ct,"DIV",{class:!0,"data-svelte-h":!0}),K(U)!=="svelte-1hyzgr8"&&(U.innerHTML=q),V=M(ct),Dt&&Dt.l(ct),ct.forEach(g),z=M(Ut),k=w(Ut,"DIV",{id:!0,class:!0});var mt=L(k);P=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(P)!=="svelte-d3ky94"&&(P.innerHTML=B),se=M(mt),re=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(re)!=="svelte-h5ieqt"&&(re.innerHTML=le),pe=M(mt),we=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(we)!=="svelte-wymdbf"&&(we.innerHTML=ge),Q=M(mt),ae=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(ae)!=="svelte-1ghmk4k"&&(ae.innerHTML=ce),Y=M(mt),de=w(mt,"DIV",{class:!0,style:!0});var ii=L(de);J=w(ii,"DIV",{class:!0});var si=L(J);me=w(si,"DIV",{class:!0,"data-svelte-h":!0}),K(me)!=="svelte-1oguvct"&&(me.textContent=Ee),ze=M(si);for(let bi=0;bi<pt.length;bi+=1)pt[bi].l(si);si.forEach(g),ii.forEach(g),He=M(mt),Qe=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(Qe)!=="svelte-15699nf"&&(Qe.innerHTML=$e),dt=M(mt),et=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(et)!=="svelte-1krubna"&&(et.innerHTML=di),Vt=M(mt),ye=w(mt,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(ye)!=="svelte-18ds10l"&&(ye.innerHTML=st),mt.forEach(g),Tt=M(Ut),gt&&gt.l(Ut),Ut.forEach(g),Ze.forEach(g),this.h()},h(){f(r,"class","splash-logo svelte-1gadttx"),Rt(r.src,o="/img/logo-stacked.svg")||f(r,"src",o),f(r,"alt",""),f(n,"class","splash-subtitle svelte-1gadttx"),f(u,"id","splash-begin"),f(u,"class","svelte-1gadttx"),f(a,"id","splash-title"),f(a,"class","svelte-1gadttx"),f(D,"class","splash-smallprint-link svelte-1gadttx"),f(N,"rel","license noopener noreferrer"),f(N,"class","splash-smallprint-link svelte-1gadttx"),f(N,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(N,"target","_blank"),f(_,"class","splash-smallprint splash-lr svelte-1gadttx"),f(U,"class","splash-smallprint splash-ll svelte-1gadttx"),f(i,"id","splash-main"),f(i,"class","svelte-1gadttx"),f(P,"class","splash-body-section svelte-1gadttx"),oe(P,"background","none"),f(re,"class","splash-body-section svelte-1gadttx"),oe(re,"background","linear-gradient(135deg, #233848, #23262c, #23262c)"),f(we,"class","splash-body-section svelte-1gadttx"),oe(we,"background","none"),f(ae,"class","splash-body-section svelte-1gadttx"),oe(ae,"background","var(--sr-primary-50)"),f(me,"class","splash-body-header svelte-1gadttx"),f(J,"class","splash-body-wrapper svelte-1gadttx"),f(de,"class","splash-body-section svelte-1gadttx"),oe(de,"background","none"),f(Qe,"class","splash-body-section svelte-1gadttx"),oe(Qe,"background","var(--sr-primary-50)"),f(et,"class","splash-body-section svelte-1gadttx"),oe(et,"background","none"),f(ye,"class","splash-body-section svelte-1gadttx"),oe(ye,"background","var(--sr-primary)"),f(k,"id","about"),f(k,"class","svelte-1gadttx"),f(t,"id",St=s[4]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-1gadttx"),f(e,"id","splash"),f(e,"class","svelte-1gadttx")},m(We,Ze){E(We,e,Ze),c(e,t),c(t,i),c(i,a),c(a,r),c(a,l),c(a,n),c(a,h),c(a,u),c(u,p),c(a,v),ht&&ht.m(a,null),c(i,y),c(i,_),c(_,D),c(D,C),c(_,A),c(_,R),c(_,T),c(_,N),c(i,X),wt&&wt.m(i,null),c(i,O),ft&&ft.m(i,null),c(i,$),Bt&&Bt.m(i,null),c(i,Z),c(i,U),c(i,V),Dt&&Dt.m(i,null),c(t,z),c(t,k),c(k,P),c(k,se),c(k,re),c(k,pe),c(k,we),c(k,Q),c(k,ae),c(k,Y),c(k,de),c(de,J),c(J,me),c(J,ze);for(let Ut=0;Ut<pt.length;Ut+=1)pt[Ut]&&pt[Ut].m(J,null);c(k,He),c(k,Qe),c(k,dt),c(k,et),c(k,Vt),c(k,ye),c(t,Tt),gt&&gt.m(t,null),Qt=!0,jt||(ci=[G(u,"touchstart",s[6],{passive:!0}),G(u,"click",function(){za(s[0])&&s[0].apply(this,arguments)}),G(D,"click",s[7])],jt=!0)},p(We,[Ze]){s=We,(!Qt||Ze&32)&&m!==(m=s[5]?"continue":"begin")&&be(p,m),s[1]?ht||(ht=dr(),ht.c(),ht.m(a,null)):ht&&(ht.d(1),ht=null),!$t&&xi&&wt.p(s,Ze),$t||ft.p(s,Ze),xo&&Bt.p(s,Ze),s[5]?gt&&(gt.d(1),gt=null):gt||(gt=hr(),gt.c(),gt.m(t,null)),(!Qt||Ze&16&&St!==(St=s[4]?"splash-dynamic":"splash-fixed"))&&f(t,"id",St)},i(We){if(!Qt){W(ft);for(let Ze=0;Ze<hi.length;Ze+=1)W(pt[Ze]);Qt=!0}},o(We){ie(ft),pt=pt.filter(Boolean);for(let Ze=0;Ze<pt.length;Ze+=1)ie(pt[Ze]);Qt=!1},d(We){We&&g(e),ht&&ht.d(),wt&&wt.d(),ft&&ft.d(),Bt&&Bt.d(),Dt&&Dt.d(),bt(pt,We),gt&&gt.d(),jt=!1,ot(ci)}}}function Kh(s,e,t){let i,a;ke(s,ti,y=>t(4,i=y)),ke(s,Ts,y=>t(5,a=y));let{toggleSplash:r=()=>{}}=e,{webglError:o=!1}=e,l=!1,n=[],d=xi&&Xs[2]==Xt[2];for(let y of $a)if(gn(y.version,Xs)>0)y.quickChanges&&(y.version[4]==0||d)&&n.push(...y.quickChanges);else break;n.length>12&&(n=n.slice(0,12));const h=()=>{ne.set("touchscreen",!0)},u=()=>t(2,l=!l),m=()=>t(2,l=!l),p=y=>t(2,l=y),v=()=>{localStorage.setItem("hasSeenOld",!0)};return s.$$set=y=>{"toggleSplash"in y&&t(0,r=y.toggleSplash),"webglError"in y&&t(1,o=y.webglError)},[r,o,l,n,i,a,h,u,m,p,v]}class Xh extends Ke{constructor(e){super(),Xe(this,e,Kh,Yh,Ye,{toggleSplash:0,webglError:1})}}function Qh(s){let e,t,i,a,r,o,l,n,d,h,u,m,p,v,y,_="RESET",D,C;return{c(){e=b("div"),t=b("div"),i=I(),a=b("div"),r=I(),o=b("div"),l=I(),n=b("div"),d=b("div"),h=I(),u=b("div"),m=I(),p=b("div"),v=I(),y=b("div"),y.textContent=_,this.h()},l(A){e=w(A,"DIV",{class:!0});var R=L(e);t=w(R,"DIV",{class:!0,style:!0});var T=L(t);T.forEach(g),i=M(R),a=w(R,"DIV",{class:!0}),L(a).forEach(g),r=M(R),o=w(R,"DIV",{class:!0,style:!0}),L(o).forEach(g),R.forEach(g),l=M(A),n=w(A,"DIV",{class:!0});var N=L(n);d=w(N,"DIV",{class:!0,style:!0});var j=L(d);j.forEach(g),h=M(N),u=w(N,"DIV",{class:!0}),L(u).forEach(g),m=M(N),p=w(N,"DIV",{class:!0,style:!0}),L(p).forEach(g),N.forEach(g),v=M(A),y=w(A,"DIV",{class:!0,"data-svelte-h":!0}),K(y)!=="svelte-jv83gf"&&(y.textContent=_),this.h()},h(){f(t,"class","steer-slider-thumb svelte-1fln1t4"),oe(t,"top",s[0]*100+"%"),x(t,"steer-dragging",s[4]),f(a,"class","steer-slider-track svelte-1fln1t4"),f(o,"class","steer-slider-zero svelte-1fln1t4"),oe(o,"top",Mt*100+"%"),f(e,"class","steer-slider left-steer svelte-1fln1t4"),f(d,"class","steer-slider-thumb svelte-1fln1t4"),oe(d,"top",s[1]*100+"%"),x(d,"steer-dragging",s[5]),f(u,"class","steer-slider-track svelte-1fln1t4"),f(p,"class","steer-slider-zero svelte-1fln1t4"),oe(p,"top",Mt*100+"%"),f(n,"class","steer-slider right-steer svelte-1fln1t4"),f(y,"class","touch-reset svelte-1fln1t4")},m(A,R){E(A,e,R),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o),s[12](e),E(A,l,R),E(A,n,R),c(n,d),c(n,h),c(n,u),c(n,m),c(n,p),s[15](n),E(A,v,R),E(A,y,R),D||(C=[G(e,"mousedown",s[13]),G(e,"touchstart",s[14]),G(n,"mousedown",s[16]),G(n,"touchstart",s[17]),G(y,"click",s[18])],D=!0)},p(A,R){R[0]&1&&oe(t,"top",A[0]*100+"%"),R[0]&16&&x(t,"steer-dragging",A[4]),R[0]&2&&oe(d,"top",A[1]*100+"%"),R[0]&32&&x(d,"steer-dragging",A[5])},i:ve,o:ve,d(A){A&&(g(e),g(l),g(n),g(v),g(y)),s[12](null),s[15](null),D=!1,ot(C)}}}const Mt=.9;function fr(s=[],e){for(let t of s)if(t.target==e)return t;return null}function Zh(s,e,t){let{enabled:i=!0}=e,a=null,r=null,o=0,l=0,n=!1,d=!1,h=Mt,u=Mt,m,p,v=window.innerWidth<window.innerHeight;function y(){v=window.innerWidth<window.innerHeight}function _(V){fr(V.changedTouches,a)&&(t(4,n=!0),m=a.getBoundingClientRect(),R(V))}function D(V){fr(V.changedTouches,r)&&(t(5,d=!0),p=r.getBoundingClientRect(),R(V))}function C(V,z){}function A(V){t(4,n=!1),h>Mt&&t(0,h=Mt),t(5,d=!1),u>Mt&&t(1,u=Mt)}function R(V){if(i){for(let z of V.changedTouches)n&&z.target==a&&(v?t(0,h=Math.max(Math.min(1,(m.right-z.clientX)/m.width),0)):t(0,h=Math.max(Math.min(1,(z.clientY-m.top)/m.height),0))),d&&z.target==r&&(v?t(1,u=Math.max(Math.min(1,(p.right-z.clientX)/p.width),0)):t(1,u=Math.max(Math.min(1,(z.clientY-p.top)/p.height),0)));V.preventDefault(),V.stopImmediatePropagation()}}function T(V){for(let z of V.changedTouches)n&&z.target==a&&(t(4,n=!1),h>Mt&&t(0,h=Mt)),d&&z.target==r&&(t(5,d=!1),u>Mt&&t(1,u=Mt))}function N(V){n?t(0,h=Math.max(Math.min(1,(V.clientY-m.top)/m.height),0)):d&&t(1,u=Math.max(Math.min(1,(V.clientY-p.top)/p.height),0))}nt(()=>(window.addEventListener("mousemove",N),window.addEventListener("mouseup",A),window.addEventListener("touchmove",R,{passive:!1}),window.addEventListener("touchend",T),window.addEventListener("resize",y),Qs.set(!0),()=>{window.removeEventListener("mousemove",N),window.removeEventListener("mouseup",A),window.removeEventListener("touchmove",R),window.removeEventListener("touchend",T),window.removeEventListener("resize",y),Qs.set(!1)}));function j(V){yt[V?"unshift":"push"](()=>{a=V,t(2,a)})}const X=V=>{},O=V=>{_(V)};function $(V){yt[V?"unshift":"push"](()=>{r=V,t(3,r)})}const Z=V=>{},U=V=>{D(V)},q=()=>{t(0,h=Mt),t(1,u=Mt),pn.update(V=>V+1)};return s.$$set=V=>{"enabled"in V&&t(9,i=V.enabled)},s.$$.update=()=>{s.$$.dirty[0]&3075&&(t(10,o=(Mt-h)/Mt),t(11,l=(Mt-u)/Mt),mn.set((o+l)/2),Ua.set(o-l))},[h,u,a,r,n,d,_,D,C,i,o,l,j,X,O,$,Z,U,q]}class Jh extends Ke{constructor(e){super(),Xe(this,e,Zh,Qh,Ye,{enabled:9},null,[-1,-1])}}function $h(s){let e,t,i,a,r,o,l,n,d,h,u,m='<div class="steer-thumb svelte-if0uoq"></div>',p,v,y="",_,D,C="RESET",A,R,T="BRAKE",N,j,X="BOOST",O,$,Z="CAM",U,q;return{c(){e=b("div"),t=b("div"),i=b("div"),a=I(),r=b("div"),o=I(),l=b("div"),n=I(),d=b("div"),h=b("div"),u=b("div"),u.innerHTML=m,p=I(),v=b("div"),v.innerHTML=y,_=I(),D=b("div"),D.textContent=C,A=I(),R=b("div"),R.textContent=T,N=I(),j=b("div"),j.textContent=X,O=I(),$=b("div"),$.textContent=Z,this.h()},l(V){e=w(V,"DIV",{class:!0});var z=L(e);t=w(z,"DIV",{class:!0});var k=L(t);i=w(k,"DIV",{class:!0,style:!0});var P=L(i);P.forEach(g),a=M(k),r=w(k,"DIV",{class:!0}),L(r).forEach(g),o=M(k),l=w(k,"DIV",{class:!0,style:!0}),L(l).forEach(g),k.forEach(g),n=M(z),d=w(z,"DIV",{class:!0});var B=L(d);h=w(B,"DIV",{class:!0});var se=L(h);u=w(se,"DIV",{class:!0,"data-svelte-h":!0}),K(u)!=="svelte-htckc0"&&(u.innerHTML=m),p=M(se),v=w(se,"DIV",{class:!0,"data-svelte-h":!0}),K(v)!=="svelte-1npfju5"&&(v.innerHTML=y),se.forEach(g),B.forEach(g),_=M(z),D=w(z,"DIV",{class:!0,"data-svelte-h":!0}),K(D)!=="svelte-leux23"&&(D.textContent=C),A=M(z),R=w(z,"DIV",{class:!0,"data-svelte-h":!0}),K(R)!=="svelte-10pe3fz"&&(R.textContent=T),N=M(z),j=w(z,"DIV",{class:!0,"data-svelte-h":!0}),K(j)!=="svelte-6q7fx7"&&(j.textContent=X),O=M(z),$=w(z,"DIV",{class:!0,"data-svelte-h":!0}),K($)!=="svelte-cjqwr0"&&($.textContent=Z),z.forEach(g),this.h()},h(){f(i,"class","slider-thumb svelte-if0uoq"),oe(i,"top",s[0]*100+"%"),x(i,"slider-dragging",s[4]),f(r,"class","accel-slider-track svelte-if0uoq"),f(l,"class","accel-slider-zero svelte-if0uoq"),oe(l,"top",ri*100+"%"),f(t,"class","accel-slider svelte-if0uoq"),f(u,"class","steer-thumb-container svelte-if0uoq"),f(v,"class","steer-bar-zero svelte-if0uoq"),f(h,"class","steer-bar svelte-if0uoq"),f(d,"class","steer svelte-if0uoq"),f(D,"class","touch-btn touch-reset svelte-if0uoq"),f(R,"class","touch-btn touch-brake svelte-if0uoq"),f(j,"class","touch-btn touch-boost svelte-if0uoq"),f($,"class","touch-btn touch-cam svelte-if0uoq"),f(e,"class","touch-visible svelte-if0uoq"),x(e,"touch-hidden",s[5])},m(V,z){E(V,e,z),c(e,t),c(t,i),c(t,a),c(t,r),c(t,o),c(t,l),s[13](t),c(e,n),c(e,d),c(d,h),c(h,u),s[16](u),c(h,p),c(h,v),s[17](d),c(e,_),c(e,D),c(e,A),c(e,R),c(e,N),c(e,j),c(e,O),c(e,$),U||(q=[G(t,"mousedown",s[14]),G(t,"touchstart",s[15]),G(d,"mousedown",s[18]),G(d,"touchstart",s[19]),G(D,"click",s[20]),G(R,"touchstart",s[21],{passive:!0}),G(R,"touchend",s[22],{passive:!0}),G(j,"touchstart",s[23],{passive:!0}),G(j,"touchend",s[24],{passive:!0}),G($,"click",s[25])],U=!0)},p(V,z){z[0]&1&&oe(i,"top",V[0]*100+"%"),z[0]&16&&x(i,"slider-dragging",V[4]),z[0]&32&&x(e,"touch-hidden",V[5])},i:ve,o:ve,d(V){V&&g(e),s[13](null),s[16](null),s[17](null),U=!1,ot(q)}}}const ri=.9;function ur(s=[],e){for(let t of s)if(t.target==e)return t;return null}function ef(s,e,t){let{enabled:i=!0}=e;const a=Math.PI/4,r=Math.PI/2;let o=null,l=null,n=null,d=0,h=0,u=!1,m=!1,p=ri,v,y,_=window.innerWidth<window.innerHeight;function D(){_=window.innerWidth<window.innerHeight}function C(Q){O(),ur(Q.changedTouches,o)&&(t(4,u=!0),v=o.getBoundingClientRect(),N(Q))}function A(Q){O(),ur(Q.changedTouches,l)&&(m=!0,y=l.getBoundingClientRect(),N(Q))}function R(Q,ae){}function T(Q){t(4,u=!1),p>ri&&t(0,p=ri),m=!1,Ai.sticky||(t(12,h=0),t(3,n.style.transform="rotate(-"+a+"rad)",n))}function N(Q){if(i){for(let ae of Q.changedTouches)if(u&&ae.target==o&&(_?t(0,p=Math.max(Math.min(1,(v.right-ae.clientX)/v.width),0)):t(0,p=Math.max(Math.min(1,(ae.clientY-v.top)/v.height),0))),m&&ae.target==l){let ce,Y;_?(ce=(y.bottom-ae.clientY)/y.width,Y=(ae.clientX-y.left)/y.width):(ce=(y.right-ae.clientX)/y.height,Y=1-(ae.clientY-y.top)/y.height);let de=Math.atan2(Y,ce);de=Math.min(Math.max(0,de),r),t(12,h=(de-a)/a),t(3,n.style.transform="rotate(-"+(r-de)+"rad)",n)}Q.preventDefault(),Q.stopImmediatePropagation()}}function j(Q){for(let ae of Q.changedTouches)u&&ae.target==o&&(t(4,u=!1),p>ri&&t(0,p=ri)),m&&ae.target==l&&(m=!1,Ai.sticky||(t(12,h=0),t(3,n.style.transform="rotate(-"+a+"rad)",n)))}function X(Q){u&&t(0,p=Math.max(Math.min(1,(Q.clientY-v.top)/v.height),0))}function O(){hs.hasInit||hs.init()}let $=!1;function Z(Q){t(5,$=Ft.value&&ne.autodriveMode==Ji.FULL),Ft.value&&ne.autodriveMode!=Ji.STEER&&t(0,p=ri)}nt(()=>(window.addEventListener("mousemove",X),window.addEventListener("mouseup",T),window.addEventListener("touchmove",N,{passive:!1}),window.addEventListener("touchend",j),window.addEventListener("resize",D),Ft.addListener(Z),ne.addListener("autodriveMode",Z),Qs.set(!0),()=>{window.removeEventListener("mousemove",X),window.removeEventListener("mouseup",T),window.removeEventListener("touchmove",N),window.removeEventListener("touchend",j),window.removeEventListener("resize",D),Ft.removeListener(Z),ne.removeListener("autodriveMode",Z),Qs.set(!1)}));function U(Q){yt[Q?"unshift":"push"](()=>{o=Q,t(1,o)})}const q=Q=>{},V=Q=>{C(Q)};function z(Q){yt[Q?"unshift":"push"](()=>{n=Q,t(3,n)})}function k(Q){yt[Q?"unshift":"push"](()=>{l=Q,t(2,l)})}const P=Q=>{},B=Q=>{A(Q)},se=()=>{O(),Ai.resetMaintainsAccel||t(0,p=ri),pn.update(Q=>Q+1)},re=()=>{O(),Ro.set(1)},le=()=>Ro.set(0),pe=()=>{O(),Uo.set(1)},we=()=>Uo.set(0),ge=()=>{O(),cn.update(Q=>Q+1)};return s.$$set=Q=>{"enabled"in Q&&t(10,i=Q.enabled)},s.$$.update=()=>{s.$$.dirty[0]&2049&&(t(11,d=(ri-p)/ri),d<0?t(11,d*=ri*10):t(11,d=d*d),mn.set(d)),s.$$.dirty[0]&4096&&(h<0?Ua.set(h*h*-(1-Ai.linearity)+h*Ai.linearity):Ua.set(h*h*(1-Ai.linearity)+h*Ai.linearity))},[p,o,l,n,u,$,C,A,R,O,i,d,h,U,q,V,z,k,P,B,se,re,le,pe,we,ge]}class tf extends Ke{constructor(e){super(),Xe(this,e,ef,$h,Ye,{enabled:10},null,[-1,-1])}}function vr(s,e,t){const i=s.slice();return i[5]=e[t],i}function gr(s){let e,t,i,a,r,o;function l(){return s[3](s[5])}return{c(){e=b("div"),t=b("img"),a=I(),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);t=w(d,"IMG",{class:!0,src:!0}),a=M(d),d.forEach(g),this.h()},h(){f(t,"class","option-icon svelte-lk6ame"),Rt(t.src,i=s[5].icon)||f(t,"src",i),x(t,"option-icon-selected",s[2]==s[5].key),f(e,"class","style-selection-option svelte-lk6ame"),x(e,"style-selection-option-selected",s[2]==s[5].key)},m(n,d){E(n,e,d),c(e,t),c(e,a),r||(o=G(e,"mousedown",l),r=!0)},p(n,d){s=n,d&1&&!Rt(t.src,i=s[5].icon)&&f(t,"src",i),d&5&&x(t,"option-icon-selected",s[2]==s[5].key),d&5&&x(e,"style-selection-option-selected",s[2]==s[5].key)},d(n){n&&g(e),r=!1,o()}}}function sf(s){let e,t=Oe(s[0].options),i=[];for(let a=0;a<t.length;a+=1)i[a]=gr(vr(s,t,a));return{c(){e=b("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=w(a,"DIV",{class:!0});var r=L(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","style-selection svelte-lk6ame")},m(a,r){E(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,[r]){if(r&7){t=Oe(a[0].options);let o;for(o=0;o<t.length;o+=1){const l=vr(a,t,o);i[o]?i[o].p(l,r):(i[o]=gr(l),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},i:ve,o:ve,d(a){a&&g(e),bt(i,a)}}}function af(s,e,t){let{meta:i}=e,{live:a}=e,r="";function o(n){t(2,r=n)}nt(()=>(t(2,r=a[i.key]),a.addListener(i.key,o),()=>{a.removeListener(i.key,o)}));const l=n=>a.set(i.key,n.key);return s.$$set=n=>{"meta"in n&&t(0,i=n.meta),"live"in n&&t(1,a=n.live)},[i,a,r,l]}class of extends Ke{constructor(e){super(),Xe(this,e,af,sf,Ye,{meta:0,live:1})}}function mr(s,e,t){const i=s.slice();return i[5]=e[t],i}function rf(s){let e,t,i=s[5].type+"",a;return{c(){e=b("div"),t=ee("Unrecognised type "),a=ee(i)},l(r){e=w(r,"DIV",{});var o=L(e);t=te(o,"Unrecognised type "),a=te(o,i),o.forEach(g)},m(r,o){E(r,e,o),c(e,t),c(e,a)},p(r,o){o&1&&i!==(i=r[5].type+"")&&be(a,i)},i:ve,o:ve,d(r){r&&g(e)}}}function lf(s){let e,t;return e=new of({props:{meta:s[5],live:s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.meta=i[5]),a&2&&(r.live=i[1]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function pr(s){let e,t,i=s[5].readable+"",a,r,o,l,n,d;const h=[lf,rf],u=[];function m(p,v){return p[5].type==Li.Selection?0:1}return o=m(s),l=u[o]=h[o](s),{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),l.c(),n=I(),this.h()},l(p){e=w(p,"DIV",{class:!0});var v=L(e);t=w(v,"DIV",{class:!0});var y=L(t);a=te(y,i),y.forEach(g),r=M(v),l.l(v),n=M(v),v.forEach(g),this.h()},h(){f(t,"class","style-subtitle svelte-p9ui73"),f(e,"class","style-group svelte-p9ui73")},m(p,v){E(p,e,v),c(e,t),c(t,a),c(e,r),u[o].m(e,null),c(e,n),d=!0},p(p,v){(!d||v&1)&&i!==(i=p[5].readable+"")&&be(a,i);let y=o;o=m(p),o===y?u[o].p(p,v):(Fe(),ie(u[y],1,1,()=>{u[y]=null}),Ge(),l=u[o],l?l.p(p,v):(l=u[o]=h[o](p),l.c()),W(l,1),l.m(e,n))},i(p){d||(W(l),d=!0)},o(p){ie(l),d=!1},d(p){p&&g(e),u[o].d()}}}function nf(s){let e,t,i=Oe(s[0]),a=[];for(let o=0;o<i.length;o+=1)a[o]=pr(mr(s,i,o));const r=o=>ie(a[o],1,1,()=>{a[o]=null});return{c(){e=b("div");for(let o=0;o<a.length;o+=1)a[o].c();this.h()},l(o){e=w(o,"DIV",{class:!0});var l=L(e);for(let n=0;n<a.length;n+=1)a[n].l(l);l.forEach(g),this.h()},h(){f(e,"class","style-main svelte-p9ui73")},m(o,l){E(o,e,l);for(let n=0;n<a.length;n+=1)a[n]&&a[n].m(e,null);t=!0},p(o,[l]){if(l&3){i=Oe(o[0]);let n;for(n=0;n<i.length;n+=1){const d=mr(o,i,n);a[n]?(a[n].p(d,l),W(a[n],1)):(a[n]=pr(d),a[n].c(),W(a[n],1),a[n].m(e,null))}for(Fe(),n=i.length;n<a.length;n+=1)r(n);Ge()}},i(o){if(!t){for(let l=0;l<i.length;l+=1)W(a[l]);t=!0}},o(o){a=a.filter(Boolean);for(let l=0;l<a.length;l+=1)ie(a[l]);t=!1},d(o){o&&g(e),bt(a,o)}}}function df(s,e,t){let i=[],a;function r(l){let n=[];for(let d in l)d!="presets"&&n.push(l[d]);t(0,i=n)}function o(l){t(1,a=l)}return nt(()=>(zs.addListener("metaConfig",r),zs.addListener("liveConfig",o),()=>{zs.removeListener("metaConfig",r),zs.removeListener("liveConfig",o)})),[i,a]}class cf extends Ke{constructor(e){super(),Xe(this,e,df,nf,Ye,{})}}function _r(s,e,t){const i=s.slice();return i[9]=e[t],i[11]=t,i}function hf(s){let e=s[9].label+"",t;return{c(){t=ee(e)},l(i){t=te(i,e)},m(i,a){E(i,t,a)},p(i,a){a&1&&e!==(e=i[9].label+"")&&be(t,e)},d(i){i&&g(t)}}}function ff(s){let e,t;return{c(){e=b("img"),this.h()},l(i){e=w(i,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","enum-option-icon svelte-1ey7984"),Rt(e.src,t=s[9].icon)||f(e,"src",t),x(e,"icon-selected",s[2]==s[11]&&!s[1])},m(i,a){E(i,e,a)},p(i,a){a&1&&!Rt(e.src,t=i[9].icon)&&f(e,"src",t),a&6&&x(e,"icon-selected",i[2]==i[11]&&!i[1])},d(i){i&&g(e)}}}function br(s){let e,t,i,a;function r(d,h){return d[9].icon?ff:hf}let o=r(s),l=o(s);function n(){return s[7](s[11])}return{c(){e=b("div"),l.c(),t=I(),this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);l.l(h),t=M(h),h.forEach(g),this.h()},h(){f(e,"class","enum-option svelte-1ey7984"),x(e,"selected",s[2]==s[11]&&!s[1])},m(d,h){E(d,e,h),l.m(e,null),c(e,t),i||(a=G(e,"click",n),i=!0)},p(d,h){s=d,o===(o=r(s))&&l?l.p(s,h):(l.d(1),l=o(s),l&&(l.c(),l.m(e,t))),h&6&&x(e,"selected",s[2]==s[11]&&!s[1])},d(d){d&&g(e),l.d(),i=!1,a()}}}function uf(s){let e,t=Oe(s[0]),i=[];for(let a=0;a<t.length;a+=1)i[a]=br(_r(s,t,a));return{c(){e=b("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=w(a,"DIV",{class:!0});var r=L(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","enum-container svelte-1ey7984")},m(a,r){E(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,[r]){if(r&15){t=Oe(a[0]);let o;for(o=0;o<t.length;o+=1){const l=_r(a,t,o);i[o]?i[o].p(l,r):(i[o]=br(l),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},i:ve,o:ve,d(a){a&&g(e),bt(i,a)}}}function vf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{options:o}=e,{disabled:l=!1}=e,n=i[a];const d=m=>{t(2,n=m)},h=m=>{i.set(a,m)};nt(()=>(i.addListener(a,d),()=>{i.removeListener(a,d)}));const u=m=>{h(m)};return s.$$set=m=>{"liveSetting"in m&&t(4,i=m.liveSetting),"settingKey"in m&&t(5,a=m.settingKey),"settingLabel"in m&&t(6,r=m.settingLabel),"options"in m&&t(0,o=m.options),"disabled"in m&&t(1,l=m.disabled)},[o,l,n,h,i,a,r,u]}class gf extends Ke{constructor(e){super(),Xe(this,e,vf,uf,Ye,{liveSetting:4,settingKey:5,settingLabel:6,options:0,disabled:1})}}function mf(s){let e,t,i="▲",a,r,o=(s[3]?"1.0":s[4].toFixed(s[2]))+"",l,n,d,h,u="▼",m,p;return{c(){e=b("div"),t=b("div"),t.textContent=i,a=I(),r=b("div"),l=ee(o),n=ee("x"),d=I(),h=b("div"),h.textContent=u,this.h()},l(v){e=w(v,"DIV",{class:!0});var y=L(e);t=w(y,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-iy1368"&&(t.textContent=i),a=M(y),r=w(y,"DIV",{class:!0});var _=L(r);l=te(_,o),n=te(_,"x"),_.forEach(g),d=M(y),h=w(y,"DIV",{class:!0,"data-svelte-h":!0}),K(h)!=="svelte-cd1zbb"&&(h.textContent=u),y.forEach(g),this.h()},h(){f(t,"class","range-arrow svelte-zwoxeg"),f(r,"class","range-value svelte-zwoxeg"),f(h,"class","range-arrow svelte-zwoxeg"),f(e,"class","range-container svelte-zwoxeg")},m(v,y){E(v,e,y),c(e,t),c(e,a),c(e,r),c(r,l),c(r,n),c(e,d),c(e,h),m||(p=[G(t,"mousedown",s[8]),G(h,"mousedown",s[9])],m=!0)},p(v,[y]){y&28&&o!==(o=(v[3]?"1.0":v[4].toFixed(v[2]))+"")&&be(l,o)},i:ve,o:ve,d(v){v&&g(e),m=!1,ot(p)}}}function pf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{min:o=0}=e,{max:l=1}=e,{precision:n=1}=e,{disabled:d=!1}=e,h=i[a];const u=v=>{t(4,h=v)};nt(()=>(i.addListener(a,u),()=>{i.removeListener(a,u)}));const m=()=>i.set(a,h+1/Math.pow(10,n)),p=()=>i.set(a,h-1/Math.pow(10,n));return s.$$set=v=>{"liveSetting"in v&&t(0,i=v.liveSetting),"settingKey"in v&&t(1,a=v.settingKey),"settingLabel"in v&&t(5,r=v.settingLabel),"min"in v&&t(6,o=v.min),"max"in v&&t(7,l=v.max),"precision"in v&&t(2,n=v.precision),"disabled"in v&&t(3,d=v.disabled)},[i,a,n,d,h,r,o,l,m,p]}class _f extends Ke{constructor(e){super(),Xe(this,e,pf,mf,Ye,{liveSetting:0,settingKey:1,settingLabel:5,min:6,max:7,precision:2,disabled:3})}}function wr(s,e,t){const i=s.slice();return i[3]=e[t],i}function bf(s){let e,t,i=it[s[3]].label+"",a,r,o,l,n;return o=new _f({props:{liveSetting:je,settingKey:s[3],settingLabel:it[s[3]].label,min:it[s[3]].min,max:it[s[3]].max,precision:it[s[3]].precision,disabled:it[s[3]].disabledForBike&&s[1]==2}}),{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),Ne(o.$$.fragment),l=I(),this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);t=w(h,"DIV",{class:!0});var u=L(t);a=te(u,i),u.forEach(g),r=M(h),xe(o.$$.fragment,h),l=M(h),h.forEach(g),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),x(e,"config-group-disabled",it[s[3]].disabledForBike&&s[1]==2)},m(d,h){E(d,e,h),c(e,t),c(t,a),c(e,r),Re(o,e,null),c(e,l),n=!0},p(d,h){(!n||h&1)&&i!==(i=it[d[3]].label+"")&&be(a,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=it[d[3]].label),h&1&&(u.min=it[d[3]].min),h&1&&(u.max=it[d[3]].max),h&1&&(u.precision=it[d[3]].precision),h&3&&(u.disabled=it[d[3]].disabledForBike&&d[1]==2),o.$set(u),(!n||h&3)&&x(e,"config-group-disabled",it[d[3]].disabledForBike&&d[1]==2)},i(d){n||(W(o.$$.fragment,d),n=!0)},o(d){ie(o.$$.fragment,d),n=!1},d(d){d&&g(e),Ue(o)}}}function wf(s){let e,t,i=it[s[3]].label+"",a,r,o,l,n;return o=new gf({props:{liveSetting:je,settingKey:s[3],settingLabel:it[s[3]].label,options:it[s[3]].options,disabled:it[s[3]].disabledForBike&&s[1]==2}}),{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),Ne(o.$$.fragment),l=I(),this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);t=w(h,"DIV",{class:!0});var u=L(t);a=te(u,i),u.forEach(g),r=M(h),xe(o.$$.fragment,h),l=M(h),h.forEach(g),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),x(e,"config-group-disabled",it[s[3]].disabledForBike&&s[1]==2)},m(d,h){E(d,e,h),c(e,t),c(t,a),c(e,r),Re(o,e,null),c(e,l),n=!0},p(d,h){(!n||h&1)&&i!==(i=it[d[3]].label+"")&&be(a,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=it[d[3]].label),h&1&&(u.options=it[d[3]].options),h&3&&(u.disabled=it[d[3]].disabledForBike&&d[1]==2),o.$set(u),(!n||h&3)&&x(e,"config-group-disabled",it[d[3]].disabledForBike&&d[1]==2)},i(d){n||(W(o.$$.fragment,d),n=!0)},o(d){ie(o.$$.fragment,d),n=!1},d(d){d&&g(e),Ue(o)}}}function yr(s){let e,t,i,a;const r=[wf,bf],o=[];function l(n,d){return it[n[3]].type==Li.Enum?0:it[n[3]].type==Li.Range?1:-1}return~(e=l(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&o[e].m(n,d),E(n,i,d),a=!0},p(n,d){let h=e;e=l(n),e===h?~e&&o[e].p(n,d):(t&&(Fe(),ie(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(n,d):(t=o[e]=r[e](n),t.c()),W(t,1),t.m(i.parentNode,i)):t=null)},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),~e&&o[e].d(n)}}}function yf(s){let e,t,i=Oe(s[0]),a=[];for(let o=0;o<i.length;o+=1)a[o]=yr(wr(s,i,o));const r=o=>ie(a[o],1,1,()=>{a[o]=null});return{c(){e=b("div");for(let o=0;o<a.length;o+=1)a[o].c();this.h()},l(o){e=w(o,"DIV",{class:!0});var l=L(e);for(let n=0;n<a.length;n+=1)a[n].l(l);l.forEach(g),this.h()},h(){f(e,"class","config-main svelte-yoqhax")},m(o,l){E(o,e,l);for(let n=0;n<a.length;n+=1)a[n]&&a[n].m(e,null);t=!0},p(o,[l]){if(l&3){i=Oe(o[0]);let n;for(n=0;n<i.length;n+=1){const d=wr(o,i,n);a[n]?(a[n].p(d,l),W(a[n],1)):(a[n]=yr(d),a[n].c(),W(a[n],1),a[n].m(e,null))}for(Fe(),n=i.length;n<a.length;n+=1)r(n);Ge()}},i(o){if(!t){for(let l=0;l<i.length;l+=1)W(a[l]);t=!0}},o(o){a=a.filter(Boolean);for(let l=0;l<a.length;l+=1)ie(a[l]);t=!1},d(o){o&&g(e),bt(a,o)}}}function Sf(s,e,t){let i=[],a=0;return nt(()=>{t(0,i=Object.keys(it));const r=o=>{t(1,a=o)};return je.addListener("type",r),()=>{je.removeListener("type",r)}}),[i,a]}class Df extends Ke{constructor(e){super(),Xe(this,e,Sf,yf,Ye,{})}}function Sr(s){let e,t,i;return{c(){e=b("div"),this.h()},l(a){e=w(a,"DIV",{class:!0}),L(e).forEach(g),this.h()},h(){f(e,"class","conf-mouseover svelte-101otrq")},m(a,r){E(a,e,r),t||(i=[G(e,"mouseenter",s[30]),G(e,"mouseleave",s[31])],t=!0)},p:ve,d(a){a&&g(e),t=!1,ot(i)}}}function Lf(s){let e,t;return e=new Df({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Cf(s){let e,t;return e=new cf({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function kf(s){let e,t,i,a,r="LOCATION",o,l,n,d,h="◂",u,m,p="▸",v,y=Oa[s[2]]+"",_,D,C,A,R="ROAD STYLE",T,N,j,X,O="◂",$,Z,U="▸",q,V=Va[s[3]]+"",z,k,P,B,se,re,le,pe="GENERATE",we,ge,Q=s[6]&&Dr(s),ae=s[19]==!1&&Lr(s);return{c(){e=b("div"),t=b("div"),i=b("div"),a=b("div"),a.textContent=r,o=I(),l=b("div"),n=b("div"),d=b("div"),d.textContent=h,u=I(),m=b("div"),m.textContent=p,v=I(),_=ee(y),D=I(),C=b("div"),A=b("div"),A.textContent=R,T=I(),N=b("div"),j=b("div"),X=b("div"),X.textContent=O,$=I(),Z=b("div"),Z.textContent=U,q=I(),z=ee(V),k=I(),Q&&Q.c(),P=I(),B=b("div"),se=b("div"),ae&&ae.c(),re=I(),le=b("div"),le.textContent=pe,this.h()},l(ce){e=w(ce,"DIV",{class:!0});var Y=L(e);t=w(Y,"DIV",{class:!0});var de=L(t);i=w(de,"DIV",{class:!0});var J=L(i);a=w(J,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-1qs4nti"&&(a.textContent=r),o=M(J),l=w(J,"DIV",{class:!0});var me=L(l);n=w(me,"DIV",{class:!0});var Ee=L(n);d=w(Ee,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(d)!=="svelte-hdk0bx"&&(d.textContent=h),u=M(Ee),m=w(Ee,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(m)!=="svelte-smravs"&&(m.textContent=p),Ee.forEach(g),v=M(me),_=te(me,y),me.forEach(g),J.forEach(g),D=M(de),C=w(de,"DIV",{class:!0});var ze=L(C);A=w(ze,"DIV",{class:!0,"data-svelte-h":!0}),K(A)!=="svelte-19ddluq"&&(A.textContent=R),T=M(ze),N=w(ze,"DIV",{class:!0});var He=L(N);j=w(He,"DIV",{class:!0});var Qe=L(j);X=w(Qe,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(X)!=="svelte-zkw8xm"&&(X.textContent=O),$=M(Qe),Z=w(Qe,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(Z)!=="svelte-1bfzabd"&&(Z.textContent=U),Qe.forEach(g),q=M(He),z=te(He,V),He.forEach(g),ze.forEach(g),k=M(de),Q&&Q.l(de),de.forEach(g),P=M(Y),B=w(Y,"DIV",{class:!0});var $e=L(B);se=w($e,"DIV",{class:!0});var dt=L(se);ae&&ae.l(dt),dt.forEach(g),re=M($e),le=w($e,"DIV",{class:!0,"data-svelte-h":!0}),K(le)!=="svelte-1usevhp"&&(le.textContent=pe),$e.forEach(g),Y.forEach(g),this.h()},h(){f(a,"class","wld-option-label svelte-101otrq"),f(d,"class","wld-option-arrow svelte-101otrq"),oe(d,"text-align","left"),f(m,"class","wld-option-arrow svelte-101otrq"),oe(m,"text-align","right"),f(n,"class","wld-option-arrows svelte-101otrq"),f(l,"class","wld-option-tile svelte-101otrq"),x(l,"wld-option-tile-changed",s[14]),f(i,"class","wld-option svelte-101otrq"),f(A,"class","wld-option-label svelte-101otrq"),f(X,"class","wld-option-arrow svelte-101otrq"),oe(X,"text-align","left"),f(Z,"class","wld-option-arrow svelte-101otrq"),oe(Z,"text-align","right"),f(j,"class","wld-option-arrows svelte-101otrq"),f(N,"class","wld-option-tile svelte-101otrq"),x(N,"wld-option-tile-changed",s[13]),f(C,"class","wld-option svelte-101otrq"),f(t,"class","wld-options svelte-101otrq"),f(se,"class","wld-hash-box svelte-101otrq"),f(le,"class","ui-btn"),x(le,"ui-btn-active",s[11]),f(B,"class","wld-generate svelte-101otrq"),f(e,"class","wld-main svelte-101otrq")},m(ce,Y){E(ce,e,Y),c(e,t),c(t,i),c(i,a),c(i,o),c(i,l),c(l,n),c(n,d),c(n,u),c(n,m),c(l,v),c(l,_),c(t,D),c(t,C),c(C,A),c(C,T),c(C,N),c(N,j),c(j,X),c(j,$),c(j,Z),c(N,q),c(N,z),c(t,k),Q&&Q.m(t,null),c(e,P),c(e,B),c(B,se),ae&&ae.m(se,null),c(B,re),c(B,le),we||(ge=[G(d,"click",s[43]),G(m,"click",s[44]),G(X,"click",s[45]),G(Z,"click",s[46]),G(le,"click",s[28])],we=!0)},p(ce,Y){Y[0]&4&&y!==(y=Oa[ce[2]]+"")&&be(_,y),Y[0]&16384&&x(l,"wld-option-tile-changed",ce[14]),Y[0]&8&&V!==(V=Va[ce[3]]+"")&&be(z,V),Y[0]&8192&&x(N,"wld-option-tile-changed",ce[13]),ce[6]?Q?Q.p(ce,Y):(Q=Dr(ce),Q.c(),Q.m(t,null)):Q&&(Q.d(1),Q=null),ce[19]==!1?ae?ae.p(ce,Y):(ae=Lr(ce),ae.c(),ae.m(se,null)):ae&&(ae.d(1),ae=null),Y[0]&2048&&x(le,"ui-btn-active",ce[11])},i:ve,o:ve,d(ce){ce&&g(e),Q&&Q.d(),ae&&ae.d(),we=!1,ot(ge)}}}function Dr(s){let e,t,i,a,r="randomise",o,l,n,d,h=s[5]?"Invalid seed":"",u,m,p;return{c(){e=b("div"),t=b("div"),i=ee("SEED"),a=b("span"),a.textContent=r,o=I(),l=b("input"),n=I(),d=b("div"),u=ee(h),this.h()},l(v){e=w(v,"DIV",{class:!0});var y=L(e);t=w(y,"DIV",{class:!0});var _=L(t);i=te(_,"SEED"),a=w(_,"SPAN",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-nkzfel"&&(a.textContent=r),_.forEach(g),o=M(y),l=w(y,"INPUT",{type:!0,maxlength:!0,onkeydown:!0,class:!0}),n=M(y),d=w(y,"DIV",{class:!0});var D=L(d);u=te(D,h),D.forEach(g),y.forEach(g),this.h()},h(){f(a,"class","wld-option-label-btn svelte-101otrq"),f(t,"class","wld-option-label svelte-101otrq"),f(l,"type","text"),f(l,"maxlength","16"),f(l,"onkeydown","return /[a-z]|[0-9]/i.test(event.key)"),f(l,"class","wld-option-tile wld-option-seed svelte-101otrq"),l.value=s[4],x(l,"wld-option-tile-changed",s[12]),f(d,"class","seed-warn svelte-101otrq"),f(e,"class","wld-option svelte-101otrq")},m(v,y){E(v,e,y),c(e,t),c(t,i),c(t,a),c(e,o),c(e,l),c(e,n),c(e,d),c(d,u),m||(p=[G(a,"click",s[22]),G(l,"input",s[23]),G(l,"focus",s[26]),G(l,"blur",s[27])],m=!0)},p(v,y){y[0]&16&&l.value!==v[4]&&(l.value=v[4]),y[0]&4096&&x(l,"wld-option-tile-changed",v[12]),y[0]&32&&h!==(h=v[5]?"Invalid seed":"")&&be(u,h)},d(v){v&&g(e),m=!1,ot(p)}}}function Lr(s){let e,t,i,a,r="COPY",o,l,n,d,h=s[10]&&Cr();return{c(){e=ee(`CODE:\r
                        `),t=b("input"),i=I(),a=b("div"),a.textContent=r,o=I(),h&&h.c(),l=De(),this.h()},l(u){e=te(u,`CODE:\r
                        `),t=w(u,"INPUT",{type:!0,disable:!0,maxlength:!0,class:!0,id:!0,key:!0}),i=M(u),a=w(u,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-1fyfy5j"&&(a.textContent=r),o=M(u),h&&h.l(u),l=De(),this.h()},h(){f(t,"type","text"),f(t,"disable",s[19]),f(t,"maxlength","26"),f(t,"class","wld-hash svelte-101otrq"),f(t,"id",s[7]),f(t,"key",s[7]),t.value=s[7],x(t,"wld-hash-invalid",s[8]),x(t,"wld-hash-changed",s[9]&&!s[8]),f(a,"class","wld-hash-copy svelte-101otrq")},m(u,m){E(u,e,m),E(u,t,m),E(u,i,m),E(u,a,m),E(u,o,m),h&&h.m(u,m),E(u,l,m),n||(d=[G(t,"keydown",s[32]),G(t,"input",s[24]),G(t,"focus",s[26]),G(t,"blur",s[27]),G(a,"click",s[25])],n=!0)},p(u,m){m[0]&524288&&f(t,"disable",u[19]),m[0]&128&&f(t,"id",u[7]),m[0]&128&&f(t,"key",u[7]),m[0]&128&&t.value!==u[7]&&(t.value=u[7]),m[0]&256&&x(t,"wld-hash-invalid",u[8]),m[0]&768&&x(t,"wld-hash-changed",u[9]&&!u[8]),u[10]?h||(h=Cr(),h.c(),h.m(l.parentNode,l)):h&&(h.d(1),h=null)},d(u){u&&(g(e),g(t),g(i),g(a),g(o),g(l)),h&&h.d(u),n=!1,ot(d)}}}function Cr(s){let e,t="copied";return{c(){e=b("div"),e.textContent=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1y72z4c"&&(e.textContent=t),this.h()},h(){f(e,"class","wld-hash-copied svelte-101otrq")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function If(s){let e,t,i,a,r,o,l="-",n,d,h="-",u,m,p,v,y,_,D="-",C,A,R="-",T,N,j,X,O,$,Z="-",U,q,V="-",z,k,P,B,se,re,le,pe,we,ge=s[19]==!1&&Sr(s);const Q=[kf,Cf,Lf],ae=[];function ce(Y,de){return Y[1]==0?0:Y[1]==1?1:Y[1]==2?2:-1}return~(se=ce(s))&&(re=ae[se]=Q[se](s)),{c(){ge&&ge.c(),e=I(),t=b("div"),i=b("div"),a=b("div"),r=b("div"),o=b("span"),o.textContent=l,n=ee(" WORLD "),d=b("span"),d.textContent=h,u=I(),m=b("div"),p=I(),v=b("div"),y=b("div"),_=b("span"),_.textContent=D,C=ee(" STYLE "),A=b("span"),A.textContent=R,T=I(),N=b("div"),j=I(),X=b("div"),O=b("div"),$=b("span"),$.textContent=Z,U=ee(" VEHICLE "),q=b("span"),q.textContent=V,z=I(),k=b("div"),P=I(),B=b("div"),re&&re.c(),this.h()},l(Y){ge&&ge.l(Y),e=M(Y),t=w(Y,"DIV",{class:!0});var de=L(t);i=w(de,"DIV",{class:!0});var J=L(i);a=w(J,"DIV",{class:!0});var me=L(a);r=w(me,"DIV",{class:!0,style:!0});var Ee=L(r);o=w(Ee,"SPAN",{class:!0,"data-svelte-h":!0}),K(o)!=="svelte-1rdtb9c"&&(o.textContent=l),n=te(Ee," WORLD "),d=w(Ee,"SPAN",{class:!0,"data-svelte-h":!0}),K(d)!=="svelte-1rdtb9c"&&(d.textContent=h),Ee.forEach(g),u=M(me),m=w(me,"DIV",{class:!0}),L(m).forEach(g),me.forEach(g),p=M(J),v=w(J,"DIV",{class:!0});var ze=L(v);y=w(ze,"DIV",{class:!0,style:!0});var He=L(y);_=w(He,"SPAN",{class:!0,"data-svelte-h":!0}),K(_)!=="svelte-1krg1xv"&&(_.textContent=D),C=te(He," STYLE "),A=w(He,"SPAN",{class:!0,"data-svelte-h":!0}),K(A)!=="svelte-1krg1xv"&&(A.textContent=R),He.forEach(g),T=M(ze),N=w(ze,"DIV",{class:!0}),L(N).forEach(g),ze.forEach(g),j=M(J),X=w(J,"DIV",{class:!0});var Qe=L(X);O=w(Qe,"DIV",{class:!0,style:!0});var $e=L(O);$=w($e,"SPAN",{class:!0,"data-svelte-h":!0}),K($)!=="svelte-1n9h5xc"&&($.textContent=Z),U=te($e," VEHICLE "),q=w($e,"SPAN",{class:!0,"data-svelte-h":!0}),K(q)!=="svelte-1n9h5xc"&&(q.textContent=V),$e.forEach(g),z=M(Qe),k=w(Qe,"DIV",{class:!0}),L(k).forEach(g),Qe.forEach(g),J.forEach(g),P=M(de),B=w(de,"DIV",{class:!0});var dt=L(B);re&&re.l(dt),dt.forEach(g),de.forEach(g),this.h()},h(){f(o,"class","svelte-101otrq"),x(o,"invisible",!s[17]),f(d,"class","svelte-101otrq"),x(d,"invisible",!s[17]),f(r,"class","conf-tab-header-label svelte-101otrq"),oe(r,"opacity",s[18]?"1":"0"),f(m,"class","conf-tab-pip svelte-101otrq"),x(m,"pip-selected",s[17]),f(a,"class","conf-tab-header svelte-101otrq"),x(a,"tab-selected",s[17]),f(_,"class","svelte-101otrq"),x(_,"invisible",!s[16]),f(A,"class","svelte-101otrq"),x(A,"invisible",!s[16]),f(y,"class","conf-tab-header-label svelte-101otrq"),oe(y,"opacity",s[18]?"1":"0"),f(N,"class","conf-tab-pip svelte-101otrq"),x(N,"pip-selected",s[16]),f(v,"class","conf-tab-header svelte-101otrq"),x(v,"tab-selected",s[16]),f($,"class","svelte-101otrq"),x($,"invisible",!s[15]),f(q,"class","svelte-101otrq"),x(q,"invisible",!s[15]),f(O,"class","conf-tab-header-label svelte-101otrq"),oe(O,"opacity",s[18]?"1":"0"),f(k,"class","conf-tab-pip svelte-101otrq"),x(k,"pip-selected",s[15]),f(X,"class","conf-tab-header svelte-101otrq"),x(X,"tab-selected",s[15]),f(i,"class","conf-header svelte-101otrq"),x(i,"conf-header-visible",s[0]),f(B,"class","conf-body svelte-101otrq"),x(B,"conf-body-open",s[0]),f(t,"class","conf-main svelte-101otrq"),x(t,"conf-main-active",s[0])},m(Y,de){ge&&ge.m(Y,de),E(Y,e,de),E(Y,t,de),c(t,i),c(i,a),c(a,r),c(r,o),c(r,n),c(r,d),c(a,u),c(a,m),c(i,p),c(i,v),c(v,y),c(y,_),c(y,C),c(y,A),c(v,T),c(v,N),c(i,j),c(i,X),c(X,O),c(O,$),c(O,U),c(O,q),c(X,z),c(X,k),c(t,P),c(t,B),~se&&ae[se].m(B,null),le=!0,pe||(we=[G(a,"mousedown",s[40]),G(v,"mousedown",s[41]),G(X,"mousedown",s[42]),G(t,"mouseenter",s[30]),G(t,"mouseleave",s[31])],pe=!0)},p(Y,de){Y[19]==!1?ge?ge.p(Y,de):(ge=Sr(Y),ge.c(),ge.m(e.parentNode,e)):ge&&(ge.d(1),ge=null),(!le||de[0]&131072)&&x(o,"invisible",!Y[17]),(!le||de[0]&131072)&&x(d,"invisible",!Y[17]),(!le||de[0]&262144)&&oe(r,"opacity",Y[18]?"1":"0"),(!le||de[0]&131072)&&x(m,"pip-selected",Y[17]),(!le||de[0]&131072)&&x(a,"tab-selected",Y[17]),(!le||de[0]&65536)&&x(_,"invisible",!Y[16]),(!le||de[0]&65536)&&x(A,"invisible",!Y[16]),(!le||de[0]&262144)&&oe(y,"opacity",Y[18]?"1":"0"),(!le||de[0]&65536)&&x(N,"pip-selected",Y[16]),(!le||de[0]&65536)&&x(v,"tab-selected",Y[16]),(!le||de[0]&32768)&&x($,"invisible",!Y[15]),(!le||de[0]&32768)&&x(q,"invisible",!Y[15]),(!le||de[0]&262144)&&oe(O,"opacity",Y[18]?"1":"0"),(!le||de[0]&32768)&&x(k,"pip-selected",Y[15]),(!le||de[0]&32768)&&x(X,"tab-selected",Y[15]),(!le||de[0]&1)&&x(i,"conf-header-visible",Y[0]);let J=se;se=ce(Y),se===J?~se&&ae[se].p(Y,de):(re&&(Fe(),ie(ae[J],1,1,()=>{ae[J]=null}),Ge()),~se?(re=ae[se],re?re.p(Y,de):(re=ae[se]=Q[se](Y),re.c()),W(re,1),re.m(B,null)):re=null),(!le||de[0]&1)&&x(B,"conf-body-open",Y[0]),(!le||de[0]&1)&&x(t,"conf-main-active",Y[0])},i(Y){le||(W(re),le=!0)},o(Y){ie(re),le=!1},d(Y){Y&&(g(e),g(t)),ge&&ge.d(Y),~se&&ae[se].d(),pe=!1,ot(we)}}}function Mf(s,e,t){let i,a,r,o,l,n,d,h,u;ke(s,ti,ye=>t(19,u=ye));let{showConfig:m}=e,{openConfig:p}=e,{closeConfig:v}=e,y=!0,_=!1,D=Ks.value,C=0,A=Ve.scene;function R(ye){js(La)||(A+ye>1?t(2,A=-1):A+ye<0&&t(2,A=2)),t(2,A=Ve._sanitise("scene",A+ye)),z()}let T=Ve.roadStyle;function N(ye){t(3,T=Ve._sanitise("roadStyle",T+ye)),z()}let j=Ve.seed,X=j,O=!1,$=!1,Z=Ve.startNode,U=Ve.startNode==0?-1:Ve.startNode,q=!1;function V(){t(4,j=Sd()),X=j,t(5,O=!1),z()}function z(){var ye,st,Tt,St;(st=(ye=Ds.history[A])==null?void 0:ye[T])!=null&&st[j]?(t(38,Z=(St=(Tt=Ds.history[A])==null?void 0:Tt[T])==null?void 0:St[j].startNode),U=Z):(t(38,Z=0),U=-1),t(7,B=qs(A,T,j,U)),t(8,re=!1),t(9,le=!1),t(10,we=!1)}function k(ye){P(ye.target.value)}function P(ye){let st=Ve._sanitise("seed",ye);if(!js(La)&&st.toLowerCase()=="unlockdriftmas"){La.set(!0),console.log("Enabling driftmas scene and vehicle");return}if(!Ve._validate("seed",st)){t(5,O=!0),t(4,j=X),z();return}t(5,O=!1),t(4,j=st),X=j,z()}let B=qs(A,T,j,Me.vehicleIndex),se="",re=!1,le=!1,pe=!1,we=!1;function ge(ye){let st=Cd(ye);if(!st){t(8,re=!0);return}t(2,A=st.scene),t(3,T=st.roadStyle),t(4,j=st.seed),t(38,Z=st.startNode)}function Q(ye){let st=Dd(ye.target.value);t(8,re=!st),!re&&(ge(ye.target.value),se=ye.target.value,t(9,le=se!==B))}function ae(ye){B&&(navigator.clipboard.writeText(B),t(10,we=!0))}function ce(){Le.lockKeys("config")}function Y(){Le.unlockKeys("config")}function de(){O||q||(v(),Ld(),Ve.setMany({...Ve._value,scene:A,seed:j,startNode:Z,roadStyle:T}),_e.unlockMouse(!0))}function J(ye){if(lt.set("hasSeenConfig",!0),ye==C&&m){v();return}lt.set("hasSeenConfig",!0),t(35,y=!1),p(),t(1,C=ye)}nt(()=>{Ve.addListener("any",ye=>{t(4,j=Ve.seed),t(11,h=!1),t(5,O=!1)}),_i.addListener(ye=>{q=ye<1}),ne.addListener("touchscreen",ye=>{t(6,$=!ye)}),Ks.addListener(ye=>{t(37,D=ye)}),setTimeout(()=>{lt.hasSeenConfig&&t(35,y=!1)},1e4)});const me=()=>{t(36,_=!0),_e.lockMouse()},Ee=()=>{t(36,_=!1),_e.unlockMouse(!1)},ze=ye=>{(ye.code=="Enter"||ye.code=="NumpadEnter")&&de()},He=()=>{J(0)},Qe=()=>{J(1)},$e=()=>{J(2)},dt=()=>{R(-1)},et=()=>{R(1)},di=()=>{N(-1)},Vt=()=>{N(1)};return s.$$set=ye=>{"showConfig"in ye&&t(0,m=ye.showConfig),"openConfig"in ye&&t(33,p=ye.openConfig),"closeConfig"in ye&&t(34,v=ye.closeConfig)},s.$$.update=()=>{s.$$.dirty[0]&1&&(m||Y()),s.$$.dirty[0]&1|s.$$.dirty[1]&112&&t(18,i=y||_||m||D),s.$$.dirty[0]&3&&t(17,a=C==0&&m),s.$$.dirty[0]&3&&t(16,r=C==1&&m),s.$$.dirty[0]&3&&t(15,o=C==2&&m),s.$$.dirty[0]&1&&m==!1&&(t(4,j=Ve.seed),t(2,A=Ve.scene),t(3,T=Ve.roadStyle),t(5,O=!1)),s.$$.dirty[0]&4&&t(14,l=A!=Ve.scene),s.$$.dirty[0]&8&&t(13,n=T!=Ve.roadStyle),s.$$.dirty[0]&48&&t(12,d=j!=Ve.seed&&!O),s.$$.dirty[0]&60|s.$$.dirty[1]&128&&t(11,h=A!=Ve.scene||j!=Ve.seed&&!O||T!=Ve.roadStyle||Z!==Ve.startNode),s.$$.dirty[0]&29|s.$$.dirty[1]&256&&m&&(pe&&(t(7,B=qs(A,T,j,Me.vehicleIndex)),t(8,re=!1),t(9,le=!1)),t(39,pe=!1)),s.$$.dirty[0]&1&&(m||t(39,pe=!0))},[m,C,A,T,j,O,$,B,re,le,we,h,d,n,l,o,r,a,i,u,R,N,V,k,Q,ae,ce,Y,de,J,me,Ee,ze,p,v,y,_,D,Z,pe,He,Qe,$e,dt,et,di,Vt]}class Ef extends Ke{constructor(e){super(),Xe(this,e,Mf,If,Ye,{showConfig:0,openConfig:33,closeConfig:34},null,[-1,-1])}}function At(s,{delay:e=0,duration:t=400,easing:i=Rn}={}){const a=+getComputedStyle(s).opacity;return{delay:e,duration:t,easing:i,css:r=>`opacity: ${r*a}`}}function Af(s){let e,t,i,a,r,o,l,n="",d,h;return{c(){e=b("div"),t=b("div"),i=ee(s[2]),a=I(),r=b("div"),o=b("div"),l=b("div"),l.innerHTML=n,this.h()},l(u){e=w(u,"DIV",{class:!0});var m=L(e);t=w(m,"DIV",{class:!0,title:!0});var p=L(t);i=te(p,s[2]),p.forEach(g),a=M(m),r=w(m,"DIV",{class:!0});var v=L(r);o=w(v,"DIV",{class:!0});var y=L(o);l=w(y,"DIV",{class:!0,"data-svelte-h":!0}),K(l)!=="svelte-1h4l4io"&&(l.innerHTML=n),y.forEach(g),v.forEach(g),m.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),x(t,"setting-help",!!s[3]),f(l,"class","bool-fill svelte-1ik2n8h"),x(l,"bool-filled",s[5]),f(o,"class","bool-box svelte-1ik2n8h"),f(r,"class","setting-element"),f(e,"class","setting-row"),x(e,"setting-disabled",s[4])},m(u,m){E(u,e,m),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,l),d||(h=G(o,"click",s[6]),d=!0)},p(u,[m]){m&4&&be(i,u[2]),m&8&&f(t,"title",u[3]),m&8&&x(t,"setting-help",!!u[3]),m&32&&x(l,"bool-filled",u[5]),m&16&&x(e,"setting-disabled",u[4])},i:ve,o:ve,d(u){u&&g(e),d=!1,h()}}}function Tf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{settingDesc:o=""}=e,{disabled:l=!1}=e,n=i[a];const d=u=>{t(5,n=u)};nt(()=>(i.addListener(a,d),()=>{i.removeListener(a,d)}));const h=()=>i.set(a,!n);return s.$$set=u=>{"liveSetting"in u&&t(0,i=u.liveSetting),"settingKey"in u&&t(1,a=u.settingKey),"settingLabel"in u&&t(2,r=u.settingLabel),"settingDesc"in u&&t(3,o=u.settingDesc),"disabled"in u&&t(4,l=u.disabled)},[i,a,r,o,l,n,h]}class An extends Ke{constructor(e){super(),Xe(this,e,Tf,Af,Ye,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4})}}function Pf(s){let e,t,i,a,r,o,l,n,d,h,u,m,p,v=s[6][s[7]]+"",y,_,D;return{c(){e=b("div"),t=b("div"),i=ee(s[2]),a=I(),r=b("div"),o=b("div"),l=b("div"),n=b("div"),d=ee("◂"),h=I(),u=b("div"),m=ee("▸"),p=I(),y=ee(v),this.h()},l(C){e=w(C,"DIV",{class:!0});var A=L(e);t=w(A,"DIV",{class:!0,title:!0});var R=L(t);i=te(R,s[2]),R.forEach(g),a=M(A),r=w(A,"DIV",{class:!0});var T=L(r);o=w(T,"DIV",{class:!0});var N=L(o);l=w(N,"DIV",{class:!0});var j=L(l);n=w(j,"DIV",{class:!0,style:!0});var X=L(n);d=te(X,"◂"),X.forEach(g),h=M(j),u=w(j,"DIV",{class:!0,style:!0});var O=L(u);m=te(O,"▸"),O.forEach(g),j.forEach(g),p=M(N),y=te(N,v),N.forEach(g),T.forEach(g),A.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),x(t,"setting-help",!!s[3]),f(n,"class","enum-arrow svelte-71g5t7"),oe(n,"text-align","left"),oe(n,"opacity",!s[5]&&s[7]==0?"0":"1"),f(u,"class","enum-arrow svelte-71g5t7"),oe(u,"text-align","right"),oe(u,"opacity",!s[5]&&s[7]==s[6].length-1?"0":"1"),f(l,"class","enum-arrows svelte-71g5t7"),f(o,"class","enum-container svelte-71g5t7"),f(r,"class","setting-element"),f(e,"class","setting-row"),x(e,"setting-disabled",s[4])},m(C,A){E(C,e,A),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,l),c(l,n),c(n,d),c(l,h),c(l,u),c(u,m),c(o,p),c(o,y),_||(D=[G(n,"click",s[8]),G(u,"click",s[9])],_=!0)},p(C,[A]){A&4&&be(i,C[2]),A&8&&f(t,"title",C[3]),A&8&&x(t,"setting-help",!!C[3]),A&160&&oe(n,"opacity",!C[5]&&C[7]==0?"0":"1"),A&224&&oe(u,"opacity",!C[5]&&C[7]==C[6].length-1?"0":"1"),A&192&&v!==(v=C[6][C[7]]+"")&&be(y,v),A&16&&x(e,"setting-disabled",C[4])},i:ve,o:ve,d(C){C&&g(e),_=!1,ot(D)}}}function Nf(s,e,t){let{liveSetting:i}=e,{settingKey:a}=e,{settingLabel:r}=e,{settingDesc:o=""}=e,{disabled:l=!1}=e,{wraparound:n=!0}=e,{labels:d}=e,h=i[a];const u=v=>{t(7,h=v)};nt(()=>(i.addListener(a,u),()=>{i.removeListener(a,u)}));const m=()=>{n?i.set(a,h-1<0?d.length-1:h-1):h>0&&i.set(a,h-1)},p=()=>{n?i.set(a,(h+1)%d.length):h<d.length-1&&i.set(a,h+1)};return s.$$set=v=>{"liveSetting"in v&&t(0,i=v.liveSetting),"settingKey"in v&&t(1,a=v.settingKey),"settingLabel"in v&&t(2,r=v.settingLabel),"settingDesc"in v&&t(3,o=v.settingDesc),"disabled"in v&&t(4,l=v.disabled),"wraparound"in v&&t(5,n=v.wraparound),"labels"in v&&t(6,d=v.labels)},[i,a,r,o,l,n,d,h,m,p]}class Tn extends Ke{constructor(e){super(),Xe(this,e,Nf,Pf,Ye,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4,wraparound:5,labels:6})}}function xf(s){let e,t,i,a,r,o,l,n,d,h,u,m,p,v,y,_;return{c(){e=b("div"),t=b("div"),i=ee(s[0]),a=I(),r=b("div"),o=b("div"),l=b("input"),n=I(),d=b("div"),h=b("div"),u=I(),m=b("div"),p=I(),v=b("div"),this.h()},l(D){e=w(D,"DIV",{class:!0});var C=L(e);t=w(C,"DIV",{class:!0,title:!0});var A=L(t);i=te(A,s[0]),A.forEach(g),a=M(C),r=w(C,"DIV",{class:!0});var R=L(r);o=w(R,"DIV",{class:!0});var T=L(o);l=w(T,"INPUT",{class:!0,type:!0}),n=M(T),d=w(T,"DIV",{class:!0});var N=L(d);h=w(N,"DIV",{class:!0,style:!0}),L(h).forEach(g),u=M(N),m=w(N,"DIV",{class:!0}),L(m).forEach(g),p=M(N),v=w(N,"DIV",{class:!0,style:!0}),L(v).forEach(g),N.forEach(g),T.forEach(g),R.forEach(g),C.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[1]),x(t,"setting-help",!!s[1]),l.disabled=s[6],f(l,"class","slider-val svelte-9omzwl"),f(l,"type","number"),f(h,"class","slider-left svelte-9omzwl"),oe(h,"flex-basis",s[5]+"%"),oe(h,"margin-right",s[5]==0?"0":"4px"),x(h,"touch-track",s[6]),f(m,"class","slider-handle svelte-9omzwl"),x(m,"touch-track",s[6]),f(v,"class","slider-right svelte-9omzwl"),oe(v,"flex-basis",100-s[5]+"%"),oe(v,"margin-left",s[5]==100?"0":"4px"),x(v,"touch-track",s[6]),f(d,"class","slider-track svelte-9omzwl"),x(d,"touch-track",s[6]),f(o,"class","slider-cont svelte-9omzwl"),f(r,"class","setting-element"),f(e,"class","setting-row"),x(e,"setting-disabled",s[2])},m(D,C){E(D,e,C),c(e,t),c(t,i),c(e,a),c(e,r),c(r,o),c(o,l),Ys(l,s[3]),c(o,n),c(o,d),c(d,h),c(d,u),c(d,m),c(d,p),c(d,v),s[17](d),y||(_=[G(l,"input",s[16]),G(l,"change",s[10]),G(d,"mousedown",s[7]),G(d,"touchstart",s[8]),G(d,"touchmove",s[9])],y=!0)},p(D,[C]){C&1&&be(i,D[0]),C&2&&f(t,"title",D[1]),C&2&&x(t,"setting-help",!!D[1]),C&64&&(l.disabled=D[6]),C&8&&Wl(l.value)!==D[3]&&Ys(l,D[3]),C&32&&oe(h,"flex-basis",D[5]+"%"),C&32&&oe(h,"margin-right",D[5]==0?"0":"4px"),C&64&&x(h,"touch-track",D[6]),C&64&&x(m,"touch-track",D[6]),C&32&&oe(v,"flex-basis",100-D[5]+"%"),C&32&&oe(v,"margin-left",D[5]==100?"0":"4px"),C&64&&x(v,"touch-track",D[6]),C&64&&x(d,"touch-track",D[6]),C&4&&x(e,"setting-disabled",D[2])},i:ve,o:ve,d(D){D&&g(e),s[17](null),y=!1,ot(_)}}}function Rf(s,e,t){let i,a;ke(s,ti,P=>t(6,a=P));let{liveSetting:r}=e,{settingKey:o}=e,{settingLabel:l}=e,{settingDesc:n=""}=e,{disabled:d=!1}=e,{min:h=0}=e,{max:u=100}=e,{precision:m=1}=e,p=u-h,v=r[o];v.toFixed&&(v=v.toFixed(m));let y,_,D,C,A;const R=P=>{t(3,v=P)};let T=!1;const N=P=>{T=P};nt(()=>{r.addListener(o,R),window.addEventListener("touchend",U);let P=ti.subscribe(N);return()=>{r.removeListener(o,R),window.removeEventListener("mousemove",X),window.removeEventListener("touchmove",X),window.removeEventListener("touchend",U),P()}});let j;const X=P=>{let B;!T||window.innerWidth>window.innerHeight?B=Math.max(Math.min(1,(P.clientX-_)/D),0):B=Math.max(Math.min(1,(P.clientY-C)/A),0),B=B*p+h,B=Math.round(B*10**m)/10**m,r.set(o,B)},O=P=>{window.removeEventListener("mousemove",X)},$=P=>{j=y.getBoundingClientRect(),_=j.left,D=j.width-10,C=j.top,A=j.height-10,X(P),window.addEventListener("mousemove",X),window.addEventListener("mouseup",O,{once:!0})},Z=P=>{window.addEventListener("touchmove",q,{passive:!1}),window.addEventListener("touchend",U),j=y.getBoundingClientRect(),_=j.left,D=j.width-10,C=j.top,A=j.height-10,q(P)},U=P=>{window.removeEventListener("touchmove",q),window.removeEventListener("touchend",U)},q=P=>{P.changedTouches.length&&(P.clientX=P.changedTouches[0].clientX,P.clientY=P.changedTouches[0].clientY,P.preventDefault(),P.stopPropagation(),X(P))},V=P=>{let B=P.target.value;B=Math.round(B*10**m)/10**m,B=Math.min(Math.max(h,B),u),B=""+B,B=parseFloat(B.replace(",",".")),r._validate(o,B)?r.set(o,B):P.target.value=Math.min(Math.max(h,v),u)};function z(){v=Wl(this.value),t(3,v)}function k(P){yt[P?"unshift":"push"](()=>{y=P,t(4,y)})}return s.$$set=P=>{"liveSetting"in P&&t(11,r=P.liveSetting),"settingKey"in P&&t(12,o=P.settingKey),"settingLabel"in P&&t(0,l=P.settingLabel),"settingDesc"in P&&t(1,n=P.settingDesc),"disabled"in P&&t(2,d=P.disabled),"min"in P&&t(13,h=P.min),"max"in P&&t(14,u=P.max),"precision"in P&&t(15,m=P.precision)},s.$$.update=()=>{s.$$.dirty&24584&&t(5,i=Math.max(Math.min(100,(v-h)/(u-h)*100),0))},[l,n,d,v,y,i,a,$,Z,q,V,r,o,h,u,m,z,k]}class Pn extends Ke{constructor(e){super(),Xe(this,e,Rf,xf,Ye,{liveSetting:11,settingKey:12,settingLabel:0,settingDesc:1,disabled:2,min:13,max:14,precision:15})}}function kr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Ir(s,e,t){const i=s.slice();return i[7]=e[t][0],i[8]=e[t][1],i}function Mr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Uf(s){let e,t,i=Oe(Object.entries(s[1])),a=[];for(let o=0;o<i.length;o+=1)a[o]=Ar(kr(s,i,o));const r=o=>ie(a[o],1,1,()=>{a[o]=null});return{c(){for(let o=0;o<a.length;o+=1)a[o].c();e=De()},l(o){for(let l=0;l<a.length;l+=1)a[l].l(o);e=De()},m(o,l){for(let n=0;n<a.length;n+=1)a[n]&&a[n].m(o,l);E(o,e,l),t=!0},p(o,l){if(l&23){i=Oe(Object.entries(o[1]));let n;for(n=0;n<i.length;n+=1){const d=kr(o,i,n);a[n]?(a[n].p(d,l),W(a[n],1)):(a[n]=Ar(d),a[n].c(),W(a[n],1),a[n].m(e.parentNode,e))}for(Fe(),n=i.length;n<a.length;n+=1)r(n);Ge()}},i(o){if(!t){for(let l=0;l<i.length;l+=1)W(a[l]);t=!0}},o(o){a=a.filter(Boolean);for(let l=0;l<a.length;l+=1)ie(a[l]);t=!1},d(o){o&&g(e),bt(a,o)}}}function Of(s){let e,t,i=Oe(Object.entries(s[1])),a=[];for(let o=0;o<i.length;o+=1)a[o]=xr(Ir(s,i,o));const r=o=>ie(a[o],1,1,()=>{a[o]=null});return{c(){for(let o=0;o<a.length;o+=1)a[o].c();e=De()},l(o){for(let l=0;l<a.length;l+=1)a[l].l(o);e=De()},m(o,l){for(let n=0;n<a.length;n+=1)a[n]&&a[n].m(o,l);E(o,e,l),t=!0},p(o,l){if(l&63){i=Oe(Object.entries(o[1]));let n;for(n=0;n<i.length;n+=1){const d=Ir(o,i,n);a[n]?(a[n].p(d,l),W(a[n],1)):(a[n]=xr(d),a[n].c(),W(a[n],1),a[n].m(e.parentNode,e))}for(Fe(),n=i.length;n<a.length;n+=1)r(n);Ge()}},i(o){if(!t){for(let l=0;l<i.length;l+=1)W(a[l]);t=!0}},o(o){a=a.filter(Boolean);for(let l=0;l<a.length;l+=1)ie(a[l]);t=!1},d(o){o&&g(e),bt(a,o)}}}function Er(s){let e,t,i,a;const r=[zf,Hf,Vf],o=[];function l(n,d){return n[12].type==Li.Boolean?0:n[12].type==Li.Enum?1:n[12].type==Li.Range?2:-1}return~(e=l(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&o[e].m(n,d),E(n,i,d),a=!0},p(n,d){let h=e;e=l(n),e===h?~e&&o[e].p(n,d):(t&&(Fe(),ie(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(n,d):(t=o[e]=r[e](n),t.c()),W(t,1),t.m(i.parentNode,i)):t=null)},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),~e&&o[e].d(n)}}}function Vf(s){let e,t;return e=new Pn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.min=i[12].min),a&2&&(r.max=i[12].max),a&2&&(r.precision=i[12].precision),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Hf(s){let e,t;return e=new Tn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.labels=i[12].labels),a&2&&(r.wraparound=i[12].wraparound),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function zf(s){let e,t;return e=new An({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Ar(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&Er(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),E(a,e,r),t=!0},p(a,r){!a[4]||!a[12].hideForTouchscreen?i?(i.p(a,r),r&18&&W(i,1)):(i=Er(a),i.c(),W(i,1),i.m(e.parentNode,e)):i&&(Fe(),ie(i,1,1,()=>{i=null}),Ge())},i(a){t||(W(i),t=!0)},o(a){ie(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function Tr(s){let e,t=s[7]+"",i,a,r,o="reset",l,n,d,h,u;function m(){return s[6](s[7])}let p=Oe(Object.entries(s[8])),v=[];for(let _=0;_<p.length;_+=1)v[_]=Nr(Mr(s,p,_));const y=_=>ie(v[_],1,1,()=>{v[_]=null});return{c(){e=b("div"),i=ee(t),a=I(),r=b("div"),r.textContent=o,l=I();for(let _=0;_<v.length;_+=1)v[_].c();n=De(),this.h()},l(_){e=w(_,"DIV",{class:!0});var D=L(e);i=te(D,t),a=M(D),r=w(D,"DIV",{class:!0,"data-svelte-h":!0}),K(r)!=="svelte-1buwq7v"&&(r.textContent=o),D.forEach(g),l=M(_);for(let C=0;C<v.length;C+=1)v[C].l(_);n=De(),this.h()},h(){f(r,"class","setting-section-header-reset"),f(e,"class","setting-section-header")},m(_,D){E(_,e,D),c(e,i),c(e,a),c(e,r),E(_,l,D);for(let C=0;C<v.length;C+=1)v[C]&&v[C].m(_,D);E(_,n,D),d=!0,h||(u=G(r,"click",m),h=!0)},p(_,D){if(s=_,(!d||D&2)&&t!==(t=s[7]+"")&&be(i,t),D&31){p=Oe(Object.entries(s[8]));let C;for(C=0;C<p.length;C+=1){const A=Mr(s,p,C);v[C]?(v[C].p(A,D),W(v[C],1)):(v[C]=Nr(A),v[C].c(),W(v[C],1),v[C].m(n.parentNode,n))}for(Fe(),C=p.length;C<v.length;C+=1)y(C);Ge()}},i(_){if(!d){for(let D=0;D<p.length;D+=1)W(v[D]);d=!0}},o(_){v=v.filter(Boolean);for(let D=0;D<v.length;D+=1)ie(v[D]);d=!1},d(_){_&&(g(e),g(l),g(n)),bt(v,_),h=!1,u()}}}function Pr(s){let e,t,i,a;const r=[Bf,Gf,Ff],o=[];function l(n,d){return n[12].type==Li.Boolean?0:n[12].type==Li.Enum?1:n[12].type==Li.Range?2:-1}return~(e=l(s))&&(t=o[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&o[e].m(n,d),E(n,i,d),a=!0},p(n,d){let h=e;e=l(n),e===h?~e&&o[e].p(n,d):(t&&(Fe(),ie(o[h],1,1,()=>{o[h]=null}),Ge()),~e?(t=o[e],t?t.p(n,d):(t=o[e]=r[e](n),t.c()),W(t,1),t.m(i.parentNode,i)):t=null)},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),~e&&o[e].d(n)}}}function Ff(s){let e,t;return e=new Pn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.min=i[12].min),a&2&&(r.max=i[12].max),a&2&&(r.precision=i[12].precision),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Gf(s){let e,t;return e=new Tn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&2&&(r.labels=i[12].labels),a&2&&(r.wraparound=i[12].wraparound),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Bf(s){let e,t;return e=new An({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&1&&(r.liveSetting=i[0]),a&2&&(r.settingKey=i[11]),a&2&&(r.settingLabel=i[12].readable),a&2&&(r.settingDesc=i[12].desc),a&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Nr(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&Pr(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),E(a,e,r),t=!0},p(a,r){!a[4]||!a[12].hideForTouchscreen?i?(i.p(a,r),r&18&&W(i,1)):(i=Pr(a),i.c(),W(i,1),i.m(e.parentNode,e)):i&&(Fe(),ie(i,1,1,()=>{i=null}),Ge())},i(a){t||(W(i),t=!0)},o(a){ie(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function xr(s){let e,t,i=(!s[4]||!s[8].hideForTouchscreen)&&Tr(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),E(a,e,r),t=!0},p(a,r){!a[4]||!a[8].hideForTouchscreen?i?(i.p(a,r),r&18&&W(i,1)):(i=Tr(a),i.c(),W(i,1),i.m(e.parentNode,e)):i&&(Fe(),ie(i,1,1,()=>{i=null}),Ge())},i(a){t||(W(i),t=!0)},o(a){ie(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function qf(s){let e,t,i,a;const r=[Of,Uf],o=[];function l(n,d){return n[1].oneSection?1:0}return t=l(s),i=o[t]=r[t](s),{c(){e=b("div"),i.c(),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);i.l(d),d.forEach(g),this.h()},h(){f(e,"class","settings-list")},m(n,d){E(n,e,d),o[t].m(e,null),a=!0},p(n,[d]){let h=t;t=l(n),t===h?o[t].p(n,d):(Fe(),ie(o[h],1,1,()=>{o[h]=null}),Ge(),i=o[t],i?i.p(n,d):(i=o[t]=r[t](n),i.c()),W(i,1),i.m(e,null))},i(n){a||(W(i),a=!0)},o(n){ie(i),a=!1},d(n){n&&g(e),o[t].d()}}}function Wf(s,e,t){let i;ke(s,ti,h=>t(4,i=h));let{liveSetting:a}=e,{settingsMeta:r}=e,o=[],l=[];nt(()=>{let h=[],u=[];for(let m in r)for(let p in r[m]){if(r[m][p].overrides){let v=y=>{t(2,o=y?r[m][p].overrides:[])};h.push([p,v]),a.addListener(p,v)}if(r[m][p].enables){let v=y=>{t(3,l=y?[]:r[m][p].enables)};u.push([p,v]),a.addListener(p,v)}}return()=>{for(let m of h)a.removeListener(m[0],m[1]);h.length=0;for(let m of u)a.removeListener(m[0],m[1]);u.length=0}});function n(h){if(!(h in r)){console.warn("Cannot reset unknown section to default: "+h);return}for(let u in r[h])u!="hideForTouchscreen"&&a.set(u)}const d=h=>n(h);return s.$$set=h=>{"liveSetting"in h&&t(0,a=h.liveSetting),"settingsMeta"in h&&t(1,r=h.settingsMeta)},[a,r,o,l,i,n,d]}class is extends Ke{constructor(e){super(),Xe(this,e,Wf,qf,Ye,{liveSetting:0,settingsMeta:1})}}function Rr(s){let e,t,i,a,r,o;return{c(){e=b("div"),t=b("div"),i=I(),a=b("div"),this.h()},l(l){e=w(l,"DIV",{class:!0});var n=L(e);t=w(n,"DIV",{class:!0,style:!0}),L(t).forEach(g),i=M(n),a=w(n,"DIV",{class:!0}),L(a).forEach(g),n.forEach(g),this.h()},h(){f(t,"class","audio-slider-handle svelte-1hs4ew6"),oe(t,"right",(100-s[4]*100)*.8+"%"),f(a,"class","audio-slider-track svelte-1hs4ew6"),f(e,"class","audio-slider svelte-1hs4ew6")},m(l,n){E(l,e,n),c(e,t),c(e,i),c(e,a),s[10](e),r||(o=[G(e,"mousedown",s[8]),G(e,"touchstart",s[8]),G(e,"touchmove",s[9])],r=!0)},p(l,n){n&16&&oe(t,"right",(100-l[4]*100)*.8+"%")},d(l){l&&g(e),s[10](null),r=!1,ot(o)}}}function jf(s){let e,t,i,a,r,o,l=s[1]&&Rr(s);return{c(){e=b("div"),t=b("img"),a=I(),l&&l.c(),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);t=w(d,"IMG",{class:!0,src:!0}),a=M(d),l&&l.l(d),d.forEach(g),this.h()},h(){f(t,"class","ui-settings-bar-icon"),Rt(t.src,i="/img/ico_volume_"+(s[3]?"off":"on")+".svg")||f(t,"src",i),f(e,"class","audio-control svelte-1hs4ew6")},m(n,d){E(n,e,d),c(e,t),c(e,a),l&&l.m(e,null),r||(o=[G(t,"click",s[7]),G(e,"mouseenter",s[11]),G(e,"mouseleave",s[12])],r=!0)},p(n,[d]){d&8&&!Rt(t.src,i="/img/ico_volume_"+(n[3]?"off":"on")+".svg")&&f(t,"src",i),n[1]?l?l.p(n,d):(l=Rr(n),l.c(),l.m(e,null)):l&&(l.d(1),l=null)},i:ve,o:ve,d(n){n&&g(e),l&&l.d(),r=!1,ot(o)}}}function Yf(s,e,t){let i=!1,a=!1,r=!1,o=.5,l=.5,n=!1,d,h,u=!1;const m=N=>{u=N};let{onHasFocus:p=()=>{}}=e;nt(()=>{_s.addListener("master",j=>{t(3,r=j==0),t(4,l=j)}),_e.addListener(ui.Mute,v);let N=ti.subscribe(m);return()=>{_e.removeListener(ui.Mute,v),N()}});const v=()=>{r?_s.set("master",o):(o=l,_s.set("master",0))},y=N=>{h=d.getBoundingClientRect(),t(5,n=!0),_(N),window.addEventListener("mousemove",C),window.addEventListener("mouseup",D,{once:!0})},_=N=>{var j;(j=N.changedTouches)!=null&&j.length&&(N.clientX=N.changedTouches[0].clientX,N.clientY=N.changedTouches[0].clientY),N.preventDefault(),N.stopPropagation(),C(N)},D=N=>{t(5,n=!1),a||t(1,i=!1),p(i),window.removeEventListener("mousemove",C)},C=N=>{let j;!u||window.innerWidth>window.innerHeight?j=(N.clientX-h.left-h.width*.2)/(h.width*.8):j=(N.clientY-h.top-h.height*.2)/(h.height*.8),_s.set("master",j)};function A(N){yt[N?"unshift":"push"](()=>{d=N,t(6,d)})}const R=()=>{p(!0),t(2,a=!0),t(1,i=!0)},T=()=>{t(2,a=!1),t(1,i=n),p(i)};return s.$$set=N=>{"onHasFocus"in N&&t(0,p=N.onHasFocus)},[p,i,a,r,l,n,d,v,y,_,A,R,T]}class Kf extends Ke{constructor(e){super(),Xe(this,e,Yf,jf,Ye,{onHasFocus:0})}}const vs={Forward:"Forwards",Backward:"Backwards",Left:"Left",Right:"Right",Boost:"Boost",Handbrake:"Handbrake",ToggleHandbrake:"Toggle handbrake",Autodrive:"Toggle autodrive",AutodriveMode:"Toggle autodrive mode",Reset:"Reset",Headlights:"Toggle headlights",StickySteer:"Locked steering",NextScene:"Next scene",PrevScene:"Prev scene",CameraMode:"Change camera",Mute:"Mute",Pause:"Pause",ToggleUI:"Toggle UI",ToggleCinecam:"Toggle cinecam",ToggleDebug:"Toggle debug overlay",ToggleSpeedControl:"Toggle cruise control",ToggleSpeedControlMode:"Toggle cruise control mode",IncSpeedControl:"Cruise control increase",DecSpeedControl:"Cruise control decrease",CameraLeft:"Camera left",CameraRight:"Camera right",CameraUp:"Camera up",CameraDown:"Camera down"};function Ur(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Xf(s){let e;return{c(){e=ee("reset")},l(t){e=te(t,"reset")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function Qf(s){let e;return{c(){e=ee("confirm")},l(t){e=te(t,"confirm")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function Or(s){let e,t="+",i,a;function r(...o){return s[7](s[11],...o)}return{c(){e=b("div"),e.textContent=t,this.h()},l(o){e=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(o,l){E(o,e,l),i||(a=G(e,"click",r),i=!0)},p(o,l){s=o},d(o){o&&g(e),i=!1,a()}}}function Vr(s){let e=(s[11]==s[0]?"Press a key":s[12].replace("Key",""))+"",t;return{c(){t=ee(e)},l(i){t=te(i,e)},m(i,a){E(i,t,a)},p(i,a){a&5&&e!==(e=(i[11]==i[0]?"Press a key":i[12].replace("Key",""))+"")&&be(t,e)},d(i){i&&g(t)}}}function Hr(s){let e,t,i=vs[s[11]]+"",a,r,o,l,n,d,h,u,m=s[12]&&s[0]!=s[11]&&Or(s),p=(s[12]||s[0]==s[11])&&Vr(s);function v(){return s[8](s[11])}return{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),o=b("div"),l=b("div"),m&&m.c(),n=I(),p&&p.c(),d=I(),this.h()},l(y){e=w(y,"DIV",{class:!0});var _=L(e);t=w(_,"DIV",{class:!0});var D=L(t);a=te(D,i),D.forEach(g),r=M(_),o=w(_,"DIV",{class:!0});var C=L(o);l=w(C,"DIV",{class:!0});var A=L(l);m&&m.l(A),n=M(A),p&&p.l(A),A.forEach(g),C.forEach(g),d=M(_),_.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(l,"class","map-element"),x(l,"map-element-mapping",s[11]==s[0]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(y,_){E(y,e,_),c(e,t),c(t,a),c(e,r),c(e,o),c(o,l),m&&m.m(l,null),c(l,n),p&&p.m(l,null),c(e,d),h||(u=G(o,"click",v),h=!0)},p(y,_){s=y,_&4&&i!==(i=vs[s[11]]+"")&&be(a,i),s[12]&&s[0]!=s[11]?m?m.p(s,_):(m=Or(s),m.c(),m.m(l,n)):m&&(m.d(1),m=null),s[12]||s[0]==s[11]?p?p.p(s,_):(p=Vr(s),p.c(),p.m(l,null)):p&&(p.d(1),p=null),_&5&&x(l,"map-element-mapping",s[11]==s[0])},d(y){y&&g(e),m&&m.d(),p&&p.d(),h=!1,u()}}}function Zf(s){let e,t,i,a,r,o,l;function n(p,v){return p[1]?Qf:Xf}let d=n(s),h=d(s),u=Oe(Object.entries(s[2])),m=[];for(let p=0;p<u.length;p+=1)m[p]=Hr(Ur(s,u,p));return{c(){e=b("div"),t=b("div"),i=ee(`Mapping\r
        `),a=b("div"),h.c(),r=I();for(let p=0;p<m.length;p+=1)m[p].c();this.h()},l(p){e=w(p,"DIV",{class:!0,style:!0});var v=L(e);t=w(v,"DIV",{class:!0});var y=L(t);i=te(y,`Mapping\r
        `),a=w(y,"DIV",{class:!0});var _=L(a);h.l(_),_.forEach(g),y.forEach(g),r=M(v);for(let D=0;D<m.length;D+=1)m[D].l(v);v.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),oe(e,"padding-top","1rem")},m(p,v){E(p,e,v),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r);for(let y=0;y<m.length;y+=1)m[y]&&m[y].m(e,null);o||(l=G(a,"click",s[6]),o=!0)},p(p,[v]){if(d!==(d=n(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(a,null))),v&29){u=Oe(Object.entries(p[2]));let y;for(y=0;y<u.length;y+=1){const _=Ur(p,u,y);m[y]?m[y].p(_,v):(m[y]=Hr(_),m[y].c(),m[y].m(e,null))}for(;y<m.length;y+=1)m[y].d(1);m.length=u.length}},i:ve,o:ve,d(p){p&&g(e),h.d(),bt(m,p),o=!1,l()}}}function Jf(s,e,t){let i=null;function a(p){if(i!=null){for(let v in Jt.mapping)Jt.mapping[v]==p.code&&(Jt.mapping[v]=null);Jt.set("mapping",{...Jt.mapping,[i]:p.code}),t(0,i=null),Le.unlockKeys("keymap")}}function r(p){if(i==p){t(0,i=null),window.removeEventListener("keydown",a),Le.unlockKeys("keymap");return}i==null&&(window.addEventListener("keydown",a,{once:!0}),Le.lockKeys("keymap")),t(0,i=p)}function o(p){Jt.set("mapping",{...Jt.mapping,[p]:null})}let l=!1;function n(){l?(Jt.set("mapping",{...kd}),t(1,l=!1)):t(1,l=!0)}let d=Jt.mapping;return nt(()=>(Jt.addListener("mapping",p=>{t(2,d=p)}),()=>{window.removeEventListener("keydown",a),Le.unlockKeys("keymap")})),[i,l,d,r,o,n,()=>n(),(p,v)=>{o(p),v.stopPropagation()},p=>r(p)]}class $f extends Ke{constructor(e){super(),Xe(this,e,Jf,Zf,Ye,{})}}function zr(s,e,t){const i=s.slice();return i[25]=e[t][0],i[26]=e[t][1],i}function eu(s){let e;return{c(){e=ee("reset")},l(t){e=te(t,"reset")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function tu(s){let e;return{c(){e=ee("confirm")},l(t){e=te(t,"confirm")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function iu(s){let e,t=Oe(Object.entries(s[3])),i=[];for(let a=0;a<t.length;a+=1)i[a]=qr(zr(s,t,a));return{c(){for(let a=0;a<i.length;a+=1)i[a].c();e=De()},l(a){for(let r=0;r<i.length;r+=1)i[r].l(a);e=De()},m(a,r){for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(a,r);E(a,e,r)},p(a,r){if(r&32462){t=Oe(Object.entries(a[3]));let o;for(o=0;o<t.length;o+=1){const l=zr(a,t,o);i[o]?i[o].p(l,r):(i[o]=qr(l),i[o].c(),i[o].m(e.parentNode,e))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},d(a){a&&g(e),bt(i,a)}}}function su(s){let e,t,i=s[4]+1+"",a,r;return{c(){e=b("div"),t=ee("Controller "),a=ee(i),r=ee(" not detected"),this.h()},l(o){e=w(o,"DIV",{style:!0});var l=L(e);t=te(l,"Controller "),a=te(l,i),r=te(l," not detected"),l.forEach(g),this.h()},h(){oe(e,"font-weight","600"),oe(e,"text-align","center"),oe(e,"font-style","italic")},m(o,l){E(o,e,l),c(e,t),c(e,a),c(e,r)},p(o,l){l&16&&i!==(i=o[4]+1+"")&&be(a,i)},d(o){o&&g(e)}}}function Fr(s){let e,t="+",i,a,r,o;function l(...d){return s[16](s[25],...d)}let n=s[26].type==Ni.Axis&&Gr(s);return{c(){e=b("div"),e.textContent=t,i=I(),n&&n.c(),a=De(),this.h()},l(d){e=w(d,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-14ayu74"&&(e.textContent=t),i=M(d),n&&n.l(d),a=De(),this.h()},h(){f(e,"class","map-element-delete")},m(d,h){E(d,e,h),E(d,i,h),n&&n.m(d,h),E(d,a,h),r||(o=G(e,"click",l),r=!0)},p(d,h){s=d,s[26].type==Ni.Axis?n?n.p(s,h):(n=Gr(s),n.c(),n.m(a.parentNode,a)):n&&(n.d(1),n=null)},d(d){d&&(g(e),g(i),g(a)),n&&n.d(d),r=!1,o()}}}function Gr(s){let e,t,i,a;function r(d,h){return d[26].sign<0?ou:au}let o=r(s),l=o(s);function n(...d){return s[17](s[26],...d)}return{c(){e=b("div"),l.c(),this.h()},l(d){e=w(d,"DIV",{class:!0,title:!0});var h=L(e);l.l(h),h.forEach(g),this.h()},h(){f(e,"class","axis-mode-toggle svelte-6wmc2y"),f(e,"title",t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])},m(d,h){E(d,e,h),l.m(e,null),i||(a=G(e,"click",n),i=!0)},p(d,h){s=d,o===(o=r(s))&&l?l.p(s,h):(l.d(1),l=o(s),l&&(l.c(),l.m(e,null))),h&8&&t!==(t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])&&f(e,"title",t)},d(d){d&&g(e),l.d(),i=!1,a()}}}function au(s){let e,t=s[11][s[26].mode??0]+"",i;return{c(){e=new Fa(!1),i=De(),this.h()},l(a){e=Ga(a,!1),i=De(),this.h()},h(){e.a=i},m(a,r){e.m(t,a,r),E(a,i,r)},p(a,r){r&8&&t!==(t=a[11][a[26].mode??0]+"")&&e.p(t)},d(a){a&&(g(i),e.d())}}}function ou(s){let e,t=s[12][s[26].mode??0]+"",i;return{c(){e=new Fa(!1),i=De(),this.h()},l(a){e=Ga(a,!1),i=De(),this.h()},h(){e.a=i},m(a,r){e.m(t,a,r),E(a,i,r)},p(a,r){r&8&&t!==(t=a[12][a[26].mode??0]+"")&&e.p(t)},d(a){a&&(g(i),e.d())}}}function Br(s){let e=(s[25]==s[1]?"Press an input":s[9](s[26]))+"",t;return{c(){t=ee(e)},l(i){t=te(i,e)},m(i,a){E(i,t,a)},p(i,a){a&10&&e!==(e=(i[25]==i[1]?"Press an input":i[9](i[26]))+"")&&be(t,e)},d(i){i&&g(t)}}}function qr(s){let e,t,i=vs[s[25]]+"",a,r,o,l,n,d,h,u,m,p,v=s[26]&&s[1]!=s[25]&&Fr(s),y=(s[26]||s[1]==s[25])&&Br(s);function _(){return s[18](s[25])}return{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),o=b("div"),l=b("div"),v&&v.c(),n=I(),y&&y.c(),d=I(),h=b("div"),u=I(),this.h()},l(D){e=w(D,"DIV",{class:!0});var C=L(e);t=w(C,"DIV",{class:!0});var A=L(t);a=te(A,i),A.forEach(g),r=M(C),o=w(C,"DIV",{class:!0});var R=L(o);l=w(R,"DIV",{class:!0});var T=L(l);v&&v.l(T),n=M(T),y&&y.l(T),d=M(T),h=w(T,"DIV",{class:!0,style:!0}),L(h).forEach(g),T.forEach(g),R.forEach(g),u=M(C),C.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(h,"class","gamepad-value svelte-6wmc2y"),oe(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),f(l,"class","map-element"),x(l,"map-element-mapping",s[25]==s[1]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(D,C){E(D,e,C),c(e,t),c(t,a),c(e,r),c(e,o),c(o,l),v&&v.m(l,null),c(l,n),y&&y.m(l,null),c(l,d),c(l,h),c(e,u),m||(p=G(o,"click",_),m=!0)},p(D,C){s=D,C&8&&i!==(i=vs[s[25]]+"")&&be(a,i),s[26]&&s[1]!=s[25]?v?v.p(s,C):(v=Fr(s),v.c(),v.m(l,n)):v&&(v.d(1),v=null),s[26]||s[1]==s[25]?y?y.p(s,C):(y=Br(s),y.c(),y.m(l,d)):y&&(y.d(1),y=null),C&12&&oe(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),C&10&&x(l,"map-element-mapping",s[25]==s[1])},d(D){D&&g(e),v&&v.d(),y&&y.d(),m=!1,p()}}}function ru(s){let e,t,i,a,r,o,l;function n(v,y){return v[5]?tu:eu}let d=n(s),h=d(s);function u(v,y){return v[0]==null?su:iu}let m=u(s),p=m(s);return{c(){e=b("div"),t=b("div"),i=ee(`Mapping\r
        `),a=b("div"),h.c(),r=I(),p.c(),this.h()},l(v){e=w(v,"DIV",{class:!0,style:!0});var y=L(e);t=w(y,"DIV",{class:!0});var _=L(t);i=te(_,`Mapping\r
        `),a=w(_,"DIV",{class:!0});var D=L(a);h.l(D),D.forEach(g),_.forEach(g),r=M(y),p.l(y),y.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),oe(e,"padding-top","1rem")},m(v,y){E(v,e,y),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r),p.m(e,null),o||(l=G(a,"click",s[15]),o=!0)},p(v,[y]){d!==(d=n(v))&&(h.d(1),h=d(v),h&&(h.c(),h.m(a,null))),m===(m=u(v))&&p?p.p(v,y):(p.d(1),p=m(v),p&&(p.c(),p.m(e,null)))},i:ve,o:ve,d(v){v&&g(e),h.d(),p.d(),o=!1,l()}}}function lu(s,e,t){let i=[],a=null,r=null,o;function l(U){if(r==U){t(1,r=null);return}t(1,r=U),o={axes:[...a.axes],buttons:a.buttons.map(q=>({pressed:q.pressed,value:q.value}))}}function n(U){_t.set("mapping",{..._t.mapping,[U]:null})}let d={},h=_t.mapping;function u(U,q=!1){t(3,h=U)}let m=_t.controllerIndex;function p(U){t(4,m=U)}let v=!1;function y(){var U;if(i=((U=navigator.getGamepads)==null?void 0:U.call(navigator))||[],!v&&i.length){if(i[m])v=!0;else for(let q=0;q<i.length;q++)if(i[q]){v=!0,_t.controllerIndexWasSet||_t.set("controllerIndex",q);break}}if(t(0,a=i[_t.controllerIndex]),!a){t(1,r=!1);return}if(r){let q;for(q=0;q<a.axes.length;q++)if(o.axes[q]-a.axes[q]>.15){let V=0;o.axes[q]>.5&&(V=2),_t.set("mapping",{..._t.mapping,[r]:{type:Ni.Axis,index:q,sign:-1,max:1,mode:V}}),t(1,r=null);break}else if(o.axes[q]-a.axes[q]<-.15){let V=0;o.axes[q]<-.5&&(V=2),_t.set("mapping",{..._t.mapping,[r]:{type:Ni.Axis,index:q,sign:1,max:1,mode:V}}),t(1,r=null);break}if(r){for(q=0;q<a.buttons.length;q++)if(o.buttons[q].pressed!=a.buttons[q].pressed||Math.abs(o.buttons[q].value-a.buttons[q].value)>.2){_t.set("mapping",{..._t.mapping,[r]:{type:Ni.Button,index:q}}),t(1,r=null);break}}}else{let q={},V,z;for(V in h)if(z=h[V],z)if(z.type==Ni.Axis){let k=a.axes[z.index];z.sign<0?z.mode==2?k=1-Math.max(0,k):z.mode==1?k=1-(k+1)/2:k=Math.min(1,Math.max(0,-k)):z.mode==2?k=Math.max(0,-k):z.mode==1?k=(k+1)/2:k=Math.max(0,Math.min(1,k)),q[V]=k}else z.type==Ni.Button&&(q[V]=a.buttons[z.index].value);else q[V]=0;t(2,d=q)}}nt(()=>{_t.addListener("mapping",u),_t.addListener("controllerIndex",p),_e.lockGamepad();let U=setInterval(y,25);return()=>{clearInterval(U),_t.removeListener("mapping",u),_t.removeListener("controllerIndex",p),_e.unlockGamepad()}});let _=!1;function D(){_?(_t.set("mapping",{...Id}),t(5,_=!1)):t(5,_=!0)}function C(U){return U.type==Ni.Axis?"Axis "+U.index+(U.sign<0?" [-]":" [+]"):"Button "+U.index}function A(U){U.mode?U.mode=(U.mode+1)%3:U.mode=1,_t.set("mapping",h,!1,!0)}return[a,r,d,h,m,_,l,n,D,C,A,["0 &#9698; 1","-1 &#9698; 1","-1 &#9698; 0"],["0 &#9698; -1","1 &#9698; -1","1 &#9698; 0"],["Axis range begins at 0 and ends at 1","Axis range begins at -1 and ends at 1","Axis range begins at -1 and ends at 0"],["Axis range begins at 0 and ends at -1","Axis range begins at 1 and ends at -1","Axis range begins at 1 and ends at 0"],()=>D(),(U,q)=>{n(U),q.stopPropagation()},(U,q)=>{A(U),q.stopPropagation()},U=>l(U)]}class nu extends Ke{constructor(e){super(),Xe(this,e,lu,ru,Ye,{})}}function Wr(s,e,t){const i=s.slice();return i[46]=e[t],i}function jr(s,e,t){const i=s.slice();return i[49]=e[t][0],i[50]=e[t][1],i}function Yr(s,e,t){const i=s.slice();return i[53]=e[t],i}function Kr(s){let e,t,i,a="+ New profile",r,o,l=Oe(s[1]),n=[];for(let d=0;d<l.length;d+=1)n[d]=Xr(Yr(s,l,d));return{c(){e=b("div");for(let d=0;d<n.length;d+=1)n[d].c();t=I(),i=b("div"),i.textContent=a,this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);for(let u=0;u<n.length;u+=1)n[u].l(h);t=M(h),i=w(h,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(i)!=="svelte-1c7vjvm"&&(i.textContent=a),h.forEach(g),this.h()},h(){f(i,"class","profile-select-list-item svelte-iyvwtm"),oe(i,"font-style","italic"),oe(i,"color","var(--sr-primary-75)"),f(e,"class","profile-select-list svelte-iyvwtm")},m(d,h){E(d,e,h);for(let u=0;u<n.length;u+=1)n[u]&&n[u].m(e,null);c(e,t),c(e,i),r||(o=G(i,"click",s[29]),r=!0)},p(d,h){if(h[0]&262146){l=Oe(d[1]);let u;for(u=0;u<l.length;u+=1){const m=Yr(d,l,u);n[u]?n[u].p(m,h):(n[u]=Xr(m),n[u].c(),n[u].m(e,t))}for(;u<n.length;u+=1)n[u].d(1);n.length=l.length}},d(d){d&&g(e),bt(n,d),r=!1,o()}}}function Xr(s){let e,t=s[53]+"",i,a,r;function o(...l){return s[28](s[53],...l)}return{c(){e=b("div"),i=ee(t),this.h()},l(l){e=w(l,"DIV",{class:!0});var n=L(e);i=te(n,t),n.forEach(g),this.h()},h(){f(e,"class","profile-select-list-item svelte-iyvwtm")},m(l,n){E(l,e,n),c(e,i),a||(r=G(e,"click",o),a=!0)},p(l,n){s=l,n[0]&2&&t!==(t=s[53]+"")&&be(i,t)},d(l){l&&g(e),a=!1,r()}}}function du(s){let e,t,i="Error: Please load a valid .roads file",a,r,o="DISMISS",l,n;return{c(){e=b("div"),t=b("div"),t.textContent=i,a=I(),r=b("div"),r.textContent=o,this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);t=w(h,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-fngkdw"&&(t.textContent=i),a=M(h),r=w(h,"DIV",{class:!0,"data-svelte-h":!0}),K(r)!=="svelte-jftli3"&&(r.textContent=o),h.forEach(g),this.h()},h(){f(t,"class","profile-msg-msg svelte-iyvwtm"),f(r,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(d,h){E(d,e,h),c(e,t),c(e,a),c(e,r),l||(n=G(r,"click",s[25]),l=!0)},p:ve,d(d){d&&g(e),l=!1,n()}}}function cu(s){let e,t,i,a,r,o,l,n,d="OVERWRITE",h,u,m="CANCEL",p,v;return{c(){e=b("div"),t=b("div"),i=ee("Overwrite existing profile "),a=b("span"),r=ee(s[8]),o=ee("?"),l=I(),n=b("div"),n.textContent=d,h=I(),u=b("div"),u.textContent=m,this.h()},l(y){e=w(y,"DIV",{class:!0});var _=L(e);t=w(_,"DIV",{class:!0});var D=L(t);i=te(D,"Overwrite existing profile "),a=w(D,"SPAN",{style:!0});var C=L(a);r=te(C,s[8]),C.forEach(g),o=te(D,"?"),D.forEach(g),l=M(_),n=w(_,"DIV",{class:!0,"data-svelte-h":!0}),K(n)!=="svelte-ayc6iv"&&(n.textContent=d),h=M(_),u=w(_,"DIV",{class:!0,"data-svelte-h":!0}),K(u)!=="svelte-1hop0aj"&&(u.textContent=m),_.forEach(g),this.h()},h(){oe(a,"font-weight","1000"),f(t,"class","profile-msg-msg svelte-iyvwtm"),f(n,"class","profile-msg-action svelte-iyvwtm"),f(u,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(y,_){E(y,e,_),c(e,t),c(t,i),c(t,a),c(a,r),c(t,o),c(e,l),c(e,n),c(e,h),c(e,u),p||(v=[G(n,"click",s[24]),G(u,"click",s[25])],p=!0)},p(y,_){_[0]&256&&be(r,y[8])},d(y){y&&g(e),p=!1,ot(v)}}}function Qr(s){let e,t,i=s[50].readable+"",a,r,o,l=s[50].convert(s[2][s[49]])+"",n;return{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),o=b("div"),n=ee(l),this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);t=w(h,"DIV",{class:!0});var u=L(t);a=te(u,i),u.forEach(g),r=M(h),o=w(h,"DIV",{class:!0,style:!0});var m=L(o);n=te(m,l),m.forEach(g),h.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(o,"class","setting-value"),oe(o,"font-family","Sono"),f(e,"class","setting-row")},m(d,h){E(d,e,h),c(e,t),c(t,a),c(e,r),c(e,o),c(o,n)},p(d,h){h[0]&4&&l!==(l=d[50].convert(d[2][d[49]])+"")&&be(n,l)},d(d){d&&g(e)}}}function Zr(s){let e,t="Worlds",i,a;function r(n,d){return n[10].length?fu:hu}let o=r(s),l=o(s);return{c(){e=b("div"),e.textContent=t,i=I(),l.c(),a=De(),this.h()},l(n){e=w(n,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1ak7xmu"&&(e.textContent=t),i=M(n),l.l(n),a=De(),this.h()},h(){f(e,"class","setting-section-header")},m(n,d){E(n,e,d),E(n,i,d),l.m(n,d),E(n,a,d)},p(n,d){o===(o=r(n))&&l?l.p(n,d):(l.d(1),l=o(n),l&&(l.c(),l.m(a.parentNode,a)))},d(n){n&&(g(e),g(i),g(a)),l.d(n)}}}function hu(s){let e,t="No worlds yet driven";return{c(){e=b("div"),e.textContent=t,this.h()},l(i){e=w(i,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(e)!=="svelte-viu36h"&&(e.textContent=t),this.h()},h(){f(e,"class","setting-row"),oe(e,"text-align","center"),oe(e,"font-style","italic")},m(i,a){E(i,e,a)},p:ve,d(i){i&&g(e)}}}function fu(s){let e,t=Oe(s[10]),i=[];for(let a=0;a<t.length;a+=1)i[a]=Jr(Wr(s,t,a));return{c(){e=b("div");for(let a=0;a<i.length;a+=1)i[a].c();this.h()},l(a){e=w(a,"DIV",{class:!0});var r=L(e);for(let o=0;o<i.length;o+=1)i[o].l(r);r.forEach(g),this.h()},h(){f(e,"class","worlds svelte-iyvwtm")},m(a,r){E(a,e,r);for(let o=0;o<i.length;o+=1)i[o]&&i[o].m(e,null)},p(a,r){if(r[0]&4203520){t=Oe(a[10]);let o;for(o=0;o<t.length;o+=1){const l=Wr(a,t,o);i[o]?i[o].p(l,r):(i[o]=Jr(l),i[o].c(),i[o].m(e,null))}for(;o<i.length;o+=1)i[o].d(1);i.length=t.length}},d(a){a&&g(e),bt(i,a)}}}function Jr(s){let e,t,i=s[46].key+"",a,r,o=s[46].dist+"",l,n,d,h,u=s[46].hash+"",m,p,v,y;function _(...D){return s[35](s[46],...D)}return{c(){e=b("div"),t=b("div"),a=ee(i),r=ee(" ("),l=ee(o),n=ee(")"),d=I(),h=b("div"),m=ee(u),p=I(),this.h()},l(D){e=w(D,"DIV",{class:!0});var C=L(e);t=w(C,"DIV",{class:!0});var A=L(t);a=te(A,i),r=te(A," ("),l=te(A,o),n=te(A,")"),A.forEach(g),d=M(C),h=w(C,"DIV",{class:!0,style:!0});var R=L(h);m=te(R,u),R.forEach(g),p=M(C),C.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(h,"class","setting-value"),oe(h,"font-family","Sono"),f(e,"class","setting-row copiable svelte-iyvwtm"),x(e,"copied",s[46].i==s[13])},m(D,C){E(D,e,C),c(e,t),c(t,a),c(t,r),c(t,l),c(t,n),c(e,d),c(e,h),c(h,m),c(e,p),v||(y=G(e,"click",_),v=!0)},p(D,C){s=D,C[0]&1024&&i!==(i=s[46].key+"")&&be(a,i),C[0]&1024&&o!==(o=s[46].dist+"")&&be(l,o),C[0]&1024&&u!==(u=s[46].hash+"")&&be(m,u),C[0]&9216&&x(e,"copied",s[46].i==s[13])},d(D){D&&g(e),v=!1,y()}}}function uu(s){let e,t,i,a,r,o,l="≡",n,d,h,u,m,p,v,y,_,D,C,A,R="Overview",T,N,j,X,O=s[11]&&Kr(s);function $(k,P){if(k[7])return cu;if(k[9])return du}let Z=$(s),U=Z&&Z(s),q=Oe(Object.entries(Oo)),V=[];for(let k=0;k<q.length;k+=1)V[k]=Qr(jr(s,q,k));let z=s[14]==!1&&Zr(s);return{c(){e=b("div"),t=b("div"),i=b("input"),a=I(),r=b("div"),o=b("div"),o.textContent=l,n=I(),O&&O.c(),d=I(),h=b("div"),u=ee(`Export\r
            `),m=b("a"),p=I(),v=b("div"),y=ee(`Load\r
            `),_=b("input"),D=I(),U&&U.c(),C=I(),A=b("div"),A.textContent=R,T=I();for(let k=0;k<V.length;k+=1)V[k].c();N=I(),z&&z.c(),this.h()},l(k){e=w(k,"DIV",{class:!0});var P=L(e);t=w(P,"DIV",{class:!0});var B=L(t);i=w(B,"INPUT",{class:!0,placeholder:!0}),a=M(B),r=w(B,"DIV",{class:!0});var se=L(r);o=w(se,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(o)!=="svelte-edkqep"&&(o.textContent=l),n=M(se),O&&O.l(se),se.forEach(g),d=M(B),h=w(B,"DIV",{class:!0,title:!0});var re=L(h);u=te(re,`Export\r
            `),m=w(re,"A",{download:!0,target:!0,rel:!0,style:!0}),L(m).forEach(g),re.forEach(g),p=M(B),v=w(B,"DIV",{class:!0,title:!0});var le=L(v);y=te(le,`Load\r
            `),_=w(le,"INPUT",{style:!0,type:!0,accept:!0}),le.forEach(g),B.forEach(g),D=M(P),U&&U.l(P),C=M(P),A=w(P,"DIV",{class:!0,"data-svelte-h":!0}),K(A)!=="svelte-jc27zg"&&(A.textContent=R),T=M(P);for(let pe=0;pe<V.length;pe+=1)V[pe].l(P);N=M(P),z&&z.l(P),P.forEach(g),this.h()},h(){f(i,"class","profile-name profile-name-input svelte-iyvwtm"),f(i,"placeholder","Name your profile"),x(i,"profile-name-invalid",s[3]),f(o,"class","profile-btn-symbol svelte-iyvwtm"),oe(o,"font-size","1.8rem"),f(r,"class","profile-btn profile-select svelte-iyvwtm"),x(r,"profile-select-active",s[11]),f(m,"download",""),f(m,"target","_blank"),f(m,"rel","noopener noreferrer"),oe(m,"display","none"),f(h,"class","profile-btn profile-export svelte-iyvwtm"),f(h,"title","Export profile file to disk"),oe(_,"display","none"),f(_,"type","file"),f(_,"accept",".roads"),f(v,"class","profile-btn profile-export svelte-iyvwtm"),f(v,"title","Load profile file from disk"),f(t,"class","profile-selection svelte-iyvwtm"),f(A,"class","setting-section-header"),f(e,"class","settings-list")},m(k,P){E(k,e,P),c(e,t),c(t,i),Ys(i,s[0]),c(t,a),c(t,r),c(r,o),c(r,n),O&&O.m(r,null),s[32](r),c(t,d),c(t,h),c(h,u),c(h,m),s[33](m),c(t,p),c(t,v),c(v,y),c(v,_),s[34](_),c(e,D),U&&U.m(e,null),c(e,C),c(e,A),c(e,T);for(let B=0;B<V.length;B+=1)V[B]&&V[B].m(e,null);c(e,N),z&&z.m(e,null),j||(X=[G(i,"focus",s[23]),G(i,"blur",s[16]),G(i,"keydown",vu),G(i,"input",s[15]),G(i,"input",s[27]),G(r,"click",s[17]),G(r,"mouseenter",s[30]),G(r,"mouseleave",s[31]),G(h,"click",s[19]),G(_,"change",s[21]),G(v,"click",s[20])],j=!0)},p(k,P){if(P[0]&1&&i.value!==k[0]&&Ys(i,k[0]),P[0]&8&&x(i,"profile-name-invalid",k[3]),k[11]?O?O.p(k,P):(O=Kr(k),O.c(),O.m(r,null)):O&&(O.d(1),O=null),P[0]&2048&&x(r,"profile-select-active",k[11]),Z===(Z=$(k))&&U?U.p(k,P):(U&&U.d(1),U=Z&&Z(k),U&&(U.c(),U.m(e,C))),P[0]&4){q=Oe(Object.entries(Oo));let B;for(B=0;B<q.length;B+=1){const se=jr(k,q,B);V[B]?V[B].p(se,P):(V[B]=Qr(se),V[B].c(),V[B].m(e,N))}for(;B<V.length;B+=1)V[B].d(1);V.length=q.length}k[14]==!1?z?z.p(k,P):(z=Zr(k),z.c(),z.m(e,null)):z&&(z.d(1),z=null)},i:ve,o:ve,d(k){k&&g(e),O&&O.d(),s[32](null),s[33](null),s[34](null),U&&U.d(),bt(V,k),z&&z.d(),j=!1,ot(X)}}}const vu=s=>{s.code=="Enter"&&s.target.blur()};function gu(s,e,t){let i;ke(s,ti,J=>t(14,i=J));let a=[],r={};const o=()=>{let J=[Be.name];for(let me in Mi)J.push(me);t(1,a=J)};let l=Be.name,n=!1,d,h,u=null,m=Be.name,p=!1,v="What",y=null,_=!1;nt(()=>{const J=me=>{t(2,r=Be.getCopy()),me!==l&&(t(0,l=me),m=me)};return Ki.saveCurrentProgress(),o(),Be.addListener("name",J),Ds.addListener("any",C),window.addEventListener("mouseup",$),()=>{Be.removeListener("name",J),Ds.removeListener("any",C),window.removeEventListener("mouseup",$)}});let D=[];function C(){let J=Ds.history,me=[],Ee=Object.keys(J),ze=0;for(let He of Ee){let Qe=Object.keys(J[He]);for(let $e of Qe){let dt=Object.keys(J[He][$e]);for(let et of dt)me.push({i:ze++,key:Oa[He]+" - "+Va[$e]+" - "+et,dist:Qn(J[He][$e][et].startNode*10),hash:qs(He,$e,et,J[He][$e][et].startNode)})}}t(10,D=me)}const A=()=>(t(3,n=l.length<=0||l in Mi),n),R=()=>{A()?Be.set("name",m,!1,!0):Be.set("name",l),o(),B()};let T=!1;const N=()=>{t(11,T=!T)},j=(J,me)=>{J.stopPropagation(),J.preventDefault(),X(me)},X=J=>{t(11,T=!1);let me=J===void 0;if(J!=Be.name){if(Ki.storeCurrentProfile(),me){let Ee=a.length+1;do J="Profile "+Ee,Ee++;while(a.indexOf(J)>=0)}Ki.loadStoredProfile(J),o()}};let O=!1;const $=J=>{O||t(11,T=!1)};function Z(J){{let me="data:text/json;charset=utf-8,"+encodeURIComponent(Ki.getSaveFile());d.setAttribute("href",me),d.setAttribute("download",l+".roads"),d.click()}}function U(){h.click()}function q(J){let me=J.target.files[0],Ee=new FileReader;Ee.onload=ze=>{try{V(JSON.parse(ze.target.result))}catch(He){console.error("Failed to load profile"),console.error(He),t(9,_=!0)}},Ee.readAsText(me)}function V(J){if(!J.profile||!J.profile.name||!J.settings||!J.version)throw new Error("Invalid file structure");let me=J.profile.name;a.indexOf(me)>=0?(t(8,v=me),t(7,p=!0),y=J):(t(26,Mi[me]=J,Mi),X(me))}let z=-1;function k(J,me,Ee){t(13,z=me),navigator.clipboard.writeText(Ee)}function P(){Le.lockKeys("profile")}function B(){Le.unlockKeys("profile")}function se(){if(!p)return;let J=y.profile.name;t(26,Mi[J]=y,Mi),J!==Be.name&&Ki.storeCurrentProfile(),Ki.loadStoredProfile(J),o(),re()}function re(){t(7,p=!1),t(8,v=null),y=null,t(9,_=!1)}function le(){l=this.value,t(0,l)}const pe=(J,me)=>j(me,J),we=J=>j(J,void 0),ge=()=>t(12,O=!0),Q=()=>t(12,O=!1);function ae(J){yt[J?"unshift":"push"](()=>{u=J,t(6,u)})}function ce(J){yt[J?"unshift":"push"](()=>{d=J,t(4,d)})}function Y(J){yt[J?"unshift":"push"](()=>{h=J,t(5,h)})}const de=(J,me)=>k(me,J.i,J.hash);return s.$$.update=()=>{s.$$.dirty[0]&67108865&&t(3,n=l.length<=0||l in Mi)},[l,a,r,n,d,h,u,p,v,_,D,T,O,z,i,A,R,N,j,Z,U,q,k,P,se,re,Mi,le,pe,we,ge,Q,ae,ce,Y,de]}class mu extends Ke{constructor(e){super(),Xe(this,e,gu,uu,Ye,{},null,[-1,-1])}}function $r(s,e,t){const i=s.slice();return i[14]=e[t][0],i[15]=e[t][1],i}function pu(s){let e;return{c(){e=ee("reset")},l(t){e=te(t,"reset")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function _u(s){let e;return{c(){e=ee("confirm")},l(t){e=te(t,"confirm")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function el(s){let e,t="+",i,a;function r(...o){return s[8](s[14],...o)}return{c(){e=b("div"),e.textContent=t,this.h()},l(o){e=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(o,l){E(o,e,l),i||(a=G(e,"click",r),i=!0)},p(o,l){s=o},d(o){o&&g(e),i=!1,a()}}}function tl(s){let e=(s[14]==s[0]?"Click a mouse button":sl(s[15]))+"",t;return{c(){t=ee(e)},l(i){t=te(i,e)},m(i,a){E(i,t,a)},p(i,a){a&5&&e!==(e=(i[14]==i[0]?"Click a mouse button":sl(i[15]))+"")&&be(t,e)},d(i){i&&g(t)}}}function il(s){let e,t,i=vs[s[14]]+"",a,r,o,l,n,d,h,u,m=s[15]!==null&&s[0]!=s[14]&&el(s),p=(s[15]!==null||s[0]==s[14])&&tl(s);function v(){return s[9](s[14])}function y(){return s[10](s[14])}return{c(){e=b("div"),t=b("div"),a=ee(i),r=I(),o=b("div"),l=b("div"),m&&m.c(),n=I(),p&&p.c(),d=I(),this.h()},l(_){e=w(_,"DIV",{class:!0});var D=L(e);t=w(D,"DIV",{class:!0});var C=L(t);a=te(C,i),C.forEach(g),r=M(D),o=w(D,"DIV",{class:!0});var A=L(o);l=w(A,"DIV",{class:!0});var R=L(l);m&&m.l(R),n=M(R),p&&p.l(R),R.forEach(g),A.forEach(g),d=M(D),D.forEach(g),this.h()},h(){f(t,"class","setting-label"),f(l,"class","map-element"),x(l,"map-element-mapping",s[14]==s[0]),f(o,"class","setting-element"),f(e,"class","setting-row")},m(_,D){E(_,e,D),c(e,t),c(t,a),c(e,r),c(e,o),c(o,l),m&&m.m(l,null),c(l,n),p&&p.m(l,null),c(e,d),h||(u=[G(o,"mousedown",v),G(o,"click",y)],h=!0)},p(_,D){s=_,D&4&&i!==(i=vs[s[14]]+"")&&be(a,i),s[15]!==null&&s[0]!=s[14]?m?m.p(s,D):(m=el(s),m.c(),m.m(l,n)):m&&(m.d(1),m=null),s[15]!==null||s[0]==s[14]?p?p.p(s,D):(p=tl(s),p.c(),p.m(l,null)):p&&(p.d(1),p=null),D&5&&x(l,"map-element-mapping",s[14]==s[0])},d(_){_&&g(e),m&&m.d(),p&&p.d(),h=!1,ot(u)}}}function bu(s){let e,t,i,a,r,o,l;function n(p,v){return p[1]?_u:pu}let d=n(s),h=d(s),u=Oe(Object.entries(s[2])),m=[];for(let p=0;p<u.length;p+=1)m[p]=il($r(s,u,p));return{c(){e=b("div"),t=b("div"),i=ee(`Mapping\r
        `),a=b("div"),h.c(),r=I();for(let p=0;p<m.length;p+=1)m[p].c();this.h()},l(p){e=w(p,"DIV",{class:!0,style:!0});var v=L(e);t=w(v,"DIV",{class:!0});var y=L(t);i=te(y,`Mapping\r
        `),a=w(y,"DIV",{class:!0});var _=L(a);h.l(_),_.forEach(g),y.forEach(g),r=M(v);for(let D=0;D<m.length;D+=1)m[D].l(v);v.forEach(g),this.h()},h(){f(a,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),oe(e,"padding-top","1rem")},m(p,v){E(p,e,v),c(e,t),c(t,i),c(t,a),h.m(a,null),c(e,r);for(let y=0;y<m.length;y+=1)m[y]&&m[y].m(e,null);o||(l=G(a,"click",s[7]),o=!0)},p(p,[v]){if(d!==(d=n(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(a,null))),v&61){u=Oe(Object.entries(p[2]));let y;for(y=0;y<u.length;y+=1){const _=$r(p,u,y);m[y]?m[y].p(_,v):(m[y]=il(_),m[y].c(),m[y].m(e,null))}for(;y<m.length;y+=1)m[y].d(1);m.length=u.length}},i:ve,o:ve,d(p){p&&g(e),h.d(),bt(m,p),o=!1,l()}}}function sl(s){return s===null?null:s==0?"Left click":s==1?"Middle click":s==2?"Right click":"Button "+s}function wu(s,e,t){let i=null;function a(_){if(i!=null){for(let D in at.mapping)at.mapping[D]==_.button&&(at.mapping[D]=null);at.set("mapping",{...at.mapping,[i]:_.button}),t(0,i=null),_.preventDefault(),_.stopPropagation()}}let r=!1;function o(_){i!=null?r=!0:r=!1}function l(_){if(!r){if(i==_){t(0,i=null),window.removeEventListener("mousedown",a);return}i==null&&window.addEventListener("mousedown",a,{once:!0}),t(0,i=_)}}function n(_){at.set("mapping",{...at.mapping,[_]:null})}let d=!1;function h(){d?(at.set("mapping",{...Zn}),t(1,d=!1)):t(1,d=!0)}let u=at.mapping;return nt(()=>(at.addListener("mapping",_=>{t(2,u=_)}),()=>{window.removeEventListener("mousedown",a)})),[i,d,u,o,l,n,h,()=>h(),(_,D)=>{n(_),D.stopPropagation()},_=>o(),_=>l(_)]}class yu extends Ke{constructor(e){super(),Xe(this,e,wu,bu,Ye,{})}}function al(s){let e,t,i,a="HOME",r,o,l,n="GAMEPLAY",d,h,u="GRAPHICS",m,p,v="CONTROLS",y,_,D="AUDIO",C,A,R="PROFILE",T,N,j,X,O,$,Z,U,q="COPY DEBUG LOG",V,z,k,P="CLOSE",B,se,re,le;const pe=[ku,Cu,Lu,Du,Su],we=[];function ge(Q,ae){return Q[7]==0?0:Q[7]==1?1:Q[7]==2?2:Q[7]==3?3:Q[7]==4?4:-1}return~(X=ge(s))&&(O=we[X]=pe[X](s)),{c(){e=b("div"),t=b("div"),i=b("div"),r=ee(a),o=I(),l=b("div"),l.textContent=n,d=I(),h=b("div"),h.textContent=u,m=I(),p=b("div"),p.textContent=v,y=I(),_=b("div"),_.textContent=D,C=I(),A=b("div"),A.textContent=R,T=I(),N=b("div"),j=b("div"),O&&O.c(),$=I(),Z=b("div"),U=b("div"),U.textContent=q,V=I(),z=I(),k=b("div"),k.textContent=P,this.h()},l(Q){e=w(Q,"DIV",{id:!0,class:!0});var ae=L(e);t=w(ae,"DIV",{id:!0,class:!0});var ce=L(t);i=w(ce,"DIV",{class:!0,style:!0});var Y=L(i);r=te(Y,a),Y.forEach(g),o=M(ce),l=w(ce,"DIV",{class:!0,"data-svelte-h":!0}),K(l)!=="svelte-d9155r"&&(l.textContent=n),d=M(ce),h=w(ce,"DIV",{class:!0,"data-svelte-h":!0}),K(h)!=="svelte-1gh8wl0"&&(h.textContent=u),m=M(ce),p=w(ce,"DIV",{class:!0,"data-svelte-h":!0}),K(p)!=="svelte-1t0y255"&&(p.textContent=v),y=M(ce),_=w(ce,"DIV",{class:!0,"data-svelte-h":!0}),K(_)!=="svelte-95vled"&&(_.textContent=D),C=M(ce),A=w(ce,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(A)!=="svelte-1i1kut5"&&(A.textContent=R),ce.forEach(g),T=M(ae),N=w(ae,"DIV",{id:!0,class:!0});var de=L(N);j=w(de,"DIV",{id:!0,class:!0});var J=L(j);O&&O.l(J),J.forEach(g),de.forEach(g),$=M(ae),Z=w(ae,"DIV",{id:!0,class:!0});var me=L(Z);U=w(me,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(U)!=="svelte-19upzay"&&(U.textContent=q),V=M(me),z=M(me),k=w(me,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(k)!=="svelte-172h0kq"&&(k.textContent=P),me.forEach(g),ae.forEach(g),this.h()},h(){f(i,"class","settings-header svelte-17zhvin"),oe(i,"flex-basis","20%"),f(l,"class","settings-header svelte-17zhvin"),x(l,"settings-selected",s[7]==0),f(h,"class","settings-header svelte-17zhvin"),x(h,"settings-selected",s[7]==1),f(p,"class","settings-header svelte-17zhvin"),x(p,"settings-selected",s[7]==2),f(_,"class","settings-header svelte-17zhvin"),x(_,"settings-selected",s[7]==3),f(A,"class","settings-header svelte-17zhvin"),oe(A,"flex-basis","20%"),oe(A,"text-align","right"),x(A,"settings-selected",s[7]==4),f(t,"id","ui-settings-header"),f(t,"class","svelte-17zhvin"),x(t,"ui-settings-hidden",s[12]),f(j,"id","ui-settings-body-content"),f(j,"class","svelte-17zhvin"),f(N,"id","ui-settings-body"),f(N,"class","svelte-17zhvin"),x(N,"ui-settings-hidden",s[12]),f(U,"class","ui-btn ui-btn-active"),oe(U,"background","none"),oe(U,"border-color","var(--sr-primary-50)"),oe(U,"color","var(--sr-primary)"),oe(U,"line-height","1rem"),oe(U,"font-size","0.8rem"),f(k,"class","ui-btn ui-btn-active"),oe(k,"line-height","1rem"),oe(k,"font-size","0.8rem"),f(Z,"id","ui-settings-footer"),f(Z,"class","svelte-17zhvin"),x(Z,"ui-settings-hidden",s[12]),f(e,"id","ui-settings"),f(e,"class","svelte-17zhvin")},m(Q,ae){E(Q,e,ae),c(e,t),c(t,i),c(i,r),c(t,o),c(t,l),c(t,d),c(t,h),c(t,m),c(t,p),c(t,y),c(t,_),c(t,C),c(t,A),c(e,T),c(e,N),c(N,j),~X&&we[X].m(j,null),s[28](N),c(e,$),c(e,Z),c(Z,U),c(Z,V),c(Z,z),c(Z,k),se=!0,re||(le=[G(i,"click",s[19]),G(l,"click",s[20]),G(h,"click",s[21]),G(p,"click",s[22]),G(_,"click",s[23]),G(A,"click",s[24]),G(N,"scrollend",s[15]),G(U,"click",s[16]),G(k,"click",function(){za(s[2])&&s[2].apply(this,arguments)}),G(e,"mouseenter",s[29]),G(e,"mouseleave",s[30])],re=!0)},p(Q,ae){s=Q,(!se||ae[0]&128)&&x(l,"settings-selected",s[7]==0),(!se||ae[0]&128)&&x(h,"settings-selected",s[7]==1),(!se||ae[0]&128)&&x(p,"settings-selected",s[7]==2),(!se||ae[0]&128)&&x(_,"settings-selected",s[7]==3),(!se||ae[0]&128)&&x(A,"settings-selected",s[7]==4),(!se||ae[0]&4096)&&x(t,"ui-settings-hidden",s[12]);let ce=X;X=ge(s),X===ce?~X&&we[X].p(s,ae):(O&&(Fe(),ie(we[ce],1,1,()=>{we[ce]=null}),Ge()),~X?(O=we[X],O?O.p(s,ae):(O=we[X]=pe[X](s),O.c()),W(O,1),O.m(j,null)):O=null),(!se||ae[0]&4096)&&x(N,"ui-settings-hidden",s[12]),(!se||ae[0]&4096)&&x(Z,"ui-settings-hidden",s[12])},i(Q){se||(W(O),Q&&Ci(()=>{se&&(B||(B=ei(e,At,{duration:100},!0)),B.run(1))}),se=!0)},o(Q){ie(O),Q&&(B||(B=ei(e,At,{duration:100},!1)),B.run(0)),se=!1},d(Q){Q&&g(e),~X&&we[X].d(),s[28](null),Q&&B&&B.end(),re=!1,ot(le)}}}function Su(s){let e,t;return e=new mu({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Du(s){let e,t;return e=new is({props:{liveSetting:_s,settingsMeta:Jn}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Lu(s){let e,t,i,a;const r=[Mu,Iu],o=[];function l(n,d){return n[13]?0:1}return e=l(s),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){o[e].m(n,d),E(n,i,d),a=!0},p(n,d){let h=e;e=l(n),e===h?o[e].p(n,d):(Fe(),ie(o[h],1,1,()=>{o[h]=null}),Ge(),t=o[e],t?t.p(n,d):(t=o[e]=r[e](n),t.c()),W(t,1),t.m(i.parentNode,i))},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),o[e].d(n)}}}function Cu(s){let e,t,i,a;function r(n,d){return Pu}let l=r()(s);return i=new is({props:{liveSetting:qe,settingsMeta:$n}}),{c(){e=b("div"),l.c(),t=I(),Ne(i.$$.fragment),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);l.l(d),d.forEach(g),t=M(n),xe(i.$$.fragment,n),this.h()},h(){f(e,"class","settings-blurb svelte-17zhvin")},m(n,d){E(n,e,d),l.m(e,null),E(n,t,d),Re(i,n,d),a=!0},p:ve,i(n){a||(W(i.$$.fragment,n),a=!0)},o(n){ie(i.$$.fragment,n),a=!1},d(n){n&&(g(e),g(t)),l.d(),Ue(i,n)}}}function ku(s){let e,t;return e=new is({props:{liveSetting:ne,settingsMeta:ed}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Iu(s){let e,t,i="Keyboard",a,r,o="Mouse",l,n,d="Controller",h,u,m,p,v,y,_;const D=[Tu,Au,Eu],C=[];function A(R,T){return R[8]==0?0:R[8]==1?1:2}return u=A(s),m=C[u]=D[u](s),{c(){e=b("div"),t=b("div"),t.textContent=i,a=I(),r=b("div"),r.textContent=o,l=I(),n=b("div"),n.textContent=d,h=I(),m.c(),p=De(),this.h()},l(R){e=w(R,"DIV",{class:!0});var T=L(e);t=w(T,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-ugcogi"&&(t.textContent=i),a=M(T),r=w(T,"DIV",{class:!0,"data-svelte-h":!0}),K(r)!=="svelte-1c4vzu2"&&(r.textContent=o),l=M(T),n=w(T,"DIV",{class:!0,"data-svelte-h":!0}),K(n)!=="svelte-14igtfd"&&(n.textContent=d),T.forEach(g),h=M(R),m.l(R),p=De(),this.h()},h(){f(t,"class","settings-tab svelte-17zhvin"),x(t,"tab-selected",s[8]==0),f(r,"class","settings-tab svelte-17zhvin"),x(r,"tab-selected",s[8]==1),f(n,"class","settings-tab svelte-17zhvin"),x(n,"tab-selected",s[8]==2),f(e,"class","settings-tabs svelte-17zhvin")},m(R,T){E(R,e,T),c(e,t),c(e,a),c(e,r),c(e,l),c(e,n),E(R,h,T),C[u].m(R,T),E(R,p,T),v=!0,y||(_=[G(t,"click",s[25]),G(r,"click",s[26]),G(n,"click",s[27])],y=!0)},p(R,T){(!v||T[0]&256)&&x(t,"tab-selected",R[8]==0),(!v||T[0]&256)&&x(r,"tab-selected",R[8]==1),(!v||T[0]&256)&&x(n,"tab-selected",R[8]==2);let N=u;u=A(R),u!==N&&(Fe(),ie(C[N],1,1,()=>{C[N]=null}),Ge(),m=C[u],m||(m=C[u]=D[u](R),m.c()),W(m,1),m.m(p.parentNode,p))},i(R){v||(W(m),v=!0)},o(R){ie(m),v=!1},d(R){R&&(g(e),g(h),g(p)),C[u].d(R),y=!1,ot(_)}}}function Mu(s){let e,t;return e=new is({props:{liveSetting:Ai,settingsMeta:hd}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p:ve,i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Eu(s){let e,t,i,a;return e=new is({props:{liveSetting:_t,settingsMeta:Md}}),i=new nu({}),{c(){Ne(e.$$.fragment),t=I(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=M(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),E(r,t,o),Re(i,r,o),a=!0},i(r){a||(W(e.$$.fragment,r),W(i.$$.fragment,r),a=!0)},o(r){ie(e.$$.fragment,r),ie(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Au(s){let e,t,i,a;return e=new is({props:{liveSetting:at,settingsMeta:td}}),i=new yu({}),{c(){Ne(e.$$.fragment),t=I(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=M(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),E(r,t,o),Re(i,r,o),a=!0},i(r){a||(W(e.$$.fragment,r),W(i.$$.fragment,r),a=!0)},o(r){ie(e.$$.fragment,r),ie(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Tu(s){let e,t,i,a;return e=new is({props:{liveSetting:Jt,settingsMeta:Ed}}),i=new $f({}),{c(){Ne(e.$$.fragment),t=I(),Ne(i.$$.fragment)},l(r){xe(e.$$.fragment,r),t=M(r),xe(i.$$.fragment,r)},m(r,o){Re(e,r,o),E(r,t,o),Re(i,r,o),a=!0},i(r){a||(W(e.$$.fragment,r),W(i.$$.fragment,r),a=!0)},o(r){ie(e.$$.fragment,r),ie(i.$$.fragment,r),a=!1},d(r){r&&g(t),Ue(e,r),Ue(i,r)}}}function Pu(s){let e;return{c(){e=ee("For good performance, ensure that your browser has hardware acceleration enabled")},l(t){e=te(t,"For good performance, ensure that your browser has hardware acceleration enabled")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function ol(s){let e,t,i,a,r,o,l,n,d,h,u=s[0]&&rl(s),m=!s[9]&&!s[13]&&!Pa&&ll(s);return a=new Kf({props:{onHasFocus:s[36]}}),{c(){u&&u.c(),e=I(),t=b("div"),m&&m.c(),i=I(),Ne(a.$$.fragment),r=I(),o=b("img"),this.h()},l(p){u&&u.l(p),e=M(p),t=w(p,"DIV",{id:!0,class:!0});var v=L(t);m&&m.l(v),i=M(v),xe(a.$$.fragment,v),r=M(v),o=w(v,"IMG",{class:!0,src:!0}),v.forEach(g),this.h()},h(){f(o,"class","ui-settings-bar-icon svelte-17zhvin"),Rt(o.src,l="/img/ico_settings.svg")||f(o,"src",l),x(o,"ui-settings-bar-icon-prompt",s[0]),f(t,"id","ui-settings-bar"),f(t,"class","svelte-17zhvin")},m(p,v){u&&u.m(p,v),E(p,e,v),E(p,t,v),m&&m.m(t,null),c(t,i),Re(a,t,null),c(t,r),c(t,o),n=!0,d||(h=[G(o,"click",s[37]),G(t,"mouseenter",s[38]),G(t,"mouseleave",s[39])],d=!0)},p(p,v){p[0]?u?(u.p(p,v),v[0]&1&&W(u,1)):(u=rl(p),u.c(),W(u,1),u.m(e.parentNode,e)):u&&(Fe(),ie(u,1,1,()=>{u=null}),Ge()),!p[9]&&!p[13]&&!Pa?m?m.p(p,v):(m=ll(p),m.c(),m.m(t,i)):m&&(m.d(1),m=null);const y={};v[0]&512&&(y.onHasFocus=p[36]),a.$set(y),(!n||v[0]&1)&&x(o,"ui-settings-bar-icon-prompt",p[0])},i(p){n||(W(u),W(a.$$.fragment,p),n=!0)},o(p){ie(u),ie(a.$$.fragment,p),n=!1},d(p){p&&(g(e),g(t)),u&&u.d(p),m&&m.d(),Ue(a),d=!1,ot(h)}}}function rl(s){let e,t='<span style="font-weight: 600">Low framerate?</span> <br/> <span style="font-size: 0.9rem">Adjust graphics settings here</span>',i,a,r,o;return{c(){e=b("div"),e.innerHTML=t,this.h()},l(l){e=w(l,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-e8bk2z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-settings-bar-prompt svelte-17zhvin")},m(l,n){E(l,e,n),a=!0,r||(o=G(e,"click",s[31]),r=!0)},p:ve,i(l){a||(l&&Ci(()=>{a&&(i||(i=ei(e,At,{delay:0,duration:500},!0)),i.run(1))}),a=!0)},o(l){l&&(i||(i=ei(e,At,{delay:0,duration:500},!1)),i.run(0)),a=!1},d(l){l&&g(e),l&&i&&i.end(),r=!1,o()}}}function ll(s){let e,t,i,a,r,o,l,n=s[17]&&Nu(s),d=!s[11]&&dl();return{c(){n&&n.c(),e=I(),t=b("a"),d&&d.c(),i=I(),a=b("img"),this.h()},l(h){n&&n.l(h),e=M(h),t=w(h,"A",{id:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var u=L(t);d&&d.l(u),i=M(u),a=w(u,"IMG",{id:!0,src:!0,alt:!0,class:!0}),u.forEach(g),this.h()},h(){f(a,"id","ui-settings-steam-icon"),Rt(a.src,r="/img/icon_steam_white.svg")||f(a,"src",r),f(a,"alt",""),f(a,"class","svelte-17zhvin"),f(t,"id","ui-settings-steam"),f(t,"target","_blank"),f(t,"rel","noopener noreferrer"),f(t,"href","https://store.steampowered.com/app/3431300/Slow_Roads/"),f(t,"alt",""),f(t,"class","svelte-17zhvin")},m(h,u){n&&n.m(h,u),E(h,e,u),E(h,t,u),d&&d.m(t,null),c(t,i),c(t,a),o||(l=G(t,"mouseup",s[35]),o=!0)},p(h,u){h[17]&&n.p(h,u),h[11]?d&&(d.d(1),d=null):d||(d=dl(),d.c(),d.m(t,i))},d(h){h&&(g(e),g(t)),n&&n.d(h),d&&d.d(),o=!1,l()}}}function Nu(s){let e,t,i,a,r,o,l=!s[10]&&nl();return{c(){e=b("a"),l&&l.c(),t=I(),i=b("img"),this.h()},l(n){e=w(n,"A",{id:!0,style:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var d=L(e);l&&l.l(d),t=M(d),i=w(d,"IMG",{id:!0,src:!0,alt:!0,class:!0}),d.forEach(g),this.h()},h(){f(i,"id","ui-settings-steam-icon"),Rt(i.src,a="/img/icon_itch_white.svg")||f(i,"src",a),f(i,"alt",""),f(i,"class","svelte-17zhvin"),f(e,"id","ui-settings-steam"),oe(e,"margin-right","1rem"),f(e,"target","_blank"),f(e,"rel","noopener noreferrer"),f(e,"href","https://topographinteractive.itch.io/slow-roads"),f(e,"alt",""),f(e,"class","svelte-17zhvin")},m(n,d){E(n,e,d),l&&l.m(e,null),c(e,t),c(e,i),r||(o=[G(e,"mouseenter",s[32]),G(e,"mouseleave",s[33]),G(e,"mouseup",s[34])],r=!0)},p(n,d){n[10]?l&&(l.d(1),l=null):l||(l=nl(),l.c(),l.m(e,t))},d(n){n&&g(e),l&&l.d(),r=!1,ot(o)}}}function nl(s){let e;return{c(){e=ee("WEB EDITION")},l(t){e=te(t,"WEB EDITION")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function dl(s){let e;return{c(){e=ee("WISHLIST")},l(t){e=te(t,"WISHLIST")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function xu(s){let e,t,i,a=s[1]&&al(s),r=s[5]&&!s[14]&&ol(s);return{c(){a&&a.c(),e=I(),r&&r.c(),t=De()},l(o){a&&a.l(o),e=M(o),r&&r.l(o),t=De()},m(o,l){a&&a.m(o,l),E(o,e,l),r&&r.m(o,l),E(o,t,l),i=!0},p(o,l){o[1]?a?(a.p(o,l),l[0]&2&&W(a,1)):(a=al(o),a.c(),W(a,1),a.m(e.parentNode,e)):a&&(Fe(),ie(a,1,1,()=>{a=null}),Ge()),o[5]&&!o[14]?r?(r.p(o,l),l[0]&16416&&W(r,1)):(r=ol(o),r.c(),W(r,1),r.m(t.parentNode,t)):r&&(Fe(),ie(r,1,1,()=>{r=null}),Ge())},i(o){i||(W(a),W(r),i=!0)},o(o){ie(a),ie(r),i=!1},d(o){o&&(g(e),g(t)),a&&a.d(o),r&&r.d(o)}}}function Ru(s,e,t){let i,a,r;ke(s,Xi,Y=>t(12,i=Y)),ke(s,ti,Y=>t(13,a=Y)),ke(s,bs,Y=>t(14,r=Y));let{showSettings:o=!1}=e,{showPrompt:l=!1}=e,{closeSettings:n=()=>{}}=e,{openSettings:d=()=>{}}=e,{onShowSplash:h=Y=>{}}=e,{showBar:u=!0}=e,m,p=0;function v(Y){t(18,p=Y.target.scrollTop)}let y=0,_=_e.hasGamepadInput?2:at.useMouse?1:0,D=!1;const C=()=>{navigator.clipboard.writeText("```\n"+Di.get()+"\n```"),console.log("Copied log to clipboard - paste & send in discord!")};let A=Be.totalVisits>10,R=!1,T=!1;const N=()=>{t(10,R=lt.hasSeenItch),t(11,T=lt.hasSeenSteam)};nt(()=>(lt.addListener("any",N),()=>{lt.removeListener("any",N)}));const j=Y=>{h(Y)},X=()=>{t(7,y=0)},O=()=>{t(7,y=1)},$=()=>{t(7,y=2)},Z=()=>{t(7,y=3)},U=()=>{t(7,y=4)},q=()=>{t(8,_=0)},V=()=>{t(8,_=1)},z=()=>{t(8,_=2)};function k(Y){yt[Y?"unshift":"push"](()=>{m=Y,t(6,m),t(18,p)})}const P=()=>{_e.lockMouse(),Le.lockScroll("settings")},B=()=>{_e.unlockMouse(!1),Le.unlockScroll("settings")},se=()=>{t(0,l=!1),t(7,y=0)},re=()=>{t(10,R=!1)},le=()=>{t(10,R=lt.hasSeenItch)},pe=()=>{lt.set("hasSeenItch",!0)},we=()=>{lt.set("hasSeenSteam",!0)},ge=Y=>{t(9,D=Y)},Q=()=>{o?n():d()},ae=()=>_e.lockMouse(),ce=()=>_e.unlockMouse(!1);return s.$$set=Y=>{"showSettings"in Y&&t(1,o=Y.showSettings),"showPrompt"in Y&&t(0,l=Y.showPrompt),"closeSettings"in Y&&t(2,n=Y.closeSettings),"openSettings"in Y&&t(3,d=Y.openSettings),"onShowSplash"in Y&&t(4,h=Y.onShowSplash),"showBar"in Y&&t(5,u=Y.showBar)},s.$$.update=()=>{s.$$.dirty[0]&262208&&m&&t(6,m.scrollTop=p,m),s.$$.dirty[0]&1&&l==!0&&t(7,y=1)},[l,o,n,d,h,u,m,y,_,D,R,T,i,a,r,v,C,A,p,j,X,O,$,Z,U,q,V,z,k,P,B,se,re,le,pe,we,ge,Q,ae,ce]}class Uu extends Ke{constructor(e){super(),Xe(this,e,Ru,xu,Ye,{showSettings:1,showPrompt:0,closeSettings:2,openSettings:3,onShowSplash:4,showBar:5},null,[-1,-1])}}function cl(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function hl(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function fl(s){let e,t,i=s[18]+"",a,r,o=s[19]+"",l;return{c(){e=b("div"),t=b("div"),a=ee(i),r=b("div"),l=ee(o),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);t=w(d,"DIV",{class:!0});var h=L(t);a=te(h,i),h.forEach(g),r=w(d,"DIV",{class:!0});var u=L(r);l=te(u,o),u.forEach(g),d.forEach(g),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(n,d){E(n,e,d),c(e,t),c(t,a),c(e,r),c(r,l)},p(n,d){d&65536&&i!==(i=n[18]+"")&&be(a,i),d&65536&&o!==(o=n[19]+"")&&be(l,o)},d(n){n&&g(e)}}}function ul(s){let e,t,i=s[18]+"",a,r,o=(s[19].toFixed?s[19].toFixed(2):s[19])+"",l;return{c(){e=b("div"),t=b("div"),a=ee(i),r=b("div"),l=ee(o),this.h()},l(n){e=w(n,"DIV",{class:!0});var d=L(e);t=w(d,"DIV",{class:!0});var h=L(t);a=te(h,i),h.forEach(g),r=w(d,"DIV",{class:!0});var u=L(r);l=te(u,o),u.forEach(g),d.forEach(g),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(n,d){E(n,e,d),c(e,t),c(t,a),c(e,r),c(r,l)},p(n,d){d&131072&&i!==(i=n[18]+"")&&be(a,i),d&131072&&o!==(o=(n[19].toFixed?n[19].toFixed(2):n[19])+"")&&be(l,o)},d(n){n&&g(e)}}}function Ou(s){let e,t,i,a="hash",r,o,l,n,d,h="pos",u,m,p,v,y,_="tile",D,C,A,R,T,N="cell",j,X,O,$,Z="midline",U,q,V,z="vehicle index",k,P=s[4].i+"",B,se,re,le,pe="head",we,ge=s[5].i+"",Q,ae,ce,Y,de="tail",J,me=s[6].i+"",Ee,ze,He,Qe="performance",$e,dt,et,di="view dist",Vt,ye,st,Tt,St,Qt="detail",jt,ci,ht,wt,ft,Bt="sim speed",Dt,hi,pt,gt,We,Ze,Ut="fps",ct,Ht,ki,Ot,Zt,mt="draw calls",ii,si,bi,wi,yi,fe="triangles",ut,Ps,ea,Oi,Vi,oo="geometries",ss,Ns,ta,Hi,ro="queue",ia,zi,Fi,lo="jobs",as,xs,sa,Gi,Bi,no="priority jobs",os,Rs,aa,qi,co="scene",oa,Us,Wi,ho="vehicle",ra,Os,Si,fo="Press F4 to hide this panel",rs=Oe(Object.entries(s[16])),Pt=[];for(let Ie=0;Ie<rs.length;Ie+=1)Pt[Ie]=fl(hl(s,rs,Ie));let ls=Oe(Object.entries(s[17])),Nt=[];for(let Ie=0;Ie<ls.length;Ie+=1)Nt[Ie]=ul(cl(s,ls,Ie));return{c(){e=b("div"),t=b("div"),i=b("div"),i.textContent=a,r=b("div"),o=ee(s[0]),l=I(),n=b("div"),d=b("div"),d.textContent=h,u=b("div"),m=ee(s[1]),p=I(),v=b("div"),y=b("div"),y.textContent=_,D=b("div"),C=ee(s[2]),A=I(),R=b("div"),T=b("div"),T.textContent=N,j=b("div"),X=ee(s[3]),O=I(),$=b("div"),$.textContent=Z,U=I(),q=b("div"),V=b("div"),V.textContent=z,k=b("div"),B=ee(P),se=I(),re=b("div"),le=b("div"),le.textContent=pe,we=b("div"),Q=ee(ge),ae=I(),ce=b("div"),Y=b("div"),Y.textContent=de,J=b("div"),Ee=ee(me),ze=I(),He=b("div"),He.textContent=Qe,$e=I(),dt=b("div"),et=b("div"),et.textContent=di,Vt=b("div"),ye=ee(s[7]),st=I(),Tt=b("div"),St=b("div"),St.textContent=Qt,jt=b("div"),ci=ee(s[8]),ht=I(),wt=b("div"),ft=b("div"),ft.textContent=Bt,Dt=b("div"),hi=ee(s[9]),pt=ee("x"),gt=I(),We=b("div"),Ze=b("div"),Ze.textContent=Ut,ct=b("div"),Ht=ee(s[10]),ki=I(),Ot=b("div"),Zt=b("div"),Zt.textContent=mt,ii=b("div"),si=ee(s[11]),bi=I(),wi=b("div"),yi=b("div"),yi.textContent=fe,ut=b("div"),Ps=ee(s[12]),ea=I(),Oi=b("div"),Vi=b("div"),Vi.textContent=oo,ss=b("div"),Ns=ee(s[13]),ta=I(),Hi=b("div"),Hi.textContent=ro,ia=I(),zi=b("div"),Fi=b("div"),Fi.textContent=lo,as=b("div"),xs=ee(s[14]),sa=I(),Gi=b("div"),Bi=b("div"),Bi.textContent=no,os=b("div"),Rs=ee(s[15]),aa=I(),qi=b("div"),qi.textContent=co,oa=I();for(let Ie=0;Ie<Pt.length;Ie+=1)Pt[Ie].c();Us=I(),Wi=b("div"),Wi.textContent=ho,ra=I();for(let Ie=0;Ie<Nt.length;Ie+=1)Nt[Ie].c();Os=I(),Si=b("div"),Si.textContent=fo,this.h()},l(Ie){e=w(Ie,"DIV",{class:!0});var ue=L(e);t=w(ue,"DIV",{class:!0});var Pe=L(t);i=w(Pe,"DIV",{class:!0,"data-svelte-h":!0}),K(i)!=="svelte-1wk88r1"&&(i.textContent=a),r=w(Pe,"DIV",{class:!0});var Ii=L(r);o=te(Ii,s[0]),Ii.forEach(g),Pe.forEach(g),l=M(ue),n=w(ue,"DIV",{class:!0});var la=L(n);d=w(la,"DIV",{class:!0,"data-svelte-h":!0}),K(d)!=="svelte-1g3ewex"&&(d.textContent=h),u=w(la,"DIV",{class:!0});var uo=L(u);m=te(uo,s[1]),uo.forEach(g),la.forEach(g),p=M(ue),v=w(ue,"DIV",{class:!0});var na=L(v);y=w(na,"DIV",{class:!0,"data-svelte-h":!0}),K(y)!=="svelte-1jksrql"&&(y.textContent=_),D=w(na,"DIV",{class:!0});var vo=L(D);C=te(vo,s[2]),vo.forEach(g),na.forEach(g),A=M(ue),R=w(ue,"DIV",{class:!0});var da=L(R);T=w(da,"DIV",{class:!0,"data-svelte-h":!0}),K(T)!=="svelte-l9fhq9"&&(T.textContent=N),j=w(da,"DIV",{class:!0});var go=L(j);X=te(go,s[3]),go.forEach(g),da.forEach(g),O=M(ue),$=w(ue,"DIV",{class:!0,"data-svelte-h":!0}),K($)!=="svelte-1fe9op8"&&($.textContent=Z),U=M(ue),q=w(ue,"DIV",{class:!0});var ca=L(q);V=w(ca,"DIV",{class:!0,"data-svelte-h":!0}),K(V)!=="svelte-nhrrjr"&&(V.textContent=z),k=w(ca,"DIV",{class:!0});var mo=L(k);B=te(mo,P),mo.forEach(g),ca.forEach(g),se=M(ue),re=w(ue,"DIV",{class:!0});var ha=L(re);le=w(ha,"DIV",{class:!0,"data-svelte-h":!0}),K(le)!=="svelte-19s95zn"&&(le.textContent=pe),we=w(ha,"DIV",{class:!0});var po=L(we);Q=te(po,ge),po.forEach(g),ha.forEach(g),ae=M(ue),ce=w(ue,"DIV",{class:!0});var fa=L(ce);Y=w(fa,"DIV",{class:!0,"data-svelte-h":!0}),K(Y)!=="svelte-145fhfv"&&(Y.textContent=de),J=w(fa,"DIV",{class:!0});var _o=L(J);Ee=te(_o,me),_o.forEach(g),fa.forEach(g),ze=M(ue),He=w(ue,"DIV",{class:!0,"data-svelte-h":!0}),K(He)!=="svelte-m5yv1e"&&(He.textContent=Qe),$e=M(ue),dt=w(ue,"DIV",{class:!0});var ua=L(dt);et=w(ua,"DIV",{class:!0,"data-svelte-h":!0}),K(et)!=="svelte-pok5e0"&&(et.textContent=di),Vt=w(ua,"DIV",{class:!0});var bo=L(Vt);ye=te(bo,s[7]),bo.forEach(g),ua.forEach(g),st=M(ue),Tt=w(ue,"DIV",{class:!0});var va=L(Tt);St=w(va,"DIV",{class:!0,"data-svelte-h":!0}),K(St)!=="svelte-1e1xn7y"&&(St.textContent=Qt),jt=w(va,"DIV",{class:!0});var wo=L(jt);ci=te(wo,s[8]),wo.forEach(g),va.forEach(g),ht=M(ue),wt=w(ue,"DIV",{class:!0});var ga=L(wt);ft=w(ga,"DIV",{class:!0,"data-svelte-h":!0}),K(ft)!=="svelte-zjyrxb"&&(ft.textContent=Bt),Dt=w(ga,"DIV",{class:!0});var ma=L(Dt);hi=te(ma,s[9]),pt=te(ma,"x"),ma.forEach(g),ga.forEach(g),gt=M(ue),We=w(ue,"DIV",{class:!0});var pa=L(We);Ze=w(pa,"DIV",{class:!0,"data-svelte-h":!0}),K(Ze)!=="svelte-1r6mdog"&&(Ze.textContent=Ut),ct=w(pa,"DIV",{class:!0});var yo=L(ct);Ht=te(yo,s[10]),yo.forEach(g),pa.forEach(g),ki=M(ue),Ot=w(ue,"DIV",{class:!0});var _a=L(Ot);Zt=w(_a,"DIV",{class:!0,"data-svelte-h":!0}),K(Zt)!=="svelte-1a9hcos"&&(Zt.textContent=mt),ii=w(_a,"DIV",{class:!0});var So=L(ii);si=te(So,s[11]),So.forEach(g),_a.forEach(g),bi=M(ue),wi=w(ue,"DIV",{class:!0});var ba=L(wi);yi=w(ba,"DIV",{class:!0,"data-svelte-h":!0}),K(yi)!=="svelte-1l1j0g6"&&(yi.textContent=fe),ut=w(ba,"DIV",{class:!0});var Do=L(ut);Ps=te(Do,s[12]),Do.forEach(g),ba.forEach(g),ea=M(ue),Oi=w(ue,"DIV",{class:!0});var wa=L(Oi);Vi=w(wa,"DIV",{class:!0,"data-svelte-h":!0}),K(Vi)!=="svelte-13w33n5"&&(Vi.textContent=oo),ss=w(wa,"DIV",{class:!0});var Lo=L(ss);Ns=te(Lo,s[13]),Lo.forEach(g),wa.forEach(g),ta=M(ue),Hi=w(ue,"DIV",{class:!0,"data-svelte-h":!0}),K(Hi)!=="svelte-1gkc7zn"&&(Hi.textContent=ro),ia=M(ue),zi=w(ue,"DIV",{class:!0});var ya=L(zi);Fi=w(ya,"DIV",{class:!0,"data-svelte-h":!0}),K(Fi)!=="svelte-veharl"&&(Fi.textContent=lo),as=w(ya,"DIV",{class:!0});var Co=L(as);xs=te(Co,s[14]),Co.forEach(g),ya.forEach(g),sa=M(ue),Gi=w(ue,"DIV",{class:!0});var Sa=L(Gi);Bi=w(Sa,"DIV",{class:!0,"data-svelte-h":!0}),K(Bi)!=="svelte-1fnad0n"&&(Bi.textContent=no),os=w(Sa,"DIV",{class:!0});var ko=L(os);Rs=te(ko,s[15]),ko.forEach(g),Sa.forEach(g),aa=M(ue),qi=w(ue,"DIV",{class:!0,"data-svelte-h":!0}),K(qi)!=="svelte-7gmbxc"&&(qi.textContent=co),oa=M(ue);for(let ji=0;ji<Pt.length;ji+=1)Pt[ji].l(ue);Us=M(ue),Wi=w(ue,"DIV",{class:!0,"data-svelte-h":!0}),K(Wi)!=="svelte-zzbumo"&&(Wi.textContent=ho),ra=M(ue);for(let ji=0;ji<Nt.length;ji+=1)Nt[ji].l(ue);Os=M(ue),Si=w(ue,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(Si)!=="svelte-19369qr"&&(Si.textContent=fo),ue.forEach(g),this.h()},h(){f(i,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(t,"class","debug-row svelte-1yramsp"),f(d,"class","debug-label svelte-1yramsp"),f(u,"class","debug-val svelte-1yramsp"),f(n,"class","debug-row svelte-1yramsp"),f(y,"class","debug-label svelte-1yramsp"),f(D,"class","debug-val svelte-1yramsp"),f(v,"class","debug-row svelte-1yramsp"),f(T,"class","debug-label svelte-1yramsp"),f(j,"class","debug-val svelte-1yramsp"),f(R,"class","debug-row svelte-1yramsp"),f($,"class","debug-section svelte-1yramsp"),f(V,"class","debug-label svelte-1yramsp"),f(k,"class","debug-val svelte-1yramsp"),f(q,"class","debug-row svelte-1yramsp"),f(le,"class","debug-label svelte-1yramsp"),f(we,"class","debug-val svelte-1yramsp"),f(re,"class","debug-row svelte-1yramsp"),f(Y,"class","debug-label svelte-1yramsp"),f(J,"class","debug-val svelte-1yramsp"),f(ce,"class","debug-row svelte-1yramsp"),f(He,"class","debug-section svelte-1yramsp"),f(et,"class","debug-label svelte-1yramsp"),f(Vt,"class","debug-val svelte-1yramsp"),f(dt,"class","debug-row svelte-1yramsp"),f(St,"class","debug-label svelte-1yramsp"),f(jt,"class","debug-val svelte-1yramsp"),f(Tt,"class","debug-row svelte-1yramsp"),f(ft,"class","debug-label svelte-1yramsp"),f(Dt,"class","debug-val svelte-1yramsp"),f(wt,"class","debug-row svelte-1yramsp"),f(Ze,"class","debug-label svelte-1yramsp"),f(ct,"class","debug-val svelte-1yramsp"),f(We,"class","debug-row svelte-1yramsp"),f(Zt,"class","debug-label svelte-1yramsp"),f(ii,"class","debug-val svelte-1yramsp"),f(Ot,"class","debug-row svelte-1yramsp"),f(yi,"class","debug-label svelte-1yramsp"),f(ut,"class","debug-val svelte-1yramsp"),f(wi,"class","debug-row svelte-1yramsp"),f(Vi,"class","debug-label svelte-1yramsp"),f(ss,"class","debug-val svelte-1yramsp"),f(Oi,"class","debug-row svelte-1yramsp"),f(Hi,"class","debug-section svelte-1yramsp"),f(Fi,"class","debug-label svelte-1yramsp"),f(as,"class","debug-val svelte-1yramsp"),f(zi,"class","debug-row svelte-1yramsp"),f(Bi,"class","debug-label svelte-1yramsp"),f(os,"class","debug-val svelte-1yramsp"),f(Gi,"class","debug-row svelte-1yramsp"),f(qi,"class","debug-section svelte-1yramsp"),f(Wi,"class","debug-section svelte-1yramsp"),f(Si,"class","debug-row debug-label svelte-1yramsp"),oe(Si,"font-style","italic"),oe(Si,"margin-top","1rem"),f(e,"class","debug-cont svelte-1yramsp")},m(Ie,ue){E(Ie,e,ue),c(e,t),c(t,i),c(t,r),c(r,o),c(e,l),c(e,n),c(n,d),c(n,u),c(u,m),c(e,p),c(e,v),c(v,y),c(v,D),c(D,C),c(e,A),c(e,R),c(R,T),c(R,j),c(j,X),c(e,O),c(e,$),c(e,U),c(e,q),c(q,V),c(q,k),c(k,B),c(e,se),c(e,re),c(re,le),c(re,we),c(we,Q),c(e,ae),c(e,ce),c(ce,Y),c(ce,J),c(J,Ee),c(e,ze),c(e,He),c(e,$e),c(e,dt),c(dt,et),c(dt,Vt),c(Vt,ye),c(e,st),c(e,Tt),c(Tt,St),c(Tt,jt),c(jt,ci),c(e,ht),c(e,wt),c(wt,ft),c(wt,Dt),c(Dt,hi),c(Dt,pt),c(e,gt),c(e,We),c(We,Ze),c(We,ct),c(ct,Ht),c(e,ki),c(e,Ot),c(Ot,Zt),c(Ot,ii),c(ii,si),c(e,bi),c(e,wi),c(wi,yi),c(wi,ut),c(ut,Ps),c(e,ea),c(e,Oi),c(Oi,Vi),c(Oi,ss),c(ss,Ns),c(e,ta),c(e,Hi),c(e,ia),c(e,zi),c(zi,Fi),c(zi,as),c(as,xs),c(e,sa),c(e,Gi),c(Gi,Bi),c(Gi,os),c(os,Rs),c(e,aa),c(e,qi),c(e,oa);for(let Pe=0;Pe<Pt.length;Pe+=1)Pt[Pe]&&Pt[Pe].m(e,null);c(e,Us),c(e,Wi),c(e,ra);for(let Pe=0;Pe<Nt.length;Pe+=1)Nt[Pe]&&Nt[Pe].m(e,null);c(e,Os),c(e,Si)},p(Ie,[ue]){if(ue&1&&be(o,Ie[0]),ue&2&&be(m,Ie[1]),ue&4&&be(C,Ie[2]),ue&8&&be(X,Ie[3]),ue&16&&P!==(P=Ie[4].i+"")&&be(B,P),ue&32&&ge!==(ge=Ie[5].i+"")&&be(Q,ge),ue&64&&me!==(me=Ie[6].i+"")&&be(Ee,me),ue&128&&be(ye,Ie[7]),ue&256&&be(ci,Ie[8]),ue&512&&be(hi,Ie[9]),ue&1024&&be(Ht,Ie[10]),ue&2048&&be(si,Ie[11]),ue&4096&&be(Ps,Ie[12]),ue&8192&&be(Ns,Ie[13]),ue&16384&&be(xs,Ie[14]),ue&32768&&be(Rs,Ie[15]),ue&65536){rs=Oe(Object.entries(Ie[16]));let Pe;for(Pe=0;Pe<rs.length;Pe+=1){const Ii=hl(Ie,rs,Pe);Pt[Pe]?Pt[Pe].p(Ii,ue):(Pt[Pe]=fl(Ii),Pt[Pe].c(),Pt[Pe].m(e,Us))}for(;Pe<Pt.length;Pe+=1)Pt[Pe].d(1);Pt.length=rs.length}if(ue&131072){ls=Oe(Object.entries(Ie[17]));let Pe;for(Pe=0;Pe<ls.length;Pe+=1){const Ii=cl(Ie,ls,Pe);Nt[Pe]?Nt[Pe].p(Ii,ue):(Nt[Pe]=ul(Ii),Nt[Pe].c(),Nt[Pe].m(e,Os))}for(;Pe<Nt.length;Pe+=1)Nt[Pe].d(1);Nt.length=ls.length}},i:ve,o:ve,d(Ie){Ie&&g(e),bt(Pt,Ie),bt(Nt,Ie)}}}function Vu(s,e,t){let i,a,r,o,l,n,d,h,u,m,p,v,y,_,D,C,A,R;return ke(s,on,T=>t(0,i=T)),ke(s,tn,T=>t(1,a=T)),ke(s,sn,T=>t(2,r=T)),ke(s,an,T=>t(3,o=T)),ke(s,Xa,T=>t(4,l=T)),ke(s,en,T=>t(5,n=T)),ke(s,$l,T=>t(6,d=T)),ke(s,rn,T=>t(7,h=T)),ke(s,ln,T=>t(8,u=T)),ke(s,id,T=>t(9,m=T)),ke(s,Ka,T=>t(10,p=T)),ke(s,Ql,T=>t(11,v=T)),ke(s,Zl,T=>t(12,y=T)),ke(s,Jl,T=>t(13,_=T)),ke(s,Qa,T=>t(14,D=T)),ke(s,Ta,T=>t(15,C=T)),ke(s,sd,T=>t(16,A=T)),ke(s,ad,T=>t(17,R=T)),[i,a,r,o,l,n,d,h,u,m,p,v,y,_,D,C,A,R]}class Hu extends Ke{constructor(e){super(),Xe(this,e,Vu,Ou,Ye,{})}}function zu(s){let e,t,i,a,r;return{c(){e=b("div"),t=Vs("svg"),i=Vs("g"),a=Vs("polyline"),r=Vs("circle"),this.h()},l(o){e=w(o,"DIV",{id:!0,style:!0,class:!0});var l=L(e);t=Hs(l,"svg",{viewBox:!0,width:!0,height:!0});var n=L(t);i=Hs(n,"g",{transform:!0});var d=L(i);a=Hs(d,"polyline",{style:!0,points:!0,transform:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,fill:!0}),L(a).forEach(g),r=Hs(d,"circle",{fill:!0,r:!0}),L(r).forEach(g),d.forEach(g),n.forEach(g),l.forEach(g),this.h()},h(){oe(a,"filter","drop-shadow( 0px 0px 6px var(--sr-white) )"),f(a,"points",""),f(a,"transform","translate(0 0)"),f(a,"stroke","var(--sr-white)"),f(a,"stroke-width",10),f(a,"stroke-linecap","round"),f(a,"fill","none"),f(r,"fill","var(--sr-primary)"),f(r,"r","2"),f(i,"transform","translate(80 96) scale(-0.5 -0.5)"),f(t,"viewBox","0 0 160 160"),f(t,"width","100%"),f(t,"height","100%"),f(e,"id","upcoming-container"),oe(e,"opacity",s[1]?"1":"0"),f(e,"class","svelte-1wl5x4o"),x(e,"upcoming-top",s[0]==1),x(e,"upcoming-bottom",s[0]==0)},m(o,l){E(o,e,l),c(e,t),c(t,i),c(i,a),s[5](a),c(i,r),s[6](r),s[7](t)},p(o,[l]){l&2&&oe(e,"opacity",o[1]?"1":"0"),l&1&&x(e,"upcoming-top",o[0]==1),l&1&&x(e,"upcoming-bottom",o[0]==0)},i:ve,o:ve,d(o){o&&g(e),s[5](null),s[6](null),s[7](null)}}}const Ea=16,ns=16;function Fu(s,e,t){let{position:i=1}=e,a=!0,r,o,l,n;const d=1/ns;class h{constructor(D,C,A,R){F(this,"svg");F(this,"lineDOM");F(this,"underlineDOM");F(this,"points");F(this,"origin",{x:0,z:0});F(this,"seenIndex",0);F(this,"loadedNode",null);F(this,"baseA");F(this,"subNode",0);F(this,"angles",[]);F(this,"pos",{x:0,y:0});F(this,"ticking",!1);F(this,"onLoadProgressBound",this.onLoadProgress.bind(this));F(this,"lerp");F(this,"i");F(this,"l");F(this,"l1");F(this,"p");F(this,"pA");F(this,"tA");F(this,"transform");F(this,"progressCounter",0);F(this,"tickTimer",0);F(this,"onTickBound",this.tick.bind(this));this.svg=D,this.underlineDOM=C,this.lineDOM=A,this.points=this.lineDOM.points,this.circleDOM=R,this.loadedNode=Me.vehicleNode,this.seenIndex=Me.vehicleNode.i,this.baseA=Me.vehicleNode.a,this.angles.push(this.baseA),this.pA=this.baseA,this.pos.x=this.loadedNode.p.x,this.pos.y=this.loadedNode.p.z,_i.addListener(this.onLoadProgressBound),this.onLoadProgress(_i.value)}onLoadProgress(D){D<1&&this.ticking?(Je.removeSlowListener(this.onTickBound),this.ticking=!1):this.ticking||(Je.addSlowListener(this.onTickBound),this.ticking=!0)}makePoint(D,C){let A=this.svg.createSVGPoint();return A.x=D,A.y=C,A}destroy(){Je.removeSlowListener(this.onTickBound),_i.removeListener(this.onLoadProgressBound)}tick(){if(this.lerp=Math.floor(Ad(H.position.x,H.position.z,Me.vehicleNode)*ns),!(this.loadedNode.i==Me.vehicleNode.i+Ea&&this.lerp<=this.subNode)){for(;this.loadedNode.i<Me.vehicleNode.i+Ea;){for(this.i=this.subNode;this.i<ns;this.i++)this.l=this.i/ns,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);this.loadedNode=this.loadedNode.next,this.progressCounter++,this.progressCounter>100&&Math.abs(this.loadedNode.a-this.baseA)<.1&&(this.baseA=this.loadedNode.a,this.progressCounter=0),this.subNode=0}for(this.i=this.subNode;this.i<this.lerp;this.i++)this.l=this.i/ns,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);for(this.subNode=this.lerp;this.points.length>Ea*ns;)this.points.removeItem(0),this.angles.shift(),this.pos=this.points.getItem(0)}this.pA=this.pA*.95+this.angles[0]*.05,this.transform="rotate("+(90-this.pA*180/Math.PI)+")",this.transform+=" translate("+this.pos.x*-1+" "+this.pos.y*-1+")",this.lineDOM.setAttribute("transform",this.transform),this.circleDOM.setAttribute("cx",this.pos.x),this.circleDOM.setAttribute("cy",this.pos.y),this.circleDOM.setAttribute("transform",this.transform)}}function u(){t(1,a=ne.showUpcomingRoad==Mo.ALWAYS||ne.showUpcomingRoad==Mo.MANUAL&&!Ft.value)}let m=null;nt(()=>(m||(m=new h(r,o,l,n)),ne.addListener("showUpcomingRoad",u),Ft.addListener(u),()=>{m&&m.destroy(),ne.removeListener("showUpcomingRoad",u),Ft.addListener(u)}));function p(_){yt[_?"unshift":"push"](()=>{l=_,t(3,l)})}function v(_){yt[_?"unshift":"push"](()=>{n=_,t(4,n)})}function y(_){yt[_?"unshift":"push"](()=>{r=_,t(2,r)})}return s.$$set=_=>{"position"in _&&t(0,i=_.position)},[i,a,r,l,n,p,v,y]}class Gu extends Ke{constructor(e){super(),Xe(this,e,Fu,zu,Ye,{position:0})}}function vl(s){let e,t,i,a,r,o=s[1]==!1&&gl(s),l=s[0]==Te.UTurn&&bl(),n=s[0]==Te.Onward&&wl();return{c(){e=b("div"),o&&o.c(),t=I(),l&&l.c(),i=I(),n&&n.c(),this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);o&&o.l(h),t=M(h),l&&l.l(h),i=M(h),n&&n.l(h),h.forEach(g),this.h()},h(){f(e,"class","prompt-main svelte-1bwut3z")},m(d,h){E(d,e,h),o&&o.m(e,null),c(e,t),l&&l.m(e,null),c(e,i),n&&n.m(e,null),r=!0},p(d,h){d[1]==!1?o?o.p(d,h):(o=gl(d),o.c(),o.m(e,t)):o&&(o.d(1),o=null),d[0]==Te.UTurn?l||(l=bl(),l.c(),l.m(e,i)):l&&(l.d(1),l=null),d[0]==Te.Onward?n||(n=wl(),n.c(),n.m(e,null)):n&&(n.d(1),n=null)},i(d){r||(d&&Ci(()=>{r&&(a||(a=ei(e,At,{duration:500},!0)),a.run(1))}),r=!0)},o(d){d&&(a||(a=ei(e,At,{duration:500},!1)),a.run(0)),r=!1},d(d){d&&g(e),o&&o.d(),l&&l.d(),n&&n.d(),d&&a&&a.end()}}}function gl(s){let e,t,i,a=s[0]==Te.Intro&&ml(s),r=s[0]==Te.Reset&&pl(),o=s[0]==Te.Boost&&_l();return{c(){a&&a.c(),e=I(),r&&r.c(),t=I(),o&&o.c(),i=De()},l(l){a&&a.l(l),e=M(l),r&&r.l(l),t=M(l),o&&o.l(l),i=De()},m(l,n){a&&a.m(l,n),E(l,e,n),r&&r.m(l,n),E(l,t,n),o&&o.m(l,n),E(l,i,n)},p(l,n){l[0]==Te.Intro?a||(a=ml(l),a.c(),a.m(e.parentNode,e)):a&&(a.d(1),a=null),l[0]==Te.Reset?r||(r=pl(),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null),l[0]==Te.Boost?o||(o=_l(),o.c(),o.m(i.parentNode,i)):o&&(o.d(1),o=null)},d(l){l&&(g(e),g(t),g(i)),a&&a.d(l),r&&r.d(l),o&&o.d(l)}}}function ml(s){let e,t,i='<div class="prompt-intro-key-group svelte-1bwut3z" style="margin-top: -5.5rem; margin-bottom: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">W</div></div> <div class="prompt-intro-key-group svelte-1bwut3z" style="gap: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">A</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">S</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">D</div></div> <div class="prompt-label svelte-1bwut3z">Drive</div>',a,r,o,l='<div class="prompt-intro-key-group svelte-1bwut3z"><div class="prompt-indicator prompt-key svelte-1bwut3z">Q</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">E</div></div> <div class="prompt-label svelte-1bwut3z">Change scene</div>';function n(u,m){return Bu}let h=n()(s);return{c(){e=b("div"),t=b("div"),t.innerHTML=i,a=I(),h.c(),r=I(),o=b("div"),o.innerHTML=l,this.h()},l(u){e=w(u,"DIV",{class:!0});var m=L(e);t=w(m,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-1bhx1mg"&&(t.innerHTML=i),a=M(m),h.l(m),r=M(m),o=w(m,"DIV",{class:!0,"data-svelte-h":!0}),K(o)!=="svelte-ipq03a"&&(o.innerHTML=l),m.forEach(g),this.h()},h(){f(t,"class","prompt-intro-group svelte-1bwut3z"),f(o,"class","prompt-intro-group svelte-1bwut3z"),f(e,"class","prompt-intro svelte-1bwut3z")},m(u,m){E(u,e,m),c(e,t),c(e,a),h.m(e,null),c(e,r),c(e,o)},d(u){u&&g(e),h.d()}}}function Bu(s){let e,t='<div class="prompt-indicator prompt-key svelte-1bwut3z">F</div> <div class="prompt-label svelte-1bwut3z">Autodrive</div>';return{c(){e=b("div"),e.innerHTML=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-14wluom"&&(e.innerHTML=t),this.h()},h(){f(e,"class","prompt-intro-group svelte-1bwut3z")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function pl(s){let e,t="R",i,a,r="Return to the road";return{c(){e=b("div"),e.textContent=t,i=I(),a=b("div"),a.textContent=r,this.h()},l(o){e=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-10ltmgr"&&(e.textContent=t),i=M(o),a=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-191j6e8"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,l){E(o,e,l),E(o,i,l),E(o,a,l)},d(o){o&&(g(e),g(i),g(a))}}}function _l(s){let e,t="Shift",i,a,r="Hold to boost";return{c(){e=b("div"),e.textContent=t,i=I(),a=b("div"),a.textContent=r,this.h()},l(o){e=w(o,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(e)!=="svelte-1io7xvc"&&(e.textContent=t),i=M(o),a=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-x75hd1"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),oe(e,"max-width","100%"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,l){E(o,e,l),E(o,i,l),E(o,a,l)},d(o){o&&(g(e),g(i),g(a))}}}function bl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="/img/ico_uturn.svg"/>',i,a,r="Turn back";return{c(){e=b("div"),e.innerHTML=t,i=I(),a=b("div"),a.textContent=r,this.h()},l(o){e=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1d3i2xq"&&(e.innerHTML=t),i=M(o),a=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-138exdi"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,l){E(o,e,l),E(o,i,l),E(o,a,l)},d(o){o&&(g(e),g(i),g(a))}}}function wl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="/img/ico_onwards.svg"/>',i,a,r="Ever onward";return{c(){e=b("div"),e.innerHTML=t,i=I(),a=b("div"),a.textContent=r,this.h()},l(o){e=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1jx2teq"&&(e.innerHTML=t),i=M(o),a=w(o,"DIV",{class:!0,"data-svelte-h":!0}),K(a)!=="svelte-miq92b"&&(a.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(a,"class","prompt-label svelte-1bwut3z")},m(o,l){E(o,e,l),E(o,i,l),E(o,a,l)},d(o){o&&(g(e),g(i),g(a))}}}function qu(s){let e,t=s[0]>Te.None&&vl(s);return{c(){t&&t.c(),e=De()},l(i){t&&t.l(i),e=De()},m(i,a){t&&t.m(i,a),E(i,e,a)},p(i,[a]){i[0]>Te.None?t?(t.p(i,a),a&1&&W(t,1)):(t=vl(i),t.c(),W(t,1),t.m(e.parentNode,e)):t&&(Fe(),ie(t,1,1,()=>{t=null}),Ge())},i(i){W(t)},o(i){ie(t)},d(i){i&&g(e),t&&t.d(i)}}}function Wu(s,e,t){let i;ke(s,ti,r=>t(1,i=r));let a=Te.None;return nt(()=>{function r(o){t(0,a=o)}return tt.addListener(r),()=>{tt.removeListener(r)}}),[a,i]}class ju extends Ke{constructor(e){super(),Xe(this,e,Wu,qu,Ye,{})}}function Yu(s){let e,t=`<br class="svelte-nq8k2y"/>
                        The live event has now ended and leaderboards are disabled.<br class="svelte-nq8k2y"/><br class="svelte-nq8k2y"/>
                        Join the Discord server to be notified of the next one!`;return{c(){e=b("div"),e.innerHTML=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1r85705"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-minititle svelte-nq8k2y")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function yl(s){let e,t,i;return{c(){e=b("div"),t=I(),i=b("div"),this.h()},l(a){e=w(a,"DIV",{id:!0,class:!0}),L(e).forEach(g),t=M(a),i=w(a,"DIV",{id:!0,class:!0}),L(i).forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-nq8k2y"),f(i,"id","splash-bg"),f(i,"class","svelte-nq8k2y")},m(a,r){E(a,e,r),E(a,t,r),E(a,i,r)},d(a){a&&(g(e),g(t),g(i))}}}function Ku(s){let e,t,i,a,r,o,l,n,d,h,u="Driftmas 2025",m,p,v,y=s[6]?"continue":"begin",_,D,C,A,R,T,N,j,X,O,$="CC BY-NC-ND 4.0 International License",Z,U,q='from <a class="splash-smallprint-link svelte-nq8k2y" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2025',V,z,k=`<a target="_blank" rel="noopener noreferrer" href="https://discord.gg/TNf9bBrZmR" alt="" class="splash-main-button svelte-nq8k2y"><img src="/img/icon_discord_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Join the Discord</a> <a href="#about" class="splash-main-button svelte-nq8k2y" style="padding-top: 2rem;"><span style="font-size: 1.5rem" class="svelte-nq8k2y">Rules &amp; Prizes</span> <br class="svelte-nq8k2y"/> <span style="font-size: 2rem" class="svelte-nq8k2y">▾</span></a> <a target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/" alt="" class="splash-main-button svelte-nq8k2y"><img src="/img/icon_steam_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Wishlist on Steam</a>`,P,B,se=`<div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black);"><div class="splash-body-wrapper svelte-nq8k2y" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-nq8k2y"></div> <div class="splash-blurb-corner-tr svelte-nq8k2y"></div> <div class="splash-blurb svelte-nq8k2y"><strong class="svelte-nq8k2y">Driftmas</strong> is the annual Slow Roads winter rally event. Compete to set the fastest time on the extra-slippery 5km track for a chance to win prizes and immortalisation in the game!</div> <div class="splash-blurb-corner-bl svelte-nq8k2y"></div> <div class="splash-blurb-corner-br svelte-nq8k2y"></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">The event is now over!</div> <div class="splash-body-text svelte-nq8k2y">Congratulations to the winners! This year&#39;s event was by far the biggest, with <strong class="svelte-nq8k2y">over 3,800</strong> taking part, completing <strong class="svelte-nq8k2y">over 8,500</strong> runs, and making <strong class="svelte-nq8k2y">over 75,000</strong> attempts. Thanks to all for taking part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        The server will remain active for the rest of January, at which point this page will be retired to an offline version.
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        More community events are planned for the future - make sure you join the Discord server to be notified and take part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        You can try the previous events here:
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas24.slowroads.io">Driftmas 2024</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas23.slowroads.io">Driftmas 2023</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas22.slowroads.io">Driftmas 2022</a><br class="svelte-nq8k2y"/></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black)"><div class="splash-body-wrapper svelte-nq8k2y" style="text-align: center; font-size: 1.1rem;"><div class="splash-body-header svelte-nq8k2y">Champions</div> <div class="splash-two-cols svelte-nq8k2y"><div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">GAMEPAD</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">NIIOH</span><br class="svelte-nq8k2y"/>03:23:946</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">meehdrescherstudios</span><br class="svelte-nq8k2y"/>03:25:640</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">mattsg</span><br class="svelte-nq8k2y"/>03:27:633</span></div></div> <div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">KEYBOARD + MOUSE</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">drift__</span><br class="svelte-nq8k2y"/>03:25:274</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">AccountableMenace</span><br class="svelte-nq8k2y"/>03:27:321</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">Ena</span><br class="svelte-nq8k2y"/>03:28:909</span></div></div></div> <br class="svelte-nq8k2y"/> <div class="splash-body-text svelte-nq8k2y" style="font-style: italic; font-size: 0.9rem;">Champions receive Discord Nitro and the top 20 receive keys for the Steam release of Slow Roads!</div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">Tips &amp; Tricks</div> <div class="splash-body-bullets svelte-nq8k2y"><div class="splash-body-bullet svelte-nq8k2y">Deep snow will drag your wheels - try to stay central in the road and avoid berms</div> <div class="splash-body-bullet svelte-nq8k2y">Try to drive slowly and steadily to minimise crashes</div> <div class="splash-body-bullet svelte-nq8k2y">Avoid braking while turning - brake early and accelerate through the corner</div> <div class="splash-body-bullet svelte-nq8k2y">Tap the handbrake to kick the rear out into a turn</div> <div class="splash-body-bullet svelte-nq8k2y">Combine the handbrake with regular braking to slow more quickly</div> <div class="splash-body-bullet svelte-nq8k2y">Braking early and steering around a corner is usually faster than skidding</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget you can tweak control settings to your liking</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget there is a boost button</div> <div class="splash-body-bullet svelte-nq8k2y">If you make a mistake, complete the run anyway; the best practice is through repetition of the whole route</div> <div class="splash-body-bullet svelte-nq8k2y">If you keep crashing, focus on completing entire runs slowly and carefully before gradually increasing speed</div> <div class="splash-body-bullet svelte-nq8k2y">Different camera angles or settings may feel easier to control - try a few alternatives</div> <div class="splash-body-bullet svelte-nq8k2y">Different weathers do not have different physics conditions but can affect visibility - see which you prefer (use Q and E to switch)</div> <div class="splash-body-bullet svelte-nq8k2y">Bored of the normal route? Add #samtfird to the end of the URL and refresh the page for an inverted route. You can also try #nosnow or #allsnow.</div></div></div></div>`,re,le,pe,we,ge=Yu(),Q=!s[6]&&yl();return{c(){e=b("div"),t=b("div"),i=b("div"),a=b("canvas"),r=I(),o=b("div"),l=b("img"),d=I(),h=b("div"),h.textContent=u,m=I(),p=I(),v=b("div"),_=ee(y),D=I(),ge&&ge.c(),C=I(),A=b("div"),R=b("span"),T=ee(Xt),N=I(),j=b("br"),X=ee(`\r
                This work is licensed under a `),O=b("a"),O.textContent=$,Z=I(),U=b("div"),U.innerHTML=q,V=I(),z=b("div"),z.innerHTML=k,P=I(),B=b("div"),B.innerHTML=se,re=I(),Q&&Q.c(),this.h()},l(ae){e=w(ae,"DIV",{id:!0,class:!0});var ce=L(e);t=w(ce,"DIV",{id:!0,class:!0});var Y=L(t);i=w(Y,"DIV",{id:!0,class:!0});var de=L(i);a=w(de,"CANVAS",{id:!0,class:!0}),L(a).forEach(g),r=M(de),o=w(de,"DIV",{id:!0,class:!0});var J=L(o);l=w(J,"IMG",{class:!0,src:!0,alt:!0}),d=M(J),h=w(J,"DIV",{class:!0,"data-svelte-h":!0}),K(h)!=="svelte-fudtz6"&&(h.textContent=u),m=M(J),p=M(J),v=w(J,"DIV",{id:!0,class:!0});var me=L(v);_=te(me,y),me.forEach(g),D=M(J),ge&&ge.l(J),J.forEach(g),C=M(de),A=w(de,"DIV",{class:!0});var Ee=L(A);R=w(Ee,"SPAN",{class:!0});var ze=L(R);T=te(ze,Xt),ze.forEach(g),N=M(Ee),j=w(Ee,"BR",{class:!0}),X=te(Ee,`\r
                This work is licensed under a `),O=w(Ee,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),K(O)!=="svelte-u8p6bq"&&(O.textContent=$),Ee.forEach(g),Z=M(de),U=w(de,"DIV",{class:!0,"data-svelte-h":!0}),K(U)!=="svelte-1078k7q"&&(U.innerHTML=q),V=M(de),z=w(de,"DIV",{class:!0,"data-svelte-h":!0}),K(z)!=="svelte-k9wub"&&(z.innerHTML=k),de.forEach(g),P=M(Y),B=w(Y,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),K(B)!=="svelte-1cn4vpt"&&(B.innerHTML=se),re=M(Y),Q&&Q.l(Y),Y.forEach(g),ce.forEach(g),this.h()},h(){f(a,"id","splash-canvas"),f(a,"class","svelte-nq8k2y"),f(l,"class","splash-logo svelte-nq8k2y"),Rt(l.src,n="/img/logo-stacked-white.svg")||f(l,"src",n),f(l,"alt",""),f(h,"class","splash-subtitle svelte-nq8k2y"),f(v,"id","splash-begin"),f(v,"class","svelte-nq8k2y"),x(v,"dm-disabled",!s[4]),f(o,"id","splash-title"),f(o,"class","svelte-nq8k2y"),f(R,"class","splash-smallprint-link svelte-nq8k2y"),f(j,"class","svelte-nq8k2y"),f(O,"rel","license noopener noreferrer"),f(O,"class","splash-smallprint-link svelte-nq8k2y"),f(O,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(O,"target","_blank"),f(A,"class","splash-smallprint splash-lr svelte-nq8k2y"),f(U,"class","splash-smallprint splash-ll svelte-nq8k2y"),f(z,"class","splash-main-buttons svelte-nq8k2y"),f(i,"id","splash-main"),f(i,"class","svelte-nq8k2y"),f(B,"id","about"),f(B,"class","svelte-nq8k2y"),f(t,"id",le=s[5]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-nq8k2y"),f(e,"id","splash"),f(e,"class","svelte-nq8k2y")},m(ae,ce){E(ae,e,ce),c(e,t),c(t,i),c(i,a),s[7](a),c(i,r),c(i,o),c(o,l),c(o,d),c(o,h),c(o,m),c(o,p),c(o,v),c(v,_),s[9](v),c(o,D),ge&&ge.m(o,null),c(i,C),c(i,A),c(A,R),c(R,T),c(A,N),c(A,j),c(A,X),c(A,O),c(i,Z),c(i,U),c(i,V),c(i,z),c(t,P),c(t,B),c(t,re),Q&&Q.m(t,null),pe||(we=[G(v,"touchstart",s[10],{passive:!0}),G(v,"click",s[11])],pe=!0)},p(ae,[ce]){ce&64&&y!==(y=ae[6]?"continue":"begin")&&be(_,y),ce&16&&x(v,"dm-disabled",!ae[4]),ae[6]?Q&&(Q.d(1),Q=null):Q||(Q=yl(),Q.c(),Q.m(t,null)),ce&32&&le!==(le=ae[5]?"splash-dynamic":"splash-fixed")&&f(t,"id",le)},i:ve,o:ve,d(ae){ae&&g(e),s[7](null),s[9](null),ge&&ge.d(),Q&&Q.d(),pe=!1,ot(we)}}}function Xu(s,e,t){let i,a;ke(s,ti,D=>t(5,i=D)),ke(s,Ts,D=>t(6,a=D));let{toggleSplash:r=()=>{}}=e,o,l="Player",n,d=!0;function h(D){D.code=="Enter"&&o.click()}let u;nt(()=>{window.addEventListener("keydown",h),t(3,n.width=window.innerWidth,n),t(3,n.height=window.innerHeight,n);let D=window.innerWidth,C=window.innerHeight;u=n.getContext("2d"),u.globalAlpha=.8,u.globalCompositeOperation="lighter",u.fillStyle="white";const A=()=>{t(3,n.width=window.innerWidth,n),t(3,n.height=window.innerHeight,n),D=window.innerWidth,C=window.innerHeight};window.addEventListener("resize",A);let R=[],T=.5,N=.04+T*.06,j=.1+T*.3;for(let Z=0;Z<20+T*230;Z++)R.push({x:Math.random()*D,y:Math.random()*C,s:.5+Math.random()*4,t:Math.random()*Math.PI});let X=Date.now(),O;const $=()=>{if(!n)return;O=requestAnimationFrame(()=>$());let Z=Date.now()-X;X=Date.now(),u.clearRect(0,0,n.width,n.height);for(let U of R)U.y+=Z*U.s*N,U.x+=Z*U.s*Math.sin(U.t*U.s)*(j/10)+Z*j,U.t+=Z*.001,U.y>n.height&&(U.y-=n.height),U.x>n.width&&(U.x-=n.width),u.fillStyle="#fffb",u.beginPath(),u.arc(U.x,U.y,U.s,0,Math.PI*2),u.fill()};return $(),()=>{window.removeEventListener("keydown",h),cancelAnimationFrame(O),window.removeEventListener("resize",A)}});function m(D){yt[D?"unshift":"push"](()=>{n=D,t(3,n)})}function p(){l=this.value,t(1,l)}function v(D){yt[D?"unshift":"push"](()=>{o=D,t(2,o)})}const y=()=>{ne.set("touchscreen",!0)},_=()=>{d&&r()};return s.$$set=D=>{"toggleSplash"in D&&t(0,r=D.toggleSplash)},s.$$.update=()=>{s.$$.dirty&2&&(t(4,d=(l==null?void 0:l.length)>1),Td.set("username",l),localStorage.setItem("username",l))},[r,l,o,n,d,i,a,m,p,v,y,_]}class Qu extends Ke{constructor(e){super(),Xe(this,e,Xu,Ku,Ye,{toggleSplash:0})}}function Sl(s,e,t){const i=s.slice();return i[12]=e[t],i}function Dl(s){let e,t="Progress is saved automatically";return{c(){e=b("span"),e.textContent=t,this.h()},l(i){e=w(i,"SPAN",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-f6s17h"&&(e.textContent=t),this.h()},h(){f(e,"class","splash-quit-msg svelte-1vu3r14")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function Zu(s){let e,t="Failed to initialise - please ensure your system supports WebGL2";return{c(){e=b("div"),e.textContent=t,this.h()},l(i){e=w(i,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),K(e)!=="svelte-jv3955"&&(e.textContent=t),this.h()},h(){f(e,"id","splash-error"),f(e,"class","svelte-1vu3r14")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function Ju(s){let e,t,i,a,r,o,l,n,d,h,u="See full details",m,p,v=Oe(s[2]),y=[];for(let _=0;_<v.length;_+=1)y[_]=Ll(Sl(s,v,_));return{c(){e=b("div"),t=ee("New version - "),i=ee(Xt),a=I(),r=b("hr"),o=I();for(let _=0;_<y.length;_+=1)y[_].c();l=I(),n=b("hr"),d=I(),h=b("div"),h.textContent=u,this.h()},l(_){e=w(_,"DIV",{class:!0});var D=L(e);t=te(D,"New version - "),i=te(D,Xt),a=M(D),r=w(D,"HR",{class:!0}),o=M(D);for(let C=0;C<y.length;C+=1)y[C].l(D);l=M(D),n=w(D,"HR",{class:!0}),d=M(D),h=w(D,"DIV",{class:!0,"data-svelte-h":!0}),K(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(g),this.h()},h(){f(r,"class","svelte-1vu3r14"),f(n,"class","svelte-1vu3r14"),f(h,"class","splash-version-see-more svelte-1vu3r14"),f(e,"class","splash-new-version svelte-1vu3r14")},m(_,D){E(_,e,D),c(e,t),c(e,i),c(e,a),c(e,r),c(e,o);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(e,null);c(e,l),c(e,n),c(e,d),c(e,h),m||(p=G(h,"click",s[7]),m=!0)},p(_,D){if(D&4){v=Oe(_[2]);let C;for(C=0;C<v.length;C+=1){const A=Sl(_,v,C);y[C]?y[C].p(A,D):(y[C]=Ll(A),y[C].c(),y[C].m(e,l))}for(;C<y.length;C+=1)y[C].d(1);y.length=v.length}},d(_){_&&g(e),bt(y,_),m=!1,p()}}}function Ll(s){let e,t=s[12]+"",i;return{c(){e=b("div"),i=ee(t),this.h()},l(a){e=w(a,"DIV",{class:!0});var r=L(e);i=te(r,t),r.forEach(g),this.h()},h(){f(e,"class","splash-version-change svelte-1vu3r14")},m(a,r){E(a,e,r),c(e,i)},p(a,r){r&4&&t!==(t=a[12]+"")&&be(i,t)},d(a){a&&g(e)}}}function $u(s){let e,t;return e=new En({props:{showChangelog:s[1],onShowChangelog:s[8]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a&2&&(r.showChangelog=i[1]),a&2&&(r.onShowChangelog=i[8]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function ev(s){let e,t,i=`<img src="/img/icon_discord.svg" alt="" class="splash-main-button-icon svelte-1vu3r14"/> <br/>
                    Join the Discord`,a,r,o=`<img src="/img/icon_steam.svg" alt="" class="splash-main-button-icon svelte-1vu3r14"/> <br/>
                    Wishlist on Steam`,l,n;return{c(){e=b("div"),t=b("div"),t.innerHTML=i,a=I(),r=b("div"),r.innerHTML=o,this.h()},l(d){e=w(d,"DIV",{class:!0});var h=L(e);t=w(h,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-x64jut"&&(t.innerHTML=i),a=M(h),r=w(h,"DIV",{class:!0,"data-svelte-h":!0}),K(r)!=="svelte-1tvwbf3"&&(r.innerHTML=o),h.forEach(g),this.h()},h(){f(t,"class","splash-main-button svelte-1vu3r14"),f(r,"class","splash-main-button svelte-1vu3r14"),f(e,"class","splash-main-buttons svelte-1vu3r14")},m(d,h){E(d,e,h),c(e,t),c(e,a),c(e,r),l||(n=[G(t,"click",s[9]),G(r,"click",s[10])],l=!0)},p:ve,d(d){d&&g(e),l=!1,ot(n)}}}function Cl(s){let e,t,i;return{c(){e=b("div"),t=I(),i=b("div"),this.h()},l(a){e=w(a,"DIV",{id:!0,class:!0}),L(e).forEach(g),t=M(a),i=w(a,"DIV",{id:!0,class:!0}),L(i).forEach(g),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-1vu3r14"),f(i,"id","splash-bg"),f(i,"class","svelte-1vu3r14")},m(a,r){E(a,e,r),E(a,t,r),E(a,i,r)},d(a){a&&(g(e),g(t),g(i))}}}function tv(s){let e,t,i,a,r,o,l,n,d="web edition",h,u,m,p=s[3]?"continue":"begin",v,y,_,D="quit",C,A,R,T,N,j,X,O,$,Z,U,q=`from <strong>topograph.io</strong> © 2026 	
                <span style="margin: 0 0.5rem;">·</span>
                All rights reserved`,V,z,k,P,B,se=s[3]&&Dl(),re=webglError&&Zu(),le=!$t&&xi&&Ju(s),pe=!$t&&$u(s),we=!$t&&ev(s),ge=!s[3]&&Cl();return{c(){e=b("div"),t=b("div"),i=b("div"),a=b("div"),r=b("img"),l=I(),n=b("div"),n.textContent=d,h=I(),u=b("div"),m=b("div"),v=ee(p),y=I(),_=b("div"),_.textContent=D,C=I(),se&&se.c(),A=I(),re&&re.c(),R=I(),T=b("div"),N=b("span"),j=ee("Version "),X=ee(Xt),O=I(),le&&le.c(),$=I(),pe&&pe.c(),Z=I(),U=b("div"),U.innerHTML=q,V=I(),we&&we.c(),z=I(),ge&&ge.c(),this.h()},l(Q){e=w(Q,"DIV",{id:!0,class:!0});var ae=L(e);t=w(ae,"DIV",{id:!0,class:!0});var ce=L(t);i=w(ce,"DIV",{id:!0,class:!0});var Y=L(i);a=w(Y,"DIV",{id:!0,class:!0});var de=L(a);r=w(de,"IMG",{class:!0,src:!0,alt:!0}),l=M(de),n=w(de,"DIV",{class:!0,"data-svelte-h":!0}),K(n)!=="svelte-szn3l"&&(n.textContent=d),h=M(de),u=w(de,"DIV",{class:!0});var J=L(u);m=w(J,"DIV",{class:!0});var me=L(m);v=te(me,p),me.forEach(g),y=M(J),_=w(J,"DIV",{class:!0,"data-svelte-h":!0}),K(_)!=="svelte-1i9wxa8"&&(_.textContent=D),C=M(J),se&&se.l(J),A=M(J),re&&re.l(J),J.forEach(g),de.forEach(g),R=M(Y),T=w(Y,"DIV",{class:!0});var Ee=L(T);N=w(Ee,"SPAN",{class:!0,tabindex:!0});var ze=L(N);j=te(ze,"Version "),X=te(ze,Xt),ze.forEach(g),Ee.forEach(g),O=M(Y),le&&le.l(Y),$=M(Y),pe&&pe.l(Y),Z=M(Y),U=w(Y,"DIV",{class:!0,"data-svelte-h":!0}),K(U)!=="svelte-1p526yl"&&(U.innerHTML=q),V=M(Y),we&&we.l(Y),Y.forEach(g),z=M(ce),ge&&ge.l(ce),ce.forEach(g),ae.forEach(g),this.h()},h(){f(r,"class","splash-logo svelte-1vu3r14"),Rt(r.src,o="/img/logo-stacked.svg")||f(r,"src",o),f(r,"alt",""),f(n,"class","splash-subtitle svelte-1vu3r14"),f(m,"class","splash-btn svelte-1vu3r14"),f(_,"class","splash-btn splash-btn-outline svelte-1vu3r14"),f(u,"class","splash-btns svelte-1vu3r14"),f(a,"id","splash-title"),f(a,"class","svelte-1vu3r14"),f(N,"class","splash-smallprint-link svelte-1vu3r14"),f(N,"tabindex",-1),f(T,"class","splash-smallprint splash-lr svelte-1vu3r14"),f(U,"class","splash-smallprint splash-ll svelte-1vu3r14"),f(i,"id","splash-main"),f(i,"class","svelte-1vu3r14"),f(t,"id","splash-fixed"),f(t,"class","svelte-1vu3r14"),f(e,"id","splash"),f(e,"class","svelte-1vu3r14")},m(Q,ae){E(Q,e,ae),c(e,t),c(t,i),c(i,a),c(a,r),c(a,l),c(a,n),c(a,h),c(a,u),c(u,m),c(m,v),c(u,y),c(u,_),c(u,C),se&&se.m(u,null),c(u,A),re&&re.m(u,null),c(i,R),c(i,T),c(T,N),c(N,j),c(N,X),c(i,O),le&&le.m(i,null),c(i,$),pe&&pe.m(i,null),c(i,Z),c(i,U),c(i,V),we&&we.m(i,null),c(t,z),ge&&ge.m(t,null),k=!0,P||(B=[G(m,"click",function(){za(s[0])&&s[0].apply(this,arguments)}),G(_,"click",s[4]),G(N,"click",s[6])],P=!0)},p(Q,[ae]){s=Q,(!k||ae&8)&&p!==(p=s[3]?"continue":"begin")&&be(v,p),s[3]?se||(se=Dl(),se.c(),se.m(u,A)):se&&(se.d(1),se=null),!$t&&xi&&le.p(s,ae),$t||pe.p(s,ae),$t||we.p(s,ae),s[3]?ge&&(ge.d(1),ge=null):ge||(ge=Cl(),ge.c(),ge.m(t,null))},i(Q){k||(W(pe),k=!0)},o(Q){ie(pe),k=!1},d(Q){Q&&g(e),se&&se.d(),re&&re.d(),le&&le.d(),pe&&pe.d(),we&&we.d(),ge&&ge.d(),P=!1,ot(B)}}}function iv(s,e,t){let i;ke(s,Ts,y=>t(3,i=y));let{toggleSplash:a=()=>{}}=e;const r=()=>{window.api?(console.log("Quitting"),window.api.quit()):console.log("No API to quit! Please press Ctrl+W to exit")};let o=!1,l=[],n=xi&&Xs[2]==Xt[2];for(let y of $a)if(gn(y.version,Xs)>0)y.quickChanges&&(Xt[4]==0||n)&&l.push(...y.quickChanges);else break;l.length>12&&(l=l.slice(0,12)),nt(()=>{const y=_=>{_.code=="Enter"&&a()};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y)}});const d=y=>{window.api&&window.api.openExternal(y)},h=()=>t(1,o=!o),u=()=>t(1,o=!o),m=y=>t(1,o=y),p=()=>d("https://discord.gg/TNf9bBrZmR"),v=()=>d("https://store.steampowered.com/app/3431300/Slow_Roads/");return s.$$set=y=>{"toggleSplash"in y&&t(0,a=y.toggleSplash)},[a,o,l,i,r,d,h,u,m,p,v]}class sv extends Ke{constructor(e){super(),Xe(this,e,iv,tv,Ye,{toggleSplash:0})}}function kl(s){let e,t,i,a,r;return{c(){e=b("div"),t=b("div"),i=b("div"),a=I(),r=b("div"),this.h()},l(o){e=w(o,"DIV",{class:!0,style:!0});var l=L(e);t=w(l,"DIV",{class:!0,style:!0});var n=L(t);i=w(n,"DIV",{class:!0}),L(i).forEach(g),n.forEach(g),a=M(l),r=w(l,"DIV",{class:!0}),L(r).forEach(g),l.forEach(g),this.h()},h(){f(i,"class","ui-mouse-marker svelte-1wf96xp"),f(t,"class","ui-mouse-marker-container svelte-1wf96xp"),oe(t,"transform","translateX("+s[1]+"%)"),f(r,"class","ui-mouse-center svelte-1wf96xp"),f(e,"class","ui-mouse svelte-1wf96xp"),oe(e,"width",s[0]*100+"%")},m(o,l){E(o,e,l),c(e,t),c(t,i),c(e,a),c(e,r)},p(o,l){l&2&&oe(t,"transform","translateX("+o[1]+"%)"),l&1&&oe(e,"width",o[0]*100+"%")},d(o){o&&g(e)}}}function av(s){let e,t,i="RESET",a,r,o=s[2]&&kl(s);return{c(){o&&o.c(),e=I(),t=b("div"),t.textContent=i,this.h()},l(l){o&&o.l(l),e=M(l),t=w(l,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-ndyj9k"&&(t.textContent=i),this.h()},h(){f(t,"class","ui-mouse-reset svelte-1wf96xp")},m(l,n){o&&o.m(l,n),E(l,e,n),E(l,t,n),a||(r=G(t,"click",s[3]),a=!0)},p(l,[n]){l[2]?o?o.p(l,n):(o=kl(l),o.c(),o.m(e.parentNode,e)):o&&(o.d(1),o=null)},i:ve,o:ve,d(l){l&&(g(e),g(t)),o&&o.d(l),a=!1,r()}}}function ov(s,e,t){let i=0;function a(h){t(0,i=h)}let r=0;function o(h){t(1,r=100-(h+1)/2*100)}let l=!1;function n(h){t(2,l=h)}return nt(()=>(at.addListener("steerBarWidth",a),at.addListener("currentSteer",o),at.addListener("showSteerIndicator",n),()=>{at.removeListener("steerBarWidth",a),at.removeListener("currentSteer",o),at.removeListener("showSteerIndicator",n)})),[i,r,l,()=>_e.resetByMouse()]}class rv extends Ke{constructor(e){super(),Xe(this,e,ov,av,Ye,{})}}function Il(s){let e,t="<",i,a;return{c(){e=b("div"),e.textContent=t,this.h()},l(r){e=w(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(e)!=="svelte-140lecd"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),oe(e,"left","-0.5rem")},m(r,o){E(r,e,o),i||(a=G(e,"click",s[6]),i=!0)},p:ve,d(r){r&&g(e),i=!1,a()}}}function Ml(s){let e,t=">",i,a;return{c(){e=b("div"),e.textContent=t,this.h()},l(r){e=w(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),K(e)!=="svelte-1dqn5zw"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),oe(e,"right","-0.5rem")},m(r,o){E(r,e,o),i||(a=G(e,"click",s[7]),i=!0)},p:ve,d(r){r&&g(e),i=!1,a()}}}function lv(s){let e,t,i,a,r,o,l,n,d,h,u,m=s[2]&&s[0]&&Il(s),p=s[2]&&s[0]&&Ml(s);return{c(){e=b("div"),m&&m.c(),t=I(),i=b("div"),a=I(),r=b("div"),o=ee(s[1]),l=I(),n=b("div"),d=I(),p&&p.c(),this.h()},l(v){e=w(v,"DIV",{id:!0,class:!0});var y=L(e);m&&m.l(y),t=M(y),i=w(y,"DIV",{class:!0,style:!0}),L(i).forEach(g),a=M(y),r=w(y,"DIV",{class:!0});var _=L(r);o=te(_,s[1]),_.forEach(g),l=M(y),n=w(y,"DIV",{class:!0,style:!0}),L(n).forEach(g),d=M(y),p&&p.l(y),y.forEach(g),this.h()},h(){f(i,"class","dash-autodrive-bracket svelte-itei5"),oe(i,"border-right","none"),x(i,"dash-autodrive-bracket-active",s[0]),f(r,"class","dash-autodrive-text svelte-itei5"),f(n,"class","dash-autodrive-bracket svelte-itei5"),oe(n,"border-left","none"),x(n,"dash-autodrive-bracket-active",s[0]),f(e,"id","dash-autodrive"),f(e,"class","svelte-itei5"),x(e,"dash-autodrive-active",s[0])},m(v,y){E(v,e,y),m&&m.m(e,null),c(e,t),c(e,i),c(e,a),c(e,r),c(r,o),c(e,l),c(e,n),c(e,d),p&&p.m(e,null),h||(u=[G(e,"click",s[8]),G(e,"mouseenter",s[3]),G(e,"mouseleave",s[4])],h=!0)},p(v,[y]){v[2]&&v[0]?m?m.p(v,y):(m=Il(v),m.c(),m.m(e,t)):m&&(m.d(1),m=null),y&1&&x(i,"dash-autodrive-bracket-active",v[0]),y&2&&be(o,v[1]),y&1&&x(n,"dash-autodrive-bracket-active",v[0]),v[2]&&v[0]?p?p.p(v,y):(p=Ml(v),p.c(),p.m(e,null)):p&&(p.d(1),p=null),y&1&&x(e,"dash-autodrive-active",v[0])},i:ve,o:ve,d(v){v&&g(e),m&&m.d(),p&&p.d(),h=!1,ot(u)}}}function nv(s,e,t){let i=!1,a="AUTODRIVE",r=!1;function o(v){t(0,i=v)}function l(v){v==Ji.FULL?t(1,a="AUTODRIVE"):v==Ji.SPEED?t(1,a="AUTOSPEED"):v==Ji.STEER&&t(1,a="AUTOSTEER")}function n(){t(2,r=!0)}function d(){t(2,r=!1)}function h(v){let _=ne.autodriveMode+v;_<0?_=2:_>2&&(_=0),ne.set("autodriveMode",_)}return nt(()=>(Ft.addListener(o),ne.addListener("autodriveMode",l),()=>{Ft.removeListener(o),ne.removeListener("autodriveMode",l)})),[i,a,r,n,d,h,v=>{v.preventDefault(),v.stopPropagation(),h(-1)},v=>{v.preventDefault(),v.stopPropagation(),h(1)},()=>Ft.set(!i)]}class dv extends Ke{constructor(e){super(),Xe(this,e,nv,lv,Ye,{})}}function El(s){let e,t,i,a;const r=[fv,hv,cv],o=[];function l(n,d){return 2}return e=l(),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){o[e].m(n,d),E(n,i,d),a=!0},p(n,d){t.p(n,d)},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),o[e].d(n)}}}function cv(s){let e,t;return e=new Xh({props:{toggleSplash:s[53],webglError:s[5]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&32785&&(r.toggleSplash=i[53]),a[0]&32&&(r.webglError=i[5]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function hv(s){let e,t;return e=new Qu({props:{toggleSplash:s[52]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&1&&(r.toggleSplash=i[52]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function fv(s){let e,t;return e=new sv({props:{toggleSplash:s[51],webglError:s[5]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&32785&&(r.toggleSplash=i[51]),a[0]&32&&(r.webglError=i[5]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Al(s){let e,t,i,a="Low Performance Detected",r,o,l,n="Dismiss",d,h;function u(v,y){return uv}let p=u()(s);return{c(){e=b("div"),t=b("div"),i=b("div"),i.textContent=a,r=I(),p.c(),o=I(),l=b("div"),l.textContent=n,this.h()},l(v){e=w(v,"DIV",{class:!0});var y=L(e);t=w(y,"DIV",{class:!0});var _=L(t);i=w(_,"DIV",{class:!0,"data-svelte-h":!0}),K(i)!=="svelte-13a2ixe"&&(i.textContent=a),r=M(_),p.l(_),o=M(_),l=w(_,"DIV",{class:!0,"data-svelte-h":!0}),K(l)!=="svelte-6a9fjy"&&(l.textContent=n),_.forEach(g),y.forEach(g),this.h()},h(){f(i,"class","hwa-title svelte-bgj4yc"),f(l,"class","hwa-dismiss svelte-bgj4yc"),f(t,"class","hwa-main svelte-bgj4yc"),f(e,"class","hwa-container svelte-bgj4yc")},m(v,y){E(v,e,y),c(e,t),c(t,i),c(t,r),p.m(t,null),c(t,o),c(t,l),d||(h=G(l,"click",s[47]),d=!0)},p:ve,d(v){v&&g(e),p.d(),d=!1,h()}}}function uv(s){let e,t='Make sure you have <span style="font-weight: 600">hardware acceleration</span> enabled in your browser and OS settings, then restart your browser.';return{c(){e=b("div"),e.innerHTML=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-1tdhr9z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","hwa-body svelte-bgj4yc")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function vv(s){let e,t="PAUSED",i,a;return{c(){e=b("div"),e.textContent=t,this.h()},l(r){e=w(r,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-fhlkwc"&&(e.textContent=t),this.h()},h(){f(e,"class","paused svelte-bgj4yc")},m(r,o){E(r,e,o),a=!0},p:ve,i(r){a||(r&&Ci(()=>{a&&(i||(i=ei(e,At,{duration:100},!0)),i.run(1))}),a=!0)},o(r){r&&(i||(i=ei(e,At,{duration:100},!1)),i.run(0)),a=!1},d(r){r&&g(e),r&&i&&i.end()}}}function gv(s){let e,t,i="Error",a,r,o,l=s[28].type+"",n,d,h,u=s[28].msg+"",m,p,v,y,_,D="Reload",C,A,R,T,N,j="COPY LOG",X,O;function $(V,z){return mv}let U=$()(s),q=s[29]==!1&&Tl(s);return{c(){e=b("div"),t=b("div"),t.textContent=i,a=I(),r=b("div"),o=b("div"),n=ee(l),d=I(),h=b("div"),m=ee(u),p=I(),v=b("div"),y=ee(`Sorry, something went wrong - please try reloading.
                    
                    
                    `),_=b("div"),_.textContent=D,C=I(),U.c(),A=I(),R=b("div"),q&&q.c(),T=I(),N=b("div"),N.textContent=j,this.h()},l(V){e=w(V,"DIV",{class:!0});var z=L(e);t=w(z,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-et9hky"&&(t.textContent=i),a=M(z),r=w(z,"DIV",{class:!0});var k=L(r);o=w(k,"DIV",{class:!0});var P=L(o);n=te(P,l),P.forEach(g),d=M(k),h=w(k,"DIV",{class:!0});var B=L(h);m=te(B,u),B.forEach(g),k.forEach(g),p=M(z),v=w(z,"DIV",{class:!0});var se=L(v);y=te(se,`Sorry, something went wrong - please try reloading.
                    
                    
                    `),_=w(se,"DIV",{class:!0,"data-svelte-h":!0}),K(_)!=="svelte-tpxv7y"&&(_.textContent=D),C=M(se),U.l(se),se.forEach(g),A=M(z),R=w(z,"DIV",{class:!0});var re=L(R);q&&q.l(re),T=M(re),N=w(re,"DIV",{class:!0,"data-svelte-h":!0}),K(N)!=="svelte-131fhbm"&&(N.textContent=j),re.forEach(g),z.forEach(g),this.h()},h(){f(t,"class","error-title svelte-bgj4yc"),f(o,"class","error-type svelte-bgj4yc"),f(h,"class","error-msg svelte-bgj4yc"),f(r,"class","error-display svelte-bgj4yc"),f(_,"class","ui-btn ui-btn-active error-reload svelte-bgj4yc"),f(v,"class","error-watdo svelte-bgj4yc"),f(N,"class","error-log-copy svelte-bgj4yc"),f(R,"class","error-log svelte-bgj4yc"),f(e,"class","error svelte-bgj4yc"),x(e,"error-touch",s[29])},m(V,z){E(V,e,z),c(e,t),c(e,a),c(e,r),c(r,o),c(o,n),c(r,d),c(r,h),c(h,m),c(e,p),c(e,v),c(v,y),c(v,_),c(v,C),U.m(v,null),c(e,A),c(e,R),q&&q.m(R,null),c(R,T),c(R,N),X||(O=[G(_,"click",s[48]),G(N,"click",s[55])],X=!0)},p(V,z){z[0]&268435456&&l!==(l=V[28].type+"")&&be(n,l),z[0]&268435456&&u!==(u=V[28].msg+"")&&be(m,u),U.p(V,z),V[29]==!1?q?q.p(V,z):(q=Tl(V),q.c(),q.m(R,T)):q&&(q.d(1),q=null),z[0]&536870912&&x(e,"error-touch",V[29])},i:ve,o:ve,d(V){V&&g(e),U.d(),q&&q.d(),X=!1,ot(O)}}}function mv(s){let e,t,i="click here",a,r,o;return{c(){e=ee("If this keeps happening, "),t=b("a"),t.textContent=i,a=ee(" to try a different seed."),this.h()},l(l){e=te(l,"If this keeps happening, "),t=w(l,"A",{href:!0,class:!0,"data-svelte-h":!0}),K(t)!=="svelte-9g2e47"&&(t.textContent=i),a=te(l," to try a different seed."),this.h()},h(){f(t,"href","#"),f(t,"class","ui-link svelte-bgj4yc")},m(l,n){E(l,e,n),E(l,t,n),E(l,a,n),r||(o=G(t,"click",s[54]),r=!0)},p:ve,d(l){l&&(g(e),g(t),g(a)),r=!1,o()}}}function Tl(s){let e,t=s[28].log+"",i;return{c(){e=b("pre"),i=ee(t),this.h()},l(a){e=w(a,"PRE",{id:!0,class:!0});var r=L(e);i=te(r,t),r.forEach(g),this.h()},h(){f(e,"id","error-log-content"),f(e,"class","svelte-bgj4yc")},m(a,r){E(a,e,r),c(e,i)},p(a,r){r[0]&268435456&&t!==(t=a[28].log+"")&&be(i,t)},d(a){a&&g(e)}}}function Pl(s){let e,t;return e=new Hu({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function pv(s){let e,t=`<span style="font-size: 1.25rem">UNLICENSED EMBED</span> <br/>
                Play the original ad-free on <a class="ui-mb-a svelte-bgj4yc" href="https://slowroads.io">slowroads.io</a>`;return{c(){e=b("div"),e.innerHTML=t,this.h()},l(i){e=w(i,"DIV",{class:!0,"data-svelte-h":!0}),K(e)!=="svelte-hmosml"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-mb svelte-bgj4yc")},m(i,a){E(i,e,a)},d(i){i&&g(e)}}}function _v(s){let e,t,i,a,r,o,l,n,d;e=new ju({});let h=s[26]&&Nl(),u=wv(s),m=s[9]&&Rl(s),p=s[15]&&Ul(s),v=(s[37]==!1||s[27])&&Ol(s),y=(s[29]||s[8]==1)&&Bl();return{c(){Ne(e.$$.fragment),t=I(),h&&h.c(),i=I(),u&&u.c(),a=I(),m&&m.c(),r=I(),p&&p.c(),o=I(),v&&v.c(),l=I(),y&&y.c(),n=De()},l(_){xe(e.$$.fragment,_),t=M(_),h&&h.l(_),i=M(_),u&&u.l(_),a=M(_),m&&m.l(_),r=M(_),p&&p.l(_),o=M(_),v&&v.l(_),l=M(_),y&&y.l(_),n=De()},m(_,D){Re(e,_,D),E(_,t,D),h&&h.m(_,D),E(_,i,D),u&&u.m(_,D),E(_,a,D),m&&m.m(_,D),E(_,r,D),p&&p.m(_,D),E(_,o,D),v&&v.m(_,D),E(_,l,D),y&&y.m(_,D),E(_,n,D),d=!0},p(_,D){_[26]?h?D[0]&67108864&&W(h,1):(h=Nl(),h.c(),W(h,1),h.m(i.parentNode,i)):h&&(Fe(),ie(h,1,1,()=>{h=null}),Ge()),u.p(_,D),_[9]?m?m.p(_,D):(m=Rl(_),m.c(),m.m(r.parentNode,r)):m&&(m.d(1),m=null),_[15]?p?(p.p(_,D),D[0]&32768&&W(p,1)):(p=Ul(_),p.c(),W(p,1),p.m(o.parentNode,o)):p&&(Fe(),ie(p,1,1,()=>{p=null}),Ge()),_[37]==!1||_[27]?v?(v.p(_,D),D[0]&134217728|D[1]&64&&W(v,1)):(v=Ol(_),v.c(),W(v,1),v.m(l.parentNode,l)):v&&(Fe(),ie(v,1,1,()=>{v=null}),Ge()),_[29]||_[8]==1?y||(y=Bl(),y.c(),y.m(n.parentNode,n)):y&&(y.d(1),y=null)},i(_){d||(W(e.$$.fragment,_),W(h),W(u),W(p),W(v),d=!0)},o(_){ie(e.$$.fragment,_),ie(h),ie(u),ie(p),ie(v),d=!1},d(_){_&&(g(t),g(i),g(a),g(r),g(o),g(l),g(n)),Ue(e,_),h&&h.d(_),u&&u.d(_),m&&m.d(_),p&&p.d(_),v&&v.d(_),y&&y.d(_)}}}function bv(s){let e,t,i,a,r=s[30]&&ql(s);return{c(){e=b("div"),r&&r.c(),this.h()},l(o){e=w(o,"DIV",{class:!0});var l=L(e);r&&r.l(l),l.forEach(g),this.h()},h(){f(e,"class","load-bar svelte-bgj4yc"),x(e,"load-bar-init",s[7])},m(o,l){E(o,e,l),r&&r.m(e,null),a=!0},p(o,l){o[30]?r?r.p(o,l):(r=ql(o),r.c(),r.m(e,null)):r&&(r.d(1),r=null),(!a||l[0]&128)&&x(e,"load-bar-init",o[7])},i(o){a||(o&&Ci(()=>{a&&(i&&i.end(1),t=Ba(e,At,{duration:100}),t.start())}),a=!0)},o(o){t&&t.invalidate(),o&&(i=qa(e,At,{delay:100,duration:300})),a=!1},d(o){o&&g(e),r&&r.d(),o&&i&&i.end()}}}function Nl(s){let e,t;return e=new rv({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function wv(s){let e,t,i=s[13]==1&&xl(s);return{c(){i&&i.c(),e=De()},l(a){i&&i.l(a),e=De()},m(a,r){i&&i.m(a,r),E(a,e,r),t=!0},p(a,r){a[13]==1?i?(i.p(a,r),r[0]&8192&&W(i,1)):(i=xl(a),i.c(),W(i,1),i.m(e.parentNode,e)):i&&(Fe(),ie(i,1,1,()=>{i=null}),Ge())},i(a){t||(W(i),t=!0)},o(a){ie(i),t=!1},d(a){a&&g(e),i&&i.d(a)}}}function xl(s){let e,t,i,a,r,o;return t=new Ef({props:{showConfig:s[9],openConfig:s[60],closeConfig:s[61]}}),{c(){e=b("div"),Ne(t.$$.fragment),a=I(),r=De()},l(l){e=w(l,"DIV",{});var n=L(e);xe(t.$$.fragment,n),n.forEach(g),a=M(l),r=De()},m(l,n){E(l,e,n),Re(t,e,null),E(l,a,n),E(l,r,n),o=!0},p(l,n){const d={};n[0]&512&&(d.showConfig=l[9]),n[0]&512&&(d.openConfig=l[60]),n[0]&512&&(d.closeConfig=l[61]),t.$set(d)},i(l){o||(W(t.$$.fragment,l),l&&Ci(()=>{o&&(i||(i=ei(e,At,{duration:100},!0)),i.run(1))}),o=!0)},o(l){ie(t.$$.fragment,l),l&&(i||(i=ei(e,At,{duration:100},!1)),i.run(0)),o=!1},d(l){l&&(g(e),g(a),g(r)),Ue(t),l&&i&&i.end()}}}function Rl(s){let e,t,i;return{c(){e=b("div"),this.h()},l(a){e=w(a,"DIV",{id:!0,class:!0}),L(e).forEach(g),this.h()},h(){f(e,"id","config-close"),f(e,"class","svelte-bgj4yc")},m(a,r){E(a,e,r),t||(i=G(e,"click",s[62]),t=!0)},p:ve,d(a){a&&g(e),t=!1,i()}}}function Ul(s){let e,t,i,a;const r=[Sv,yv],o=[];function l(n,d){return 0}return e=l(),t=o[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){o[e].m(n,d),E(n,i,d),a=!0},p(n,d){t.p(n,d)},i(n){a||(W(t),a=!0)},o(n){ie(t),a=!1},d(n){n&&g(i),o[e].d(n)}}}function yv(s){let e,t;return e=new Jh({props:{enabled:!s[9]&&!s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&514&&(r.enabled=!i[9]&&!i[1]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Sv(s){let e,t;return e=new tf({props:{enabled:!s[9]&&!s[1]}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&514&&(r.enabled=!i[9]&&!i[1]),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Ol(s){let e,t,i,a,r,o,l,n,d,h=(s[41]*s[21]).toFixed(1)+"",u,m,p,v,y,_,D,C=(s[42]*s[22]).toFixed(1)+"",A,R,T,N,j,X,O,$=s[38]&&Vl(),Z=s[39]&&Hl(),U=s[37]==!1&&zl(s),q=Dv(),V=s[29]==!1&&Fl(s),z=s[40]&&!s[29]&&Gl();return{c(){e=b("div"),$&&$.c(),t=I(),Z&&Z.c(),i=I(),U&&U.c(),a=I(),q&&q.c(),r=I(),o=b("div"),V&&V.c(),l=I(),n=b("div"),z&&z.c(),d=I(),u=ee(h),m=I(),p=b("div"),v=ee(s[23]),y=I(),_=b("div"),D=b("div"),A=ee(C),R=I(),T=b("div"),N=ee(s[24]),j=I(),X=b("div"),this.h()},l(k){e=w(k,"DIV",{class:!0});var P=L(e);$&&$.l(P),t=M(P),Z&&Z.l(P),P.forEach(g),i=M(k),U&&U.l(k),a=M(k),q&&q.l(k),r=M(k),o=w(k,"DIV",{class:!0});var B=L(o);V&&V.l(B),l=M(B),n=w(B,"DIV",{class:!0});var se=L(n);z&&z.l(se),d=M(se),u=te(se,h),se.forEach(g),m=M(B),p=w(B,"DIV",{class:!0});var re=L(p);v=te(re,s[23]),re.forEach(g),B.forEach(g),y=M(k),_=w(k,"DIV",{class:!0});var le=L(_);D=w(le,"DIV",{class:!0});var pe=L(D);A=te(pe,C),pe.forEach(g),R=M(le),T=w(le,"DIV",{class:!0});var we=L(T);N=te(we,s[24]),we.forEach(g),le.forEach(g),j=M(k),X=w(k,"DIV",{class:!0}),L(X).forEach(g),this.h()},h(){f(e,"class","dash-icons svelte-bgj4yc"),x(e,"dash-icons-bottom",s[8]!=1),x(e,"dash-icons-top",s[29]||s[8]==1),f(n,"class","stat-value svelte-bgj4yc"),f(p,"class","stat-unit svelte-bgj4yc"),f(o,"class","stat speed svelte-bgj4yc"),x(o,"speed-touch",s[29]),x(o,"stat-bottom",s[8]!=1),x(o,"stat-top",s[29]||s[8]==1),f(D,"class","stat-value svelte-bgj4yc"),f(T,"class","stat-unit svelte-bgj4yc"),f(_,"class","stat distance svelte-bgj4yc"),x(_,"distance-touch",s[29]),x(_,"stat-bottom",s[8]==0),x(_,"stat-top",s[29]),f(X,"class","stat-underlay svelte-bgj4yc"),x(X,"underlay-top",s[29]||s[8]==1)},m(k,P){E(k,e,P),$&&$.m(e,null),c(e,t),Z&&Z.m(e,null),E(k,i,P),U&&U.m(k,P),E(k,a,P),q&&q.m(k,P),E(k,r,P),E(k,o,P),V&&V.m(o,null),c(o,l),c(o,n),z&&z.m(n,null),c(n,d),c(n,u),c(o,m),c(o,p),c(p,v),E(k,y,P),E(k,_,P),c(_,D),c(D,A),c(_,R),c(_,T),c(T,N),E(k,j,P),E(k,X,P),O=!0},p(k,P){k[38]?$?P[1]&128&&W($,1):($=Vl(),$.c(),W($,1),$.m(e,t)):$&&(Fe(),ie($,1,1,()=>{$=null}),Ge()),k[39]?Z?P[1]&256&&W(Z,1):(Z=Hl(),Z.c(),W(Z,1),Z.m(e,null)):Z&&(Fe(),ie(Z,1,1,()=>{Z=null}),Ge()),(!O||P[0]&256)&&x(e,"dash-icons-bottom",k[8]!=1),(!O||P[0]&536871168)&&x(e,"dash-icons-top",k[29]||k[8]==1),k[37]==!1?U?(U.p(k,P),P[1]&64&&W(U,1)):(U=zl(k),U.c(),W(U,1),U.m(a.parentNode,a)):U&&(Fe(),ie(U,1,1,()=>{U=null}),Ge()),k[29]==!1?V?V.p(k,P):(V=Fl(k),V.c(),V.m(o,l)):V&&(V.d(1),V=null),k[40]&&!k[29]?z?P[0]&536870912|P[1]&512&&W(z,1):(z=Gl(),z.c(),W(z,1),z.m(n,d)):z&&(Fe(),ie(z,1,1,()=>{z=null}),Ge()),(!O||P[0]&2097152|P[1]&1024)&&h!==(h=(k[41]*k[21]).toFixed(1)+"")&&be(u,h),(!O||P[0]&8388608)&&be(v,k[23]),(!O||P[0]&536870912)&&x(o,"speed-touch",k[29]),(!O||P[0]&256)&&x(o,"stat-bottom",k[8]!=1),(!O||P[0]&536871168)&&x(o,"stat-top",k[29]||k[8]==1),(!O||P[0]&4194304|P[1]&2048)&&C!==(C=(k[42]*k[22]).toFixed(1)+"")&&be(A,C),(!O||P[0]&16777216)&&be(N,k[24]),(!O||P[0]&536870912)&&x(_,"distance-touch",k[29]),(!O||P[0]&256)&&x(_,"stat-bottom",k[8]==0),(!O||P[0]&536870912)&&x(_,"stat-top",k[29]),(!O||P[0]&536871168)&&x(X,"underlay-top",k[29]||k[8]==1)},i(k){O||(W($),W(Z),W(U),W(q),W(z),O=!0)},o(k){ie($),ie(Z),ie(U),ie(q),ie(z),O=!1},d(k){k&&(g(e),g(i),g(a),g(r),g(o),g(y),g(_),g(j),g(X)),$&&$.d(),Z&&Z.d(),U&&U.d(k),q&&q.d(k),V&&V.d(),z&&z.d()}}}function Vl(s){let e,t,i,a,r;return{c(){e=b("img"),this.h()},l(o){e=w(o,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),oe(e,"right","3rem"),Rt(e.src,t="/img/ico_steer_lock.svg")||f(e,"src",t)},m(o,l){E(o,e,l),r=!0},i(o){r||(o&&Ci(()=>{r&&(a&&a.end(1),i=Ba(e,At,{duration:100}),i.start())}),r=!0)},o(o){i&&i.invalidate(),o&&(a=qa(e,At,{duration:400})),r=!1},d(o){o&&g(e),o&&a&&a.end()}}}function Hl(s){let e,t,i,a;return{c(){e=b("img"),this.h()},l(r){e=w(r,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),oe(e,"right","0rem"),Rt(e.src,t="/img/ico_brake.svg")||f(e,"src",t)},m(r,o){E(r,e,o),a=!0},i(r){a||(r&&Ci(()=>{a&&(i||(i=ei(e,At,{duration:200},!0)),i.run(1))}),a=!0)},o(r){r&&(i||(i=ei(e,At,{duration:200},!1)),i.run(0)),a=!1},d(r){r&&g(e),r&&i&&i.end()}}}function zl(s){let e,t;return e=new Gu({props:{position:s[29]?1:0}}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},p(i,a){const r={};a[0]&536870912&&(r.position=i[29]?1:0),e.$set(r)},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Dv(s){let e,t;return e=new dv({}),{c(){Ne(e.$$.fragment)},l(i){xe(e.$$.fragment,i)},m(i,a){Re(e,i,a),t=!0},i(i){t||(W(e.$$.fragment,i),t=!0)},o(i){ie(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Fl(s){let e,t,i,a,r,o,l="▲",n,d,h,u,m="▼",p,v,y,_="▲",D,C,A,R,T="▼",N,j;return{c(){e=b("div"),t=b("img"),a=I(),r=b("div"),o=b("div"),o.textContent=l,n=I(),d=ee(s[19]),h=I(),u=b("div"),u.textContent=m,p=I(),v=b("div"),y=b("div"),y.textContent=_,D=I(),C=ee(s[18]),A=I(),R=b("div"),R.textContent=T,this.h()},l(X){e=w(X,"DIV",{class:!0});var O=L(e);t=w(O,"IMG",{class:!0,alt:!0,src:!0}),a=M(O),r=w(O,"DIV",{class:!0});var $=L(r);o=w($,"DIV",{class:!0,"data-svelte-h":!0}),K(o)!=="svelte-178mwg7"&&(o.textContent=l),n=M($),d=te($,s[19]),h=M($),u=w($,"DIV",{class:!0,"data-svelte-h":!0}),K(u)!=="svelte-1kexe0n"&&(u.textContent=m),$.forEach(g),p=M(O),v=w(O,"DIV",{class:!0});var Z=L(v);y=w(Z,"DIV",{class:!0,"data-svelte-h":!0}),K(y)!=="svelte-1nsidbo"&&(y.textContent=_),D=M(Z),C=te(Z,s[18]),A=M(Z),R=w(Z,"DIV",{class:!0,"data-svelte-h":!0}),K(R)!=="svelte-uwpd61"&&(R.textContent=T),Z.forEach(g),O.forEach(g),this.h()},h(){f(t,"class","sc-icon svelte-bgj4yc"),f(t,"alt",""),Rt(t.src,i=s[17]?"/img/ico_lock_closed.svg":"/img/ico_lock_open.svg")||f(t,"src",i),x(t,"sc-icon-active",s[17]),f(o,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),x(o,"sc-hidden",!s[20]),f(u,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),x(u,"sc-hidden",!s[20]),f(r,"class","sc-val svelte-bgj4yc"),x(r,"sc-hidden",!s[17]),f(y,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),f(R,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),f(v,"class","sc-label svelte-bgj4yc"),x(v,"sc-hidden",!s[20]||!s[17]),f(e,"class","sc-main svelte-bgj4yc")},m(X,O){E(X,e,O),c(e,t),c(e,a),c(e,r),c(r,o),c(r,n),c(r,d),c(r,h),c(r,u),c(e,p),c(e,v),c(v,y),c(v,D),c(v,C),c(v,A),c(v,R),N||(j=[G(t,"click",s[45]),G(o,"click",Za),G(u,"click",Ja),G(y,"click",s[63]),G(R,"click",s[64]),G(e,"mouseenter",s[65]),G(e,"mouseleave",s[66])],N=!0)},p(X,O){O[0]&131072&&!Rt(t.src,i=X[17]?"/img/ico_lock_closed.svg":"/img/ico_lock_open.svg")&&f(t,"src",i),O[0]&131072&&x(t,"sc-icon-active",X[17]),O[0]&1048576&&x(o,"sc-hidden",!X[20]),O[0]&524288&&be(d,X[19]),O[0]&1048576&&x(u,"sc-hidden",!X[20]),O[0]&131072&&x(r,"sc-hidden",!X[17]),O[0]&262144&&be(C,X[18]),O[0]&1179648&&x(v,"sc-hidden",!X[20]||!X[17])},d(X){X&&g(e),N=!1,ot(j)}}}function Gl(s){let e,t,i,a,r;return{c(){e=b("img"),this.h()},l(o){e=w(o,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","stat-icon svelte-bgj4yc"),Rt(e.src,t="/img/ico_boost.svg")||f(e,"src",t)},m(o,l){E(o,e,l),r=!0},i(o){r||(o&&Ci(()=>{r&&(a&&a.end(1),i=Ba(e,At,{duration:100}),i.start())}),r=!0)},o(o){i&&i.invalidate(),o&&(a=qa(e,At,{duration:400})),r=!1},d(o){o&&g(e),o&&a&&a.end()}}}function Bl(s){let e;return{c(){e=b("div"),this.h()},l(t){e=w(t,"DIV",{class:!0}),L(e).forEach(g),this.h()},h(){f(e,"class","menu-underlay svelte-bgj4yc")},m(t,i){E(t,e,i)},d(t){t&&g(e)}}}function ql(s){let e,t,i="LOADING",a,r,o,l,n,d=(s[14]??"")+"",h;return{c(){e=b("div"),t=b("div"),t.textContent=i,a=I(),r=b("div"),o=b("div"),l=I(),n=b("div"),h=ee(d),this.h()},l(u){e=w(u,"DIV",{class:!0});var m=L(e);t=w(m,"DIV",{class:!0,"data-svelte-h":!0}),K(t)!=="svelte-1mn9znm"&&(t.textContent=i),a=M(m),r=w(m,"DIV",{class:!0});var p=L(r);o=w(p,"DIV",{class:!0,style:!0}),L(o).forEach(g),p.forEach(g),l=M(m),n=w(m,"DIV",{class:!0});var v=L(n);h=te(v,d),v.forEach(g),m.forEach(g),this.h()},h(){f(t,"class","load-bar-prog svelte-bgj4yc"),f(o,"class","load-bar-bar-fill svelte-bgj4yc"),oe(o,"width",s[13]*100+"%"),f(r,"class","load-bar-bar svelte-bgj4yc"),f(n,"class","load-bar-stage svelte-bgj4yc"),f(e,"class","load-bar-main svelte-bgj4yc")},m(u,m){E(u,e,m),c(e,t),c(e,a),c(e,r),c(r,o),c(e,l),c(e,n),c(n,h)},p(u,m){m[0]&8192&&oe(o,"width",u[13]*100+"%"),m[0]&16384&&d!==(d=(u[14]??"")+"")&&be(h,d)},d(u){u&&g(e)}}}function Lv(s){let e,t,i,a,r,o,l,n,d,h,u,m,p,v,y,_,D,C,A,R,T=s[0]&&El(s),N=s[11]&&Al(s);const j=[gv,vv],X=[];function O(k,P){return k[28]?0:k[25]&&!k[1]?1:-1}~(r=O(s))&&(o=X[r]=j[r](s));let $=s[12]&&Pl(),Z=s[44]&&pv();h=new Uu({props:{showSettings:s[1],showPrompt:s[10],openSettings:s[56],closeSettings:s[57],showBar:s[6],onShowSplash:s[58]}});let U=hn;const q=[bv,_v],V=[];function z(k,P){return k[13]<1?0:k[6]&&!k[25]&&!k[1]&&!k[2]?1:-1}return~(p=z(s))&&(v=V[p]=q[p](s)),{c(){T&&T.c(),e=I(),N&&N.c(),t=I(),i=b("div"),a=b("div"),o&&o.c(),l=I(),$&&$.c(),n=I(),Z&&Z.c(),d=I(),Ne(h.$$.fragment),u=I(),m=I(),v&&v.c(),_=I(),D=b("canvas"),this.h()},l(k){T&&T.l(k),e=M(k),N&&N.l(k),t=M(k),i=w(k,"DIV",{id:!0,tabindex:!0,autofocus:!0,class:!0});var P=L(i);a=w(P,"DIV",{id:!0,class:!0});var B=L(a);o&&o.l(B),l=M(B),$&&$.l(B),n=M(B),Z&&Z.l(B),d=M(B),xe(h.$$.fragment,B),u=M(B),m=M(B),v&&v.l(B),B.forEach(g),_=M(P),D=w(P,"CANVAS",{class:!0}),L(D).forEach(g),P.forEach(g),this.h()},h(){f(a,"id",y=s[15]?"ui-dynamic":"ui-fixed"),f(a,"class","svelte-bgj4yc"),f(D,"class","svelte-bgj4yc"),x(D,"canvas-paused",s[25]||s[1]||s[2]),f(i,"id","main"),f(i,"tabindex",-1),f(i,"autofocus",""),f(i,"class","svelte-bgj4yc")},m(k,P){T&&T.m(k,P),E(k,e,P),N&&N.m(k,P),E(k,t,P),E(k,i,P),c(i,a),~r&&X[r].m(a,null),c(a,l),$&&$.m(a,null),c(a,n),Z&&Z.m(a,null),c(a,d),Re(h,a,null),c(a,u),c(a,m),~p&&V[p].m(a,null),s[67](a),c(i,_),c(i,D),s[68](D),s[69](i),C=!0,i.focus(),A||(R=G(i,"contextmenu",Cv),A=!0)},p(k,P){k[0]?T?(T.p(k,P),P[0]&1&&W(T,1)):(T=El(k),T.c(),W(T,1),T.m(e.parentNode,e)):T&&(Fe(),ie(T,1,1,()=>{T=null}),Ge()),k[11]?N?N.p(k,P):(N=Al(k),N.c(),N.m(t.parentNode,t)):N&&(N.d(1),N=null);let B=r;r=O(k),r===B?~r&&X[r].p(k,P):(o&&(Fe(),ie(X[B],1,1,()=>{X[B]=null}),Ge()),~r?(o=X[r],o?o.p(k,P):(o=X[r]=j[r](k),o.c()),W(o,1),o.m(a,l)):o=null),k[12]?$?P[0]&4096&&W($,1):($=Pl(),$.c(),W($,1),$.m(a,n)):$&&(Fe(),ie($,1,1,()=>{$=null}),Ge());const se={};P[0]&2&&(se.showSettings=k[1]),P[0]&1024&&(se.showPrompt=k[10]),P[0]&2&&(se.openSettings=k[56]),P[0]&2&&(se.closeSettings=k[57]),P[0]&64&&(se.showBar=k[6]),h.$set(se);let re=p;p=z(k),p===re?~p&&V[p].p(k,P):(v&&(Fe(),ie(V[re],1,1,()=>{V[re]=null}),Ge()),~p?(v=V[p],v?v.p(k,P):(v=V[p]=q[p](k),v.c()),W(v,1),v.m(a,null)):v=null),(!C||P[0]&32768&&y!==(y=k[15]?"ui-dynamic":"ui-fixed"))&&f(a,"id",y),(!C||P[0]&33554438)&&x(D,"canvas-paused",k[25]||k[1]||k[2])},i(k){C||(W(T),W(o),W($),W(h.$$.fragment,k),W(U),W(v),C=!0)},o(k){ie(T),ie(o),ie($),ie(h.$$.fragment,k),ie(U),ie(v),C=!1},d(k){k&&(g(e),g(t),g(i)),T&&T.d(k),N&&N.d(k),~r&&X[r].d(),$&&$.d(),Z&&Z.d(),Ue(h),~p&&V[p].d(),s[67](null),s[68](null),s[69](null),A=!1,R()}}}const Cv=s=>{s.stopPropagation(),s.preventDefault()};function kv(s,e,t){let i,a,r,o,l,n,d,h,u,m,p,v,y,_,D,C;ke(s,Xi,fe=>t(50,i=fe)),ke(s,In,fe=>t(28,a=fe)),ke(s,ti,fe=>t(29,r=fe)),ke(s,Ts,fe=>t(30,o=fe)),ke(s,on,fe=>t(31,l=fe)),ke(s,rn,fe=>t(32,n=fe)),ke(s,ln,fe=>t(33,d=fe)),ke(s,Xa,fe=>t(34,h=fe)),ke(s,Qa,fe=>t(35,u=fe)),ke(s,Ka,fe=>t(36,m=fe)),ke(s,Pd,fe=>t(37,p=fe)),ke(s,vn,fe=>t(38,v=fe)),ke(s,un,fe=>t(39,y=fe)),ke(s,fn,fe=>t(40,_=fe)),ke(s,xa,fe=>t(41,D=fe)),ke(s,Ra,fe=>t(42,C=fe));const A=["KILOMETERS PER HOUR","MILES PER HOUR"],R=["KILOMETERS","MILES"],T=Mn(),N=window.self!==window.top;let j=!1,X=!0,O=i,$=!0,Z=ne.hudPosition,U=!1,q=!1,V=!1,z=!1,k=!1,P=ne.showDebug,B=0,se="",re=Ks.value,le,pe,we,ge,Q=null,ae=!0,ce="CRUISE",Y=80,de=!1;function J(){t(17,ae=je.speedControl),ae&&(t(18,ce=je.speedControlMode==Na.Cruise?"CRUISE":"MAX"),t(19,Y=Math.round(Math.round(je.speedControlTarget*et/5)*5)))}function me(){je.set("speedControl",!je.speedControl)}function Ee(fe){je.set("speedControlMode",(je.speedControlMode+fe+2)%2)}let ze=0,He=()=>{Q.onMount(le,pe,we),pe.focus(),ge=new ResizeObserver(ut=>{Q.setSize(pe.offsetWidth,pe.offsetHeight)}),ge.observe(pe),Le.addListener("Escape",()=>{k?(t(2,k=!1),Je.resume()):O&&st?Xi.set(!O):!q&&st?Je.resume():t(1,q=!q)}),Le.addListener(Jt.mapping.ToggleDebug,()=>{ne.set("showDebug",!ne.showDebug)});const fe=ut=>{ti.set(ut)};ne.addListener("touchscreen",fe),ne.addListener("showDebug",ut=>{t(12,P=ut)}),ne.addListener("hideUI",ut=>{t(6,X=!ut)}),ne.addListener("hudPosition",ut=>{t(8,Z=ut)}),je.addListener("speedControl",J),je.addListener("speedControlMode",J),je.addListener("speedControlTarget",J),es.addListener(ut=>{ut!=ze&&(J(),fe(ne.touchscreen),t(12,P=ne.showDebug),t(6,X=!ne.hideUI),t(8,Z=ne.hudPosition),ze=ut)}),lt.hasSeenSettings||(cs.addListener("fps",ut=>{ut&&!lt.hasSeenSettings&&t(10,V=!0)}),cs.addListener("hwa",ut=>{ut&&!lt.hasSeenHWAWarning&&t(11,z=!0)}))};function Qe(fe){t(13,B=fe),fe>=1&&t(7,$=!1)}function $e(fe){t(14,se=fe)}let dt=1,et=1,di=A[0],Vt=R[0];function ye(fe){t(21,dt=Aa[ne.units]),t(22,et=od[ne.units]),t(23,di=A[ne.units]),t(24,Vt=R[ne.units]),J()}let st=!1;function Tt(fe){t(25,st=fe)}let St=!1;function Qt(fe){t(26,St=fe)}function jt(fe){fe&&t(11,z=!0)}let ci=!1;function ht(fe){t(27,ci=fe)}nt(()=>(Q&&He(),_i.addListener(Qe),Vo.addListener($e),ne.addListener("units",ye),ne.addListener("showInteriorHud",ht),Je.addStateListener(Tt),at.addListener("useMouse",Qt),Ks.addListener(fe=>t(15,re=fe)),cs.addListener("hwa",jt),()=>{_i.removeListener(Qe),Vo.removeListener($e),ne.removeListener("units",ye),ne.removeListener("showInteriorHud",ht),at.removeListener("useMouse",Qt),cs.removeListener("hwa",jt),Je.removeStateListener(Tt),Je.destroy()})),Un(()=>{Q&&(Q.onDestroy(),ge.disconnect())});function wt(){t(11,z=!1),Je.unlock()}function ft(){location.reload()}const Bt=fe=>{O&&re&&pe.requestFullscreen&&pe.requestFullscreen(),Xi.set(!O)},Dt=fe=>{hs.init(),Xi.set(!O)},hi=fe=>{O&&re&&pe.requestFullscreen&&pe.requestFullscreen(),Xi.set(!O)},pt=()=>{Ki.forceNewSeed(),ft()},gt=fe=>{navigator.clipboard.writeText("```\n"+document.getElementById("error-log-content").innerHTML+"\n```")},We=()=>t(1,q=!0),Ze=()=>t(1,q=!1),Ut=fe=>{Xi.set(!0),document.fullscreenElement&&document.exitFullscreen()},ct=fe=>t(2,k=fe),Ht=()=>t(9,U=!0),ki=()=>t(9,U=!1),Ot=()=>t(9,U=!1),Zt=()=>Ee(1),mt=()=>Ee(-1),ii=()=>{t(20,de=!0)},si=()=>{t(20,de=!1)};function bi(fe){yt[fe?"unshift":"push"](()=>{we=fe,t(16,we)})}function wi(fe){yt[fe?"unshift":"push"](()=>{le=fe,t(3,le)})}function yi(fe){yt[fe?"unshift":"push"](()=>{pe=fe,t(4,pe)})}return s.$$.update=()=>{if(s.$$.dirty[1]&524288&&t(0,O=i),s.$$.dirty[0]&2&&q&&(lt.set("hasSeenSettings",!0),t(10,V=!1),Je.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&2&&(q||(Je.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&4&&k&&(Je.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&4&&(k||(Je.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&25|s.$$.dirty[1]&262144&&!O&&!Q)try{t(49,Q=new kh),le&&pe&&He()}catch{console.log("Failed to initialise game"),t(5,j=!0),t(0,O=!0)}},[O,q,k,le,pe,j,X,$,Z,U,V,z,P,B,se,re,we,ae,ce,Y,de,dt,et,di,Vt,st,St,ci,a,r,o,l,n,d,h,u,m,p,v,y,_,D,C,T,N,me,Ee,wt,ft,Q,i,Bt,Dt,hi,pt,gt,We,Ze,Ut,ct,Ht,ki,Ot,Zt,mt,ii,si,bi,wi,yi]}class Ov extends Ke{constructor(e){super(),Xe(this,e,kv,Lv,Ye,{},null,[-1,-1,-1])}}export{Ov as component};
