var Mn=Object.defineProperty;var An=(s,e,t)=>e in s?Mn(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var B=(s,e,t)=>(An(s,typeof e!="symbol"?e+"":e,t),t);import{s as Ye,n as _e,f as Rt,i as Oo,r as it,c as Me,o as nt,b as wt,h as La,j as En,k as pi,l as Tn}from"../chunks/scheduler.07190202.js";import{S as Ke,i as Xe,g as _,s as k,e as De,h as b,j as L,f as m,c as I,y as X,k as f,l as de,a as M,x as c,z as Y,A as _t,m as ie,n as se,B as z,o as be,H as Vo,C as Ho,d as J,t as oe,r as xe,u as ze,v as Re,w as Ue,p as qe,b as Be,D as qs,E as Hl,F as Jt,G as zs,I as Rs,J as Fo,K as Go}from"../chunks/index.e7a9737f.js";import{V as ci,E as Pn,O as cs,G as We,a as he,A as ds,I as Le,M as tt,L as Fl,T as Qe,b as Vt,S as Io,D as Nn,c as Xi,d as di,e as xn,l as Ht,f as Et,g as Is,h as Ti,C as Ms,i as Ks,n as Gl,j as qo,N as zn,k as Rn,m as Un,o as Bo,p as fi,q as Gt,r as ql,B as Wo,F as Qi,s as On,t as Bl,P as Vn,R as Ca,u as Hn,v as Fn,W as Gn,w as qn,x as Zt,y as jo,z as Wl,H as jl,J as Yl,K as Bn,Q as Mo,U as Yo,X as Kl,Y as Xl,Z as Ql,_ as Zl,$ as Jl,a0 as Ko,a1 as Ao,a2 as gi,a3 as Bs,a4 as ps,a5 as Wn,a6 as jn,a7 as Yn,a8 as Kn,a9 as Xn,aa as Qn,ab as $l,ac as en,ad as tn,ae as Zn,af as Jn,ag as $n,ah as ka,ai as ed}from"../chunks/conifers.a7bf56f9.js";import{C as Te,P as Zi,u as Ia,F as lt,I as td,N as id,R as sn,a as on,T as Ma,H as sd,O as od,D as ad,b as Aa,c as Li,S as Us,d as Wi,e as Si,f as rd}from"../chunks/SettingsManager.e9b4db72.js";import{V,a as bs,C as li,G as ye,c as an,L as vi,E as Ea,M as Ie,I as rn,b as $e,R as Os,S as Eo,i as Xo,d as Qo,e as yo,P as Ge,W as Ve,u as ys,f as hs,p as ld,v as nd,g as dd,h as Xs,H as cd,A as hd,j as fd,k as ud,D as vd,l as Ii,U as Ta,s as To,m as Di,n as As,o as md,q as gd,r as Zo,t as Ai,w as jt,F as Pa,x as $t,y as Ws,z as ln,B as js,J as nn,K as Po,N as dn,O as Na,Q as xa,T as Je,X as Fs,Y as pd,Z as ws,_ as wo,$ as _d,a0 as bd,a1 as No,a2 as xo,a3 as yd,a4 as Qt,a5 as wd,a6 as Mt,a7 as Mi,a8 as Sd,a9 as za,aa as ji,ab as Dd,ac as Ld,ad as Cd,ae as kd,af as Ra}from"../chunks/DevMidlineGenerator.a673dfba.js";import{w as us}from"../chunks/index.16002c7d.js";import{Q as cn,a as Ji}from"../chunks/DriftmasMidlineGenerator.b8fae9e9.js";import"../chunks/IsStaticRoute.ed7acde0.js";import{e as Oe}from"../chunks/each.e59479a4.js";const Ua=["Chase","ChaseFar","FirstPerson","Bonnet","Bumper"],Oa={pitch:{near:.25,far:.15},yOffset:{near:1,far:2},posOffset:new ci(0,0,0),range:{min:2,near:7,far:10,max:50},hasCollisions:!1,farSpeed:45,smoothFactor:1.25,nearPlane:.35,yawLimit:0,minPitch:0,maxPitch:1.57,invertDrag:!1,firstPerson:!1},Id=new ci(-4,3,0),Md=68;let Ci=.95,Yi=1-Ci,_s=Yi/4,So=1-_s;const Va=()=>{};class Ad{constructor(e){B(this,"container");B(this,"cameraWrapper");B(this,"seatPosition",0);B(this,"seatHeight",0);B(this,"orientation",new Pn(0,0,0,"YXZ"));B(this,"vCenter",new ci);B(this,"camFwd",new ci);B(this,"uLerpA",0);B(this,"uLerpB",0);B(this,"uDist",0);B(this,"uSmoothA",0);B(this,"uSmoothB",0);B(this,"uH",0);B(this,"w",1);B(this,"h",1);B(this,"driverSide",1);B(this,"mode",Oa);B(this,"minGroundPitch",0);B(this,"groundPitchUpdateTimer",0);B(this,"vehicleYaw",0);B(this,"vehiclePitch",0);B(this,"vehicleTargets",{x:0,y:0,z:0});B(this,"userYaw",0);B(this,"userYawTarget",0);B(this,"userPitch",0);B(this,"userPitchTarget",0);B(this,"userSmooth",.8);B(this,"userSmoothA",1-this.userSmooth);B(this,"userZoom",0);B(this,"userZoomTarget",0);B(this,"groundPitch",0);B(this,"dragSense",2.5);B(this,"tppDragSense",2);B(this,"fppDragSense",.8);B(this,"yawSense",3);B(this,"pitchSense",2);B(this,"isCinecam",!1);B(this,"cinecam",{targetPos:new ci,targetRot:new ci,uiWasHidden:!1,baseSpeed:120,boostFactor:2,speed:20,verticalSpeed:20,smoothMode:!1,sense:.001,zoomSense:4,targetZoom:1,curZoom:1,maxZoom:Math.sqrt(8),minZoom:Math.sqrt(.75)});B(this,"profileGeneration",0);B(this,"tHeading");B(this,"tDif");B(this,"smoothSpeed",0);B(this,"isRotated",!1);B(this,"fovTarget",0);B(this,"fovLerped",0);B(this,"lockChangeAlertBound",this.lockChangeAlert.bind(this));B(this,"onMouseMoveBound",this.onMouseMove.bind(this));B(this,"onDriverSideBound",this.onDriverSide.bind(this));B(this,"onNextCameraModeBound",this.onNextCameraMode.bind(this));this.cameraWrapper=new cs,this.camera=Te,this.cameraWrapper.add(this.camera),this.camera.zoom=1,this.camera.updateProjectionMatrix(),this.camera.rotation.y=Math.PI,this.container=new cs,this.container.add(this.cameraWrapper),this.container.rotation.order="ZYX",Te.rotation.order="ZYX",e.requestPointerLock=e.requestPointerLock||e.mozRequestPointerLock,document.exitPointerLock=document.exitPointerLock||document.mozExitPointerLock||Va,this.cinecam.canvas=e,V.addListener(bs.Reset,this.reset.bind(this)),V.addListener(bs.Ready,this.refreshSettings.bind(this)),V.addListener(bs.ModelChanged,this.onVehicleChanged.bind(this)),We.addListener("verticalFov",this.setFov.bind(this)),We.addListener("fovEffectStrength",this.setFovEffectStrength.bind(this)),he.addListener("cameraMode",this.onCameraModeChanged.bind(this)),he.addListener("hideUI",()=>this.onToggleUI()),he.addListener("touchscreen",()=>this.setSize(this.w,this.h)),he.addListener("seatPosition",this.onSeatPosChanged.bind(this)),he.addListener("seatHeight",this.onSeatPosChanged.bind(this)),he.addListener("driverSide",this.onDriverSideBound),li.set("isCinecam",!1),ye.addListener("CameraMode",this.onNextCameraModeBound),ye.addListener("ToggleCinecam",this.onCinecamChanged.bind(this)),an.subscribe(t=>{t>0&&this.onNextCameraMode()})}init(){this.reset(),ds.hasInit?this.initAudio():ds.addInitListener(this.initAudio.bind(this))}initAudio(){this.camera.add(ds.listener)}refreshSettings(){this.profileGeneration!=Zi.value&&(this.profileGeneration=Zi.value,this.setFov(We.verticalFov),this.setFovEffectStrength(We.verticalFov),this.onCameraModeChanged(he.cameraMode),this.onToggleUI(he.hideUI),this.setSize(this.w,this.h),this.onSeatPosChanged(),this.onDriverSide(he.driverSide),this.isCinecam&&this.onCinecamChanged())}reset(){let e=0;isNaN(this.vehicleYaw+this.vehicleTargets.y)||(e=this.vehicleTargets.y-this.vehicleYaw),e%=Math.TAU,this.smoothSpeed=V.speed,this.uLerpA=this.smoothLerp(V.speed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-V.pitch,this.vehiclePitch=this.vehicleTargets.x,this.vehicleTargets.y=V.heading+Math.HALFPI,this.vehicleYaw=this.vehicleTargets.y,this.vehicleTargets.y-=e,this.vehicleTargets.z=0,this.mode.rollFactor&&(this.vehicleTargets.z=V.roll*this.mode.rollFactor),this.orientation.x=this.vehiclePitch,this.orientation.y=this.vehicleYaw,this.orientation.z=this.vehicleTargets.z,this.updateVehicleVisibility(),this.updateFov(!0),this.updateNear(),vi.value>=1&&this.update(.1),this.orientation.x-=this.groundPitch,this.groundPitch=0,this.camera.updateProjectionMatrix()}updateVehicleVisibility(){V.container.visible=!this.mode.hideVehicle||li.isCinecam}handleInput(e){(ye.signal.CameraLeft>0||ye.signal.CameraRight>0)&&(this.mode.isInterior?this.userYawTarget+=(ye.signal.CameraLeft-ye.signal.CameraRight)*this.yawSense*e*.5:this.userYawTarget+=(ye.signal.CameraLeft-ye.signal.CameraRight)*this.yawSense*e),(ye.signal.CameraUp>0||ye.signal.CameraDown>0)&&(this.mode.isInterior?this.userPitchTarget+=(ye.signal.CameraDown-ye.signal.CameraUp)*this.pitchSense*e*.3:this.userPitchTarget+=(ye.signal.CameraDown-ye.signal.CameraUp)*this.pitchSense*e,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.drag.x!=0&&(this.userYawTarget!==0||Math.abs(Le.drag.x)>.003)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userYawTarget+=Le.drag.x*this.yawSense*this.dragSense:this.userYawTarget-=Le.drag.x*this.yawSense*this.dragSense),this.userYawTarget<-Math.PI?(this.userYawTarget+=Math.TAU,this.userYaw+=Math.TAU):this.userYawTarget>Math.PI&&(this.userYawTarget-=Math.TAU,this.userYaw-=Math.TAU),Le.drag.y!=0&&(this.userPitchTarget!==0||Math.abs(Le.drag.y)>.005)&&(this.mode.static||(document.body.style.cursor="grabbing"),this.mode.isInterior?this.userPitchTarget-=Le.drag.y*this.pitchSense*this.dragSense:this.userPitchTarget+=Le.drag.y*this.pitchSense*this.dragSense,this.userPitchTarget=Math.min(Math.max(this.mode.minPitch+this.minGroundPitch,this.userPitchTarget),this.mode.maxPitch)),Le.mouseEnabled&&Le.scroll!==0&&Le.scrollLock=="cam"&&(this.userZoomTarget+=Le.scrollDelta*Math.max(.1,Math.sqrt((this.userZoomTarget-this.mode.range.min)/(this.mode.range.max-this.mode.range.min))*3),this.userZoomTarget=Math.min(Math.max(this.mode.range.min,this.userZoomTarget),this.mode.range.max)),this.mode.yawLimit>=0&&(this.userYawTarget=Math.min(Math.max(-this.mode.yawLimit,this.userYawTarget),this.mode.yawLimit)),this.userYaw=this.userYaw*this.userSmooth+this.userYawTarget*this.userSmoothA,this.userPitch=this.userPitch*this.userSmooth+this.userPitchTarget*this.userSmoothA,this.userZoom=this.userZoom*this.userSmooth+this.userZoomTarget*this.userSmoothA}update(e){if(vi.value<1)return;if(li.isCinecam)return this.updateCinecam(e);if(tt.useMouse||this.handleInput(e),this.mode.isInterior)return this.updateFirstPerson(e);this.smoothSpeed=this.smoothSpeed*.9+V.speed*.1,this.uLerpA=this.smoothLerp(this.smoothSpeed/this.mode.farSpeed),this.uLerpB=1-this.uLerpA,this.uSmoothA=Math.min(e/(We.cameraSmoothing*this.mode.smoothFactor),1),this.uSmoothC=this.uSmoothA/2,this.uSmoothB=1-this.uSmoothA,this.uSmoothD=1-this.uSmoothC,this.vCenter.set(this.mode.posOffset.x,this.mode.posOffset.y,this.mode.posOffset.z*this.driverSide).applyQuaternion(V.quaternion).add(V.position),this.vCenter.y+=this.mode.yOffset.near*this.uLerpA+this.mode.yOffset.far*this.uLerpB,this.cameraWrapper.position.copy(this.vCenter),this.tHeading=V.heading+Math.HALFPI,this.tHeading>Math.PI&&(this.tHeading-=Math.TAU),this.mHeading=Math.atan2(V.motionDir.z,-V.motionDir.x)-Math.HALFPI,this.mHeading<-Math.PI&&(this.mHeading+=Math.TAU);let t=this.mHeading-this.tHeading;if(t<-Math.PI?t+=Math.TAU:t>Math.PI&&(t-=Math.TAU),V.speed<2){if(V.speed>1){let i=(V.speed-1)*We.motionDirBlend;this.tHeading=this.mHeading*i+(1-i)*this.tHeading,this.tHeading-=t*We.steerDirBlend*(V.speed-1)}}else this.tHeading-=t*We.steerDirBlend,this.tHeading=this.tHeading*(1-We.motionDirBlend)+We.motionDirBlend*this.mHeading;if(this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleYaw=this.vehicleTargets.y*this.uSmoothA+this.vehicleYaw*this.uSmoothB,this.vehicleTargets.x=this.mode.pitch.near*this.uLerpA+this.mode.pitch.far*this.uLerpB-V.pitch,this.vehiclePitch=this.vehicleTargets.x*this.uSmoothC+this.vehiclePitch*this.uSmoothD,this.vehicleTargets.z=V.roll*this.mode.rollFactor,this.orientation.z=this.vehicleTargets.z*this.uSmoothA+this.orientation.z*this.uSmoothB,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.uDist=this.mode.range.near*this.uLerpA+this.mode.range.far*this.uLerpB+this.userZoom,this.mode.hasCollisions){let o=Ea.getXZ(Te.worldPos.x,Te.worldPos.z,Ie.vehicleNode)-this.vCenter.y+1+this.uDist/10;this.minGroundPitch=Math.atan(o/this.uDist),this.groundContact=!1,this.orientation.x<this.minGroundPitch?(this.groundContact=!0,this.groundPitch=this.groundPitch*.9+.1*(this.minGroundPitch-this.orientation.x)):this.groundPitch*=.9,this.orientation.x+=this.groundPitch}this.updateWrapperState(),this.cameraWrapper.position.add(this.camFwd.multiplyScalar(-this.uDist)),this.cameraWrapper.getWorldDirection(this.camFwd),!this.isCinecam&&We.fovEffectStrength>0&&this.updateFov(),this.updateCamState()}updateCinecam(e){this.cinecam.dx=Math.cos(-Te.rotation.y-Math.PI/2),this.cinecam.dz=Math.sin(-Te.rotation.y-Math.PI/2),this.cinecam.useVehicleHeading&&(this.cinecam.dx=Math.cos(-V.rotation.y),this.cinecam.dz=Math.sin(-V.rotation.y));let t=Ea.getXZ(Te.worldPos.x,Te.worldPos.z),o=(Te.worldPos.y-t)/100;o<.01&&(o=.01),o>1&&(o=1),Le.key.Digit1?(this.cinecam.baseSpeed/=2,Le.key.Digit1=!1,this.cinecam.useVehicleSpeed=!1):Le.key.Digit3?(this.cinecam.baseSpeed*=2,Le.key.Digit3=!1,this.cinecam.useVehicleSpeed=!1):Le.key.CapsLock?(Le.key.CapsLock=!1,this.cinecam.useVehicleSpeed=!this.cinecam.useVehicleSpeed):Le.key.Tab&&(Le.key.Tab=!1,this.cinecam.smoothMode=!this.cinecam.smoothMode,this.cinecam.smoothMode?Ci=.95:Ci=.8,Yi=1-Ci,_s=Yi/2,So=1-_s),this.cinecam.useVehicleSpeed?(this.cinecam.baseSpeed=V.speed,this.cinecam.speed=this.cinecam.baseSpeed):this.cinecam.speed=Math.max(.1,o)*this.cinecam.baseSpeed,this.cinecam.smoothMode?this.cinecam.verticalSpeed=this.cinecam.speed/2:this.cinecam.verticalSpeed=this.cinecam.speed,ye.signal.Boost&&(this.cinecam.speed*=this.cinecam.boostFactor);let r=0,a=0;ye.signal.Forward&&(r=this.cinecam.dx,a=this.cinecam.dz),ye.signal.Backward&&(r-=this.cinecam.dx,a-=this.cinecam.dz),ye.signal.Left&&(this.cinecam.useVehicleHeading?(r+=this.cinecam.dz*.4,a-=this.cinecam.dx*.4):(r+=this.cinecam.dz,a-=this.cinecam.dx)),ye.signal.Right&&(this.cinecam.useVehicleHeading?(r-=this.cinecam.dz*.4,a+=this.cinecam.dx*.4):(r-=this.cinecam.dz,a+=this.cinecam.dx));let l=Math.sqrt(r*r+a*a);l>0&&(r=r/l,a=a/l,this.cinecam.targetPos.x+=r*e*this.cinecam.speed,this.cinecam.targetPos.z+=a*e*this.cinecam.speed),ye.signal.CinecamUp&&(this.cinecam.targetPos.y+=e*this.cinecam.verticalSpeed),ye.signal.CinecamDown&&(this.cinecam.targetPos.y-=e*this.cinecam.verticalSpeed),Te.rotation.x=Te.rotation.x*Ci+this.cinecam.targetRot.x*Yi,Te.rotation.y=Te.rotation.y*Ci+this.cinecam.targetRot.y*Yi,ye.signal.CameraZoom!=0&&(this.cinecam.targetZoom-=this.cinecam.zoomSense*e*ye.signal.CinecamZoom,this.cinecam.targetZoom=Math.max(Math.min(this.cinecam.maxZoom,this.cinecam.targetZoom),this.cinecam.minZoom)),this.cinecam.curZoom=this.cinecam.curZoom*.95+this.cinecam.targetZoom*.05,this.cinecam.curZoom!=Te.zoom&&(Te.zoom=this.cinecam.curZoom*this.cinecam.curZoom,Te.near=.1+(Te.zoom-.75),Te.updateProjectionMatrix()),Te.position.x=Te.position.x*Ci+this.cinecam.targetPos.x*Yi,this.cinecam.useVehicleHeading?Te.position.y=Te.position.y*So+(V.position.y+this.cinecam.targetPos.y)*_s:Te.position.y=Te.position.y*So+this.cinecam.targetPos.y*_s,Te.position.z=Te.position.z*Ci+this.cinecam.targetPos.z*Yi,this.updateWrapperState(),this.updateCamState()}updateFirstPerson(e){this.vCenter.set(this.mode.posOffset.x+this.seatPosition,this.mode.posOffset.y+this.seatHeight,this.mode.posOffset.z*this.driverSide-V.roll*this.mode.rollFactor*.5).applyQuaternion(V.quaternion).add(V.position),this.cameraWrapper.position.copy(this.vCenter),this.tHeading=V.heading+Math.HALFPI,this.tDif=this.tHeading-this.vehicleTargets.y,this.tDif<-Math.PI?(this.vehicleTargets.y-=Math.TAU,this.vehicleYaw-=Math.TAU):this.tDif>Math.PI&&(this.vehicleTargets.y+=Math.TAU,this.vehicleYaw+=Math.TAU),this.vehicleTargets.y=this.tHeading,this.vehicleTargets.x=-V.pitch,this.vehicleYaw=this.vehicleTargets.y*.2+this.vehicleYaw*.8,this.vehiclePitch=this.vehicleTargets.x*.1+this.vehiclePitch*.9,this.orientation.x=this.vehiclePitch+this.userPitch,this.orientation.y=this.vehicleYaw+this.userYaw,this.orientation.z=this.orientation.z*.9+V.roll*this.mode.rollFactor*.1,this.updateWrapperState(),this.updateCamState()}updateWrapperState(){this.cameraWrapper.setRotationFromEuler(this.orientation),this.cameraWrapper.getWorldDirection(this.camFwd)}updateCamState(){Te.fwd.copy(this.camFwd).normalize().negate(),Te.speed=V.speed,Te.updateMatrixWorld(),Te.worldPos.setFromMatrixPosition(Te.matrixWorld)}setSize(e,t){this.w=e,this.h=t,e<t&&he.touchscreen?(this.camera.rotation.z=-Math.PI/2,this.isRotated=!0):(this.isRotated=!1,this.camera.rotation.z=0),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setFovEffectStrength(e){e==0&&this.setFov(We.verticalFov)}updateFov(e=!1){We.fovEffectStrength==0||rn?this.fovLerped=0:(this.fovTarget=(1-this.smoothLerp(V.speedLerp))*V.tuning.topSpeed*this.mode.fovFactor,e?this.fovLerped=this.fovTarget:this.fovLerped=this.fovLerped*.95+this.fovTarget*.05),this.setFov(We.verticalFov+this.fovLerped*We.fovEffectStrength)}setFov(e){this.camera.aspect<1?(e*=Math.D2R,e=2*Math.atan(Math.tan(e/2)/this.camera.aspect),e*=Math.R2D,Ia(e,this.camera.far,1/this.camera.aspect)):Ia(e,this.camera.far,this.camera.aspect),this.camera.fov=e,this.updateNear(),this.camera.updateProjectionMatrix()}updateNear(){this.mode.isInterior?this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/1e3:this.camera.near=this.mode.nearPlane+(100-this.camera.fov)/200}onToggleUI(){this.isCinecam&&!he.hideUI&&document.exitPointerLock(),he.hideUI&&this.isCinecam&&this.cinecam.canvas.requestPointerLock()}onCinecamChanged(){this.isCinecam=!this.isCinecam,li.set("isCinecam",this.isCinecam),Te.isCinecam=this.isCinecam,this.isCinecam?(this.hadMouseControl=tt.useMouse,tt.set("useMouse",!1)):this.hadMouseControl&&tt.set("useMouse",!0),this.isCinecam?(this.setFov(Md),this.cameraWrapper.remove(Te),this.container.add(Te),this.cinecam.uiWasHidden=he.hideUI,he.set("hideUI",!0),this.cinecam.curZoom=1,this.cinecam.targetZoom=1,this.cinecam.targetPos.copy(Id).applyQuaternion(V.quaternion).add(V.position),this.cinecam.targetRot.x=-.25,this.cinecam.targetRot.y=V.heading-1.57,this.cinecam.useVehicleSpeed=!1,this.cinecam.useVehicleHeading=!1,Te.position.copy(this.cinecam.targetPos),Te.rotation.x=this.cinecam.targetRot.x,Te.rotation.y=this.cinecam.targetRot.y,this.cinecam.canvas.onclick=e=>{e.target.id=="ui-fixed"&&this.cinecam.canvas.requestPointerLock()},document.addEventListener("pointerlockchange",this.lockChangeAlertBound,!1)):(this.setFov(We.verticalFov),this.cinecam.uiWasHidden||he.set("hideUI",!1),document.exitPointerLock(),this.cinecam.canvas.onclick=Va,document.removeEventListener("pointerlockchange",this.lockChangeAlertBound),document.removeEventListener("mousemove",this.onMouseMoveBound),this.container.remove(Te),this.cameraWrapper.add(Te),this.camera.zoom=1,this.camera.updateProjectionMatrix(),Te.position.set(0,0,0),Te.rotation.set(0,Math.PI,0),this.reset()),this.updateVehicleVisibility()}lockChangeAlert(){document.pointerLockElement===this.cinecam.canvas||document.mozPointerLockElement===this.cinecam.canvas?document.addEventListener("mousemove",this.onMouseMoveBound,!1):document.removeEventListener("mousemove",this.onMouseMoveBound,!1)}onMouseMove(e){this.cinecam.targetRot.y-=e.movementX*this.cinecam.sense/this.cinecam.curZoom,this.cinecam.targetRot.x-=e.movementY*this.cinecam.sense*Te.aspect/this.cinecam.curZoom}onCameraModeChanged(){let e=V.cameras[Ua[he.cameraMode]];e?this.mode={...e}:this.mode={...Oa},this.mode.posOffset=new ci().fromArray(this.mode.posOffset),this.mode.isInterior?(li.set("isInterior",!0),this.dragSense=this.fppDragSense):(li.set("isInterior",!1),this.dragSense=this.tppDragSense),this.mode.firstPerson&&(this.dragSense=this.fppDragSense),this.mode.invertDrag&&(this.dragSense*=-1),this.mode.range.max?Le.lockScroll("cam"):Le.unlockScroll("cam"),this.updateFov(),this.updateNear(),this.camera.updateProjectionMatrix(),this.reset()}onVehicleChanged(){this.onCameraModeChanged()}onSeatPosChanged(){this.seatHeight=(he.seatHeight-.5)*.1,this.seatPosition=(he.seatPosition-.5)*.2}onDriverSide(){this.driverSide=he.driverSide*2-1}onNextCameraMode(){if(!li.isCinecam){if(this.userPitchTarget!==0||this.userYawTarget!==0||this.userZoomTarget!==0){this.userPitchTarget=0,this.userYawTarget=0,this.userZoomTarget=0;return}he.set("cameraMode",(he.cameraMode+1)%Ua.length)}}smoothLerp(e){return e=Math.min(1,e),-1*(3-e*2)*e*e+1}}const Pe={None:0,Intro:1,Reset:2,Boost:3,UTurn:4,Onward:5};let Gs=!!localStorage.getItem("skip-controls");localStorage.setItem("skip-controls",!1);const Ze=new Fl(Gs?Pe.None:Pe.Intro);function hn(s,e=5e3){setTimeout(()=>{Ze.value==s&&Ze.set(Pe.None)},e)}Gs||vi.addListener(s=>{!Gs&&s==1&&(Ze.set(Pe.Intro),hn(Pe.Intro,7e3),Gs=!0)});const zo=us(0),Ro=us(0),fn=us(!1),un=us(!1),vn=us(!1),Ed=20*20,Td=120*120,vt={};class Pd{constructor(){B(this,"targetVehicleNodeIndex",0);B(this,"wrongWay",!1);B(this,"isRogue",!1);B(this,"hasAutodrive",!1);B(this,"prompts",{reset:{timerStarted:!1,didPrompt:!1,startTime:null},boost:{didPrompt:!1}});B(this,"profileGeneration",0);B(this,"hasInit",!1);B(this,"sceneReady",!1);B(this,"maxPhysDT",.05);B(this,"minPhysDT",.001);B(this,"physDT",0);B(this,"canDisableAutodrive",!0);B(this,"nodeCheckFrame",0);B(this,"reversingTooFar",!1);B(this,"update",this.updatePending);Qe.addSlowListener(this.updateUI.bind(this)),V.addListener(bs.Reset,this.onReset.bind(this)),V.addListener(bs.Ready,this.onVehicleReady.bind(this)),$e.addListener("mode",V.setDriveMode.bind(V),!0),$e.addListener("speedControl",this.updateSpeedControl.bind(this)),$e.addListener("speedControlTarget",this.updateSpeedControl.bind(this)),$e.addListener("speedControlMode",this.updateSpeedControl.bind(this)),Vt.addListener(this.onAutodrive.bind(this)),li.addListener("isInterior",V.onCameraInteriorChangedBound),li.addListener("isCinecam",V.onCameraInteriorChangedBound),he.addListener("touchscreen",this.updateSpeedControl.bind(this)),he.addListener("units",this.updateSpeedControl.bind(this)),he.addListener("showWheel",V.setShowWheel.bind(V)),he.addListener("driverSide",V.setDriverSide.bind(V)),he.addListener("gripFactor",this.updateGripFactor.bind(this)),he.addListener("speedFactor",this.updateSpeedFactor.bind(this)),he.addListener("driveLane",this.updateDriveLane.bind(this)),Os.addListener("lanes",this.updateDriveLane.bind(this))}applySettings(){this.profileGeneration!=Zi.value&&(this.profileGeneration=Zi.value,V.setDriveMode($e.mode),this.updateSpeedControl(),V.onCameraInteriorChanged(),V.setShowWheel(he.showWheel),V.setDriverSide(he.driverSide),this.updateGripFactor(he.gripFactor),this.updateSpeedFactor(he.speedFactor),this.updateDriveLane())}updateGripFactor(e){V.setGripFactor(e)}updateSpeedFactor(e){V.setSpeedFactor(e)}updateSpeedControl(){V.hasSpeedControl=$e.speedControl&&!he.touchscreen,V.hasCruiseTarget=V.hasSpeedControl&&$e.speedControlMode==Eo.Cruise,V.hasSpeedLimit=V.hasSpeedControl&&$e.speedControlMode==Eo.Max,V.speedControlTarget=$e.speedControlTarget/3.6,V.speedControlTarget*=Io[he.units],V.speedControlTarget/=5,V.speedControlTarget=Math.round(V.speedControlTarget),V.speedControlTarget*=5,V.speedControlTarget/=Io[he.units]}updateDriveLane(){Os.lanes<=1||he.driveLane==Nn.CENTER?V.driveLaneOffset=0:V.driveLaneOffset=(he.driveLane*2-1)*Os.width/2,Os.lanes>1&&V.inAutodrive&&Ie.vehicleNode&&this.reset()}onAutodrive(e){this.hasAutodrive=e,V.setAutodrive(this.hasAutodrive)}init(){this.targetVehicleNodeIndex=Ie.vehicleIndex,this.hasInit?(this.applySettings(),this.reset()):($e.addListener("type",V.setVehicle.bind(V)),this.sceneReady=!0,this.hasInit=!0)}onSceneLoading(){this.sceneReady=!1,this.update=this.updatePending}onSceneReady(){this.sceneReady=!0,V.setVehicle($e.type)}onVehicleReady(){this.applySettings()}updatePending(e,t){V.hasInit&&this.sceneReady&&(this.update=this.updateLive,this.update(e,t))}updateLive(e,t){ye.signal.Reset&&(lt.hasUsedReset||(lt.set("hasUsedReset",!0),Ze.value==Pe.Reset&&Ze.set(Pe.None)),this.reset()),ye.signal.Headlights&&V.setHeadlights(!V.headlights,!0),ye.signal.Autodrive?Le.key.ShiftLeft||Le.key.ShiftRight?he.set("autodriveMode",(he.autodriveMode+1)%3):(Vt.set(!this.hasAutodrive),this.canDisableAutodrive=!1):this.hasAutodrive&&(!ye.hasScreenInput&&!li.isCinecam&&(he.autodriveMode==Xi.STEER&&(ye.signal.Left||ye.signal.Right)||he.autodriveMode==Xi.FULL&&(ye.gamepadSignal.Forward||ye.gamepadSignal.Backward||ye.signal.Forward||ye.signal.Backward||ye.signal.Left||ye.signal.Right))?this.canDisableAutodrive&&(this.hasAutodrive=!1,Vt.set(this.hasAutodrive),V.setAutodrive(this.hasAutodrive)):this.canDisableAutodrive||(this.canDisableAutodrive=!0)),ye.signal.ToggleSpeedControl&&$e.set("speedControl",!$e.speedControl),V.hasSpeedControl&&Le.scrollDelta!=0&&Le.scrollLock==null&&(Le.scrollDelta<0?Xo():Qo(),Le.scrollDelta=0),!lt.hasUsedReset&&!V.onRoad?this.prompts.reset.timerStarted?!this.prompts.reset.didPrompt&&Qe.appTime-this.prompts.reset.startTime>3&&(this.prompts.reset.didPrompt=!0,Ze.set(Pe.Reset)):(this.prompts.reset.timerStarted=!0,this.prompts.reset.startTime=Qe.appTime):this.prompts.reset.timerStarted&&(this.prompts.reset.timerStarted=!1,this.prompts.reset.didPrompt=!1),Ze.value==Pe.None?!V.inAutodrive&&!lt.hasUsedBoost&&V.pitch>.12&&V.onRoad&&V.speed>5&&!this.prompts.boost.didPrompt&&(this.prompts.boost.didPrompt=!0,Ze.set(Pe.Boost),hn(Pe.Boost,3e3)):Ze.value==Pe.Reset&&V.onRoad&&V.onRoad&&Ze.set(Pe.None),V.update(e,t),this.updateProgress(),this.updateVehicleState(e),this.updateUI()}updateProgress(){if(Ie.vehicleNodeDidChange=!1,Ie.vehicleNode.i<this.targetVehicleNodeIndex){this.wrongWay=!1,Ie.vehicleNode=Ie.vehicleNode.next,Ie.vehicleIndex=Ie.vehicleNode.i,Ie.vehicleNodeDidChange=!0;return}vt.d1=V.position.distanceToSquared(Ie.vehicleNode.p),vt.d2=V.position.distanceToSquared(Ie.vehicleNode.next.next.p),V.isRogue=!1,vt.d2>Td?(V.isRogue=!0,this.nodeCheckFrame--,this.nodeCheckFrame<=0&&(this.nodeCheckFrame=60,vt.closest=yo(V.position.x,V.position.z,Ie.vehicleNode),vt.closest.n.i>Ie.vehicleNode.i&&vt.closest.n.i<Ie.vehicleNode.i+100&&(this.targetVehicleNodeIndex!==vt.closest.n.i&&di.add("VEHICLE: Leaping ahead to node "+vt.closest.n.i),this.targetVehicleNodeIndex=vt.closest.n.i))):vt.d2<vt.d1?(this.wrongWay=!1,(Ze.value==Pe.UTurn||Ze.value==Pe.Onward)&&Ze.set(Pe.None),Ie.vehicleNode=Ie.vehicleNode.next,Ie.vehicleIndex=Ie.vehicleNode.i,Ie.vehicleNodeDidChange=!0):vt.d1>Ed&&V.onRoad?(V.isRogue=!0,vt.closest=yo(V.position.x,V.position.z,Ie.vehicleNode),vt.alignment=Math.abs(vt.closest.n.a+V.heading),this.wrongWay?vt.alignment<.5&&(this.wrongWay=!1,Ze.value==Pe.UTurn&&Ze.set(Pe.None)):vt.alignment>1.8&&(this.wrongWay=!0,Ze.set(Pe.UTurn)),!this.wrongWay&&vt.alignment<1&&V.direction<0&&V.speed>5&&(this.reversingTooFar=!0,Ze.set(Pe.Onward)),this.reversingTooFar&&V.direction>0&&(this.reversingTooFar=!1,Ze.set(Pe.None))):this.wrongWay?(vt.closest=yo(V.position.x,V.position.z,Ie.vehicleNode),vt.alignment=Math.abs(vt.closest.n.a+V.heading),vt.alignment<1?(this.wrongWay=!1,Ze.value==Pe.UTurn&&Ze.set(Pe.None)):V.isRogue=!0):this.reversingTooFar&&(this.reversingTooFar=!1,Ze.value==Pe.Onward&&Ze.set(Pe.None))}updateVehicleState(e){V.dS=Math.sqrt((V.pPosition.x-V.position.x)**2+(V.pPosition.z-V.position.z)**2),V.speed=V.dS/e,V.speedLerp=Math.min(V.speed/V.tuning.topSpeed),V.velocity.subVectors(V.position,V.pPosition).multiplyScalar(1/e),V.accel.subVectors(V.velocity,V.pVelocity).multiplyScalar(1/e),V.motionDir.copy(V.velocity).normalize(),V.motionHeading=Math.atan2(V.motionDir.z,V.motionDir.x),V.pitch=V.rotation.z,V.roll=V.rotation.x,V.pPosition.copy(V.position),V.pVelocity.copy(V.velocity)}updateUI(){V.hasSpeedControl&&Math.abs(V.speed-V.speedControlTarget)<Math.max(.1,V.speed*.004)?zo.set(V.speedControlTarget):zo.set(V.speed),he.odomMode==xn.TOTAL?Ro.set((Ge.totalDist+Ge.sr1Distance)/1e3):Ro.set((Ie.vehicleNode.i-Ie.initIndex)/100+Ve.accumulatedDistance),un.set(V.hasBoost),!lt.hasUsedBoost&&V.hasBoost&&(lt.set("hasUsedBoost",!0),Ze.value==Pe.Boost&&Ze.set(Pe.None)),fn.set(ye.toggled.Handbrake),vn.set(ye.toggled.StickySteer),Ie.vehicleNodeDidChange&&ys(Ie.vehicleNode.i),tt.useMouse&&tt.set("currentSteer",ye.gamepadSignal.Left-ye.gamepadSignal.Right)}onCrash(){}reset(){V.reset()}onReset(){this.wrongWay=!1,Ze.set(Pe.None),ys(Ie.vehicleNode.i,!0),this.updateVehicleState(1)}}var Ss=function(){var s=0,e=document.createElement("div");e.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",e.addEventListener("click",function(h){h.preventDefault(),i(++s%e.children.length)},!1);function t(h){return e.appendChild(h.dom),h}function i(h){for(var u=0;u<e.children.length;u++)e.children[u].style.display=u===h?"block":"none";s=h}var o=(performance||Date).now(),r=o,a=0,l=t(new Ss.Panel("FPS","#0ff","#002")),n=t(new Ss.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var d=t(new Ss.Panel("MB","#f08","#201"));return i(0),{REVISION:16,dom:e,addPanel:t,showPanel:i,begin:function(){o=(performance||Date).now()},end:function(){a++;var h=(performance||Date).now();if(n.update(h-o,200),h>=r+1e3&&(l.update(a*1e3/(h-r),100),r=h,a=0,d)){var u=performance.memory;d.update(u.usedJSHeapSize/1048576,u.jsHeapSizeLimit/1048576)}return h},update:function(){o=this.end()},domElement:e,setMode:i}};Ss.Panel=function(s,e,t){var i=1/0,o=0,r=Math.round,a=r(window.devicePixelRatio||1),l=80*a,n=48*a,d=3*a,h=2*a,u=3*a,g=15*a,p=74*a,v=30*a,y=document.createElement("canvas");y.width=l,y.height=n,y.style.cssText="width:80px;height:48px";var S=y.getContext("2d");return S.font="bold "+9*a+"px Helvetica,Arial,sans-serif",S.textBaseline="top",S.fillStyle=t,S.fillRect(0,0,l,n),S.fillStyle=e,S.fillText(s,d,h),S.fillRect(u,g,p,v),S.fillStyle=t,S.globalAlpha=.9,S.fillRect(u,g,p,v),{dom:y,update:function(D,C){i=Math.min(i,D),o=Math.max(o,D),S.fillStyle=t,S.globalAlpha=1,S.fillRect(0,0,l,g),S.fillStyle=e,S.fillText(r(D)+" "+s+" ("+r(i)+"-"+r(o)+")",d,h),S.drawImage(y,u+a,g,p-a,v,u,g,p-a,v),S.fillRect(u+p-a,g,a,v),S.fillStyle=t,S.globalAlpha=.9,S.fillRect(u+p-a,g,a,r((1-D/C)*v))}}};const Nd=Ss,xd=`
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

`,zd=`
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
`,Rd=`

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
`,Ud=`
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
`,Od=`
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
`,Vd=`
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
`,Hd=`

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

`,Fd=`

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

`,Gd=`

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


`,qd=`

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

`,Bd=`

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



`,Wd=`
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

`,jd=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;

	// SPECIAL HANDLING FOR CYPRESS TO AVOID IT BEING TOO DARK
	if(vMapUv.x > 0.76) {
	  discolouration = (discolouration / 2.0) + 0.5;
	}
`,Yd=`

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
`,Kd=`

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


`+Yd+`



`+jd+`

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

`,Xd=`

    uniform sampler2D noiseMap;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;

    float fShadow;

`,Qd=`

if(vMapUv.x > 0.125) {
	diffuseColor.g *= discolouration;
	// if(diffuseColor.g > diffuseColor.r) {
}

`,Zd=`

	diffuseColor.g *= discolouration;

`,Jd=`

	if(vDissolve == 1.0 || texture2D(noiseMap, vMapUv).r < vDissolve) {
		discard;
	}

    fShadow = max(0.0, min(1.0, vShadow));

	fShadow = sqrt(fShadow) * 0.65;


`+Qd+`

	diffuseColor.rgb *= 1.0 - fShadow;
	// totalEmissiveRadiance = vec3(0.5, diffuseColor.gb * 8.0);//diffuseColor.rgb;

`,$d=`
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
`,ec=`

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
`,tc=`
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

`,ic=`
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

`,mn=`
    discolouration = 1.0 + (texture2D(noiseMap, vec2(wPos.x/256.0,wPos.z/256.0)).r - 0.5) * discolourationFactor;
`,sc=`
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


`,oc=`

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


`+sc+`
`+mn+`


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



`,ac=`

    uniform sampler2D noiseMap;
    uniform float radiance;
    uniform bool hasSnow;

    varying float discolouration;
    varying float vShadow;
    varying float vDissolve;

    varying vec3 vCenterNormal;
    varying vec3 vCameraUp;
    varying float vAlphaTest;


`,rc=`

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
`,lc=`
    if(diffuseColor.a < vAlphaTest) discard;
`,nc=`

    // Use the normal to blend with snow colours

    // ONLY DO THIS ON SNOW VIBES
    if(hasSnow) {
        float dotUp = dot(normal, vCameraUp );
        if(dotUp > 0.1) {
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(min(1.0, 0.5 + dotUp)), min(1.0, (dotUp - 0.1) * 8.0));
        }
    }


`,dc=`

    if(vType < 0.5) {
        // We have a leaf
        // if(diffuseColor.g > diffuseColor.b * 1.5) { // For some reason it looks better if it's darker than regular tree?
            diffuseColor.rg *= discolouration;
            // Emissive... unclear why this needs to be different to the regular tree emissive. Suspicious. Just a shadowmap diff?
            totalEmissiveRadiance = vec3(diffuseColor.rg * 8.0, 0.5) * radiance;
        // }
    } else {
        `+Zd+`
    }
`,cc=`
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
`,hc=`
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

`,fc=`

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
`,uc=`
    // Use the world position of the camera to derive the angle
    vec4 wPos = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    float angleToCamera = atan(wPos.x - cameraPosition.x, wPos.z - cameraPosition.z);
`,vc=`

    vUv = uv;

    vType = type;

`+mn,mc=`

    vec3 objectNormal = normalize(vec3( (cameraPosition.x - wPos.x), 0.0, (cameraPosition.z - wPos.z)));

`,gc=`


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
`,pc=`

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
`,_c=`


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

`+dc,bc=`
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
`,yc=`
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
`,wc=`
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
`,Sc=`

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

`,Dc=`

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


`,Lc=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Cc=`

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


`,kc=`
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
`,Ic=`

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


`,Mc=`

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


`,Ac=`
    float faceDirection = 1.0;
    vec3 normal = normalize(vNormal);
`,Ec=`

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

`,Jo=`
    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;
`,Tc=`
    vFresnelPos = vec4(modelMatrix * vec4( position, 1.0 )).xyz;
    vFresnelNorm = normalize( vec3( vec4( normal, 0.0) * modelMatrix ) );

`,$o=`

    uniform float fresnelIntensity;

    varying vec3 vFresnelPos;
    varying vec3 vFresnelNorm;

`,ea=`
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
`,Pc=`
    attribute float bridge;
    varying float vBridge;
`,Nc=`
    vBridge = bridge;
`,xc=`
    uniform sampler2D shadowMap;
    uniform bool useShadowBlend;
    uniform sampler2D bridgeMap;
    uniform bool useBridgeBlend;

    varying float vBridge;
`,zc=`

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
`,gn=`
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
`,pn=`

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
`,Rc=""+new URL("../assets/noise_fine.9cdaf478.webp",import.meta.url).href,Uc=""+new URL("../assets/noise_finer.56c77b62.webp",import.meta.url).href,Ei="data:image/webp;base64,UklGRowAAABXRUJQVlA4WAoAAAAAAAAAAAAAAAAAVlA4IBgAAABQAQCdASoBAAEAAUAmJaQABAAAAJrDyABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Oc=""+new URL("../assets/sea_waves.63ff8729.webp",import.meta.url).href,Ha=""+new URL("../assets/signs.c90afd62.webp",import.meta.url).href,Vc="data:image/webp;base64,UklGRlgBAABXRUJQVlA4WAoAAAAQAAAADwAADwAAQUxQSMQAAAANgGPb2rHnPO/7f7/tKlZnlU6mmiH8bezKSWnbH97fGUNETAD1IiCmTGN/vqcn9X57fXHn1MUnZnK/tj8Vu1o8tkFPzv2Vwe9P9vct7/2SnrfLgDL4Z/pKJ1JMGk+EsnLN64J/u6yEMmBEBbWEH3mRuAYoG239eAHeLnpFKc8nLr6HR833fmcsiMZWnn85DM6mmfNALPPFsQWcb420aLzf8M9SVAB7bXu2zTJvKycRP/VvpSUrgolZQuPvs5M3pfh3uUxTVlA4IBgAAAAwAQCdASoQABAAAUAmJaQAA3AA/vz0AABQU0FJTgAAADhCSU0D7QAAAAAAEABIAAAAAQACAEgAAAABAAI4QklNBCgAAAAAAAwAAAACP/AAAAAAAAA4QklNBEMAAAAAAA5QYmVXARAABgBQAAAAAA==",Hc=`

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
`,zt=Ht(Ei),ks=Ht(Rc,4,void 0,qo),Fc=Ht(Uc,4,void 0,qo);Ht(Vc,1);const Ce=new Et({map:Ht(Ei),displacementMap:Ht(Ei),fog:!0});Ce.needsCameraPosition=!0;Ce.userData.grassMap={value:null};Ce.userData.sandMap={value:null};Ce.userData.rockMap={value:null};Ce.userData.rockMapBump={value:null};Ce.userData.gravelMap={value:null};Ce.userData.roadMap={value:null};Ce.userData.forestMap={value:null};Ce.userData.fadeFine={value:ks};Ce.userData.roadCol={value:[]};Ce.userData.fresnelIntensity={value:.5};Ce.userData.radiance={value:0};Ce.userData.grassColA={value:[]};Ce.userData.grassColB={value:[]};Ce.userData.peakColA={value:[]};Ce.userData.peakColB={value:[]};Ce.userData.vehicleIndex={value:0};Ce.userData.sinkDist={value:400};Ce.userData.seasonIndex={value:1};Ce.onBeforeCompile=s=>(s.uniforms.grassMap=Ce.userData.grassMap,s.uniforms.sandMap=Ce.userData.sandMap,s.uniforms.rockMap=Ce.userData.rockMap,s.uniforms.rockMapBump=Ce.userData.rockMapBump,s.uniforms.gravelMap=Ce.userData.gravelMap,s.uniforms.roadMap=Ce.userData.roadMap,s.uniforms.forestMap=Ce.userData.forestMap,s.uniforms.fadeFine=Ce.userData.fadeFine,s.uniforms.grassColA=Ce.userData.grassColA,s.uniforms.grassColB=Ce.userData.grassColB,s.uniforms.peakColA=Ce.userData.peakColA,s.uniforms.peakColB=Ce.userData.peakColB,s.uniforms.roadCol=Ce.userData.roadCol,s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.sinkDist=Ce.userData.sinkDist,s.uniforms.vehicleIndex=Ce.userData.vehicleIndex,s.uniforms.shadowFactor=hs,s.uniforms.seasonIndex=Ce.userData.seasonIndex,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",Fd+Jo),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",Gd),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",qd+$o),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Bd+ea),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const hi=new Et({map:Ht(Ei),alphaTest:.75});hi.needsCameraPosition=!0;hi.userData.shadowMap={value:zt};hi.userData.bridgeMap={value:zt};hi.userData.useShadowBlend={value:!1};hi.userData.useBridgeBlend={value:!1};hi.onBeforeCompile=s=>(s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowMap=hi.userData.shadowMap,s.uniforms.useShadowBlend=hi.userData.useShadowBlend,s.uniforms.bridgeMap=hi.userData.bridgeMap,s.uniforms.useBridgeBlend=hi.userData.useBridgeBlend,s.uniforms.shadowFactor=hs,s.vertexShader=s.vertexShader.replace("#include <displacementmap_pars_vertex>",`#include <displacementmap_pars_vertex>
`+Pc+ld+Jo),s.vertexShader=s.vertexShader.replace("#include <displacementmap_vertex>",`#include <displacementmap_vertex>
`+Nc+nd+Tc),s.fragmentShader=s.fragmentShader.replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
uniform float radiance;
`+xc+dd+$o),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",zc+ea),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>","#include <lights_fragment_begin_shadow>"),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),s);const Gc=new Is({depthTest:!0,fog:!0,wireframe:!1,toneMapped:!0});Gc.needsCameraPosition=!0;const rt=new Is({depthTest:!1,fog:!0,map:zt,toneMapped:!0,side:Ti});rt.needsCameraPosition=!0;rt.userData.highlight={value:new Ms(16777215)};rt.userData.lowlight={value:new Ms(15658734)};rt.userData.hasClouds={value:!0};rt.userData.camPos={value:new ci};rt.userData.time={value:0};rt.userData.shelfHeight0={value:1e3};rt.userData.shelfHeight1={value:1200};rt.userData.skyScale0={value:6e3};rt.userData.skyScale1={value:3e3};rt.userData.mode={value:0};rt.userData.altitude={value:200};rt.customProgramCacheKey=()=>"clouds";rt.onBeforeCompile=s=>(s.uniforms.highlight=rt.userData.highlight,s.uniforms.lowlight=rt.userData.lowlight,s.uniforms.hasClouds=rt.userData.hasClouds,s.uniforms.camPos=rt.userData.camPos,s.uniforms.time=rt.userData.time,s.uniforms.shelfHeight0=rt.userData.shelfHeight0,s.uniforms.shelfHeight1=rt.userData.shelfHeight1,s.uniforms.skyScale0=rt.userData.skyScale0,s.uniforms.skyScale1=rt.userData.skyScale1,s.uniforms.mode=rt.userData.mode,s.uniforms.altitude=rt.userData.altitude,s.vertexShader=s.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+xd),s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
`+zd),s.vertexShader=s.vertexShader.replace("#include <fog_pars_vertex>",Ud),s.vertexShader=s.vertexShader.replace("#include <fog_vertex>",Od),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",Rd),s.fragmentShader=s.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+Vd),s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
`+Hd),s);let vs=new Is({});vs.userData.camPos={value:new ci};vs.userData.waves={value:Ht(Oc,4,void 0,zn)};vs.userData.body={value:new Ms};vs.userData.highlight={value:new Ms};vs.userData.time={value:0};vs.needsCameraPosition=!0;const Bt={dissolveNear:{value:175},dissolveFar:{value:250},dissolveInterval:{value:75},radiance:{value:.5},discolourationFactor:{value:1},hasSnow:{value:!1}};function Fa(s=!1){let e=new Et({map:zt,normalMap:s?null:zt,alphaMap:s?zt:null,alphaTest:s?.4:.5,side:Ti,normalMapType:s?null:Ks,forceSinglePass:!0,customProgramCacheKey:()=>"tree"});return e.needsCameraPosition=!0,s?e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:ks},t.uniforms.dissolveNear=Bt.dissolveNear,t.uniforms.dissolveFar=Bt.dissolveFar,t.uniforms.dissolveInterval=Bt.dissolveInterval,t.uniforms.discolourationFactor=Bt.discolourationFactor,t.uniforms.shadowFactor=hs,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+Wd),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",Kd),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",ec),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+Xd),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+Jd),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",tc),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",$d),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t):e.onBeforeCompile=t=>(t.uniforms.noiseMap={value:ks},t.uniforms.dissolveNear=Bt.dissolveNear,t.uniforms.dissolveFar=Bt.dissolveFar,t.uniforms.dissolveInterval=Bt.dissolveInterval,t.uniforms.radiance=Bt.radiance,t.uniforms.discolourationFactor=Bt.discolourationFactor,t.uniforms.shadowFactor=hs,t.uniforms.hasSnow=Bt.hasSnow,t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
`+ic),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",oc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_begin>",Gl),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_fragment>",lc),t.fragmentShader=t.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
`+ac),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+rc),t.fragmentShader=t.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+nc),t.fragmentShader=t.fragmentShader.replace("#include <lights_lambert_pars_fragment>",hc),t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_begin>",cc),t.fragmentShader=t.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;"),t),e}Fa(),Fa(!0);new Et({map:zt,alphaTest:.25,side:Ti,forceSinglePass:!0});new Et({color:110832});const Ot=new Et({map:Ht(Ei,0,Rn),normalMap:Ht(Ei,0,void 0,qo),normalMapType:Ks,alphaTest:.5,forceSinglePass:!0});Ot.needsCameraPosition=!0;Ot.userData.noiseMap={value:ks};Ot.userData.mapB={value:Ht(Ei)};Ot.userData.normalMapB={value:Ht(Ei)};Ot.userData.dissolveNear={value:100};Ot.userData.dissolveFar={value:200};Ot.userData.dissolveInterval={value:100};Ot.onBeforeCompile=s=>{s.uniforms.noiseMap=Ot.userData.noiseMap,s.uniforms.mapB=Ot.userData.mapB,s.uniforms.normalMapB=Ot.userData.normalMapB,s.uniforms.dissolveNear=Ot.userData.dissolveNear,s.uniforms.dissolveFar=Ot.userData.dissolveFar,s.uniforms.dissolveInterval=Ot.userData.dissolveInterval,s.uniforms.radiance=Bt.radiance,s.uniforms.discolourationFactor=Bt.discolourationFactor,s.uniforms.hasSnow=Bt.hasSnow,s.vertexShader=s.vertexShader.replace("#define LAMBERT",`#define LAMBERT
`+fc),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+vc),s.vertexShader=s.vertexShader.replace("#include <beginnormal_vertex>",uc+`
`+mc),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",gc),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Gl),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_maps>",bc),s.fragmentShader=s.fragmentShader.replace("#define LAMBERT",`#define LAMBERT
`+pc),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",_c),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",yc),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular * totalEmissiveRadiance;")};let qc=.25;const ui=new Et({map:zt,alphaTest:qc,side:Ti,forceSinglePass:!0});ui.needsCameraPosition=!0;ui.userData.noiseMap={value:ks};ui.userData.sproutNear={value:100*100};ui.userData.sproutFar={value:200*200};ui.customProgramCacheKey=()=>"grass";ui.onBeforeCompile=s=>{s.uniforms.noiseMap=ui.userData.noiseMap,s.uniforms.sproutNear=ui.userData.sproutNear,s.uniforms.sproutFar=ui.userData.sproutFar,s.uniforms.grassColA=Ce.userData.grassColA,s.uniforms.grassColB=Ce.userData.grassColB,s.uniforms.peakColA=Ce.userData.peakColA,s.uniforms.peakColB=Ce.userData.peakColB,s.uniforms.fresnelIntensity=Ce.userData.fresnelIntensity,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowFactor=hs,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+wc+Jo),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+Sc),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Dc+$o),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Cc+`
`+ea),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Lc),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",gn),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",pn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};let Bc=.5;const Wt=new Et({map:zt,alphaTest:Bc,side:Ti,forceSinglePass:!0});Wt.needsCameraPosition=!0;Wt.userData.noiseMap={value:Fc};Wt.userData.sproutNear={value:100*100};Wt.userData.sproutFar={value:200*200};Wt.userData.sproutMargin={value:Wt.userData.sproutFar.value-Wt.userData.sproutNear.value};Wt.onBeforeCompile=s=>{s.uniforms.noiseMap=Wt.userData.noiseMap,s.uniforms.sproutNear=Wt.userData.sproutNear,s.uniforms.sproutFar=Wt.userData.sproutFar,s.uniforms.sproutMargin=Wt.userData.sproutMargin,s.uniforms.radiance=Ce.userData.radiance,s.uniforms.shadowFactor=hs,s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+kc),s.vertexShader=s.vertexShader.replace("#include <project_vertex>",""+Ic),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Mc),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Ec),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>",Ac),s.fragmentShader=s.fragmentShader.replace("#include <lights_lambert_pars_fragment>",gn),s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_begin>",pn),s.fragmentShader=s.fragmentShader.replace("vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;","vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * totalEmissiveRadiance;")};const _n=new Et({map:zt,normalMap:zt,alphaTest:.5,side:Ti,normalMapType:Ks,forceSinglePass:!0,customProgramCacheKey:()=>"barrier"});_n.onBeforeCompile=Xs();_n.needsCameraPosition=!0;const bn=new Et({map:zt,flatShading:!0});bn.onBeforeCompile=Xs();bn.needsCameraPosition=!0;const yn=new Et({map:zt,normalMap:zt,flatShading:!0,alphaTest:.25,side:Ti,normalMapType:Ks,forceSinglePass:!0,customProgramCacheKey:()=>"fence"});yn.onBeforeCompile=Xs();yn.needsCameraPosition=!0;const wn=new Et({map:zt,flatShading:!0});wn.onBeforeCompile=Xs();wn.needsCameraPosition=!0;const Wc=new Et({map:zt,flatShading:!0,side:Ti});Wc.needsCameraPosition=!0;const ta={white:new Et({color:16777215,emissive:16777215,emissiveIntensity:.2}),black:new Et({color:3355443,flatShading:!0}),reflect:new Et({color:16720418,emissive:16720418,emissiveIntensity:.2})};ta.white.needsCameraPosition=!0;ta.black.needsCameraPosition=!0;ta.reflect.needsCameraPosition=!0;const ia=new Et({map:Ht(Ha,4),flatShading:!0,alphaTest:.75,emissive:16777215,emissiveMap:Ht(Ha,4),emissiveIntensity:0});ia.onBeforeCompile=s=>(s.fragmentShader=s.fragmentShader.replace("#include <lights_pars_begin>",Hc),s);ia.needsCameraPosition=!0;const jc=new Et({map:zt,color:12303291,flatShading:!0});jc.needsCameraPosition=!0;const Yc=new Is({color:0,transparent:!0,opacity:.4});Yc.needsCameraPosition=!0;let Ga,qa=16,Kc=0,Bi=5e3,Do=11,Ba=4,Xc=2,ms=1e4,Lo=.8,gs=4e3;const w={id:0},Lt={},Ct={};class Qc extends cd{constructor(t={}){super(t);B(this,"debug",!0);B(this,"config",{seed:"a",scale:1,offset:0,resolution:5,upresFactor:2,depth:3,depthHeightFactor:1,layerResolutions:[],squared:!1,temper:!1,temperBelow:100,temperMin:.25,spiralise:!0,maxCached:32,tileScaleRandom:0,tileSize:3e3,repeated:!1});B(this,"distortMap");this.config={...this.config,...t},this.config.layerResolutions.length?this.config.depth=this.config.layerResolutions.length:this.generateLayerResolutions()}generateLayerResolutions(){let t=this.config.resolution;for(let i=0;i<this.config.depth;i++)this.layerResolutions.push(t),t=t+this.config.upresFactor*(i+1)}generateTile(t,i){let o=[],r=new window.alea(this.config.seed+"#"+this.curLayer[t<0?0:1]+"#"+t+"#"+i),a=1+r()*this.config.tileScaleRandom-this.config.tileScaleRandom/2,l,n,d,h=this.config.depthHeightFactor;for(l=0;l<this.config.depth;l++){n=this.config.layerResolutions[l],d=this.config.resolution/n*h,h*=this.config.depthHeightFactor;let u=[],g=1/n,p;for(Lt.i=0;Lt.i<n;Lt.i++){for(p=[],Lt.j=0;Lt.j<n;Lt.j++)Lt.h=r()*2-1,this.config.squared&&(Lt.h<0?Lt.h*=-(Lt.h*(1+Lt.h))*4:Lt.h*=Lt.h*(1-Lt.h)*4),Lt.h*=d,p.push({x:(Lt.i+.5)/n,y:Lt.h*this.config.scale*a,z:(Lt.j+.5)/n,r:g,r2:g*g});u.push(p)}o.push(u)}return o}getRoadBlendedXZ(t,i,o){return Ct.h=0,o.h=o.n.h+o.t*(o.n.next.h-o.n.h),o.gfa=o.n.gfa+o.t*(o.n.next.gfa-o.n.gfa),o.ga=Math.max(Math.abs(o.g),Math.abs(o.h))/3.6,o.w=Ga+Kc+o.ga,o.y-=.01+.01*o.gfa,o.ga=1-o.ga*o.ga,Ct.rm=qa*.25+qa*Math.min(.75,Math.max(.4,o.ga)),o.d<o.w+w.rm?o.d<Ga&&!o.n.bridge?o.y:(Ct.lt=Math.max(0,Math.min(1,2*(o.d-o.w)/w.rm)),Ct.lt=this.roadLerp(Ct.lt),Ct.h=this.getXZ(t,i),o.n.bridge&&Ct.h<0&&(Ct.h>-o.y?Ct.lt=Math.max(Ct.lt,Ct.h/-o.y):Ct.lt=1),Ct.h*Ct.lt+o.y*(1-Ct.lt)):this.getXZ(t,i)}roadLerp(t){return t>.3333?(Ct.lerp=1-(t-.3333)/.6667,1-Ct.lerp*Ct.lerp*.5):t*1.5}getCurvature(t,i){return 0}getTile(t,i){return this.config.repeated?super.getTile(0,0):super.getTile(t,i)}getXZ(t,i,o=null,r=!1){w.d=0,w.h=0,w.heightFactor=1,w.sq=this.config.layerResolutions[0],w.sqb=w.sq-1,w.wx=t/this.config.tileSize,w.wz=i/this.config.tileSize,w.ox=Math.floor(w.wx),w.oz=Math.floor(w.wz),w.px=w.wx-w.ox,w.pz=w.wz-w.oz,w.tile=this.getTile(w.ox,w.oz),o=o||this.config.depth,w.depth=0;for(w.layer of w.tile){if(w.depth==o)break;w.ix=Math.floor(w.px*w.sq-.5),w.iz=Math.floor(w.pz*w.sq-.5),w.th=0,w.ix>=0?(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix][w.iz]):w.th+=this.lerpHeight(w.d,w.px,w.pz+1,this.getTile(w.ox,w.oz-1)[w.depth][w.ix][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px,w.pz-1,this.getTile(w.ox,w.oz+1)[w.depth][w.ix][0])):(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px+1,w.pz,this.getTile(w.ox-1,w.oz)[w.depth][w.sqb][w.iz]):w.th+=this.lerpHeight(w.d,w.px+1,w.pz+1,this.getTile(w.ox-1,w.oz-1)[w.depth][w.sqb][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px+1,w.pz,this.getTile(w.ox-1,w.oz)[w.depth][w.sqb][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px+1,w.pz-1,this.getTile(w.ox-1,w.oz+1)[w.depth][w.sqb][0])),w.ix<w.sqb?(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix+1][w.iz]):w.th+=this.lerpHeight(w.d,w.px,w.pz+1,this.getTile(w.ox,w.oz-1)[w.depth][w.ix+1][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix+1][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px,w.pz-1,this.getTile(w.ox,w.oz+1)[w.depth][w.ix+1][0])):(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px-1,w.pz,this.getTile(w.ox+1,w.oz)[w.depth][0][w.iz]):w.th+=this.lerpHeight(w.d,w.px-1,w.pz+1,this.getTile(w.ox+1,w.oz-1)[w.depth][0][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px-1,w.pz,this.getTile(w.ox+1,w.oz)[w.depth][0][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px-1,w.pz-1,this.getTile(w.ox+1,w.oz+1)[w.depth][0][0])),w.temper=1,this.config.temper&&w.depth>0&&(w.temper=Math.min(Math.max(this.config.temperMin,(w.h+this.config.offset+this.config.temperBase)/this.config.temperBelow),1)),w.h+=w.th*w.temper,w.depth++,w.sq=this.config.layerResolutions[w.depth],w.sqb=w.sq-1}return w.h+this.config.offset}getXZLayer(t,i,o,r=this.config.depth){w.d=0,w.h=0,w.heightFactor=1,w.sq=this.config.layerResolutions[0],w.sqb=w.sq-1,w.wx=t/this.config.tileSize,w.wz=i/this.config.tileSize,w.ox=Math.floor(w.wx),w.oz=Math.floor(w.wz),w.px=w.wx-w.ox,w.pz=w.wz-w.oz,w.tile=this.getTile(w.ox,w.oz),r=r||this.config.depth,w.depth=0,w.i=0;for(w.layer of w.tile){if(w.depth==r)break;if(w.i++!==o){w.depth++,w.sq=this.config.layerResolutions[w.depth],w.sqb=w.sq-1;continue}w.ix=Math.floor(w.px*w.sq-.5),w.iz=Math.floor(w.pz*w.sq-.5),w.th=0,w.ix>=0?(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix][w.iz]):w.th+=this.lerpHeight(w.d,w.px,w.pz+1,this.getTile(w.ox,w.oz-1)[w.depth][w.ix][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px,w.pz-1,this.getTile(w.ox,w.oz+1)[w.depth][w.ix][0])):(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px+1,w.pz,this.getTile(w.ox-1,w.oz)[w.depth][w.sqb][w.iz]):w.th+=this.lerpHeight(w.d,w.px+1,w.pz+1,this.getTile(w.ox-1,w.oz-1)[w.depth][w.sqb][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px+1,w.pz,this.getTile(w.ox-1,w.oz)[w.depth][w.sqb][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px+1,w.pz-1,this.getTile(w.ox-1,w.oz+1)[w.depth][w.sqb][0])),w.ix<w.sqb?(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix+1][w.iz]):w.th+=this.lerpHeight(w.d,w.px,w.pz+1,this.getTile(w.ox,w.oz-1)[w.depth][w.ix+1][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px,w.pz,w.layer[w.ix+1][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px,w.pz-1,this.getTile(w.ox,w.oz+1)[w.depth][w.ix+1][0])):(w.iz>=0?w.th+=this.lerpHeight(w.d,w.px-1,w.pz,this.getTile(w.ox+1,w.oz)[w.depth][0][w.iz]):w.th+=this.lerpHeight(w.d,w.px-1,w.pz+1,this.getTile(w.ox+1,w.oz-1)[w.depth][0][w.sqb]),w.iz<w.sqb?w.th+=this.lerpHeight(w.d,w.px-1,w.pz,this.getTile(w.ox+1,w.oz)[w.depth][0][w.iz+1]):w.th+=this.lerpHeight(w.d,w.px-1,w.pz-1,this.getTile(w.ox+1,w.oz+1)[w.depth][0][0])),w.h+=w.th*w.temper;break}return w.h+this.config.offset}lerpHeight(t,i,o,r){return t=(r.x-i)*(r.x-i)+(r.z-o)*(r.z-o),t<r.r2?this.smootherLerp(t/r.r2)*r.y:0}}const ni=new Un,Ls=class Ls extends td{constructor(t){super(t);B(this,"container",new cs);B(this,"treeMesh");B(this,"instanceVariant");B(this,"instanceOrientation");B(this,"instanceDissolve");B(this,"maxCount",Bi);B(this,"curIndex",0);B(this,"isFull",!1);this.treeMesh=new Bo(Ls.protoGeo.clone(),Ot,Bi),this.treeMesh.renderOrder=20,this.treeMesh.geometry.setAttribute("variant",new fi(new Float32Array(Bi),1)),this.treeMesh.geometry.setAttribute("orientation",new fi(new Float32Array(Bi),1)),this.treeMesh.geometry.setAttribute("dissolve",new fi(new Float32Array(Bi),1)),this.treeMesh.geometry.setAttribute("type",new fi(new Float32Array(Bi),1)),this.instanceVariant=this.treeMesh.geometry.attributes.variant,this.instanceVariant.setUsage(Gt),this.instanceOrientation=this.treeMesh.geometry.attributes.orientation,this.instanceOrientation.setUsage(Gt),this.instanceDissolve=this.treeMesh.geometry.attributes.dissolve,this.instanceDissolve.setUsage(Gt),this.instanceType=this.treeMesh.geometry.attributes.type,this.instanceType.setUsage(Gt),this.instanceMatrix=this.treeMesh.instanceMatrix,this.treeMesh.instanceMatrix.setUsage(Gt),this.treeMesh.boundingSphere=new ql,this.treeMesh.computeBoundingSphere=()=>{},this.treeMesh.geometry.computeBoundingSphere=()=>{},this.container.add(this.treeMesh)}reset(){this.curIndex=0,this.treeMesh.count=0,this.isFull=!1}retire(){super.retire(),this.reset()}destroy(){super.destroy(),this.treeMesh.geometry.dispose(),delete this.instanceVariant,delete this.instanceOrientation,delete this.instanceDissolve,delete this.instanceType,delete this.instanceMatrix}setBoundingSphere(t){this.treeMesh.boundingSphere.center.copy(t.center),this.treeMesh.boundingSphere.radius=t.radius}addInstance(t,i,o,r=0,a=0){this.isFull||(this.treeMesh.setMatrixAt(this.curIndex,t),this.instanceVariant.array[this.curIndex]=i,this.instanceOrientation.array[this.curIndex]=o,this.instanceType.array[this.curIndex]=r,this.instanceDissolve.array[this.curIndex]=a,this.curIndex++,this.isFull=this.curIndex>=Bi)}hideInstance(t){this.treeMesh.getMatrixAt(t,ni),ni.setPosition(ni.elements[12],-1e5,ni.elements[14]),this.treeMesh.setMatrixAt(t,ni),this.instanceMatrix.needsUpdate=!0}prepCellInstance(t,i,o){this.treeMesh.getMatrixAt(t,ni),ni.setPosition(ni.elements[12],i,ni.elements[14]),this.treeMesh.setMatrixAt(t,ni),o?this.instanceDissolve.array[t]=1:this.instanceDissolve.array[t]=0}finalise(){this.instanceMatrix.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.instanceOrientation.needsUpdate=!0,this.instanceType.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0,this.treeMesh.count=Math.min(this.maxCount,Math.max(0,this.curIndex)),this.treeMesh.count==0?this.treeMesh.visible=!1:this.treeMesh.visible=!0}finaliseChunk(){this.instanceMatrix.needsUpdate=!0,this.instanceDissolve.needsUpdate=!0}static makeProtoGeo(){let t=new Wo,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0]);t.setAttribute("position",new Qi(i,3));let o=new Float32Array([.0625,0,.0625,1/Ba-.002,0,1/Ba-.002,0,0]);t.setAttribute("uv",new Qi(o,2));let r=[0,1,2,0,2,3];return t.setIndex(r),t.scale(Do,Do,Do),t}};B(Ls,"protoGeo",Ls.makeProtoGeo());let Wa=Ls;const Zc=3,Jc=20,$c=Math.PI*2,ja=2,me={};class eh{constructor(e=Zc,t=Jc,i="perlin"){B(this,"layers",[]);B(this,"amplitudeFactor",1);this.depth=e,this.res=t;let o=new hd(i);for(let l=0;l<e;l++){let n=[];for(let d=0;d<t;d++){let h=[];for(let u=0;u<t;u++){let g=o.next()*$c;h.push({x:Math.cos(g),y:Math.sin(g)})}h.push({...h[0]}),n.push(h)}n.push([...n[0]]),this.layers.push(n),t*=ja}let r=0,a=1;for(let l=0;l<e;l++)r+=a,a/=2;this.amplitudeFactor=1/r,this.amplitudeFactor=.5+this.amplitudeFactor*.5}get(e,t){me.x=e-Math.floor(e),me.z=t-Math.floor(t),me.res=this.res,me.v=0,me.a=this.amplitudeFactor;for(me.l of this.layers)me.sx=me.x*me.res,me.sz=me.z*me.res,me.ix=Math.floor(me.sx),me.ix1=me.ix+1,me.iz=Math.floor(me.sz),me.iz1=me.iz+1,me.qx=me.sx-me.ix,me.qz=me.sz-me.iz,me.n0=this.dotGridGradient(me.l[me.ix][me.iz],me.ix,me.iz,me.sx,me.sz),me.n1=this.dotGridGradient(me.l[me.ix1][me.iz],me.ix1,me.iz,me.sx,me.sz),me.int0=this.smoothLerp(me.n0,me.n1,me.qx),me.n2=this.dotGridGradient(me.l[me.ix][me.iz1],me.ix,me.iz1,me.sx,me.sz),me.n3=this.dotGridGradient(me.l[me.ix1][me.iz1],me.ix1,me.iz1,me.sx,me.sz),me.int1=this.smoothLerp(me.n2,me.n3,me.qx),me.v+=this.smoothLerp(me.int0,me.int1,me.qz)*me.a,me.a/=2,me.res*=ja;return me.v+.5}dotGridGradient(e,t,i,o,r){return(o-t)*e.x+(r-i)*e.y}smootherLerp(e,t,i){return(t-e)*((i*(i*6-15)+10)*i*i*i)+e}smoothLerp(e,t,i){return e+(t-e)*(i*i*(3-2*i))}}const Ya=new Fl([0,0]);let Ka=[[[5.28,8.81],[4.07,4.7],[8.36,8.29],[.73,6.62]],[[4.81,3.69],[2.11,6.46],[8.58,2.78],[7.66,8.88]],[[2.04,2.85],[5.76,7.39],[6.07,2.44],[3.46,5.57]],[[3.91,7.36],[3.93,2.11],[7.27,9.11],[7.9,4.54]],[[4.81,7.08],[1.42,8.06],[1.36,4.91],[8.31,7.76]],[[4.77,4.89],[1.14,2.74],[7.4,2.45],[7.49,9.23]],[[1.64,8.36],[5.85,2.37],[6.85,7.86],[2.42,2.18]],[[7.25,6.91],[3.67,4.08],[7.77,2.79],[2.88,6.94]]],Xa=[[[.97,1.21],[4.37,1.4],[3.03,1.17],[.33,1.77]],[[1.91,1.11],[5.23,1.17],[5.35,1.08],[2.88,1.51]],[[4.78,1.12],[5.24,1.27],[.42,1.48],[1.46,1.51]],[[3.26,1.16],[1.42,1.3],[6.06,1.34],[.08,1.48]]],Qa=[[1,3,0,0],[0,2,1,0],[2,3,1,2],[3,1,3,2],[2,0,3,0],[3,3,0,1]];const th=[[[0,0,1,0],[0,3,0,0],[0,0,0,0],[0,0,2,0]],[[1,3,1,1],[1,3,1,0],[3,1,0,1],[0,1,1,1]],[[2,2,0,2],[1,2,2,2],[2,3,2,2],[2,2,2,2]],[[3,1,3,3],[0,3,3,3],[3,0,2,3],[1,3,3,3]]];let ih=[[[2,2,2,1],[2,0,2,2],[2,2,2,2],[0,2,2,2]],[[3,0,3,3],[3,3,3,0],[1,3,3,3],[3,3,3,3]],[[0,0,1,0],[1,0,0,0],[2,0,0,0],[0,0,0,0]],[[1,0,1,0],[0,1,3,1],[1,1,3,1],[1,1,1,1]]],sh=.46,oh=.58,ah=.7,rh=.46,lh=.58,nh=.7,dh=4;const Ds=[];for(let s=0;s<Xc;s++){let e=[];for(let t=0;t<Ka.length;t++)for(let i=0;i<Xa.length;i++)for(let o=0;o<Qa.length;o++)e.push({t:Ka[t],p:Xa[i],v:Qa[o]});Ds.push(e)}const Za=Ds[0].length,Ja=new eh(4,4),$a=new cn("slowroads",Za*3,Za),er=new cn("slowroads",31,dh),ch=new Ji("slowroads",101),Se={get:{i:0,a:[],c:0,t:0},vs:[0,0,0,0]};class hh{constructor(){B(this,"map");B(this,"onHeightmapLayersChangedBound",this.onHeightmapLayersChanged.bind(this));Ya.addListener(this.onHeightmapLayersChangedBound)}onHeightmapLayersChanged(e){this.map&&this.map.setLayers(e)}init(e,t){this.map=new Qc({seed:e,...t}),this.map.setLayers(Ya.value),this.typeMap=new fd({seed:e,scale:1,resolution:11,depth:4,upscale:2,offset:.45})}getDensityAt(e,t){return 1-Math.max(Math.min(1,this.map.getXZ(e,t)),0)}getShadowDensityAt(e,t){return Se.d=1-Math.max(Math.min(1,this.map.getXZ(e,t)),0),Se.d>.05?Math.min(1,Se.d*1.5+.3):0}getTypeAt(e,t){return Math.max(Math.min(1,Math.round(this.typeMap.getXZ(e,t))),0)}getTreesAt(e,t){return Se.get.d=this.getDensityAt(e,t),Se.dd=(Se.get.d-.001)*4,Se.ddd=Se.dd%1,Se.dd*=.8,Se.dd=Math.floor(Se.dd),ch.next()<Se.ddd&&Se.dd++,Se.get.c=Se.dd,Se.get.c<=0?(Se.get.c=0,Se.get):(We.detail<2&&Se.get.c>2?Se.get.c=2:Se.get.c>3&&(Se.get.c=3),Se.get.i=$a.next(),Se.get.y=this.getTypeAt(e,t),Se.get.a=Ds[Se.get.y][Se.get.i],Se.get.y==0?(Se.pn=Ja.get(e/1e3,t/1e3),Se.vn=0,Se.pn>sh&&(Se.pn<oh?Se.vn=1:Se.pn<ah?Se.vn=2:Se.vn=3),Se.get.v=th[Se.vn][er.next()]):(Se.pn=Ja.get(e/2e3,t/2e3),Se.get.c<2&&We.detail>0&&(Se.get.c=2),Se.vn=0,Se.pn>rh&&(Se.pn<lh?Se.vn=1:Se.pn<nh?Se.vn=2:Se.vn=3),Se.get.v=ih[Se.vn][er.next()]),Se.get.t=0,Se.get)}getArrangementIndex(e,t){return 0}getArrangement(e,t=0){return Ds[t][e]}getTreesForDensity(e,t=0){return e<.2?[]:Ds[t][$a.next()]}addExtraTree(e,t,i,o,r,a,l){return-1}removeExtraTree(e,t,i){}}new hh;new Ji("slowroads",119,Math.PI*2);new Ji("slowroads",97,.4,-.8);new id;const ki=new cs;ki.rotation.order="XZY";const Ki=class Ki extends sn{constructor(){super(...arguments);B(this,"matrixNeedsUpdate",!1)}init(t){this.maxCount=ms,this.mesh=new Bo(Ki.protoGeo.clone(),ui,ms),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("groundNormal",new fi(new Float32Array(ms*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Gt),this.mesh.geometry.setAttribute("shadow",new fi(new Float32Array(ms*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Gt),this.mesh.geometry.setAttribute("roadProx",new fi(new Float32Array(ms*1),1)),this.instanceRoadProx=this.mesh.geometry.attributes.roadProx,this.instanceRoadProx.setUsage(Gt),this.mesh.instanceMatrix.setUsage(Gt),this.mesh.receiveShadow=!0,t.add(this.mesh),this.reset(),this.postInit()}addGrass(t,i,o,r,a,l,n,d,h,u,g){this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=o),g>this.retireIndex&&(this.retireIndex=g),ki.position.set(t-this.ox,i,o-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=a,this.instanceNormal.array[this.curIndex*3+2]=l,this.instanceShadow.array[this.curIndex]=h,this.instanceRoadProx.array[this.curIndex]=u,ki.rotation.y=n,ki.rotation.z=-Math.asin(r),ki.rotation.x=Math.asin(l),ki.scale.set(d,d,d),ki.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,ki.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,o-this.oz)}update(){super.update(),this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceRoadProx.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix())}static makeProtoGeo(){let t=new Wo,i=new Float32Array([-.5,0,0,-.5,1,0,.5,1,0,.5,0,0,0,0,.5,0,1,.5,0,1,-.5,0,0,-.5]);t.setAttribute("position",new Qi(i,3));let o=new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]);t.setAttribute("normal",new Qi(o,3));let r=new Float32Array([.01,0,.01,.99,.24,.99,.24,0,.01,0,.01,.99,.24,.99,.24,0]);t.setAttribute("uv",new Qi(r,2));let a=[0,1,2,0,2,3,4,5,6,4,6,7];return t.setIndex(a),t.scale(Lo,Lo,Lo),t.computeBoundingSphere=()=>{},t.boundingSphere=new ql,t}destroy(){Ki.protoGeo&&Ki.protoGeo.dispose(),this.mesh.geometry.dispose()}};B(Ki,"protoGeo",Ki.makeProtoGeo());let Uo=Ki;class fh extends on{addGrass(e,t,i,o,r,a,l,n,d,h,u){this.curInstance.addGrass(e,t,i,o,r,a,l,n,d,h,u),this.checkCycleInstances()}}new fh(Uo,3,"grass");const uh="data:model/obj;base64,IyBCbGVuZGVyIDMuNi4yCiMgd3d3LmJsZW5kZXIub3JnCm8gQ3ViZQp2IDAuMDAwMDAwIC0wLjI1OTQ1MiAtMC4wMDQwNjcKdiAtMC41MDY4ODcgMS4wNzIzOTIgLTAuNzE5MTk1CnYgMC41MDkzMDMgMS4yMTM2NTYgMC43MTU5ODYKdiAwLjAwMDAwMCAtMC4yMzE4ODggLTAuMDA0MDY4CnYgLTAuNjg5MjEyIDEuMDY4NjAxIDAuNTc1ODA0CnYgMC42ODkyMTIgMS4wNjg2MDAgLTAuNTgzOTM5CnYgMC40ODU3MDggMS4wMzYzNDQgMC40MDA5MDIKdiAtMC4wNDY2MTkgMC44OTM1ODMgLTAuNjMxODEzCnYgMC4wNzgwMjAgLTAuMjg5ODA3IC0wLjEwMzM5Nwp2IC0wLjUzNjYzOCAwLjg4MzQ0OSAwLjI1MTQwNwp2IDAuMDUwMTA0IDAuODc2MDc5IC0wLjYyODgwNgp2IC0wLjEzMjYxNCAtMC4yMjQ3NjkgLTAuMDIxODc5CnYgLTAuNjc5MDg2IDAuOTI3NDgwIDAuMjg0ODUzCnYgMC42Njc2MTYgMS4wNTI2NDEgMC4yODU3NjcKdiAwLjA0NDc4MyAtMC4zNzk2MTQgMC4wNTkyODkKdm4gLTAuODE2MSAtMC4wMDAzIDAuNTc3OQp2biAwLjY0MzggLTAuMDAwMCAwLjc2NTIKdm4gMC44ODk4IC0wLjEwNDYgLTAuNDQ0Mgp2biAwLjgyMTMgMC4xNjQ4IDAuNTQ2MQp2biAwLjAxNDQgLTAuMTYyMyAwLjk4NjYKdnQgMC4wMzIzOTggMC44NzA2NjkKdnQgMC4wMDAxMTQgMC4wMDE1NTYKdnQgMC4yMTc3NjUgMC4xMjkyODUKdnQgMC4wNjg5NjQgMC43MjQwNjkKdnQgMC4xODA2NDQgMC4yNzQ4NTgKdnQgMC4yNTEzNjQgMS4wMDI3MDEKcyAwCmYgMi8xLzEgMS8yLzEgMy8zLzEKZiA1LzEvMiA0LzIvMiA2LzMvMgpmIDgvNC8zIDcvNS8zIDkvNi8zCmYgMTEvNC80IDEwLzUvNCAxMi82LzQKZiAxNC80LzUgMTMvNS81IDE1LzYvNQo=",ls=new cs;ls.rotation.order="XZY";const vh=new On;let mh=0;const ri=class ri extends sn{constructor(){super();B(this,"matrixNeedsUpdate",!1);B(this,"parent");B(this,"hasInit",!1);this.id=mh++,ri.protoGeo===void 0&&ri.makeProtoGeo()}init(t){this.parent=t,this.hasInit&&(this.maxCount=gs,this.mesh=new Bo(ri.protoGeo.clone(),Wt,gs),this.mesh.matrixAutoUpdate=!1,this.mesh.geometry.setAttribute("variant",new fi(new Float32Array(gs),1)),this.instanceVariant=this.mesh.geometry.attributes.variant,this.instanceVariant.setUsage(Gt),this.mesh.geometry.setAttribute("groundNormal",new fi(new Float32Array(gs*3),3)),this.instanceNormal=this.mesh.geometry.attributes.groundNormal,this.instanceNormal.setUsage(Gt),this.mesh.geometry.setAttribute("shadow",new fi(new Float32Array(gs*1),1)),this.instanceShadow=this.mesh.geometry.attributes.shadow,this.instanceShadow.setUsage(Gt),this.mesh.instanceMatrix.setUsage(Gt),t.add(this.mesh),this.reset(),this.postInit())}addBush(t,i,o,r,a,l,n,d,h,u,g=0){this.hasInit||(this.hasInit=!0,this.init(this.parent)),this.curIndex==0&&(this.matrixNeedsUpdate=!0,this.ox=t,this.oz=o),u>this.retireIndex&&(this.retireIndex=u),ls.position.set(t-this.ox,i,o-this.oz),this.instanceNormal.array[this.curIndex*3]=r,this.instanceNormal.array[this.curIndex*3+1]=a,this.instanceNormal.array[this.curIndex*3+2]=l,this.instanceShadow.array[this.curIndex]=h,this.instanceVariant.array[this.curIndex]=g,ls.rotation.y=n,ls.scale.set(d,d,d),ls.updateMatrix(),this.mesh.setMatrixAt(this.curIndex,ls.matrix),this.curIndex++,this.isFull=this.curIndex>=this.maxCount,this.updateBounds(t-this.ox,i,o-this.oz)}update(){this.hasInit&&(this.instanceNormal.needsUpdate=!0,this.instanceShadow.needsUpdate=!0,this.instanceVariant.needsUpdate=!0,this.matrixNeedsUpdate&&(this.matrixNeedsUpdate=!1,this.mesh.position.x=this.ox,this.mesh.position.z=this.oz,this.mesh.updateMatrix()),super.update())}static makeProtoGeo(){ri.protoGeo===void 0&&(ri.protoGeo=null,vh.load(uh,t=>{let i=t.children[0].geometry;i.computeBoundingSphere(),ri.protoGeo=i}))}destroy(){ri.protoGeo&&ri.protoGeo.dispose(),this.mesh&&this.mesh.geometry.dispose()}};B(ri,"protoGeo");let Ys=ri;class gh extends on{constructor(){super(...arguments);B(this,"bushesAwaiting",[]);B(this,"addBush",this.addBushLoading)}addBushLoading(...t){if(this.bushesAwaiting.push(t),Ys.protoGeo){this.addBush=this.addBushLive;for(let i of this.bushesAwaiting)this.addBush(...i);delete this.bushesAwaiting}}addBushLive(t,i,o,r,a,l,n,d,h,u,g){this.curInstance.addBush(t,i,o,r,a,l,n,d,h,u,g),this.checkCycleInstances()}}new gh(Ys,3,"bush");new Ji(Ve.seed,251);new Ji;const tr={Left:0,Right:1,LeftDouble:2,RightDouble:3,Uphill15:4,Uphill20:5,Downhill15:6,Downhill20:7,ChevronLeft:8,ChevronRight:9},Ft=1/6,kt=1/2,Vs=.7,si=.7/2,Co=-.2,oi=1.8,It=.04,Cs=class Cs{constructor(){B(this,"mesh");this.geo=Cs.protoGeo.clone(),this.uvs=this.geo.attributes.uv.array,this.mesh=new Bl(this.geo,ia),this.curVariant=null}static makeProtoGeo(){let e=[-si,oi+Vs,It,si,oi+Vs,It,-si,oi,It,si,oi,It,si,oi+Vs,It,-si,oi+Vs,It,si,oi,It,-si,oi,It,It,oi+si,It-.01,-It,oi+si,It-.01,0,oi+si,-It,It,Co,It-.01,-It,Co,It-.01,0,Co,-It],t=[Ft,kt*2,Ft*2,kt*2,Ft,kt,Ft*2,kt,0,kt*2,Ft,kt*2,0,kt,Ft,kt,.06,.48,.08,.48,.1,.48,.06,0,.08,0,.1,0],i=[0,2,1,1,2,3,4,6,5,5,6,7,8,9,11,11,9,12,9,10,12,12,10,13,10,8,13,13,8,11],o=new Wo;return o.setAttribute("position",new Qi(e,3)),o.setAttribute("uv",new Qi(t,2)),o.attributes.uv.setUsage(Gt),o.setIndex(i),o}setVariant(e){if(e==this.curVariant)return;let t,i;e%2==0?i=1:i=0,t=1+Math.floor(e/2),this.uvs[0]=Ft*t,this.uvs[1]=kt*(i+1),this.uvs[2]=Ft*(t+1),this.uvs[3]=kt*(i+1),this.uvs[4]=Ft*t,this.uvs[5]=kt*i,this.uvs[6]=Ft*(t+1),this.uvs[7]=kt*i,e==tr.ChevronLeft||e==tr.ChevronRight?(this.uvs[8]=0,this.uvs[9]=kt,this.uvs[10]=Ft,this.uvs[11]=kt,this.uvs[12]=0,this.uvs[13]=0,this.uvs[14]=Ft,this.uvs[15]=0):(this.uvs[8]=0,this.uvs[9]=kt*2,this.uvs[10]=Ft,this.uvs[11]=kt*2,this.uvs[12]=0,this.uvs[13]=kt,this.uvs[14]=Ft,this.uvs[15]=kt),this.curVariant=e,this.geo.attributes.uv.needsUpdate=!0}};B(Cs,"protoGeo",Cs.makeProtoGeo());let ir=Cs;new Ji;new Ji("wall",31,.2,.1);new ci;new Ms(0);const Sn=new us,ph=""+new URL("../assets/noentry.71ff3d6f.webp",import.meta.url).href;class _h extends cs{constructor(){super();B(this,"d");B(this,"opacity",0);li.addListener("isCinecam",()=>{})}init(){this.matrixAutoUpdate=!1,this.mesh=new Bl(new Vn(2.4,2.4,1,1),new Is({map:Ht(ph),transparent:!0,opacity:0})),this.mesh.material.needsCameraPosition=!0,this.mesh.position.y=1.3,this.add(this.mesh),this.mesh.matrixAutoUpdate=!1,this.mesh.updateMatrix()}update(){this.position.copy(Ie.head.p),this.rotation.y=-Ie.head.a+Math.PI/2,this.updateMatrix()}updateVisibility(){this.visible&&(this.d=this.position.distanceToSquared(V.position),this.d<1e4?this.d<2500?(this.mesh.material.opacity=1,this.opacity=1):(this.mesh.material.opacity=Math.max(0,1-(Math.sqrt(this.d)-50)/50),this.opacity=this.mesh.material.opacity):this.mesh.material.opacity!=this.opacity&&(this.mesh.material.opacity=0,this.opacity=0))}}const Hs=new _h,ns=new ud({fps:!1,hwa:!1});function Dn(){return(navigator.userAgent.indexOf("Opera")||navigator.userAgent.indexOf("OPR"))!=-1?"Opera":navigator.userAgent.indexOf("Edg")!=-1?"Edge":navigator.userAgent.indexOf("Chrome")!=-1?"Chrome":navigator.userAgent.indexOf("Safari")!=-1?"Safari":navigator.userAgent.indexOf("Firefox")!=-1?"Firefox":navigator.userAgent.indexOf("MSIE")!=-1||document.documentMode?"IE":"Unknown"}const sr=[sd,od,ad];class bh{constructor(){B(this,"canvas");B(this,"dom");B(this,"renderScene");B(this,"renderer");B(this,"debug",!1);B(this,"scene");B(this,"curSettings",{});B(this,"subs",[]);B(this,"stats");B(this,"hasInit",!1);B(this,"confirmHWA",!1);B(this,"updatePixelRatio",()=>{We.useNativeRenderScale?(this.renderer.setPixelRatio(window.devicePixelRatio),di.add("Setting device pixel ratio "+window.devicePixelRatio)):(this.renderer.setPixelRatio(Ca[We.renderScale]),di.add("Setting device pixel ratio "+Ca[We.renderScale]))});B(this,"updateMaxFramerate",()=>{We.maxFramerate>0&&(this.targetFrameTime=1e3/Hn[We.maxFramerate])});B(this,"pausedInterval",null);B(this,"onTickerStateBound",this.onTickerState.bind(this));B(this,"onWorldSettingsChangedBound",this.onWorldSettingsChanged.bind(this));B(this,"graphicsChangePending",!1);B(this,"frameCounter",0);B(this,"targetFrameTime",1e3/60);B(this,"updateBound",this.rawUpdate.bind(this));B(this,"update",()=>{});B(this,"maxPhysDT",.05);B(this,"minPhysDT",.001);B(this,"physDT",0);B(this,"debugUpdateTimer",.1);B(this,"debugFrameTimer",1);B(this,"debugFrame",0);B(this,"lastTimeCheck",Date.now());B(this,"lastVehicleIndexCheck",0);B(this,"driveTimer",0);B(this,"driveStartIndex",0);B(this,"onSceneInit");B(this,"profileGeneration",0);Math.TAU=Math.PI*2,Math.HALFPI=Math.PI/2,Math.D2R=Math.PI/180,Math.R2D=180/Math.PI,Math.getHeading=(e,t)=>{}}onMount(e,t,i){var o,r;this.canvas=e,this.dom=t,this.uiDom=i,this.renderScene=new Fn,this.renderScene.add(vd),this.cameraController=new Ad(t),this.camera=Te,this.renderScene.add(this.cameraController.container),this.vehicleManager=new Pd,this.renderScene.add(V),this.stats=new Nd,this.stats.dom.style.left="282px",this.stats.dom.style.zIndex="9999",document.body.appendChild(this.stats.dom),he.addListener("showDebug",a=>{this.stats&&(this.stats.dom.style.display=a?"block":"none")}),he.addListener("roadWidth",a=>{var l;this.initLoad(),(l=this.scene)==null||l.onRoadWidthChanged(),this.vehicleManager.reset()},!0),he.addListener("fullscreen",a=>{a?t.requestFullscreen&&t.requestFullscreen():document.fullscreenElement&&document.exitFullscreen()},!0),he.set("fullscreen",!1),this.renderer=new Gn({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",stencil:!1,logarithmicDepthBuffer:!1}),this.renderer.setClearColor(4473924),this.toneMapped=!0,this.renderer.toneMapping=qn,this.renderer.shadowMap.enabled=!0,We.addListener("renderScale",this.updatePixelRatio),We.addListener("useNativeRenderScale",this.updatePixelRatio),We.addListener("viewDistance",this.onGraphicsSettingsChanged.bind(this),!0),We.addListener("detail",this.onGraphicsSettingsChanged.bind(this),!0),We.addListener("maxFramerate",this.updateMaxFramerate),Qe.init(),Qe.addListener(this.updateBound),Le.init(t,e,i),ye.initialise(),ye.addListener(Ii.NextScene,()=>{var a;(a=this.scene)==null||a.nextStyle()}),ye.addListener(Ii.PrevScene,()=>{var a;(a=this.scene)==null||a.prevStyle()}),ye.addListener(Ii.ToggleUI,()=>{he.set("hideUI",!he.hideUI)}),ye.addListener(Ii.Pause,()=>{Qe.toggle()}),ye.addListener(Ii.IncSpeedControl,()=>Xo()),ye.addListener(Ii.DecSpeedControl,()=>Qo()),Qe.addStateListener(this.onTickerStateBound),Ta.onMount(),Ta.registerAction(this.onBeforeUnload.bind(this)),vi.addListener(a=>{a<1?Le.lockKeys("load"):(Le.unlockKeys("load"),this.vehicleManager.onSceneReady(),this.prevRender=performance.now(),this.update=this.updateLive,this.render=this.renderLive,To.set(!1))}),Di.onInitialiseFinished=()=>{this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera),!Zt&&!lt.hasSeenHWAWarning&&(this.confirmHWA=!0,this.confirmHWATime=performance.now(),this.confirmHWACount=5),lt.hasSeenSettings||this.initFPSCheck(),Di.addJob(()=>Qe.initSample(),0,"Ticket.initSample")},Ve.addListener("any",this.onWorldSettingsChangedBound),ys(Ve.startNode),Hs.init(),this.renderScene.add(Hs),setInterval(this.onMinutePassed.bind(this),6e4),this.hasInit=!0,As.set(!0),di.add("HW: Browser is "+Dn()),di.add("HW: Screen res is "+((o=window.screen)==null?void 0:o.width)+" x "+((r=window.screen)==null?void 0:r.height))}initComp(){this.initLoad(),this.setScene(md.Driftmas)}initFPSCheck(){clearTimeout(this.fpsTimeout),this.fpsTimeout=setTimeout(()=>{Qe.paused||Qe.blurred||lt.hasSeenSettings||this.fps*Qe.speedFactor<40&&ns.set("fps",!0)},1e4)}onTickerState(e){clearInterval(this.pausedInterval),e&&(this.pausedInterval=setInterval(()=>{ye.update(.01)},10)),this.fpsTimeout&&(clearTimeout(this.fpsTimeout),this.initFPSCheck())}onWorldSettingsChanged(e){this.hasInit&&this.onCheckJourney(),this.initLoad(),To.set(!0),this.curSettings.scene!=e.scene?this.setScene(Ve.scene):this.curSettings.roadStyle!=e.roadStyle||this.curSettings.seed!=e.seed?this.setScene(Ve.scene):this.curSettings.startNode!=e.startNode&&this.setScene(Ve.scene),this.curSettings={...e}}onGraphicsSettingsChanged(){var e;if(!this.scene.hasLoaded){di.add("GAME: Preventing graphics-triggered reload before scene has loaded"),this.graphicsChangePending=!0;return}this.initLoad(),this.vehicleManager.reset(),(e=this.scene)==null||e.onGraphicsSettingsChanged()}initLoad(){this.update=this.updateLoad,this.render=this.renderLoad,Di.reset(),clearTimeout(this.fpsTimeout)}setScene(e){if(e>=sr.length){console.error("Attempting to load unknown scene ",e);return}let t=sr[e];this.scene&&(this.scene.destroy(),gd(this.scene.container),this.renderScene.remove(this.scene.container),delete this.scene),this.scene=new t(this.renderer,this.renderScene),this.renderScene.add(this.scene.container),this.scene.initialise(this.onMidlineReady.bind(this),this.onSceneReady.bind(this)),this.vehicleManager.onSceneLoading(),ys(Ve.startNode)}render(){}renderLive(){if(We.maxFramerate>0){if(this.renderDT=performance.now()-this.prevRender,this.frameCounter+this.renderDT<this.targetFrameTime)return;this.frameCounter=this.frameCounter+this.renderDT-this.targetFrameTime,this.frameCounter%=this.targetFrameTime}this.prevRender=performance.now(),this.renderer.render(this.renderScene,this.camera)}renderLoad(){}rawUpdate(e){this.update(Qe.smoothDT),he.showDebug&&this.stats.update()}updateLoad(e){try{Di.update(e*1e3),this.scene.updateLoad(e)}catch(t){this.onCrash("SCENE LOAD",t)}}updateScene(e){this.scene.update(e)}onCrash(e,t){this.update=()=>{},Qe.destroy(),this.vehicleManager.onCrash(),console.error(e),console.error(t),console.log(di.get()),Sn.set({type:e,msg:t.message,log:di.get()})}updateLive(e,t){if(this.confirmHWA){let i=performance.now()-this.confirmHWATime;i>100?(this.confirmHWACount++,i>250&&this.confirmHWACount++):(this.confirmHWACount--,i<30&&this.confirmHWACount--),this.confirmHWACount<0?(this.confirmHWA=!1,lt.set("hasSeenHWAWarning",!0)):this.confirmHWACount>10&&(this.confirmHWA=!1,lt.set("hasSeenHWAWarning",!0),ns.set("hwa",!0),Qe.lock()),this.confirmHWATime=performance.now()}ye.update(e);try{this.vehicleManager.update(e,t)}catch(i){this.onCrash("VEHICLE UPDATE",i);return}try{this.cameraController.update(e)}catch(i){this.onCrash("CAMERA UPDATE",i);return}try{this.updateScene(e)}catch(i){this.onCrash("SCENE UPDATE",i);return}if(this.render(),this.debugFrameTimer-=e,this.debugFrameTimer<0&&(this.fps=this.renderer.info.render.frame-this.debugFrame,this.vehicleManager.fps=this.fps,jo.set(this.renderer.info.render.frame-this.debugFrame),this.debugFrame=this.renderer.info.render.frame,this.debugFrameTimer+=1),this.debugUpdateTimer-=e,this.debugUpdateTimer<0){Wl.set(this.renderer.info.render.calls),jl.set(Math.floor(this.renderer.info.render.triangles)),Yl.set(this.renderer.info.memory.geometries),Bn.set(this.renderer.info.memory.textures),Mo.set(Di.priority.length),Yo.set(Ie.vehicleNode),Kl.set(Ie.tail),Xl.set(Ie.head),Ql.set(V.position.x.toFixed(1)+", "+V.position.y.toFixed(1)+", "+V.position.z.toFixed(1));let i=V.position.x/Ma,o=Math.floor(i),r=Math.floor((i-o)*Aa),a=V.position.z/Ma,l=Math.floor(a),n=Math.floor((a-l)*Aa);Zl.set(o+", "+l),Jl.set(r+", "+n),Ko.set(Di.queue.length),Mo.set(Di.priority.length),this.debugUpdateTimer=.1}try{Di.update(e*1e3)}catch(i){this.onCrash("SCENE LOAD",i)}this.postUpdate()}postUpdate(){Le.resetState(),Ie.vehicleNodeDidChange&&this.onVehicleNodeChanged(),(!V.onRoad||V.isRogue)&&Hs.updateVisibility(),Ie.vehicleNodeDidChange=!1}onMinutePassed(){let e=Math.min(61e4,Date.now()-this.lastTimeCheck);V.speed>0&&(Vt.value?Ge.set("autodriveTime",Ge.autodriveTime+e):Ge.set("manualTime",Ge.manualTime+e),Ge.set("totalTime",Ge.autodriveTime+Ge.manualTime),this.driveTimer+=e),this.lastTimeCheck=Date.now()}onVehicleNodeChanged(){Vt.value?Ge.set("autodriveDist",Ge.autodriveDist+(Ie.vehicleNode.i-this.lastVehicleIndexCheck)*10):Ge.set("manualDist",Ge.manualDist+(Ie.vehicleNode.i-this.lastVehicleIndexCheck)*10),Ge.set("totalDist",Ge.manualDist+Ge.autodriveDist),this.onCheckJourney(),ys(Ie.vehicleNode.i),Hs.update(),this.lastVehicleIndexCheck=Ie.vehicleNode.i}onCheckJourney(){let e=this.driveTimer,t=(this.lastVehicleIndexCheck-this.driveStartIndex)*10;e>Ge.longestDrive&&Ge.set("longestDrive",e),t>Ge.furthestDrive&&Ge.set("furthestDrive",t)}onBeforeUnload(){this.onCheckJourney()}onMidlineReady(){return di.add("Midline ready"),!0}onSceneReady(){return this.vehicleManager.init(),this.cameraController.init(),this.update=this.updateLive,localStorage.removeItem("loading-flag"),this.profileGeneration!==Zi.value&&(this.updatePixelRatio(),this.updateMaxFramerate(),this.profileGeneration=Zi.value),this.driveStartTime=Date.now(),this.driveStartIndex=Ve.startNode,this.driveTimer=0,this.lastVehicleIndexCheck=Ve.startNode,!0}setSize(e,t){this.cameraController.setSize(e,t),this.renderer.setSize(e,t),Le.setSize(e,t),this.render()}onDestroy(){for(;this.renderScene.children.length;)this.renderScene.remove(this.renderScene.children[this.renderScene.children.length-1]);for(this.renderer&&(this.renderer.dispose(),this.renderer.forceContextLoss());this.subs.length;)this.subs.pop()();Qe.destroy(),Le.destroy()}}function yh(s,e,t){const i=s.slice();return i[3]=e[t],i[5]=t,i}function wh(s,e,t){const i=s.slice();return i[6]=e[t],i}function Sh(s){let e=s[3].version+"",t;return{c(){t=ie(e)},l(i){t=se(i,e)},m(i,o){M(i,t,o)},d(i){i&&m(t)}}}function Dh(s){let e,t=s[3].version+"",i;return{c(){e=_("a"),i=ie(t),this.h()},l(o){e=b(o,"A",{class:!0,href:!0});var r=L(e);i=se(r,t),r.forEach(m),this.h()},h(){f(e,"class","changelog-version-number-link svelte-bsztam"),f(e,"href",s[3].permalink)},m(o,r){M(o,e,r),c(e,i)},d(o){o&&m(e)}}}function Lh(s){let e,t,i="-",o,r,a,l;return{c(){e=_("div"),t=_("span"),t.textContent=i,o=k(),r=_("span"),a=ie(s[6]),l=k(),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);t=b(d,"SPAN",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-zrnetw"&&(t.textContent=i),o=I(d),r=b(d,"SPAN",{});var h=L(r);a=se(h,s[6]),h.forEach(m),l=I(d),d.forEach(m),this.h()},h(){f(t,"class","list-dot svelte-bsztam"),f(e,"class","changelog-list-item svelte-bsztam")},m(n,d){M(n,e,d),c(e,t),c(e,o),c(e,r),c(r,a),c(e,l)},p:_e,d(n){n&&m(e)}}}function Ch(s){let e,t,i,o,r,a=s[3].date+"",l,n,d,h;function u(S,D){return S[3].permalink&&!Ao?Dh:Sh}let p=u(s)(s),v=Oe(s[3].changes),y=[];for(let S=0;S<v.length;S+=1)y[S]=Lh(wh(s,v,S));return{c(){e=_("div"),t=_("div"),i=_("div"),p.c(),o=k(),r=_("div"),l=ie(a),n=k(),d=_("div");for(let S=0;S<y.length;S+=1)y[S].c();h=k(),this.h()},l(S){e=b(S,"DIV",{class:!0});var D=L(e);t=b(D,"DIV",{class:!0});var C=L(t);i=b(C,"DIV",{class:!0});var A=L(i);p.l(A),A.forEach(m),o=I(C),r=b(C,"DIV",{class:!0});var N=L(r);l=se(N,a),N.forEach(m),C.forEach(m),n=I(D),d=b(D,"DIV",{class:!0});var E=L(d);for(let R=0;R<y.length;R+=1)y[R].l(E);E.forEach(m),h=I(D),D.forEach(m),this.h()},h(){f(i,"class","changelog-version-number svelte-bsztam"),z(i,"changelog-version-new",Ai&&s[5]==0),f(r,"class","changelog-date svelte-bsztam"),f(t,"class","changelog-title svelte-bsztam"),f(d,"class","changelog-list svelte-bsztam"),f(e,"class","changelog "+(Ai&&s[5]==0?"new-version":"")+" svelte-bsztam")},m(S,D){M(S,e,D),c(e,t),c(t,i),p.m(i,null),c(t,o),c(t,r),c(r,l),c(e,n),c(e,d);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(d,null);c(e,h)},p:_e,d(S){S&&m(e),p.d(),_t(y,S)}}}function or(s){let e,t,i;return{c(){e=_("div"),this.h()},l(o){e=b(o,"DIV",{class:!0}),L(e).forEach(m),this.h()},h(){f(e,"class","splash-changelog-close svelte-bsztam")},m(o,r){M(o,e,r),t||(i=Y(e,"mousedown",s[1]),t=!0)},p:_e,d(o){o&&m(e),t=!1,i()}}}function kh(s){let e,t,i,o,r="Close",a,l,n,d,h=Oe(Zo),u=[];for(let p=0;p<h.length;p+=1)u[p]=Ch(yh(s,h,p));let g=s[0]&&or(s);return{c(){e=_("div"),t=_("div");for(let p=0;p<u.length;p+=1)u[p].c();i=k(),o=_("div"),o.textContent=r,a=k(),g&&g.c(),l=De(),this.h()},l(p){e=b(p,"DIV",{id:!0,style:!0,class:!0});var v=L(e);t=b(v,"DIV",{class:!0});var y=L(t);for(let S=0;S<u.length;S+=1)u[S].l(y);y.forEach(m),i=I(v),o=b(v,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-1la5l1i"&&(o.textContent=r),v.forEach(m),a=I(p),g&&g.l(p),l=De(),this.h()},h(){f(t,"class","changelog-scrollable svelte-bsztam"),f(o,"class","changelog-close svelte-bsztam"),f(e,"id","splash-changelog"),de(e,"transform","translateX("+(s[0]?0:100)+"%)"),f(e,"class","svelte-bsztam")},m(p,v){M(p,e,v),c(e,t);for(let y=0;y<u.length;y+=1)u[y]&&u[y].m(t,null);c(e,i),c(e,o),M(p,a,v),g&&g.m(p,v),M(p,l,v),n||(d=Y(o,"click",s[1]),n=!0)},p(p,[v]){v&1&&de(e,"transform","translateX("+(p[0]?0:100)+"%)"),p[0]?g?g.p(p,v):(g=or(p),g.c(),g.m(l.parentNode,l)):g&&(g.d(1),g=null)},i:_e,o:_e,d(p){p&&(m(e),m(a),m(l)),_t(u,p),g&&g.d(p),n=!1,d()}}}function Ih(s,e,t){let{showChangelog:i=!1}=e,{onShowChangelog:o=()=>{}}=e;function r(){t(0,i=!1),o(!1)}return s.$$set=a=>{"showChangelog"in a&&t(0,i=a.showChangelog),"onShowChangelog"in a&&t(2,o=a.onShowChangelog)},[i,r,o]}class Ln extends Ke{constructor(e){super(),Xe(this,e,Ih,kh,Ye,{showChangelog:0,onShowChangelog:2})}}function Mh(s){let e;return{c(){e=ie("-")},l(t){e=se(t,"-")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Ah(s){let e,t="+";return{c(){e=_("span"),e.textContent=t,this.h()},l(i){e=b(i,"SPAN",{style:!0,"data-svelte-h":!0}),X(e)!=="svelte-1y249x7"&&(e.textContent=t),this.h()},h(){de(e,"transform","rotate(45deg)")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function ar(s){let e,t;return{c(){e=_("div"),t=new Vo(!1),this.h()},l(i){e=b(i,"DIV",{class:!0});var o=L(e);t=Ho(o,!1),o.forEach(m),this.h()},h(){t.a=null,f(e,"class","faq-a svelte-1yu3ye")},m(i,o){M(i,e,o),t.m(s[1],e)},p(i,o){o&2&&t.p(i[1])},d(i){i&&m(e)}}}function Eh(s){let e,t,i,o,r,a,l;function n(g,p){return g[2]?Ah:Mh}let d=n(s),h=d(s),u=!s[2]&&ar(s);return{c(){e=_("div"),t=_("div"),i=ie(s[0]),o=_("div"),h.c(),r=k(),u&&u.c(),this.h()},l(g){e=b(g,"DIV",{class:!0});var p=L(e);t=b(p,"DIV",{class:!0});var v=L(t);i=se(v,s[0]),o=b(v,"DIV",{class:!0});var y=L(o);h.l(y),y.forEach(m),v.forEach(m),r=I(p),u&&u.l(p),p.forEach(m),this.h()},h(){f(o,"class","faq-expand svelte-1yu3ye"),f(t,"class","faq-q svelte-1yu3ye"),f(e,"class","faq-qa svelte-1yu3ye")},m(g,p){M(g,e,p),c(e,t),c(t,i),c(t,o),h.m(o,null),c(e,r),u&&u.m(e,null),a||(l=Y(t,"mousedown",s[3]),a=!0)},p(g,[p]){p&1&&be(i,g[0]),d!==(d=n(g))&&(h.d(1),h=d(g),h&&(h.c(),h.m(o,null))),g[2]?u&&(u.d(1),u=null):u?u.p(g,p):(u=ar(g),u.c(),u.m(e,null))},i:_e,o:_e,d(g){g&&m(e),h.d(),u&&u.d(),a=!1,l()}}}function Th(s,e,t){let{q:i="Question?"}=e,{a:o="Answer"}=e,r=!0;const a=()=>t(2,r=!r);return s.$$set=l=>{"q"in l&&t(0,i=l.q),"a"in l&&t(1,o=l.a)},[i,o,r,a]}class Ph extends Ke{constructor(e){super(),Xe(this,e,Th,Eh,Ye,{q:0,a:1})}}const Nh=[{q:"Why do I get such a poor performance?",a:"Make sure you have hardware acceleration enabled in your browser, and in your OS settings if necessary. If you're on a laptop, check power settings to make sure your browser performance isn't being throttled."},{q:"How much will the Steam version cost?",a:"It depends on how many extra features are added, but probably between $8 and $16. Could be lower, could be higher - you'll know nearer to release."},{q:"When will the Steam version be released?",a:"I'm aiming to have it out by Summer 2026 but can't be certain; solo development is just too unpredictable."},{q:"Will the web version still be freely available?",a:"Yes! The Steam version will have extra features and higher-quality assets, but the web version will continue to get the same core updates."},{q:"Is there an offline version of the web game that I can play without an internet connection?",a:"Yes, it's called Slow Roads: Web Edition and is available on itch.io for a discretionary price. Find it on the <a style='color: #418fa4' href='https://topographgames.itch.io/slow-roads'>Slow Roads itch.io page</a>"},{q:"What's the background on the game's development?",a:"I wanted a simple, relaxing driving game to play while listening to podcasts or music, but the existing options were too serious and ended too soon. At the time I had been working on a vehicle physics engine in a separate project, and at some point became interested in the idea of procedurally-generated environments. I realised I could combine the two, and within a week I had a basic version of Slow Roads working."},{q:"Who's the developer?",a:"Hi, I'm Anslo, a creative generalist developer interested in graphics programming, procedural generation, and 3D design. Slow Roads began as one of my hobby projects, and I'm developing it solo. You can find some details on my other projects at anslo.dev. The Slow Roads property is owned by my independent, solo-owned company, Topograph Interactive Ltd, for the purpose of publishing via Steam."},{q:"How and why is the web version free, and without ads?",a:"Slow Roads is a game about escapism and peace, letting you take a break from the stress of the modern world, and intrusive ads don't belong in this context. In general I think web advertising has spiralled into something of a capitalist hellscape which makes everyone's experience online worse, all in the name of greed. It's unfortunate that so many talented creators depend on these broken systems to earn revenue for their work, and I think there's a lot of room for reform in online advertising. I want to use this small platform to remind people that there is a better way - it can be a choice, and there can be a simpler, more human-centric approach. If you'd like to support me, aside from wishlisting/purchasing the Steam version you can also pay an optional price for the Web Edition on itch.io"},{q:"Have you thought about adding a competitive or rally mode?",a:"Yes, I've run multiple community rally events over the past few winters - check out driftmas.slowroads.io. I may bring more competitive modes in future, especially to the Steam version."},{q:"Why can I drive through trees, or glitch into the sky by going backwards?",a:"The game engine only really works on the assumption that you stay on the road and follow it in the correct direction. Making that assumption allows for critical performance savings for rendering, environment generation, and physics calculations. I decided it would be no fun to force-reset people for driving offroad, though; sometimes glitches are the best part of a game."},{q:"Why are all the cars electric?",a:"They're a lot more peaceful and simple to drive, which suits the context of the game. Combustion engines are complex to code and design audio for, and are quickly becoming old-fashioned - EVs are just how cars are nowadays. That said, combustion engines are a highly-requested feature, so will be added as an option in the Steam version."},{q:"Can you add a radio or music player, or connect to Spotify etc.?",a:"I don't have any plans to add a radio or music player for now, to avoid the complexity of licensing or API integration. Perhaps this could come in future; it may be more worthwhile in the Steam release."},{q:"I have a great idea for a feature, how can I tell you?",a:"It's probably already on the list - I have a lot of things I want to work on already, so it's unlikely I'll be adding new things to the list now, sorry. If you think it's something I truly haven't thought of, you can mention it in the Discord and I'm sure someone will let you know."},{q:"Can I contribute to the development of the game?",a:"This is still mostly a hobby project for me, so I'm not looking for contributors at this stage. In the future I might be looking for certain specialists, so make sure you follow on social media for updates there."},{q:"Can I have permission to host the game on my own site, make an app of the game with a web-view, or otherwise distribute the game myself?",a:"No, sorry. Unfortunately many are abusing the BY-NC-ND license and I now prefer people not to rehost the game in any context. However, if you would like to purchase a commercial license, please email hello@topograph.io"},{q:"Will you make it open-source?",a:"There are no plans at this stage to open-source the game, but I may look into supporting mods for the Steam version in future."},{q:"Which tech/language was used to make Slow Roads?",a:"The whole thing is written in plain JavaScript, using Three.js as a rendering library and SvelteKit as an SPA framework. It all runs client-side, in a WebGL canvas. The core engine is custom-written to be optimised for efficient environment generation, realistic road generation, and minimal physics computation. As for why - I think the browser is underrated as a platform for interactive 3D apps, and I wanted to make a point of that with Slow Roads. Plus JS dev is super accessible and flexible, and that suits my style."},{q:"How does the environment generation algorithm work?",a:"It uses a modified noise generator, similar to Perlin Noise, and then traces a road in 10m increments by testing gradients and choosing the best direction to go at each step. That decision is weighted by a lot of factors, like curvature, gradient, progress, water avoidance, self-intersection avoidance, and so on. There's a lot more complexity to it, but that's the gist - one day I'll get around to writing some proper devlogs!"},{q:"I miss the old slow roads - is there a way to still play it?",a:"Yes, it's still live at old.slowroads.io"},{q:"I miss a specific previous version - is there a way to still play it?",a:"Yes, click the version number in the lower-right of the main splash page to open the changelog, then click the version number for the version you wish to play. It will link to the specific version on slowroads-io.pages.dev. You may receive a warning from your browser about navigating to this page, but it is safe to do so."},{q:"Will there ever be a SR3?",a:"At present I don't plan to make any significant changes to the underlying engine, so updates for the foreseeable future will simple be expansions of version 2."}];function xh(s,e,t){const i=s.slice();return i[11]=e[t],i}function rr(s,e,t){const i=s.slice();return i[14]=e[t],i}function zh(s){let e,t,i,o,r,a,l,n,d,h,u="See full details",g,p,v=Oe(s[2]),y=[];for(let S=0;S<v.length;S+=1)y[S]=lr(rr(s,v,S));return{c(){e=_("div"),t=ie("New version - "),i=ie(jt),o=k(),r=_("hr"),a=k();for(let S=0;S<y.length;S+=1)y[S].c();l=k(),n=_("hr"),d=k(),h=_("div"),h.textContent=u,this.h()},l(S){e=b(S,"DIV",{class:!0});var D=L(e);t=se(D,"New version - "),i=se(D,jt),o=I(D),r=b(D,"HR",{class:!0}),a=I(D);for(let C=0;C<y.length;C+=1)y[C].l(D);l=I(D),n=b(D,"HR",{class:!0}),d=I(D),h=b(D,"DIV",{class:!0,"data-svelte-h":!0}),X(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(m),this.h()},h(){f(r,"class","svelte-pz5h52"),f(n,"class","svelte-pz5h52"),f(h,"class","splash-version-see-more svelte-pz5h52"),f(e,"class","splash-new-version svelte-pz5h52")},m(S,D){M(S,e,D),c(e,t),c(e,i),c(e,o),c(e,r),c(e,a);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(e,null);c(e,l),c(e,n),c(e,d),c(e,h),g||(p=Y(h,"click",s[7]),g=!0)},p(S,D){if(D&4){v=Oe(S[2]);let C;for(C=0;C<v.length;C+=1){const A=rr(S,v,C);y[C]?y[C].p(A,D):(y[C]=lr(A),y[C].c(),y[C].m(e,l))}for(;C<y.length;C+=1)y[C].d(1);y.length=v.length}},d(S){S&&m(e),_t(y,S),g=!1,p()}}}function lr(s){let e,t=s[14]+"",i;return{c(){e=_("div"),i=ie(t),this.h()},l(o){e=b(o,"DIV",{class:!0});var r=L(e);i=se(r,t),r.forEach(m),this.h()},h(){f(e,"class","splash-version-change svelte-pz5h52")},m(o,r){M(o,e,r),c(e,i)},p(o,r){r&4&&t!==(t=o[14]+"")&&be(i,t)},d(o){o&&m(e)}}}function Rh(s){let e,t;return e=new Ln({props:{showChangelog:s[1],onShowChangelog:s[8]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&2&&(r.showChangelog=i[1]),o&2&&(r.onShowChangelog=i[8]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Uh(s){let e,t='<span style="font-size: 1.2rem; color: var(--sr-primary)">Prefer the old version?</span> <br/> <span style="font-size: 0.9rem">Find it at <a class="splash-smallprint-link svelte-pz5h52" href="https://old.slowroads.io">old.slowroads.io</a></span>',i,o;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(r){e=b(r,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-fgyrc"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-old svelte-pz5h52")},m(r,a){M(r,e,a),i||(o=Y(e,"mouseover",s[9]),i=!0)},p:_e,d(r){r&&m(e),i=!1,o()}}}function Oh(s){let e,t=`<a target="_blank" rel="noopener noreferrer" href="https://discord.gg/TNf9bBrZmR" alt="" class="splash-main-button svelte-pz5h52"><img src="/img/icon_discord.svg" alt="" class="splash-main-button-icon svelte-pz5h52"/> <br/>
                    Join the Discord</a> <a href="#about" class="splash-main-button svelte-pz5h52" style="padding-top: 2rem;"><span style="font-size: 1.5rem">About</span> <br/> <span style="font-size: 2rem">▾</span></a> <a target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/" alt="" class="splash-main-button splash-main-button-highlight svelte-pz5h52"><div class="splash-main-steam-notice svelte-pz5h52">Store page is live!</div> <img src="/img/icon_steam.svg" alt="" class="splash-main-button-icon svelte-pz5h52"/> <br/>
                    Wishlist on Steam</a>`;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1tpituv"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-main-buttons svelte-pz5h52")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function Vh(s){let e,t;return e=new Ph({props:{q:s[11].q,a:s[11].a}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function nr(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(o){e=b(o,"DIV",{id:!0,class:!0}),L(e).forEach(m),t=I(o),i=b(o,"DIV",{id:!0,class:!0}),L(i).forEach(m),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-pz5h52"),f(i,"id","splash-bg"),f(i,"class","svelte-pz5h52")},m(o,r){M(o,e,r),M(o,t,r),M(o,i,r)},d(o){o&&(m(e),m(t),m(i))}}}function Hh(s){let e,t,i,o,r,a,l,n,d="endless driving zen",h,u,g=s[4]?"continue":"begin",p,v,y,S,D,C,A,N,E,R="CC BY-NC-ND 4.0 International License",H,Q,W,ae,ee,j=`from <a class="splash-smallprint-link svelte-pz5h52" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2026 	
                <span style="margin: 0 0.5rem;">·</span> <a class="splash-smallprint-link svelte-pz5h52" href="/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>`,Z,F,O,P,G='<div class="splash-body-wrapper svelte-pz5h52" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-pz5h52"></div> <div class="splash-blurb-corner-tr svelte-pz5h52"></div> <div class="splash-blurb svelte-pz5h52"><strong>Slow Roads</strong> is a casual driving game all about finding peace in a long, scenic journey. No ads, no interruptions, and no end to the road. Set the weather to suit your mood, throw on some music, and <strong>just drive.</strong></div> <div class="splash-blurb-corner-bl svelte-pz5h52"></div> <div class="splash-blurb-corner-br svelte-pz5h52"></div></div>',U,$,re=`<div class="splash-body-wrapper svelte-pz5h52" style="color: var(--sr-secondary)"><div class="splash-body-header svelte-pz5h52" style="color: #6dcff6; text-shadow: 0 0 1rem #6dcff688">Coming soon to Steam!
                        <a class="splash-visit-steam svelte-pz5h52" target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/"><img src="/img/icon_steam_white.svg" class="splash-body-steam-icon svelte-pz5h52" alt=""/>
                            Visit store page</a></div> <div class="splash-body-text svelte-pz5h52">While Slow Roads is fundamentally designed as a lightweight web experience, and the web version will remain freely available, there&#39;s a lot of potential to go beyond the limits of the browser.
                        Over the years I&#39;ve also had a lot of requests for features which would break the core design of Slow Roads as a simple, quick get-away— and which would demand more time than I can give as a hobby.
                        That&#39;s why I&#39;m soon to be releasing an expanded version on Steam, featuring all the things that wouldn&#39;t belong in the web.</div> <div class="splash-body-subheader svelte-pz5h52" style="color: #6dcff6;">Targeted for the first release:</div> <div class="splash-body-bullets svelte-pz5h52"><div class="splash-body-bullet svelte-pz5h52">Combustion engine sounds and manual transmission</div> <div class="splash-body-bullet svelte-pz5h52">Expanded vehicle configuration for both physics and aesthetic</div> <div class="splash-body-bullet svelte-pz5h52">Optional traffic on the road</div> <div class="splash-body-bullet svelte-pz5h52">A scene editor which lets you craft your ideal road</div> <div class="splash-body-bullet svelte-pz5h52">Profiles for saving progress and customisations</div> <div class="splash-body-bullet svelte-pz5h52">Achievements</div> <div class="splash-body-bullet svelte-pz5h52">High-resolution assets</div></div> <div class="splash-body-text svelte-pz5h52">This first release is cautiously targeted for <strong>early 2026</strong> - the goal is to get a simple version out soon and then, like the web version, continue to iterate long into the future. Solo dev can be unpredictable, though, so this date could easily slip to later in the year. Check the #dev-log channel on the discord server for the latest news!</div> <div class="splash-body-subheader svelte-pz5h52" style="color: #6dcff6;">Longer-term targets:</div> <div class="splash-body-bullets svelte-pz5h52"><div class="splash-body-bullet svelte-pz5h52">Extra graphics settings, including added features like post-processing effects</div> <div class="splash-body-bullet svelte-pz5h52">Extra locations and vehicles not available in the web version</div> <div class="splash-body-bullet svelte-pz5h52">Multiplayer game modes</div> <div class="splash-body-bullet svelte-pz5h52">Competitive/rally game modes (check out <a class="splash-body-link svelte-pz5h52" href="https://driftmas.slowroads.io">driftmas.slowroads.io</a>!)</div> <div class="splash-body-bullet svelte-pz5h52">Enhanced scene editing tools for full world customisation</div></div> <div class="splash-body-text svelte-pz5h52">If this sounds good to you, please support me by <a class="splash-body-link svelte-pz5h52" href="https://store.steampowered.com/app/3431300/Slow_Roads/" target="_blank" rel="noopener noreferrer">wishlisting Slow Roads on Steam!</a></div> <div class="splash-body-header svelte-pz5h52" style="text-align: left; position: relative; color: #6dcff6; margin-top: 2rem; text-shadow: 0 0 1rem #6dcff688">Slow Roads: Web Edition
                        <a class="splash-visit-steam svelte-pz5h52" style="top:-0.5rem;" target="_blank" rel="noopener noreferrer" href="https://topographgames.itch.io/slow-roads"><img src="/img/icon_itch_white.svg" class="splash-body-steam-icon svelte-pz5h52" style="width: 1.5rem; margin-left: 0.5rem;" alt=""/>
                            Download here</a></div> <div class="splash-body-text svelte-pz5h52">In the meantime, if you want to play the web version offline, you can find Slow Roads: Web Edition available for download on the <a class="splash-body-link svelte-pz5h52" href="https://topographgames.itch.io/slow-roads" target="_blank" rel="noopener noreferrer">Slow Roads page on itch.io</a>. It has no additional features compared to slowroads.io, but does include the high-resolution textures unavailable on the web. The price is optional but any support for ongoing development is greatly appreciated.
                        <br/> <br/>
                        If you want to transfer your progress and settings from slowroads.io to the Web Edition, you can download your save file from the Profile settings and upload that in the app.</div></div>`,le,fe,ue='<div class="splash-body-wrapper svelte-pz5h52"><div class="splash-body-header svelte-pz5h52">Background</div> <div class="splash-body-text svelte-pz5h52">Hey, I&#39;m <a class="splash-body-link svelte-pz5h52" href="https://anslo.dev">Anslo</a>, a generalist developer interested in 3D graphics and procedural generation. Slow Roads is my hobby project to generate endless scenic landscapes, packaged as a chill driving game. I made it partly as an experiment in procedural generation, partly to prove that browsers are actually quite capable at 3D, and partly to scratch a very specific itch to mindlessly drive forever, as a kind of active meditation.</div> <div class="splash-body-text svelte-pz5h52">I started the project in July 2021, released a rough version 1 in October 2022, then spent the last couple of years rewriting the engine from scratch into something much more powerful. The original goal has always been to support dozens of different locations, I expect to keep working on the game until I fulfil that. But, ultimately, my hope is that those in need of a simple escape will find it here.</div></div>',ce,K,te='<div class="splash-body-wrapper svelte-pz5h52"><div class="splash-body-header svelte-pz5h52">Development Roadmap</div> <div class="splash-body-text svelte-pz5h52">Slow Roads is a living project under continuous development. Here&#39;s a look at what&#39;s coming in the next few months. As a solo developer, it&#39;s impossible to estimate when these features will be finished, but know that I&#39;m working on the game every week. I post regular updates to the #dev-log channel in the <a class="splash-body-link svelte-pz5h52" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Discord server</a>, so check there for the latest.</div> <div class="splash-body-subheader svelte-pz5h52">Next up:</div> <div class="splash-body-bullets svelte-pz5h52"><div class="splash-body-bullet svelte-pz5h52">Detailed vehicle interiors, including passenger seats and dashboard displays</div> <div class="splash-body-bullet svelte-pz5h52">Improved audio effects</div> <div class="splash-body-bullet svelte-pz5h52">Improved time-of-day effects, including the return of the day/night cycle feature</div> <div class="splash-body-bullet svelte-pz5h52">Improved weather effects, including rain</div> <div class="splash-body-bullet svelte-pz5h52">Continued environmental detail upgrades, such as structures, buildings, and wildlife</div></div> <div class="splash-body-subheader svelte-pz5h52">Future goals:</div> <div class="splash-body-bullets svelte-pz5h52"><div class="splash-body-bullet svelte-pz5h52">Development of new locations</div> <div class="splash-body-bullet svelte-pz5h52">Development of new vehicles</div> <div class="splash-body-bullet svelte-pz5h52">Regular community events</div> <div class="splash-body-bullet svelte-pz5h52">Continued detail additions</div> <div class="splash-body-bullet svelte-pz5h52">Continued performance optimisation</div></div> <div class="splash-body-text svelte-pz5h52"><a class="splash-body-link svelte-pz5h52" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the Discord</a> or <a class="splash-body-link svelte-pz5h52" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">follow slowroads.io on Bluesky</a> to keep updated and share feedback!</div></div>',ne,q,T,x,ve="FAQ",Ae,He,Ee,st=`<div class="splash-body-wrapper svelte-pz5h52"><div class="splash-body-header svelte-pz5h52">Contact</div> <div class="splash-body-text svelte-pz5h52" style="text-align:center; user-select: default;">Email
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white); user-select: all;">hello@slowroads.io</span> <br/> <br/>
                        Discord
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-pz5h52" href="https://discord.gg/TNf9bBrZmR" target="_blank" rel="noopener noreferrer">Join the server here</a></span> <br/> <br/>
                        Bluesky
                        <br/> <span style="font-size: 1.2rem; font-weight: 400; color: var(--sr-white)"><a class="splash-body-link svelte-pz5h52" href="https://bsky.app/profile/slowroads.io" target="_blank" rel="noopener noreferrer">Follow slowroads.io here</a></span></div></div>`,Fe,je,gt=`<div class="splash-body-wrapper svelte-pz5h52"><div class="splash-body-header svelte-pz5h52">Attributions</div> <div class="splash-body-text svelte-pz5h52" style="text-align: center">Rendering library - <a class="splash-body-link svelte-pz5h52" href="https://threejs.org/">three.js</a> <br/>
                        Brand design - <a class="splash-body-link svelte-pz5h52" href="https://benj-design.com">benj-design.com</a> <br/>
                        Off-world textures - <a class="splash-body-link svelte-pz5h52" href="https://mars.nasa.gov/mars2020/multimedia/raw-images/">Nasa Perseverance</a> <br/>
                        Brake audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/WavJunction.com/sounds/456764/">WavJunction.com on freesound.org</a> <br/>
                        Ambient audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/InspectorJ/sounds/401543/">InspectorJ on freesound.org</a> <br/>
                        Tyre audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/fractanimal/sounds/614627/">fractanimal on freesound.org</a> <br/>
                        Gravel audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/seth-m/sounds/341069/">seth-m on freesound.org</a> <br/>
                        Boost audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/YleArkisto/sounds/342892/">YleArkisto on freesound.org</a> <br/>
                        Suspension audio - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/ingudios/sounds/119468/">ingudios on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/jakobthiesen/sounds/174836/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/jakobthiesen/sounds/174837/">jakobthiesen on freesound.org</a> <br/>
                        Collision sounds - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/SubwaySandwitch420/sounds/538947/">SubwaySandwitch420 on freesound.org</a> <br/>
                        Barrier scrape sound - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/eyenorth/sounds/464846/">eyenorth on freesound.org</a> <br/>
                        Misc sound effects - <a class="splash-body-link svelte-pz5h52" href="https://freesound.org/people/HECKFRICKER/sounds/625312/">HECKFRICKER on freesound.org</a> <br/></div></div>`,ei,ft,we='<div class="splash-body-wrapper svelte-pz5h52"><div class="splash-body-header svelte-pz5h52" style="font-size: 1rem">Thank you for playing</div></div>',ot,St,pt,_i,Yt,Ut=!Zt&&Ai&&zh(s),Pt=!Zt&&Rh(s),bt=Pa&&Uh(s),Dt=!Zt&&Oh(),bi=Oe(Nh),dt=[];for(let at=0;at<bi.length;at+=1)dt[at]=Vh(xh(s,bi,at));let ut=!s[4]&&nr();return{c(){e=_("div"),t=_("div"),i=_("div"),o=_("div"),r=_("img"),l=k(),n=_("div"),n.textContent=d,h=k(),u=_("div"),p=ie(g),v=k(),y=_("div"),S=_("span"),D=ie(jt),C=k(),A=_("br"),N=ie(`\r
                This work is licensed under a `),E=_("a"),E.textContent=R,H=k(),Ut&&Ut.c(),Q=k(),Pt&&Pt.c(),W=k(),bt&&bt.c(),ae=k(),ee=_("div"),ee.innerHTML=j,Z=k(),Dt&&Dt.c(),F=k(),O=_("div"),P=_("div"),P.innerHTML=G,U=k(),$=_("div"),$.innerHTML=re,le=k(),fe=_("div"),fe.innerHTML=ue,ce=k(),K=_("div"),K.innerHTML=te,ne=k(),q=_("div"),T=_("div"),x=_("div"),x.textContent=ve,Ae=k();for(let at=0;at<dt.length;at+=1)dt[at].c();He=k(),Ee=_("div"),Ee.innerHTML=st,Fe=k(),je=_("div"),je.innerHTML=gt,ei=k(),ft=_("div"),ft.innerHTML=we,ot=k(),ut&&ut.c(),this.h()},l(at){e=b(at,"DIV",{id:!0,class:!0});var ct=L(e);t=b(ct,"DIV",{id:!0,class:!0});var mt=L(t);i=b(mt,"DIV",{id:!0,class:!0});var ht=L(i);o=b(ht,"DIV",{id:!0,class:!0});var ti=L(o);r=b(ti,"IMG",{class:!0,src:!0,alt:!0}),l=I(ti),n=b(ti,"DIV",{class:!0,"data-svelte-h":!0}),X(n)!=="svelte-1fl8x43"&&(n.textContent=d),h=I(ti),u=b(ti,"DIV",{id:!0,class:!0});var ii=L(u);p=se(ii,g),ii.forEach(m),ti.forEach(m),v=I(ht),y=b(ht,"DIV",{class:!0});var qt=L(y);S=b(qt,"SPAN",{class:!0});var yi=L(S);D=se(yi,jt),yi.forEach(m),C=I(qt),A=b(qt,"BR",{}),N=se(qt,`\r
                This work is licensed under a `),E=b(qt,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),X(E)!=="svelte-u8p6bq"&&(E.textContent=R),qt.forEach(m),H=I(ht),Ut&&Ut.l(ht),Q=I(ht),Pt&&Pt.l(ht),W=I(ht),bt&&bt.l(ht),ae=I(ht),ee=b(ht,"DIV",{class:!0,"data-svelte-h":!0}),X(ee)!=="svelte-1hyzgr8"&&(ee.innerHTML=j),Z=I(ht),Dt&&Dt.l(ht),ht.forEach(m),F=I(mt),O=b(mt,"DIV",{id:!0,class:!0});var et=L(O);P=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(P)!=="svelte-d3ky94"&&(P.innerHTML=G),U=I(et),$=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X($)!=="svelte-1jx5vlt"&&($.innerHTML=re),le=I(et),fe=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(fe)!=="svelte-wymdbf"&&(fe.innerHTML=ue),ce=I(et),K=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(K)!=="svelte-1fxa9ge"&&(K.innerHTML=te),ne=I(et),q=b(et,"DIV",{class:!0,style:!0});var Kt=L(q);T=b(Kt,"DIV",{class:!0});var mi=L(T);x=b(mi,"DIV",{class:!0,"data-svelte-h":!0}),X(x)!=="svelte-1oguvct"&&(x.textContent=ve),Ae=I(mi);for(let Xt=0;Xt<dt.length;Xt+=1)dt[Xt].l(mi);mi.forEach(m),Kt.forEach(m),He=I(et),Ee=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(Ee)!=="svelte-15699nf"&&(Ee.innerHTML=st),Fe=I(et),je=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(je)!=="svelte-1krubna"&&(je.innerHTML=gt),ei=I(et),ft=b(et,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(ft)!=="svelte-18ds10l"&&(ft.innerHTML=we),et.forEach(m),ot=I(mt),ut&&ut.l(mt),mt.forEach(m),ct.forEach(m),this.h()},h(){f(r,"class","splash-logo svelte-pz5h52"),Rt(r.src,a="/img/logo-stacked.svg")||f(r,"src",a),f(r,"alt",""),f(n,"class","splash-subtitle svelte-pz5h52"),f(u,"id","splash-begin"),f(u,"class","svelte-pz5h52"),f(o,"id","splash-title"),f(o,"class","svelte-pz5h52"),f(S,"class","splash-smallprint-link svelte-pz5h52"),f(E,"rel","license noopener noreferrer"),f(E,"class","splash-smallprint-link svelte-pz5h52"),f(E,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(E,"target","_blank"),f(y,"class","splash-smallprint splash-lr svelte-pz5h52"),f(ee,"class","splash-smallprint splash-ll svelte-pz5h52"),f(i,"id","splash-main"),f(i,"class","svelte-pz5h52"),f(P,"class","splash-body-section svelte-pz5h52"),de(P,"background","none"),f($,"class","splash-body-section svelte-pz5h52"),de($,"background","linear-gradient(135deg, #233848, #23262c, #23262c)"),f(fe,"class","splash-body-section svelte-pz5h52"),de(fe,"background","none"),f(K,"class","splash-body-section svelte-pz5h52"),de(K,"background","var(--sr-primary-50)"),f(x,"class","splash-body-header svelte-pz5h52"),f(T,"class","splash-body-wrapper svelte-pz5h52"),f(q,"class","splash-body-section svelte-pz5h52"),de(q,"background","none"),f(Ee,"class","splash-body-section svelte-pz5h52"),de(Ee,"background","var(--sr-primary-50)"),f(je,"class","splash-body-section svelte-pz5h52"),de(je,"background","none"),f(ft,"class","splash-body-section svelte-pz5h52"),de(ft,"background","var(--sr-primary)"),f(O,"id","about"),f(O,"class","svelte-pz5h52"),f(t,"id",St=s[3]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-pz5h52"),f(e,"id","splash"),f(e,"class","svelte-pz5h52")},m(at,ct){M(at,e,ct),c(e,t),c(t,i),c(i,o),c(o,r),c(o,l),c(o,n),c(o,h),c(o,u),c(u,p),c(i,v),c(i,y),c(y,S),c(S,D),c(y,C),c(y,A),c(y,N),c(y,E),c(i,H),Ut&&Ut.m(i,null),c(i,Q),Pt&&Pt.m(i,null),c(i,W),bt&&bt.m(i,null),c(i,ae),c(i,ee),c(i,Z),Dt&&Dt.m(i,null),c(t,F),c(t,O),c(O,P),c(O,U),c(O,$),c(O,le),c(O,fe),c(O,ce),c(O,K),c(O,ne),c(O,q),c(q,T),c(T,x),c(T,Ae);for(let mt=0;mt<dt.length;mt+=1)dt[mt]&&dt[mt].m(T,null);c(O,He),c(O,Ee),c(O,Fe),c(O,je),c(O,ei),c(O,ft),c(t,ot),ut&&ut.m(t,null),pt=!0,_i||(Yt=[Y(u,"touchstart",s[5],{passive:!0}),Y(u,"click",function(){Oo(s[0])&&s[0].apply(this,arguments)}),Y(S,"click",s[6])],_i=!0)},p(at,[ct]){s=at,(!pt||ct&16)&&g!==(g=s[4]?"continue":"begin")&&be(p,g),!Zt&&Ai&&Ut.p(s,ct),Zt||Pt.p(s,ct),Pa&&bt.p(s,ct),s[4]?ut&&(ut.d(1),ut=null):ut||(ut=nr(),ut.c(),ut.m(t,null)),(!pt||ct&8&&St!==(St=s[3]?"splash-dynamic":"splash-fixed"))&&f(t,"id",St)},i(at){if(!pt){J(Pt);for(let ct=0;ct<bi.length;ct+=1)J(dt[ct]);pt=!0}},o(at){oe(Pt),dt=dt.filter(Boolean);for(let ct=0;ct<dt.length;ct+=1)oe(dt[ct]);pt=!1},d(at){at&&m(e),Ut&&Ut.d(),Pt&&Pt.d(),bt&&bt.d(),Dt&&Dt.d(),_t(dt,at),ut&&ut.d(),_i=!1,it(Yt)}}}function Fh(s,e,t){let i,o;Me(s,$t,v=>t(3,i=v)),Me(s,As,v=>t(4,o=v));let{toggleSplash:r=()=>{}}=e,a=!1,l=[],n=Ai&&Ws[2]==jt[2];for(let v of Zo)if(ln(v.version,Ws)>0)v.quickChanges&&(v.version[4]==0||n)&&l.push(...v.quickChanges);else break;l.length>12&&(l=l.slice(0,12));const d=()=>{he.set("touchscreen",!0)},h=()=>t(1,a=!a),u=()=>t(1,a=!a),g=v=>t(1,a=v),p=()=>{localStorage.setItem("hasSeenOld",!0)};return s.$$set=v=>{"toggleSplash"in v&&t(0,r=v.toggleSplash)},[r,a,l,i,o,d,h,u,g,p]}class Gh extends Ke{constructor(e){super(),Xe(this,e,Fh,Hh,Ye,{toggleSplash:0})}}function qh(s){let e,t,i,o,r,a,l,n,d,h,u,g,p,v,y,S="RESET",D,C;return{c(){e=_("div"),t=_("div"),i=k(),o=_("div"),r=k(),a=_("div"),l=k(),n=_("div"),d=_("div"),h=k(),u=_("div"),g=k(),p=_("div"),v=k(),y=_("div"),y.textContent=S,this.h()},l(A){e=b(A,"DIV",{class:!0});var N=L(e);t=b(N,"DIV",{class:!0,style:!0});var E=L(t);E.forEach(m),i=I(N),o=b(N,"DIV",{class:!0}),L(o).forEach(m),r=I(N),a=b(N,"DIV",{class:!0,style:!0}),L(a).forEach(m),N.forEach(m),l=I(A),n=b(A,"DIV",{class:!0});var R=L(n);d=b(R,"DIV",{class:!0,style:!0});var H=L(d);H.forEach(m),h=I(R),u=b(R,"DIV",{class:!0}),L(u).forEach(m),g=I(R),p=b(R,"DIV",{class:!0,style:!0}),L(p).forEach(m),R.forEach(m),v=I(A),y=b(A,"DIV",{class:!0,"data-svelte-h":!0}),X(y)!=="svelte-jv83gf"&&(y.textContent=S),this.h()},h(){f(t,"class","steer-slider-thumb svelte-1fln1t4"),de(t,"top",s[0]*100+"%"),z(t,"steer-dragging",s[4]),f(o,"class","steer-slider-track svelte-1fln1t4"),f(a,"class","steer-slider-zero svelte-1fln1t4"),de(a,"top",At*100+"%"),f(e,"class","steer-slider left-steer svelte-1fln1t4"),f(d,"class","steer-slider-thumb svelte-1fln1t4"),de(d,"top",s[1]*100+"%"),z(d,"steer-dragging",s[5]),f(u,"class","steer-slider-track svelte-1fln1t4"),f(p,"class","steer-slider-zero svelte-1fln1t4"),de(p,"top",At*100+"%"),f(n,"class","steer-slider right-steer svelte-1fln1t4"),f(y,"class","touch-reset svelte-1fln1t4")},m(A,N){M(A,e,N),c(e,t),c(e,i),c(e,o),c(e,r),c(e,a),s[12](e),M(A,l,N),M(A,n,N),c(n,d),c(n,h),c(n,u),c(n,g),c(n,p),s[15](n),M(A,v,N),M(A,y,N),D||(C=[Y(e,"mousedown",s[13]),Y(e,"touchstart",s[14]),Y(n,"mousedown",s[16]),Y(n,"touchstart",s[17]),Y(y,"click",s[18])],D=!0)},p(A,N){N[0]&1&&de(t,"top",A[0]*100+"%"),N[0]&16&&z(t,"steer-dragging",A[4]),N[0]&2&&de(d,"top",A[1]*100+"%"),N[0]&32&&z(d,"steer-dragging",A[5])},i:_e,o:_e,d(A){A&&(m(e),m(l),m(n),m(v),m(y)),s[12](null),s[15](null),D=!1,it(C)}}}const At=.9;function dr(s=[],e){for(let t of s)if(t.target==e)return t;return null}function Bh(s,e,t){let{enabled:i=!0}=e,o=null,r=null,a=0,l=0,n=!1,d=!1,h=At,u=At,g,p,v=window.innerWidth<window.innerHeight;function y(){v=window.innerWidth<window.innerHeight}function S(F){dr(F.changedTouches,o)&&(t(4,n=!0),g=o.getBoundingClientRect(),N(F))}function D(F){dr(F.changedTouches,r)&&(t(5,d=!0),p=r.getBoundingClientRect(),N(F))}function C(F,O){}function A(F){t(4,n=!1),h>At&&t(0,h=At),t(5,d=!1),u>At&&t(1,u=At)}function N(F){if(i){for(let O of F.changedTouches)n&&O.target==o&&(v?t(0,h=Math.max(Math.min(1,(g.right-O.clientX)/g.width),0)):t(0,h=Math.max(Math.min(1,(O.clientY-g.top)/g.height),0))),d&&O.target==r&&(v?t(1,u=Math.max(Math.min(1,(p.right-O.clientX)/p.width),0)):t(1,u=Math.max(Math.min(1,(O.clientY-p.top)/p.height),0)));F.preventDefault(),F.stopImmediatePropagation()}}function E(F){for(let O of F.changedTouches)n&&O.target==o&&(t(4,n=!1),h>At&&t(0,h=At)),d&&O.target==r&&(t(5,d=!1),u>At&&t(1,u=At))}function R(F){n?t(0,h=Math.max(Math.min(1,(F.clientY-g.top)/g.height),0)):d&&t(1,u=Math.max(Math.min(1,(F.clientY-p.top)/p.height),0))}nt(()=>(window.addEventListener("mousemove",R),window.addEventListener("mouseup",A),window.addEventListener("touchmove",N,{passive:!1}),window.addEventListener("touchend",E),window.addEventListener("resize",y),js.set(!0),()=>{window.removeEventListener("mousemove",R),window.removeEventListener("mouseup",A),window.removeEventListener("touchmove",N),window.removeEventListener("touchend",E),window.removeEventListener("resize",y),js.set(!1)}));function H(F){wt[F?"unshift":"push"](()=>{o=F,t(2,o)})}const Q=F=>{},W=F=>{S(F)};function ae(F){wt[F?"unshift":"push"](()=>{r=F,t(3,r)})}const ee=F=>{},j=F=>{D(F)},Z=()=>{t(0,h=At),t(1,u=At),dn.update(F=>F+1)};return s.$$set=F=>{"enabled"in F&&t(9,i=F.enabled)},s.$$.update=()=>{s.$$.dirty[0]&3075&&(t(10,a=(At-h)/At),t(11,l=(At-u)/At),nn.set((a+l)/2),Po.set(a-l))},[h,u,o,r,n,d,S,D,C,i,a,l,H,Q,W,ae,ee,j,Z]}class Wh extends Ke{constructor(e){super(),Xe(this,e,Bh,qh,Ye,{enabled:9},null,[-1,-1])}}function jh(s){let e,t,i,o,r,a,l,n,d,h,u,g='<div class="steer-thumb svelte-if0uoq"></div>',p,v,y="",S,D,C="RESET",A,N,E="BRAKE",R,H,Q="BOOST",W,ae,ee="CAM",j,Z;return{c(){e=_("div"),t=_("div"),i=_("div"),o=k(),r=_("div"),a=k(),l=_("div"),n=k(),d=_("div"),h=_("div"),u=_("div"),u.innerHTML=g,p=k(),v=_("div"),v.innerHTML=y,S=k(),D=_("div"),D.textContent=C,A=k(),N=_("div"),N.textContent=E,R=k(),H=_("div"),H.textContent=Q,W=k(),ae=_("div"),ae.textContent=ee,this.h()},l(F){e=b(F,"DIV",{class:!0});var O=L(e);t=b(O,"DIV",{class:!0});var P=L(t);i=b(P,"DIV",{class:!0,style:!0});var G=L(i);G.forEach(m),o=I(P),r=b(P,"DIV",{class:!0}),L(r).forEach(m),a=I(P),l=b(P,"DIV",{class:!0,style:!0}),L(l).forEach(m),P.forEach(m),n=I(O),d=b(O,"DIV",{class:!0});var U=L(d);h=b(U,"DIV",{class:!0});var $=L(h);u=b($,"DIV",{class:!0,"data-svelte-h":!0}),X(u)!=="svelte-htckc0"&&(u.innerHTML=g),p=I($),v=b($,"DIV",{class:!0,"data-svelte-h":!0}),X(v)!=="svelte-1npfju5"&&(v.innerHTML=y),$.forEach(m),U.forEach(m),S=I(O),D=b(O,"DIV",{class:!0,"data-svelte-h":!0}),X(D)!=="svelte-leux23"&&(D.textContent=C),A=I(O),N=b(O,"DIV",{class:!0,"data-svelte-h":!0}),X(N)!=="svelte-10pe3fz"&&(N.textContent=E),R=I(O),H=b(O,"DIV",{class:!0,"data-svelte-h":!0}),X(H)!=="svelte-6q7fx7"&&(H.textContent=Q),W=I(O),ae=b(O,"DIV",{class:!0,"data-svelte-h":!0}),X(ae)!=="svelte-cjqwr0"&&(ae.textContent=ee),O.forEach(m),this.h()},h(){f(i,"class","slider-thumb svelte-if0uoq"),de(i,"top",s[0]*100+"%"),z(i,"slider-dragging",s[4]),f(r,"class","accel-slider-track svelte-if0uoq"),f(l,"class","accel-slider-zero svelte-if0uoq"),de(l,"top",ai*100+"%"),f(t,"class","accel-slider svelte-if0uoq"),f(u,"class","steer-thumb-container svelte-if0uoq"),f(v,"class","steer-bar-zero svelte-if0uoq"),f(h,"class","steer-bar svelte-if0uoq"),f(d,"class","steer svelte-if0uoq"),f(D,"class","touch-btn touch-reset svelte-if0uoq"),f(N,"class","touch-btn touch-brake svelte-if0uoq"),f(H,"class","touch-btn touch-boost svelte-if0uoq"),f(ae,"class","touch-btn touch-cam svelte-if0uoq"),f(e,"class","touch-visible svelte-if0uoq"),z(e,"touch-hidden",s[5])},m(F,O){M(F,e,O),c(e,t),c(t,i),c(t,o),c(t,r),c(t,a),c(t,l),s[13](t),c(e,n),c(e,d),c(d,h),c(h,u),s[16](u),c(h,p),c(h,v),s[17](d),c(e,S),c(e,D),c(e,A),c(e,N),c(e,R),c(e,H),c(e,W),c(e,ae),j||(Z=[Y(t,"mousedown",s[14]),Y(t,"touchstart",s[15]),Y(d,"mousedown",s[18]),Y(d,"touchstart",s[19]),Y(D,"click",s[20]),Y(N,"touchstart",s[21],{passive:!0}),Y(N,"touchend",s[22],{passive:!0}),Y(H,"touchstart",s[23],{passive:!0}),Y(H,"touchend",s[24],{passive:!0}),Y(ae,"click",s[25])],j=!0)},p(F,O){O[0]&1&&de(i,"top",F[0]*100+"%"),O[0]&16&&z(i,"slider-dragging",F[4]),O[0]&32&&z(e,"touch-hidden",F[5])},i:_e,o:_e,d(F){F&&m(e),s[13](null),s[16](null),s[17](null),j=!1,it(Z)}}}const ai=.9;function cr(s=[],e){for(let t of s)if(t.target==e)return t;return null}function Yh(s,e,t){let{enabled:i=!0}=e;const o=Math.PI/4,r=Math.PI/2;let a=null,l=null,n=null,d=0,h=0,u=!1,g=!1,p=ai,v,y,S=window.innerWidth<window.innerHeight;function D(){S=window.innerWidth<window.innerHeight}function C(K){W(),cr(K.changedTouches,a)&&(t(4,u=!0),v=a.getBoundingClientRect(),R(K))}function A(K){W(),cr(K.changedTouches,l)&&(g=!0,y=l.getBoundingClientRect(),R(K))}function N(K,te){}function E(K){t(4,u=!1),p>ai&&t(0,p=ai),g=!1,Li.sticky||(t(12,h=0),t(3,n.style.transform="rotate(-"+o+"rad)",n))}function R(K){if(i){for(let te of K.changedTouches)if(u&&te.target==a&&(S?t(0,p=Math.max(Math.min(1,(v.right-te.clientX)/v.width),0)):t(0,p=Math.max(Math.min(1,(te.clientY-v.top)/v.height),0))),g&&te.target==l){let ne,q;S?(ne=(y.bottom-te.clientY)/y.width,q=(te.clientX-y.left)/y.width):(ne=(y.right-te.clientX)/y.height,q=1-(te.clientY-y.top)/y.height);let T=Math.atan2(q,ne);T=Math.min(Math.max(0,T),r),t(12,h=(T-o)/o),t(3,n.style.transform="rotate(-"+(r-T)+"rad)",n)}K.preventDefault(),K.stopImmediatePropagation()}}function H(K){for(let te of K.changedTouches)u&&te.target==a&&(t(4,u=!1),p>ai&&t(0,p=ai)),g&&te.target==l&&(g=!1,Li.sticky||(t(12,h=0),t(3,n.style.transform="rotate(-"+o+"rad)",n)))}function Q(K){u&&t(0,p=Math.max(Math.min(1,(K.clientY-v.top)/v.height),0))}function W(){ds.hasInit||ds.init()}let ae=!1;function ee(K){t(5,ae=Vt.value&&he.autodriveMode==Xi.FULL),Vt.value&&he.autodriveMode!=Xi.STEER&&t(0,p=ai)}nt(()=>(window.addEventListener("mousemove",Q),window.addEventListener("mouseup",E),window.addEventListener("touchmove",R,{passive:!1}),window.addEventListener("touchend",H),window.addEventListener("resize",D),Vt.addListener(ee),he.addListener("autodriveMode",ee),js.set(!0),()=>{window.removeEventListener("mousemove",Q),window.removeEventListener("mouseup",E),window.removeEventListener("touchmove",R),window.removeEventListener("touchend",H),window.removeEventListener("resize",D),Vt.removeListener(ee),he.removeListener("autodriveMode",ee),js.set(!1)}));function j(K){wt[K?"unshift":"push"](()=>{a=K,t(1,a)})}const Z=K=>{},F=K=>{C(K)};function O(K){wt[K?"unshift":"push"](()=>{n=K,t(3,n)})}function P(K){wt[K?"unshift":"push"](()=>{l=K,t(2,l)})}const G=K=>{},U=K=>{A(K)},$=()=>{W(),Li.resetMaintainsAccel||t(0,p=ai),dn.update(K=>K+1)},re=()=>{W(),Na.set(1)},le=()=>Na.set(0),fe=()=>{W(),xa.set(1)},ue=()=>xa.set(0),ce=()=>{W(),an.update(K=>K+1)};return s.$$set=K=>{"enabled"in K&&t(10,i=K.enabled)},s.$$.update=()=>{s.$$.dirty[0]&2049&&(t(11,d=(ai-p)/ai),d<0?t(11,d*=ai*10):t(11,d=d*d),nn.set(d)),s.$$.dirty[0]&4096&&(h<0?Po.set(h*h*-(1-Li.linearity)+h*Li.linearity):Po.set(h*h*(1-Li.linearity)+h*Li.linearity))},[p,a,l,n,u,ae,C,A,N,W,i,d,h,j,Z,F,O,P,G,U,$,re,le,fe,ue,ce]}class Kh extends Ke{constructor(e){super(),Xe(this,e,Yh,jh,Ye,{enabled:10},null,[-1,-1])}}function hr(s,e,t){const i=s.slice();return i[5]=e[t],i}function fr(s){let e,t,i,o,r,a;function l(){return s[3](s[5])}return{c(){e=_("div"),t=_("img"),o=k(),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);t=b(d,"IMG",{class:!0,src:!0}),o=I(d),d.forEach(m),this.h()},h(){f(t,"class","option-icon svelte-lk6ame"),Rt(t.src,i=s[5].icon)||f(t,"src",i),z(t,"option-icon-selected",s[2]==s[5].key),f(e,"class","style-selection-option svelte-lk6ame"),z(e,"style-selection-option-selected",s[2]==s[5].key)},m(n,d){M(n,e,d),c(e,t),c(e,o),r||(a=Y(e,"mousedown",l),r=!0)},p(n,d){s=n,d&1&&!Rt(t.src,i=s[5].icon)&&f(t,"src",i),d&5&&z(t,"option-icon-selected",s[2]==s[5].key),d&5&&z(e,"style-selection-option-selected",s[2]==s[5].key)},d(n){n&&m(e),r=!1,a()}}}function Xh(s){let e,t=Oe(s[0].options),i=[];for(let o=0;o<t.length;o+=1)i[o]=fr(hr(s,t,o));return{c(){e=_("div");for(let o=0;o<i.length;o+=1)i[o].c();this.h()},l(o){e=b(o,"DIV",{class:!0});var r=L(e);for(let a=0;a<i.length;a+=1)i[a].l(r);r.forEach(m),this.h()},h(){f(e,"class","style-selection svelte-lk6ame")},m(o,r){M(o,e,r);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(e,null)},p(o,[r]){if(r&7){t=Oe(o[0].options);let a;for(a=0;a<t.length;a+=1){const l=hr(o,t,a);i[a]?i[a].p(l,r):(i[a]=fr(l),i[a].c(),i[a].m(e,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=t.length}},i:_e,o:_e,d(o){o&&m(e),_t(i,o)}}}function Qh(s,e,t){let{meta:i}=e,{live:o}=e,r="";function a(n){t(2,r=n)}nt(()=>(t(2,r=o[i.key]),o.addListener(i.key,a),()=>{o.removeListener(i.key,a)}));const l=n=>o.set(i.key,n.key);return s.$$set=n=>{"meta"in n&&t(0,i=n.meta),"live"in n&&t(1,o=n.live)},[i,o,r,l]}class Zh extends Ke{constructor(e){super(),Xe(this,e,Qh,Xh,Ye,{meta:0,live:1})}}function ur(s,e,t){const i=s.slice();return i[5]=e[t],i}function Jh(s){let e,t,i=s[5].type+"",o;return{c(){e=_("div"),t=ie("Unrecognised type "),o=ie(i)},l(r){e=b(r,"DIV",{});var a=L(e);t=se(a,"Unrecognised type "),o=se(a,i),a.forEach(m)},m(r,a){M(r,e,a),c(e,t),c(e,o)},p(r,a){a&1&&i!==(i=r[5].type+"")&&be(o,i)},i:_e,o:_e,d(r){r&&m(e)}}}function $h(s){let e,t;return e=new Zh({props:{meta:s[5],live:s[1]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.meta=i[5]),o&2&&(r.live=i[1]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function vr(s){let e,t,i=s[5].readable+"",o,r,a,l,n,d;const h=[$h,Jh],u=[];function g(p,v){return p[5].type==gi.Selection?0:1}return a=g(s),l=u[a]=h[a](s),{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),l.c(),n=k(),this.h()},l(p){e=b(p,"DIV",{class:!0});var v=L(e);t=b(v,"DIV",{class:!0});var y=L(t);o=se(y,i),y.forEach(m),r=I(v),l.l(v),n=I(v),v.forEach(m),this.h()},h(){f(t,"class","style-subtitle svelte-p9ui73"),f(e,"class","style-group svelte-p9ui73")},m(p,v){M(p,e,v),c(e,t),c(t,o),c(e,r),u[a].m(e,null),c(e,n),d=!0},p(p,v){(!d||v&1)&&i!==(i=p[5].readable+"")&&be(o,i);let y=a;a=g(p),a===y?u[a].p(p,v):(qe(),oe(u[y],1,1,()=>{u[y]=null}),Be(),l=u[a],l?l.p(p,v):(l=u[a]=h[a](p),l.c()),J(l,1),l.m(e,n))},i(p){d||(J(l),d=!0)},o(p){oe(l),d=!1},d(p){p&&m(e),u[a].d()}}}function ef(s){let e,t,i=Oe(s[0]),o=[];for(let a=0;a<i.length;a+=1)o[a]=vr(ur(s,i,a));const r=a=>oe(o[a],1,1,()=>{o[a]=null});return{c(){e=_("div");for(let a=0;a<o.length;a+=1)o[a].c();this.h()},l(a){e=b(a,"DIV",{class:!0});var l=L(e);for(let n=0;n<o.length;n+=1)o[n].l(l);l.forEach(m),this.h()},h(){f(e,"class","style-main svelte-p9ui73")},m(a,l){M(a,e,l);for(let n=0;n<o.length;n+=1)o[n]&&o[n].m(e,null);t=!0},p(a,[l]){if(l&3){i=Oe(a[0]);let n;for(n=0;n<i.length;n+=1){const d=ur(a,i,n);o[n]?(o[n].p(d,l),J(o[n],1)):(o[n]=vr(d),o[n].c(),J(o[n],1),o[n].m(e,null))}for(qe(),n=i.length;n<o.length;n+=1)r(n);Be()}},i(a){if(!t){for(let l=0;l<i.length;l+=1)J(o[l]);t=!0}},o(a){o=o.filter(Boolean);for(let l=0;l<o.length;l+=1)oe(o[l]);t=!1},d(a){a&&m(e),_t(o,a)}}}function tf(s,e,t){let i=[],o;function r(l){let n=[];for(let d in l)d!="presets"&&n.push(l[d]);t(0,i=n)}function a(l){t(1,o=l)}return nt(()=>(Us.addListener("metaConfig",r),Us.addListener("liveConfig",a),()=>{Us.removeListener("metaConfig",r),Us.removeListener("liveConfig",a)})),[i,o]}class sf extends Ke{constructor(e){super(),Xe(this,e,tf,ef,Ye,{})}}function mr(s,e,t){const i=s.slice();return i[9]=e[t],i[11]=t,i}function of(s){let e=s[9].label+"",t;return{c(){t=ie(e)},l(i){t=se(i,e)},m(i,o){M(i,t,o)},p(i,o){o&1&&e!==(e=i[9].label+"")&&be(t,e)},d(i){i&&m(t)}}}function af(s){let e,t;return{c(){e=_("img"),this.h()},l(i){e=b(i,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","enum-option-icon svelte-1ey7984"),Rt(e.src,t=s[9].icon)||f(e,"src",t),z(e,"icon-selected",s[2]==s[11]&&!s[1])},m(i,o){M(i,e,o)},p(i,o){o&1&&!Rt(e.src,t=i[9].icon)&&f(e,"src",t),o&6&&z(e,"icon-selected",i[2]==i[11]&&!i[1])},d(i){i&&m(e)}}}function gr(s){let e,t,i,o;function r(d,h){return d[9].icon?af:of}let a=r(s),l=a(s);function n(){return s[7](s[11])}return{c(){e=_("div"),l.c(),t=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);l.l(h),t=I(h),h.forEach(m),this.h()},h(){f(e,"class","enum-option svelte-1ey7984"),z(e,"selected",s[2]==s[11]&&!s[1])},m(d,h){M(d,e,h),l.m(e,null),c(e,t),i||(o=Y(e,"click",n),i=!0)},p(d,h){s=d,a===(a=r(s))&&l?l.p(s,h):(l.d(1),l=a(s),l&&(l.c(),l.m(e,t))),h&6&&z(e,"selected",s[2]==s[11]&&!s[1])},d(d){d&&m(e),l.d(),i=!1,o()}}}function rf(s){let e,t=Oe(s[0]),i=[];for(let o=0;o<t.length;o+=1)i[o]=gr(mr(s,t,o));return{c(){e=_("div");for(let o=0;o<i.length;o+=1)i[o].c();this.h()},l(o){e=b(o,"DIV",{class:!0});var r=L(e);for(let a=0;a<i.length;a+=1)i[a].l(r);r.forEach(m),this.h()},h(){f(e,"class","enum-container svelte-1ey7984")},m(o,r){M(o,e,r);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(e,null)},p(o,[r]){if(r&15){t=Oe(o[0]);let a;for(a=0;a<t.length;a+=1){const l=mr(o,t,a);i[a]?i[a].p(l,r):(i[a]=gr(l),i[a].c(),i[a].m(e,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=t.length}},i:_e,o:_e,d(o){o&&m(e),_t(i,o)}}}function lf(s,e,t){let{liveSetting:i}=e,{settingKey:o}=e,{settingLabel:r}=e,{options:a}=e,{disabled:l=!1}=e,n=i[o];const d=g=>{t(2,n=g)},h=g=>{i.set(o,g)};nt(()=>(i.addListener(o,d),()=>{i.removeListener(o,d)}));const u=g=>{h(g)};return s.$$set=g=>{"liveSetting"in g&&t(4,i=g.liveSetting),"settingKey"in g&&t(5,o=g.settingKey),"settingLabel"in g&&t(6,r=g.settingLabel),"options"in g&&t(0,a=g.options),"disabled"in g&&t(1,l=g.disabled)},[a,l,n,h,i,o,r,u]}class nf extends Ke{constructor(e){super(),Xe(this,e,lf,rf,Ye,{liveSetting:4,settingKey:5,settingLabel:6,options:0,disabled:1})}}function df(s){let e,t,i="▲",o,r,a=(s[3]?"1.0":s[4].toFixed(s[2]))+"",l,n,d,h,u="▼",g,p;return{c(){e=_("div"),t=_("div"),t.textContent=i,o=k(),r=_("div"),l=ie(a),n=ie("x"),d=k(),h=_("div"),h.textContent=u,this.h()},l(v){e=b(v,"DIV",{class:!0});var y=L(e);t=b(y,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-iy1368"&&(t.textContent=i),o=I(y),r=b(y,"DIV",{class:!0});var S=L(r);l=se(S,a),n=se(S,"x"),S.forEach(m),d=I(y),h=b(y,"DIV",{class:!0,"data-svelte-h":!0}),X(h)!=="svelte-cd1zbb"&&(h.textContent=u),y.forEach(m),this.h()},h(){f(t,"class","range-arrow svelte-zwoxeg"),f(r,"class","range-value svelte-zwoxeg"),f(h,"class","range-arrow svelte-zwoxeg"),f(e,"class","range-container svelte-zwoxeg")},m(v,y){M(v,e,y),c(e,t),c(e,o),c(e,r),c(r,l),c(r,n),c(e,d),c(e,h),g||(p=[Y(t,"mousedown",s[8]),Y(h,"mousedown",s[9])],g=!0)},p(v,[y]){y&28&&a!==(a=(v[3]?"1.0":v[4].toFixed(v[2]))+"")&&be(l,a)},i:_e,o:_e,d(v){v&&m(e),g=!1,it(p)}}}function cf(s,e,t){let{liveSetting:i}=e,{settingKey:o}=e,{settingLabel:r}=e,{min:a=0}=e,{max:l=1}=e,{precision:n=1}=e,{disabled:d=!1}=e,h=i[o];const u=v=>{t(4,h=v)};nt(()=>(i.addListener(o,u),()=>{i.removeListener(o,u)}));const g=()=>i.set(o,h+1/Math.pow(10,n)),p=()=>i.set(o,h-1/Math.pow(10,n));return s.$$set=v=>{"liveSetting"in v&&t(0,i=v.liveSetting),"settingKey"in v&&t(1,o=v.settingKey),"settingLabel"in v&&t(5,r=v.settingLabel),"min"in v&&t(6,a=v.min),"max"in v&&t(7,l=v.max),"precision"in v&&t(2,n=v.precision),"disabled"in v&&t(3,d=v.disabled)},[i,o,n,d,h,r,a,l,g,p]}class hf extends Ke{constructor(e){super(),Xe(this,e,cf,df,Ye,{liveSetting:0,settingKey:1,settingLabel:5,min:6,max:7,precision:2,disabled:3})}}function pr(s,e,t){const i=s.slice();return i[3]=e[t],i}function ff(s){let e,t,i=Je[s[3]].label+"",o,r,a,l,n;return a=new hf({props:{liveSetting:$e,settingKey:s[3],settingLabel:Je[s[3]].label,min:Je[s[3]].min,max:Je[s[3]].max,precision:Je[s[3]].precision,disabled:Je[s[3]].disabledForBike&&s[1]==2}}),{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),xe(a.$$.fragment),l=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);t=b(h,"DIV",{class:!0});var u=L(t);o=se(u,i),u.forEach(m),r=I(h),ze(a.$$.fragment,h),l=I(h),h.forEach(m),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),z(e,"config-group-disabled",Je[s[3]].disabledForBike&&s[1]==2)},m(d,h){M(d,e,h),c(e,t),c(t,o),c(e,r),Re(a,e,null),c(e,l),n=!0},p(d,h){(!n||h&1)&&i!==(i=Je[d[3]].label+"")&&be(o,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=Je[d[3]].label),h&1&&(u.min=Je[d[3]].min),h&1&&(u.max=Je[d[3]].max),h&1&&(u.precision=Je[d[3]].precision),h&3&&(u.disabled=Je[d[3]].disabledForBike&&d[1]==2),a.$set(u),(!n||h&3)&&z(e,"config-group-disabled",Je[d[3]].disabledForBike&&d[1]==2)},i(d){n||(J(a.$$.fragment,d),n=!0)},o(d){oe(a.$$.fragment,d),n=!1},d(d){d&&m(e),Ue(a)}}}function uf(s){let e,t,i=Je[s[3]].label+"",o,r,a,l,n;return a=new nf({props:{liveSetting:$e,settingKey:s[3],settingLabel:Je[s[3]].label,options:Je[s[3]].options,disabled:Je[s[3]].disabledForBike&&s[1]==2}}),{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),xe(a.$$.fragment),l=k(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);t=b(h,"DIV",{class:!0});var u=L(t);o=se(u,i),u.forEach(m),r=I(h),ze(a.$$.fragment,h),l=I(h),h.forEach(m),this.h()},h(){f(t,"class","config-group-title svelte-yoqhax"),f(e,"class","config-group svelte-yoqhax"),z(e,"config-group-disabled",Je[s[3]].disabledForBike&&s[1]==2)},m(d,h){M(d,e,h),c(e,t),c(t,o),c(e,r),Re(a,e,null),c(e,l),n=!0},p(d,h){(!n||h&1)&&i!==(i=Je[d[3]].label+"")&&be(o,i);const u={};h&1&&(u.settingKey=d[3]),h&1&&(u.settingLabel=Je[d[3]].label),h&1&&(u.options=Je[d[3]].options),h&3&&(u.disabled=Je[d[3]].disabledForBike&&d[1]==2),a.$set(u),(!n||h&3)&&z(e,"config-group-disabled",Je[d[3]].disabledForBike&&d[1]==2)},i(d){n||(J(a.$$.fragment,d),n=!0)},o(d){oe(a.$$.fragment,d),n=!1},d(d){d&&m(e),Ue(a)}}}function _r(s){let e,t,i,o;const r=[uf,ff],a=[];function l(n,d){return Je[n[3]].type==gi.Enum?0:Je[n[3]].type==gi.Range?1:-1}return~(e=l(s))&&(t=a[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&a[e].m(n,d),M(n,i,d),o=!0},p(n,d){let h=e;e=l(n),e===h?~e&&a[e].p(n,d):(t&&(qe(),oe(a[h],1,1,()=>{a[h]=null}),Be()),~e?(t=a[e],t?t.p(n,d):(t=a[e]=r[e](n),t.c()),J(t,1),t.m(i.parentNode,i)):t=null)},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),~e&&a[e].d(n)}}}function vf(s){let e,t,i=Oe(s[0]),o=[];for(let a=0;a<i.length;a+=1)o[a]=_r(pr(s,i,a));const r=a=>oe(o[a],1,1,()=>{o[a]=null});return{c(){e=_("div");for(let a=0;a<o.length;a+=1)o[a].c();this.h()},l(a){e=b(a,"DIV",{class:!0});var l=L(e);for(let n=0;n<o.length;n+=1)o[n].l(l);l.forEach(m),this.h()},h(){f(e,"class","config-main svelte-yoqhax")},m(a,l){M(a,e,l);for(let n=0;n<o.length;n+=1)o[n]&&o[n].m(e,null);t=!0},p(a,[l]){if(l&3){i=Oe(a[0]);let n;for(n=0;n<i.length;n+=1){const d=pr(a,i,n);o[n]?(o[n].p(d,l),J(o[n],1)):(o[n]=_r(d),o[n].c(),J(o[n],1),o[n].m(e,null))}for(qe(),n=i.length;n<o.length;n+=1)r(n);Be()}},i(a){if(!t){for(let l=0;l<i.length;l+=1)J(o[l]);t=!0}},o(a){o=o.filter(Boolean);for(let l=0;l<o.length;l+=1)oe(o[l]);t=!1},d(a){a&&m(e),_t(o,a)}}}function mf(s,e,t){let i=[],o=0;return nt(()=>{t(0,i=Object.keys(Je));const r=a=>{t(1,o=a)};return $e.addListener("type",r),()=>{$e.removeListener("type",r)}}),[i,o]}class gf extends Ke{constructor(e){super(),Xe(this,e,mf,vf,Ye,{})}}function br(s){let e,t,i;return{c(){e=_("div"),this.h()},l(o){e=b(o,"DIV",{class:!0}),L(e).forEach(m),this.h()},h(){f(e,"class","conf-mouseover svelte-101otrq")},m(o,r){M(o,e,r),t||(i=[Y(e,"mouseenter",s[30]),Y(e,"mouseleave",s[31])],t=!0)},p:_e,d(o){o&&m(e),t=!1,it(i)}}}function pf(s){let e,t;return e=new gf({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function _f(s){let e,t;return e=new sf({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function bf(s){let e,t,i,o,r="LOCATION",a,l,n,d,h="◂",u,g,p="▸",v,y=No[s[2]]+"",S,D,C,A,N="ROAD STYLE",E,R,H,Q,W="◂",ae,ee,j="▸",Z,F=xo[s[3]]+"",O,P,G,U,$,re,le,fe="GENERATE",ue,ce,K=s[6]&&yr(s),te=s[19]==!1&&wr(s);return{c(){e=_("div"),t=_("div"),i=_("div"),o=_("div"),o.textContent=r,a=k(),l=_("div"),n=_("div"),d=_("div"),d.textContent=h,u=k(),g=_("div"),g.textContent=p,v=k(),S=ie(y),D=k(),C=_("div"),A=_("div"),A.textContent=N,E=k(),R=_("div"),H=_("div"),Q=_("div"),Q.textContent=W,ae=k(),ee=_("div"),ee.textContent=j,Z=k(),O=ie(F),P=k(),K&&K.c(),G=k(),U=_("div"),$=_("div"),te&&te.c(),re=k(),le=_("div"),le.textContent=fe,this.h()},l(ne){e=b(ne,"DIV",{class:!0});var q=L(e);t=b(q,"DIV",{class:!0});var T=L(t);i=b(T,"DIV",{class:!0});var x=L(i);o=b(x,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-1qs4nti"&&(o.textContent=r),a=I(x),l=b(x,"DIV",{class:!0});var ve=L(l);n=b(ve,"DIV",{class:!0});var Ae=L(n);d=b(Ae,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(d)!=="svelte-hdk0bx"&&(d.textContent=h),u=I(Ae),g=b(Ae,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(g)!=="svelte-smravs"&&(g.textContent=p),Ae.forEach(m),v=I(ve),S=se(ve,y),ve.forEach(m),x.forEach(m),D=I(T),C=b(T,"DIV",{class:!0});var He=L(C);A=b(He,"DIV",{class:!0,"data-svelte-h":!0}),X(A)!=="svelte-19ddluq"&&(A.textContent=N),E=I(He),R=b(He,"DIV",{class:!0});var Ee=L(R);H=b(Ee,"DIV",{class:!0});var st=L(H);Q=b(st,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(Q)!=="svelte-zkw8xm"&&(Q.textContent=W),ae=I(st),ee=b(st,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(ee)!=="svelte-1bfzabd"&&(ee.textContent=j),st.forEach(m),Z=I(Ee),O=se(Ee,F),Ee.forEach(m),He.forEach(m),P=I(T),K&&K.l(T),T.forEach(m),G=I(q),U=b(q,"DIV",{class:!0});var Fe=L(U);$=b(Fe,"DIV",{class:!0});var je=L($);te&&te.l(je),je.forEach(m),re=I(Fe),le=b(Fe,"DIV",{class:!0,"data-svelte-h":!0}),X(le)!=="svelte-1usevhp"&&(le.textContent=fe),Fe.forEach(m),q.forEach(m),this.h()},h(){f(o,"class","wld-option-label svelte-101otrq"),f(d,"class","wld-option-arrow svelte-101otrq"),de(d,"text-align","left"),f(g,"class","wld-option-arrow svelte-101otrq"),de(g,"text-align","right"),f(n,"class","wld-option-arrows svelte-101otrq"),f(l,"class","wld-option-tile svelte-101otrq"),z(l,"wld-option-tile-changed",s[14]),f(i,"class","wld-option svelte-101otrq"),f(A,"class","wld-option-label svelte-101otrq"),f(Q,"class","wld-option-arrow svelte-101otrq"),de(Q,"text-align","left"),f(ee,"class","wld-option-arrow svelte-101otrq"),de(ee,"text-align","right"),f(H,"class","wld-option-arrows svelte-101otrq"),f(R,"class","wld-option-tile svelte-101otrq"),z(R,"wld-option-tile-changed",s[13]),f(C,"class","wld-option svelte-101otrq"),f(t,"class","wld-options svelte-101otrq"),f($,"class","wld-hash-box svelte-101otrq"),f(le,"class","ui-btn"),z(le,"ui-btn-active",s[11]),f(U,"class","wld-generate svelte-101otrq"),f(e,"class","wld-main svelte-101otrq")},m(ne,q){M(ne,e,q),c(e,t),c(t,i),c(i,o),c(i,a),c(i,l),c(l,n),c(n,d),c(n,u),c(n,g),c(l,v),c(l,S),c(t,D),c(t,C),c(C,A),c(C,E),c(C,R),c(R,H),c(H,Q),c(H,ae),c(H,ee),c(R,Z),c(R,O),c(t,P),K&&K.m(t,null),c(e,G),c(e,U),c(U,$),te&&te.m($,null),c(U,re),c(U,le),ue||(ce=[Y(d,"click",s[43]),Y(g,"click",s[44]),Y(Q,"click",s[45]),Y(ee,"click",s[46]),Y(le,"click",s[28])],ue=!0)},p(ne,q){q[0]&4&&y!==(y=No[ne[2]]+"")&&be(S,y),q[0]&16384&&z(l,"wld-option-tile-changed",ne[14]),q[0]&8&&F!==(F=xo[ne[3]]+"")&&be(O,F),q[0]&8192&&z(R,"wld-option-tile-changed",ne[13]),ne[6]?K?K.p(ne,q):(K=yr(ne),K.c(),K.m(t,null)):K&&(K.d(1),K=null),ne[19]==!1?te?te.p(ne,q):(te=wr(ne),te.c(),te.m($,null)):te&&(te.d(1),te=null),q[0]&2048&&z(le,"ui-btn-active",ne[11])},i:_e,o:_e,d(ne){ne&&m(e),K&&K.d(),te&&te.d(),ue=!1,it(ce)}}}function yr(s){let e,t,i,o,r="randomise",a,l,n,d,h=s[5]?"Invalid seed":"",u,g,p;return{c(){e=_("div"),t=_("div"),i=ie("SEED"),o=_("span"),o.textContent=r,a=k(),l=_("input"),n=k(),d=_("div"),u=ie(h),this.h()},l(v){e=b(v,"DIV",{class:!0});var y=L(e);t=b(y,"DIV",{class:!0});var S=L(t);i=se(S,"SEED"),o=b(S,"SPAN",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-nkzfel"&&(o.textContent=r),S.forEach(m),a=I(y),l=b(y,"INPUT",{type:!0,maxlength:!0,onkeydown:!0,class:!0}),n=I(y),d=b(y,"DIV",{class:!0});var D=L(d);u=se(D,h),D.forEach(m),y.forEach(m),this.h()},h(){f(o,"class","wld-option-label-btn svelte-101otrq"),f(t,"class","wld-option-label svelte-101otrq"),f(l,"type","text"),f(l,"maxlength","16"),f(l,"onkeydown","return /[a-z]|[0-9]/i.test(event.key)"),f(l,"class","wld-option-tile wld-option-seed svelte-101otrq"),l.value=s[4],z(l,"wld-option-tile-changed",s[12]),f(d,"class","seed-warn svelte-101otrq"),f(e,"class","wld-option svelte-101otrq")},m(v,y){M(v,e,y),c(e,t),c(t,i),c(t,o),c(e,a),c(e,l),c(e,n),c(e,d),c(d,u),g||(p=[Y(o,"click",s[22]),Y(l,"input",s[23]),Y(l,"focus",s[26]),Y(l,"blur",s[27])],g=!0)},p(v,y){y[0]&16&&l.value!==v[4]&&(l.value=v[4]),y[0]&4096&&z(l,"wld-option-tile-changed",v[12]),y[0]&32&&h!==(h=v[5]?"Invalid seed":"")&&be(u,h)},d(v){v&&m(e),g=!1,it(p)}}}function wr(s){let e,t,i,o,r="COPY",a,l,n,d,h=s[10]&&Sr();return{c(){e=ie(`CODE:\r
                        `),t=_("input"),i=k(),o=_("div"),o.textContent=r,a=k(),h&&h.c(),l=De(),this.h()},l(u){e=se(u,`CODE:\r
                        `),t=b(u,"INPUT",{type:!0,disable:!0,maxlength:!0,class:!0,id:!0,key:!0}),i=I(u),o=b(u,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-1fyfy5j"&&(o.textContent=r),a=I(u),h&&h.l(u),l=De(),this.h()},h(){f(t,"type","text"),f(t,"disable",s[19]),f(t,"maxlength","26"),f(t,"class","wld-hash svelte-101otrq"),f(t,"id",s[7]),f(t,"key",s[7]),t.value=s[7],z(t,"wld-hash-invalid",s[8]),z(t,"wld-hash-changed",s[9]&&!s[8]),f(o,"class","wld-hash-copy svelte-101otrq")},m(u,g){M(u,e,g),M(u,t,g),M(u,i,g),M(u,o,g),M(u,a,g),h&&h.m(u,g),M(u,l,g),n||(d=[Y(t,"keydown",s[32]),Y(t,"input",s[24]),Y(t,"focus",s[26]),Y(t,"blur",s[27]),Y(o,"click",s[25])],n=!0)},p(u,g){g[0]&524288&&f(t,"disable",u[19]),g[0]&128&&f(t,"id",u[7]),g[0]&128&&f(t,"key",u[7]),g[0]&128&&t.value!==u[7]&&(t.value=u[7]),g[0]&256&&z(t,"wld-hash-invalid",u[8]),g[0]&768&&z(t,"wld-hash-changed",u[9]&&!u[8]),u[10]?h||(h=Sr(),h.c(),h.m(l.parentNode,l)):h&&(h.d(1),h=null)},d(u){u&&(m(e),m(t),m(i),m(o),m(a),m(l)),h&&h.d(u),n=!1,it(d)}}}function Sr(s){let e,t="copied";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1y72z4c"&&(e.textContent=t),this.h()},h(){f(e,"class","wld-hash-copied svelte-101otrq")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function yf(s){let e,t,i,o,r,a,l="-",n,d,h="-",u,g,p,v,y,S,D="-",C,A,N="-",E,R,H,Q,W,ae,ee="-",j,Z,F="-",O,P,G,U,$,re,le,fe,ue,ce=s[19]==!1&&br(s);const K=[bf,_f,pf],te=[];function ne(q,T){return q[1]==0?0:q[1]==1?1:q[1]==2?2:-1}return~($=ne(s))&&(re=te[$]=K[$](s)),{c(){ce&&ce.c(),e=k(),t=_("div"),i=_("div"),o=_("div"),r=_("div"),a=_("span"),a.textContent=l,n=ie(" WORLD "),d=_("span"),d.textContent=h,u=k(),g=_("div"),p=k(),v=_("div"),y=_("div"),S=_("span"),S.textContent=D,C=ie(" STYLE "),A=_("span"),A.textContent=N,E=k(),R=_("div"),H=k(),Q=_("div"),W=_("div"),ae=_("span"),ae.textContent=ee,j=ie(" VEHICLE "),Z=_("span"),Z.textContent=F,O=k(),P=_("div"),G=k(),U=_("div"),re&&re.c(),this.h()},l(q){ce&&ce.l(q),e=I(q),t=b(q,"DIV",{class:!0});var T=L(t);i=b(T,"DIV",{class:!0});var x=L(i);o=b(x,"DIV",{class:!0});var ve=L(o);r=b(ve,"DIV",{class:!0,style:!0});var Ae=L(r);a=b(Ae,"SPAN",{class:!0,"data-svelte-h":!0}),X(a)!=="svelte-1rdtb9c"&&(a.textContent=l),n=se(Ae," WORLD "),d=b(Ae,"SPAN",{class:!0,"data-svelte-h":!0}),X(d)!=="svelte-1rdtb9c"&&(d.textContent=h),Ae.forEach(m),u=I(ve),g=b(ve,"DIV",{class:!0}),L(g).forEach(m),ve.forEach(m),p=I(x),v=b(x,"DIV",{class:!0});var He=L(v);y=b(He,"DIV",{class:!0,style:!0});var Ee=L(y);S=b(Ee,"SPAN",{class:!0,"data-svelte-h":!0}),X(S)!=="svelte-1krg1xv"&&(S.textContent=D),C=se(Ee," STYLE "),A=b(Ee,"SPAN",{class:!0,"data-svelte-h":!0}),X(A)!=="svelte-1krg1xv"&&(A.textContent=N),Ee.forEach(m),E=I(He),R=b(He,"DIV",{class:!0}),L(R).forEach(m),He.forEach(m),H=I(x),Q=b(x,"DIV",{class:!0});var st=L(Q);W=b(st,"DIV",{class:!0,style:!0});var Fe=L(W);ae=b(Fe,"SPAN",{class:!0,"data-svelte-h":!0}),X(ae)!=="svelte-1n9h5xc"&&(ae.textContent=ee),j=se(Fe," VEHICLE "),Z=b(Fe,"SPAN",{class:!0,"data-svelte-h":!0}),X(Z)!=="svelte-1n9h5xc"&&(Z.textContent=F),Fe.forEach(m),O=I(st),P=b(st,"DIV",{class:!0}),L(P).forEach(m),st.forEach(m),x.forEach(m),G=I(T),U=b(T,"DIV",{class:!0});var je=L(U);re&&re.l(je),je.forEach(m),T.forEach(m),this.h()},h(){f(a,"class","svelte-101otrq"),z(a,"invisible",!s[17]),f(d,"class","svelte-101otrq"),z(d,"invisible",!s[17]),f(r,"class","conf-tab-header-label svelte-101otrq"),de(r,"opacity",s[18]?"1":"0"),f(g,"class","conf-tab-pip svelte-101otrq"),z(g,"pip-selected",s[17]),f(o,"class","conf-tab-header svelte-101otrq"),z(o,"tab-selected",s[17]),f(S,"class","svelte-101otrq"),z(S,"invisible",!s[16]),f(A,"class","svelte-101otrq"),z(A,"invisible",!s[16]),f(y,"class","conf-tab-header-label svelte-101otrq"),de(y,"opacity",s[18]?"1":"0"),f(R,"class","conf-tab-pip svelte-101otrq"),z(R,"pip-selected",s[16]),f(v,"class","conf-tab-header svelte-101otrq"),z(v,"tab-selected",s[16]),f(ae,"class","svelte-101otrq"),z(ae,"invisible",!s[15]),f(Z,"class","svelte-101otrq"),z(Z,"invisible",!s[15]),f(W,"class","conf-tab-header-label svelte-101otrq"),de(W,"opacity",s[18]?"1":"0"),f(P,"class","conf-tab-pip svelte-101otrq"),z(P,"pip-selected",s[15]),f(Q,"class","conf-tab-header svelte-101otrq"),z(Q,"tab-selected",s[15]),f(i,"class","conf-header svelte-101otrq"),z(i,"conf-header-visible",s[0]),f(U,"class","conf-body svelte-101otrq"),z(U,"conf-body-open",s[0]),f(t,"class","conf-main svelte-101otrq"),z(t,"conf-main-active",s[0])},m(q,T){ce&&ce.m(q,T),M(q,e,T),M(q,t,T),c(t,i),c(i,o),c(o,r),c(r,a),c(r,n),c(r,d),c(o,u),c(o,g),c(i,p),c(i,v),c(v,y),c(y,S),c(y,C),c(y,A),c(v,E),c(v,R),c(i,H),c(i,Q),c(Q,W),c(W,ae),c(W,j),c(W,Z),c(Q,O),c(Q,P),c(t,G),c(t,U),~$&&te[$].m(U,null),le=!0,fe||(ue=[Y(o,"mousedown",s[40]),Y(v,"mousedown",s[41]),Y(Q,"mousedown",s[42]),Y(t,"mouseenter",s[30]),Y(t,"mouseleave",s[31])],fe=!0)},p(q,T){q[19]==!1?ce?ce.p(q,T):(ce=br(q),ce.c(),ce.m(e.parentNode,e)):ce&&(ce.d(1),ce=null),(!le||T[0]&131072)&&z(a,"invisible",!q[17]),(!le||T[0]&131072)&&z(d,"invisible",!q[17]),(!le||T[0]&262144)&&de(r,"opacity",q[18]?"1":"0"),(!le||T[0]&131072)&&z(g,"pip-selected",q[17]),(!le||T[0]&131072)&&z(o,"tab-selected",q[17]),(!le||T[0]&65536)&&z(S,"invisible",!q[16]),(!le||T[0]&65536)&&z(A,"invisible",!q[16]),(!le||T[0]&262144)&&de(y,"opacity",q[18]?"1":"0"),(!le||T[0]&65536)&&z(R,"pip-selected",q[16]),(!le||T[0]&65536)&&z(v,"tab-selected",q[16]),(!le||T[0]&32768)&&z(ae,"invisible",!q[15]),(!le||T[0]&32768)&&z(Z,"invisible",!q[15]),(!le||T[0]&262144)&&de(W,"opacity",q[18]?"1":"0"),(!le||T[0]&32768)&&z(P,"pip-selected",q[15]),(!le||T[0]&32768)&&z(Q,"tab-selected",q[15]),(!le||T[0]&1)&&z(i,"conf-header-visible",q[0]);let x=$;$=ne(q),$===x?~$&&te[$].p(q,T):(re&&(qe(),oe(te[x],1,1,()=>{te[x]=null}),Be()),~$?(re=te[$],re?re.p(q,T):(re=te[$]=K[$](q),re.c()),J(re,1),re.m(U,null)):re=null),(!le||T[0]&1)&&z(U,"conf-body-open",q[0]),(!le||T[0]&1)&&z(t,"conf-main-active",q[0])},i(q){le||(J(re),le=!0)},o(q){oe(re),le=!1},d(q){q&&(m(e),m(t)),ce&&ce.d(q),~$&&te[$].d(),fe=!1,it(ue)}}}function wf(s,e,t){let i,o,r,a,l,n,d,h,u;Me(s,$t,we=>t(19,u=we));let{showConfig:g}=e,{openConfig:p}=e,{closeConfig:v}=e,y=!0,S=!1,D=Bs.value,C=0,A=Ve.scene;function N(we){La(wo)||(A+we>1?t(2,A=-1):A+we<0&&t(2,A=2)),t(2,A=Ve._sanitise("scene",A+we)),O()}let E=Ve.roadStyle;function R(we){t(3,E=Ve._sanitise("roadStyle",E+we)),O()}let H=Ve.seed,Q=H,W=!1,ae=!1,ee=Ve.startNode,j=Ve.startNode==0?-1:Ve.startNode,Z=!1;function F(){t(4,H=pd()),Q=H,t(5,W=!1),O()}function O(){var we,ot,St,pt;(ot=(we=ws.history[A])==null?void 0:we[E])!=null&&ot[H]?(t(38,ee=(pt=(St=ws.history[A])==null?void 0:St[E])==null?void 0:pt[H].startNode),j=ee):(t(38,ee=0),j=-1),t(7,U=Fs(A,E,H,j)),t(8,re=!1),t(9,le=!1),t(10,ue=!1)}function P(we){G(we.target.value)}function G(we){let ot=Ve._sanitise("seed",we);if(!La(wo)&&ot.toLowerCase()=="unlockdriftmas"){wo.set(!0),console.log("Enabling driftmas scene and vehicle");return}if(!Ve._validate("seed",ot)){t(5,W=!0),t(4,H=Q),O();return}t(5,W=!1),t(4,H=ot),Q=H,O()}let U=Fs(A,E,H,Ie.vehicleIndex),$="",re=!1,le=!1,fe=!1,ue=!1;function ce(we){let ot=yd(we);if(!ot){t(8,re=!0);return}t(2,A=ot.scene),t(3,E=ot.roadStyle),t(4,H=ot.seed),t(38,ee=ot.startNode)}function K(we){let ot=_d(we.target.value);t(8,re=!ot),!re&&(ce(we.target.value),$=we.target.value,t(9,le=$!==U))}function te(we){U&&(navigator.clipboard.writeText(U),t(10,ue=!0))}function ne(){Le.lockKeys("config")}function q(){Le.unlockKeys("config")}function T(){W||Z||(v(),bd(),Ve.setMany({...Ve._value,scene:A,seed:H,startNode:ee,roadStyle:E}),ye.unlockMouse(!0))}function x(we){if(lt.set("hasSeenConfig",!0),we==C&&g){v();return}lt.set("hasSeenConfig",!0),t(35,y=!1),p(),t(1,C=we)}nt(()=>{Ve.addListener("any",we=>{t(4,H=Ve.seed),t(11,h=!1),t(5,W=!1)}),vi.addListener(we=>{Z=we<1}),he.addListener("touchscreen",we=>{t(6,ae=!we)}),Bs.addListener(we=>{t(37,D=we)}),setTimeout(()=>{lt.hasSeenConfig&&t(35,y=!1)},1e4)});const ve=()=>{t(36,S=!0),ye.lockMouse()},Ae=()=>{t(36,S=!1),ye.unlockMouse(!1)},He=we=>{(we.code=="Enter"||we.code=="NumpadEnter")&&T()},Ee=()=>{x(0)},st=()=>{x(1)},Fe=()=>{x(2)},je=()=>{N(-1)},gt=()=>{N(1)},ei=()=>{R(-1)},ft=()=>{R(1)};return s.$$set=we=>{"showConfig"in we&&t(0,g=we.showConfig),"openConfig"in we&&t(33,p=we.openConfig),"closeConfig"in we&&t(34,v=we.closeConfig)},s.$$.update=()=>{s.$$.dirty[0]&1&&(g||q()),s.$$.dirty[0]&1|s.$$.dirty[1]&112&&t(18,i=y||S||g||D),s.$$.dirty[0]&3&&t(17,o=C==0&&g),s.$$.dirty[0]&3&&t(16,r=C==1&&g),s.$$.dirty[0]&3&&t(15,a=C==2&&g),s.$$.dirty[0]&1&&g==!1&&(t(4,H=Ve.seed),t(2,A=Ve.scene),t(3,E=Ve.roadStyle),t(5,W=!1)),s.$$.dirty[0]&4&&t(14,l=A!=Ve.scene),s.$$.dirty[0]&8&&t(13,n=E!=Ve.roadStyle),s.$$.dirty[0]&48&&t(12,d=H!=Ve.seed&&!W),s.$$.dirty[0]&60|s.$$.dirty[1]&128&&t(11,h=A!=Ve.scene||H!=Ve.seed&&!W||E!=Ve.roadStyle||ee!==Ve.startNode),s.$$.dirty[0]&29|s.$$.dirty[1]&256&&g&&(fe&&(t(7,U=Fs(A,E,H,Ie.vehicleIndex)),t(8,re=!1),t(9,le=!1)),t(39,fe=!1)),s.$$.dirty[0]&1&&(g||t(39,fe=!0))},[g,C,A,E,H,W,ae,U,re,le,ue,h,d,n,l,a,r,o,i,u,N,R,F,P,K,te,ne,q,T,x,ve,Ae,He,p,v,y,S,D,ee,fe,Ee,st,Fe,je,gt,ei,ft]}class Sf extends Ke{constructor(e){super(),Xe(this,e,wf,yf,Ye,{showConfig:0,openConfig:33,closeConfig:34},null,[-1,-1])}}function Tt(s,{delay:e=0,duration:t=400,easing:i=En}={}){const o=+getComputedStyle(s).opacity;return{delay:e,duration:t,easing:i,css:r=>`opacity: ${r*o}`}}function Df(s){let e,t,i,o,r,a,l,n="",d,h;return{c(){e=_("div"),t=_("div"),i=ie(s[2]),o=k(),r=_("div"),a=_("div"),l=_("div"),l.innerHTML=n,this.h()},l(u){e=b(u,"DIV",{class:!0});var g=L(e);t=b(g,"DIV",{class:!0,title:!0});var p=L(t);i=se(p,s[2]),p.forEach(m),o=I(g),r=b(g,"DIV",{class:!0});var v=L(r);a=b(v,"DIV",{class:!0});var y=L(a);l=b(y,"DIV",{class:!0,"data-svelte-h":!0}),X(l)!=="svelte-1h4l4io"&&(l.innerHTML=n),y.forEach(m),v.forEach(m),g.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),z(t,"setting-help",!!s[3]),f(l,"class","bool-fill svelte-1ik2n8h"),z(l,"bool-filled",s[5]),f(a,"class","bool-box svelte-1ik2n8h"),f(r,"class","setting-element"),f(e,"class","setting-row"),z(e,"setting-disabled",s[4])},m(u,g){M(u,e,g),c(e,t),c(t,i),c(e,o),c(e,r),c(r,a),c(a,l),d||(h=Y(a,"click",s[6]),d=!0)},p(u,[g]){g&4&&be(i,u[2]),g&8&&f(t,"title",u[3]),g&8&&z(t,"setting-help",!!u[3]),g&32&&z(l,"bool-filled",u[5]),g&16&&z(e,"setting-disabled",u[4])},i:_e,o:_e,d(u){u&&m(e),d=!1,h()}}}function Lf(s,e,t){let{liveSetting:i}=e,{settingKey:o}=e,{settingLabel:r}=e,{settingDesc:a=""}=e,{disabled:l=!1}=e,n=i[o];const d=u=>{t(5,n=u)};nt(()=>(i.addListener(o,d),()=>{i.removeListener(o,d)}));const h=()=>i.set(o,!n);return s.$$set=u=>{"liveSetting"in u&&t(0,i=u.liveSetting),"settingKey"in u&&t(1,o=u.settingKey),"settingLabel"in u&&t(2,r=u.settingLabel),"settingDesc"in u&&t(3,a=u.settingDesc),"disabled"in u&&t(4,l=u.disabled)},[i,o,r,a,l,n,h]}class Cn extends Ke{constructor(e){super(),Xe(this,e,Lf,Df,Ye,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4})}}function Cf(s){let e,t,i,o,r,a,l,n,d,h,u,g,p,v=s[6][s[7]]+"",y,S,D;return{c(){e=_("div"),t=_("div"),i=ie(s[2]),o=k(),r=_("div"),a=_("div"),l=_("div"),n=_("div"),d=ie("◂"),h=k(),u=_("div"),g=ie("▸"),p=k(),y=ie(v),this.h()},l(C){e=b(C,"DIV",{class:!0});var A=L(e);t=b(A,"DIV",{class:!0,title:!0});var N=L(t);i=se(N,s[2]),N.forEach(m),o=I(A),r=b(A,"DIV",{class:!0});var E=L(r);a=b(E,"DIV",{class:!0});var R=L(a);l=b(R,"DIV",{class:!0});var H=L(l);n=b(H,"DIV",{class:!0,style:!0});var Q=L(n);d=se(Q,"◂"),Q.forEach(m),h=I(H),u=b(H,"DIV",{class:!0,style:!0});var W=L(u);g=se(W,"▸"),W.forEach(m),H.forEach(m),p=I(R),y=se(R,v),R.forEach(m),E.forEach(m),A.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[3]),z(t,"setting-help",!!s[3]),f(n,"class","enum-arrow svelte-71g5t7"),de(n,"text-align","left"),de(n,"opacity",!s[5]&&s[7]==0?"0":"1"),f(u,"class","enum-arrow svelte-71g5t7"),de(u,"text-align","right"),de(u,"opacity",!s[5]&&s[7]==s[6].length-1?"0":"1"),f(l,"class","enum-arrows svelte-71g5t7"),f(a,"class","enum-container svelte-71g5t7"),f(r,"class","setting-element"),f(e,"class","setting-row"),z(e,"setting-disabled",s[4])},m(C,A){M(C,e,A),c(e,t),c(t,i),c(e,o),c(e,r),c(r,a),c(a,l),c(l,n),c(n,d),c(l,h),c(l,u),c(u,g),c(a,p),c(a,y),S||(D=[Y(n,"click",s[8]),Y(u,"click",s[9])],S=!0)},p(C,[A]){A&4&&be(i,C[2]),A&8&&f(t,"title",C[3]),A&8&&z(t,"setting-help",!!C[3]),A&160&&de(n,"opacity",!C[5]&&C[7]==0?"0":"1"),A&224&&de(u,"opacity",!C[5]&&C[7]==C[6].length-1?"0":"1"),A&192&&v!==(v=C[6][C[7]]+"")&&be(y,v),A&16&&z(e,"setting-disabled",C[4])},i:_e,o:_e,d(C){C&&m(e),S=!1,it(D)}}}function kf(s,e,t){let{liveSetting:i}=e,{settingKey:o}=e,{settingLabel:r}=e,{settingDesc:a=""}=e,{disabled:l=!1}=e,{wraparound:n=!0}=e,{labels:d}=e,h=i[o];const u=v=>{t(7,h=v)};nt(()=>(i.addListener(o,u),()=>{i.removeListener(o,u)}));const g=()=>{n?i.set(o,h-1<0?d.length-1:h-1):h>0&&i.set(o,h-1)},p=()=>{n?i.set(o,(h+1)%d.length):h<d.length-1&&i.set(o,h+1)};return s.$$set=v=>{"liveSetting"in v&&t(0,i=v.liveSetting),"settingKey"in v&&t(1,o=v.settingKey),"settingLabel"in v&&t(2,r=v.settingLabel),"settingDesc"in v&&t(3,a=v.settingDesc),"disabled"in v&&t(4,l=v.disabled),"wraparound"in v&&t(5,n=v.wraparound),"labels"in v&&t(6,d=v.labels)},[i,o,r,a,l,n,d,h,g,p]}class kn extends Ke{constructor(e){super(),Xe(this,e,kf,Cf,Ye,{liveSetting:0,settingKey:1,settingLabel:2,settingDesc:3,disabled:4,wraparound:5,labels:6})}}function If(s){let e,t,i,o,r,a,l,n,d,h,u,g,p,v,y,S;return{c(){e=_("div"),t=_("div"),i=ie(s[0]),o=k(),r=_("div"),a=_("div"),l=_("input"),n=k(),d=_("div"),h=_("div"),u=k(),g=_("div"),p=k(),v=_("div"),this.h()},l(D){e=b(D,"DIV",{class:!0});var C=L(e);t=b(C,"DIV",{class:!0,title:!0});var A=L(t);i=se(A,s[0]),A.forEach(m),o=I(C),r=b(C,"DIV",{class:!0});var N=L(r);a=b(N,"DIV",{class:!0});var E=L(a);l=b(E,"INPUT",{class:!0,type:!0}),n=I(E),d=b(E,"DIV",{class:!0});var R=L(d);h=b(R,"DIV",{class:!0,style:!0}),L(h).forEach(m),u=I(R),g=b(R,"DIV",{class:!0}),L(g).forEach(m),p=I(R),v=b(R,"DIV",{class:!0,style:!0}),L(v).forEach(m),R.forEach(m),E.forEach(m),N.forEach(m),C.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(t,"title",s[1]),z(t,"setting-help",!!s[1]),l.disabled=s[6],f(l,"class","slider-val svelte-9omzwl"),f(l,"type","number"),f(h,"class","slider-left svelte-9omzwl"),de(h,"flex-basis",s[5]+"%"),de(h,"margin-right",s[5]==0?"0":"4px"),z(h,"touch-track",s[6]),f(g,"class","slider-handle svelte-9omzwl"),z(g,"touch-track",s[6]),f(v,"class","slider-right svelte-9omzwl"),de(v,"flex-basis",100-s[5]+"%"),de(v,"margin-left",s[5]==100?"0":"4px"),z(v,"touch-track",s[6]),f(d,"class","slider-track svelte-9omzwl"),z(d,"touch-track",s[6]),f(a,"class","slider-cont svelte-9omzwl"),f(r,"class","setting-element"),f(e,"class","setting-row"),z(e,"setting-disabled",s[2])},m(D,C){M(D,e,C),c(e,t),c(t,i),c(e,o),c(e,r),c(r,a),c(a,l),qs(l,s[3]),c(a,n),c(a,d),c(d,h),c(d,u),c(d,g),c(d,p),c(d,v),s[17](d),y||(S=[Y(l,"input",s[16]),Y(l,"change",s[10]),Y(d,"mousedown",s[7]),Y(d,"touchstart",s[8]),Y(d,"touchmove",s[9])],y=!0)},p(D,[C]){C&1&&be(i,D[0]),C&2&&f(t,"title",D[1]),C&2&&z(t,"setting-help",!!D[1]),C&64&&(l.disabled=D[6]),C&8&&Hl(l.value)!==D[3]&&qs(l,D[3]),C&32&&de(h,"flex-basis",D[5]+"%"),C&32&&de(h,"margin-right",D[5]==0?"0":"4px"),C&64&&z(h,"touch-track",D[6]),C&64&&z(g,"touch-track",D[6]),C&32&&de(v,"flex-basis",100-D[5]+"%"),C&32&&de(v,"margin-left",D[5]==100?"0":"4px"),C&64&&z(v,"touch-track",D[6]),C&64&&z(d,"touch-track",D[6]),C&4&&z(e,"setting-disabled",D[2])},i:_e,o:_e,d(D){D&&m(e),s[17](null),y=!1,it(S)}}}function Mf(s,e,t){let i,o;Me(s,$t,G=>t(6,o=G));let{liveSetting:r}=e,{settingKey:a}=e,{settingLabel:l}=e,{settingDesc:n=""}=e,{disabled:d=!1}=e,{min:h=0}=e,{max:u=100}=e,{precision:g=1}=e,p=u-h,v=r[a];v.toFixed&&(v=v.toFixed(g));let y,S,D,C,A;const N=G=>{t(3,v=G)};let E=!1;const R=G=>{E=G};nt(()=>{r.addListener(a,N),window.addEventListener("touchend",j);let G=$t.subscribe(R);return()=>{r.removeListener(a,N),window.removeEventListener("mousemove",Q),window.removeEventListener("touchmove",Q),window.removeEventListener("touchend",j),G()}});let H;const Q=G=>{let U;!E||window.innerWidth>window.innerHeight?U=Math.max(Math.min(1,(G.clientX-S)/D),0):U=Math.max(Math.min(1,(G.clientY-C)/A),0),U=U*p+h,U=Math.round(U*10**g)/10**g,r.set(a,U)},W=G=>{window.removeEventListener("mousemove",Q)},ae=G=>{H=y.getBoundingClientRect(),S=H.left,D=H.width-10,C=H.top,A=H.height-10,Q(G),window.addEventListener("mousemove",Q),window.addEventListener("mouseup",W,{once:!0})},ee=G=>{window.addEventListener("touchmove",Z,{passive:!1}),window.addEventListener("touchend",j),H=y.getBoundingClientRect(),S=H.left,D=H.width-10,C=H.top,A=H.height-10,Z(G)},j=G=>{window.removeEventListener("touchmove",Z),window.removeEventListener("touchend",j)},Z=G=>{G.changedTouches.length&&(G.clientX=G.changedTouches[0].clientX,G.clientY=G.changedTouches[0].clientY,G.preventDefault(),G.stopPropagation(),Q(G))},F=G=>{let U=G.target.value;U=Math.round(U*10**g)/10**g,U=Math.min(Math.max(h,U),u),U=""+U,U=parseFloat(U.replace(",",".")),r._validate(a,U)?r.set(a,U):G.target.value=Math.min(Math.max(h,v),u)};function O(){v=Hl(this.value),t(3,v)}function P(G){wt[G?"unshift":"push"](()=>{y=G,t(4,y)})}return s.$$set=G=>{"liveSetting"in G&&t(11,r=G.liveSetting),"settingKey"in G&&t(12,a=G.settingKey),"settingLabel"in G&&t(0,l=G.settingLabel),"settingDesc"in G&&t(1,n=G.settingDesc),"disabled"in G&&t(2,d=G.disabled),"min"in G&&t(13,h=G.min),"max"in G&&t(14,u=G.max),"precision"in G&&t(15,g=G.precision)},s.$$.update=()=>{s.$$.dirty&24584&&t(5,i=Math.max(Math.min(100,(v-h)/(u-h)*100),0))},[l,n,d,v,y,i,o,ae,ee,Z,F,r,a,h,u,g,O,P]}class In extends Ke{constructor(e){super(),Xe(this,e,Mf,If,Ye,{liveSetting:11,settingKey:12,settingLabel:0,settingDesc:1,disabled:2,min:13,max:14,precision:15})}}function Dr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Lr(s,e,t){const i=s.slice();return i[7]=e[t][0],i[8]=e[t][1],i}function Cr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Af(s){let e,t,i=Oe(Object.entries(s[1])),o=[];for(let a=0;a<i.length;a+=1)o[a]=Ir(Dr(s,i,a));const r=a=>oe(o[a],1,1,()=>{o[a]=null});return{c(){for(let a=0;a<o.length;a+=1)o[a].c();e=De()},l(a){for(let l=0;l<o.length;l+=1)o[l].l(a);e=De()},m(a,l){for(let n=0;n<o.length;n+=1)o[n]&&o[n].m(a,l);M(a,e,l),t=!0},p(a,l){if(l&23){i=Oe(Object.entries(a[1]));let n;for(n=0;n<i.length;n+=1){const d=Dr(a,i,n);o[n]?(o[n].p(d,l),J(o[n],1)):(o[n]=Ir(d),o[n].c(),J(o[n],1),o[n].m(e.parentNode,e))}for(qe(),n=i.length;n<o.length;n+=1)r(n);Be()}},i(a){if(!t){for(let l=0;l<i.length;l+=1)J(o[l]);t=!0}},o(a){o=o.filter(Boolean);for(let l=0;l<o.length;l+=1)oe(o[l]);t=!1},d(a){a&&m(e),_t(o,a)}}}function Ef(s){let e,t,i=Oe(Object.entries(s[1])),o=[];for(let a=0;a<i.length;a+=1)o[a]=Tr(Lr(s,i,a));const r=a=>oe(o[a],1,1,()=>{o[a]=null});return{c(){for(let a=0;a<o.length;a+=1)o[a].c();e=De()},l(a){for(let l=0;l<o.length;l+=1)o[l].l(a);e=De()},m(a,l){for(let n=0;n<o.length;n+=1)o[n]&&o[n].m(a,l);M(a,e,l),t=!0},p(a,l){if(l&63){i=Oe(Object.entries(a[1]));let n;for(n=0;n<i.length;n+=1){const d=Lr(a,i,n);o[n]?(o[n].p(d,l),J(o[n],1)):(o[n]=Tr(d),o[n].c(),J(o[n],1),o[n].m(e.parentNode,e))}for(qe(),n=i.length;n<o.length;n+=1)r(n);Be()}},i(a){if(!t){for(let l=0;l<i.length;l+=1)J(o[l]);t=!0}},o(a){o=o.filter(Boolean);for(let l=0;l<o.length;l+=1)oe(o[l]);t=!1},d(a){a&&m(e),_t(o,a)}}}function kr(s){let e,t,i,o;const r=[Nf,Pf,Tf],a=[];function l(n,d){return n[12].type==gi.Boolean?0:n[12].type==gi.Enum?1:n[12].type==gi.Range?2:-1}return~(e=l(s))&&(t=a[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&a[e].m(n,d),M(n,i,d),o=!0},p(n,d){let h=e;e=l(n),e===h?~e&&a[e].p(n,d):(t&&(qe(),oe(a[h],1,1,()=>{a[h]=null}),Be()),~e?(t=a[e],t?t.p(n,d):(t=a[e]=r[e](n),t.c()),J(t,1),t.m(i.parentNode,i)):t=null)},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),~e&&a[e].d(n)}}}function Tf(s){let e,t;return e=new In({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&2&&(r.min=i[12].min),o&2&&(r.max=i[12].max),o&2&&(r.precision=i[12].precision),o&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Pf(s){let e,t;return e=new kn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&2&&(r.labels=i[12].labels),o&2&&(r.wraparound=i[12].wraparound),o&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Nf(s){let e,t;return e=new Cn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&6&&(r.disabled=i[2].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Ir(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&kr(s);return{c(){i&&i.c(),e=De()},l(o){i&&i.l(o),e=De()},m(o,r){i&&i.m(o,r),M(o,e,r),t=!0},p(o,r){!o[4]||!o[12].hideForTouchscreen?i?(i.p(o,r),r&18&&J(i,1)):(i=kr(o),i.c(),J(i,1),i.m(e.parentNode,e)):i&&(qe(),oe(i,1,1,()=>{i=null}),Be())},i(o){t||(J(i),t=!0)},o(o){oe(i),t=!1},d(o){o&&m(e),i&&i.d(o)}}}function Mr(s){let e,t=s[7]+"",i,o,r,a="reset",l,n,d,h,u;function g(){return s[6](s[7])}let p=Oe(Object.entries(s[8])),v=[];for(let S=0;S<p.length;S+=1)v[S]=Er(Cr(s,p,S));const y=S=>oe(v[S],1,1,()=>{v[S]=null});return{c(){e=_("div"),i=ie(t),o=k(),r=_("div"),r.textContent=a,l=k();for(let S=0;S<v.length;S+=1)v[S].c();n=De(),this.h()},l(S){e=b(S,"DIV",{class:!0});var D=L(e);i=se(D,t),o=I(D),r=b(D,"DIV",{class:!0,"data-svelte-h":!0}),X(r)!=="svelte-1buwq7v"&&(r.textContent=a),D.forEach(m),l=I(S);for(let C=0;C<v.length;C+=1)v[C].l(S);n=De(),this.h()},h(){f(r,"class","setting-section-header-reset"),f(e,"class","setting-section-header")},m(S,D){M(S,e,D),c(e,i),c(e,o),c(e,r),M(S,l,D);for(let C=0;C<v.length;C+=1)v[C]&&v[C].m(S,D);M(S,n,D),d=!0,h||(u=Y(r,"click",g),h=!0)},p(S,D){if(s=S,(!d||D&2)&&t!==(t=s[7]+"")&&be(i,t),D&31){p=Oe(Object.entries(s[8]));let C;for(C=0;C<p.length;C+=1){const A=Cr(s,p,C);v[C]?(v[C].p(A,D),J(v[C],1)):(v[C]=Er(A),v[C].c(),J(v[C],1),v[C].m(n.parentNode,n))}for(qe(),C=p.length;C<v.length;C+=1)y(C);Be()}},i(S){if(!d){for(let D=0;D<p.length;D+=1)J(v[D]);d=!0}},o(S){v=v.filter(Boolean);for(let D=0;D<v.length;D+=1)oe(v[D]);d=!1},d(S){S&&(m(e),m(l),m(n)),_t(v,S),h=!1,u()}}}function Ar(s){let e,t,i,o;const r=[Rf,zf,xf],a=[];function l(n,d){return n[12].type==gi.Boolean?0:n[12].type==gi.Enum?1:n[12].type==gi.Range?2:-1}return~(e=l(s))&&(t=a[e]=r[e](s)),{c(){t&&t.c(),i=De()},l(n){t&&t.l(n),i=De()},m(n,d){~e&&a[e].m(n,d),M(n,i,d),o=!0},p(n,d){let h=e;e=l(n),e===h?~e&&a[e].p(n,d):(t&&(qe(),oe(a[h],1,1,()=>{a[h]=null}),Be()),~e?(t=a[e],t?t.p(n,d):(t=a[e]=r[e](n),t.c()),J(t,1),t.m(i.parentNode,i)):t=null)},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),~e&&a[e].d(n)}}}function xf(s){let e,t;return e=new In({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,min:s[12].min,max:s[12].max,precision:s[12].precision,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&2&&(r.min=i[12].min),o&2&&(r.max=i[12].max),o&2&&(r.precision=i[12].precision),o&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function zf(s){let e,t;return e=new kn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,labels:s[12].labels,wraparound:s[12].wraparound,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&2&&(r.labels=i[12].labels),o&2&&(r.wraparound=i[12].wraparound),o&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Rf(s){let e,t;return e=new Cn({props:{liveSetting:s[0],settingKey:s[11],settingLabel:s[12].readable,settingDesc:s[12].desc,disabled:s[2].includes(s[11])||s[3].includes(s[11])}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&1&&(r.liveSetting=i[0]),o&2&&(r.settingKey=i[11]),o&2&&(r.settingLabel=i[12].readable),o&2&&(r.settingDesc=i[12].desc),o&14&&(r.disabled=i[2].includes(i[11])||i[3].includes(i[11])),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Er(s){let e,t,i=(!s[4]||!s[12].hideForTouchscreen)&&Ar(s);return{c(){i&&i.c(),e=De()},l(o){i&&i.l(o),e=De()},m(o,r){i&&i.m(o,r),M(o,e,r),t=!0},p(o,r){!o[4]||!o[12].hideForTouchscreen?i?(i.p(o,r),r&18&&J(i,1)):(i=Ar(o),i.c(),J(i,1),i.m(e.parentNode,e)):i&&(qe(),oe(i,1,1,()=>{i=null}),Be())},i(o){t||(J(i),t=!0)},o(o){oe(i),t=!1},d(o){o&&m(e),i&&i.d(o)}}}function Tr(s){let e,t,i=(!s[4]||!s[8].hideForTouchscreen)&&Mr(s);return{c(){i&&i.c(),e=De()},l(o){i&&i.l(o),e=De()},m(o,r){i&&i.m(o,r),M(o,e,r),t=!0},p(o,r){!o[4]||!o[8].hideForTouchscreen?i?(i.p(o,r),r&18&&J(i,1)):(i=Mr(o),i.c(),J(i,1),i.m(e.parentNode,e)):i&&(qe(),oe(i,1,1,()=>{i=null}),Be())},i(o){t||(J(i),t=!0)},o(o){oe(i),t=!1},d(o){o&&m(e),i&&i.d(o)}}}function Uf(s){let e,t,i,o;const r=[Ef,Af],a=[];function l(n,d){return n[1].oneSection?1:0}return t=l(s),i=a[t]=r[t](s),{c(){e=_("div"),i.c(),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);i.l(d),d.forEach(m),this.h()},h(){f(e,"class","settings-list")},m(n,d){M(n,e,d),a[t].m(e,null),o=!0},p(n,[d]){let h=t;t=l(n),t===h?a[t].p(n,d):(qe(),oe(a[h],1,1,()=>{a[h]=null}),Be(),i=a[t],i?i.p(n,d):(i=a[t]=r[t](n),i.c()),J(i,1),i.m(e,null))},i(n){o||(J(i),o=!0)},o(n){oe(i),o=!1},d(n){n&&m(e),a[t].d()}}}function Of(s,e,t){let i;Me(s,$t,h=>t(4,i=h));let{liveSetting:o}=e,{settingsMeta:r}=e,a=[],l=[];nt(()=>{let h=[],u=[];for(let g in r)for(let p in r[g]){if(r[g][p].overrides){let v=y=>{t(2,a=y?r[g][p].overrides:[])};h.push([p,v]),o.addListener(p,v)}if(r[g][p].enables){let v=y=>{t(3,l=y?[]:r[g][p].enables)};u.push([p,v]),o.addListener(p,v)}}return()=>{for(let g of h)o.removeListener(g[0],g[1]);h.length=0;for(let g of u)o.removeListener(g[0],g[1]);u.length=0}});function n(h){if(!(h in r)){console.warn("Cannot reset unknown section to default: "+h);return}for(let u in r[h])u!="hideForTouchscreen"&&o.set(u)}const d=h=>n(h);return s.$$set=h=>{"liveSetting"in h&&t(0,o=h.liveSetting),"settingsMeta"in h&&t(1,r=h.settingsMeta)},[o,r,a,l,i,n,d]}class $i extends Ke{constructor(e){super(),Xe(this,e,Of,Uf,Ye,{liveSetting:0,settingsMeta:1})}}function Pr(s){let e,t,i,o,r,a;return{c(){e=_("div"),t=_("div"),i=k(),o=_("div"),this.h()},l(l){e=b(l,"DIV",{class:!0});var n=L(e);t=b(n,"DIV",{class:!0,style:!0}),L(t).forEach(m),i=I(n),o=b(n,"DIV",{class:!0}),L(o).forEach(m),n.forEach(m),this.h()},h(){f(t,"class","audio-slider-handle svelte-1hs4ew6"),de(t,"right",(100-s[4]*100)*.8+"%"),f(o,"class","audio-slider-track svelte-1hs4ew6"),f(e,"class","audio-slider svelte-1hs4ew6")},m(l,n){M(l,e,n),c(e,t),c(e,i),c(e,o),s[10](e),r||(a=[Y(e,"mousedown",s[8]),Y(e,"touchstart",s[8]),Y(e,"touchmove",s[9])],r=!0)},p(l,n){n&16&&de(t,"right",(100-l[4]*100)*.8+"%")},d(l){l&&m(e),s[10](null),r=!1,it(a)}}}function Vf(s){let e,t,i,o,r,a,l=s[1]&&Pr(s);return{c(){e=_("div"),t=_("img"),o=k(),l&&l.c(),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);t=b(d,"IMG",{class:!0,src:!0}),o=I(d),l&&l.l(d),d.forEach(m),this.h()},h(){f(t,"class","ui-settings-bar-icon"),Rt(t.src,i="/img/ico_volume_"+(s[3]?"off":"on")+".svg")||f(t,"src",i),f(e,"class","audio-control svelte-1hs4ew6")},m(n,d){M(n,e,d),c(e,t),c(e,o),l&&l.m(e,null),r||(a=[Y(t,"click",s[7]),Y(e,"mouseenter",s[11]),Y(e,"mouseleave",s[12])],r=!0)},p(n,[d]){d&8&&!Rt(t.src,i="/img/ico_volume_"+(n[3]?"off":"on")+".svg")&&f(t,"src",i),n[1]?l?l.p(n,d):(l=Pr(n),l.c(),l.m(e,null)):l&&(l.d(1),l=null)},i:_e,o:_e,d(n){n&&m(e),l&&l.d(),r=!1,it(a)}}}function Hf(s,e,t){let i=!1,o=!1,r=!1,a=.5,l=.5,n=!1,d,h,u=!1;const g=R=>{u=R};let{onHasFocus:p=()=>{}}=e;nt(()=>{ps.addListener("master",H=>{t(3,r=H==0),t(4,l=H)}),ye.addListener(Ii.Mute,v);let R=$t.subscribe(g);return()=>{ye.removeListener(Ii.Mute,v),R()}});const v=()=>{r?ps.set("master",a):(a=l,ps.set("master",0))},y=R=>{h=d.getBoundingClientRect(),t(5,n=!0),S(R),window.addEventListener("mousemove",C),window.addEventListener("mouseup",D,{once:!0})},S=R=>{var H;(H=R.changedTouches)!=null&&H.length&&(R.clientX=R.changedTouches[0].clientX,R.clientY=R.changedTouches[0].clientY),R.preventDefault(),R.stopPropagation(),C(R)},D=R=>{t(5,n=!1),o||t(1,i=!1),p(i),window.removeEventListener("mousemove",C)},C=R=>{let H;!u||window.innerWidth>window.innerHeight?H=(R.clientX-h.left-h.width*.2)/(h.width*.8):H=(R.clientY-h.top-h.height*.2)/(h.height*.8),ps.set("master",H)};function A(R){wt[R?"unshift":"push"](()=>{d=R,t(6,d)})}const N=()=>{p(!0),t(2,o=!0),t(1,i=!0)},E=()=>{t(2,o=!1),t(1,i=n),p(i)};return s.$$set=R=>{"onHasFocus"in R&&t(0,p=R.onHasFocus)},[p,i,o,r,l,n,d,v,y,S,A,N,E]}class Ff extends Ke{constructor(e){super(),Xe(this,e,Hf,Vf,Ye,{onHasFocus:0})}}const fs={Forward:"Forwards",Backward:"Backwards",Left:"Left",Right:"Right",Boost:"Boost",Handbrake:"Handbrake",ToggleHandbrake:"Toggle handbrake",Autodrive:"Toggle autodrive",Reset:"Reset",Headlights:"Toggle headlights",StickySteer:"Locked steering",NextScene:"Next scene",PrevScene:"Prev scene",CameraMode:"Change camera",Mute:"Mute",Pause:"Pause",ToggleUI:"Toggle UI",ToggleCinecam:"Toggle cinecam",ToggleDebug:"Toggle debug overlay",ToggleSpeedControl:"Toggle speed control",IncSpeedControl:"Speed control increase",DecSpeedControl:"Speed control decrease",CameraLeft:"Camera left",CameraRight:"Camera right",CameraUp:"Camera up",CameraDown:"Camera down"};function Nr(s,e,t){const i=s.slice();return i[11]=e[t][0],i[12]=e[t][1],i}function Gf(s){let e;return{c(){e=ie("reset")},l(t){e=se(t,"reset")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function qf(s){let e;return{c(){e=ie("confirm")},l(t){e=se(t,"confirm")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function xr(s){let e,t="+",i,o;function r(...a){return s[7](s[11],...a)}return{c(){e=_("div"),e.textContent=t,this.h()},l(a){e=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(a,l){M(a,e,l),i||(o=Y(e,"click",r),i=!0)},p(a,l){s=a},d(a){a&&m(e),i=!1,o()}}}function zr(s){let e=(s[11]==s[0]?"Press a key":s[12].replace("Key",""))+"",t;return{c(){t=ie(e)},l(i){t=se(i,e)},m(i,o){M(i,t,o)},p(i,o){o&5&&e!==(e=(i[11]==i[0]?"Press a key":i[12].replace("Key",""))+"")&&be(t,e)},d(i){i&&m(t)}}}function Rr(s){let e,t,i=fs[s[11]]+"",o,r,a,l,n,d,h,u,g=s[12]&&s[0]!=s[11]&&xr(s),p=(s[12]||s[0]==s[11])&&zr(s);function v(){return s[8](s[11])}return{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),a=_("div"),l=_("div"),g&&g.c(),n=k(),p&&p.c(),d=k(),this.h()},l(y){e=b(y,"DIV",{class:!0});var S=L(e);t=b(S,"DIV",{class:!0});var D=L(t);o=se(D,i),D.forEach(m),r=I(S),a=b(S,"DIV",{class:!0});var C=L(a);l=b(C,"DIV",{class:!0});var A=L(l);g&&g.l(A),n=I(A),p&&p.l(A),A.forEach(m),C.forEach(m),d=I(S),S.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(l,"class","map-element"),z(l,"map-element-mapping",s[11]==s[0]),f(a,"class","setting-element"),f(e,"class","setting-row")},m(y,S){M(y,e,S),c(e,t),c(t,o),c(e,r),c(e,a),c(a,l),g&&g.m(l,null),c(l,n),p&&p.m(l,null),c(e,d),h||(u=Y(a,"click",v),h=!0)},p(y,S){s=y,S&4&&i!==(i=fs[s[11]]+"")&&be(o,i),s[12]&&s[0]!=s[11]?g?g.p(s,S):(g=xr(s),g.c(),g.m(l,n)):g&&(g.d(1),g=null),s[12]||s[0]==s[11]?p?p.p(s,S):(p=zr(s),p.c(),p.m(l,null)):p&&(p.d(1),p=null),S&5&&z(l,"map-element-mapping",s[11]==s[0])},d(y){y&&m(e),g&&g.d(),p&&p.d(),h=!1,u()}}}function Bf(s){let e,t,i,o,r,a,l;function n(p,v){return p[1]?qf:Gf}let d=n(s),h=d(s),u=Oe(Object.entries(s[2])),g=[];for(let p=0;p<u.length;p+=1)g[p]=Rr(Nr(s,u,p));return{c(){e=_("div"),t=_("div"),i=ie(`Mapping\r
        `),o=_("div"),h.c(),r=k();for(let p=0;p<g.length;p+=1)g[p].c();this.h()},l(p){e=b(p,"DIV",{class:!0,style:!0});var v=L(e);t=b(v,"DIV",{class:!0});var y=L(t);i=se(y,`Mapping\r
        `),o=b(y,"DIV",{class:!0});var S=L(o);h.l(S),S.forEach(m),y.forEach(m),r=I(v);for(let D=0;D<g.length;D+=1)g[D].l(v);v.forEach(m),this.h()},h(){f(o,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),de(e,"padding-top","1rem")},m(p,v){M(p,e,v),c(e,t),c(t,i),c(t,o),h.m(o,null),c(e,r);for(let y=0;y<g.length;y+=1)g[y]&&g[y].m(e,null);a||(l=Y(o,"click",s[6]),a=!0)},p(p,[v]){if(d!==(d=n(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(o,null))),v&29){u=Oe(Object.entries(p[2]));let y;for(y=0;y<u.length;y+=1){const S=Nr(p,u,y);g[y]?g[y].p(S,v):(g[y]=Rr(S),g[y].c(),g[y].m(e,null))}for(;y<g.length;y+=1)g[y].d(1);g.length=u.length}},i:_e,o:_e,d(p){p&&m(e),h.d(),_t(g,p),a=!1,l()}}}function Wf(s,e,t){let i=null;function o(p){if(i!=null){for(let v in Qt.mapping)Qt.mapping[v]==p.code&&(Qt.mapping[v]=null);Qt.set("mapping",{...Qt.mapping,[i]:p.code}),t(0,i=null),Le.unlockKeys("keymap")}}function r(p){if(i==p){t(0,i=null),window.removeEventListener("keydown",o),Le.unlockKeys("keymap");return}i==null&&(window.addEventListener("keydown",o,{once:!0}),Le.lockKeys("keymap")),t(0,i=p)}function a(p){Qt.set("mapping",{...Qt.mapping,[p]:null})}let l=!1;function n(){l?(Qt.set("mapping",{...wd}),t(1,l=!1)):t(1,l=!0)}let d=Qt.mapping;return nt(()=>(Qt.addListener("mapping",p=>{t(2,d=p)}),()=>{window.removeEventListener("keydown",o),Le.unlockKeys("keymap")})),[i,l,d,r,a,n,()=>n(),(p,v)=>{a(p),v.stopPropagation()},p=>r(p)]}class jf extends Ke{constructor(e){super(),Xe(this,e,Wf,Bf,Ye,{})}}function Ur(s,e,t){const i=s.slice();return i[25]=e[t][0],i[26]=e[t][1],i}function Yf(s){let e;return{c(){e=ie("reset")},l(t){e=se(t,"reset")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Kf(s){let e;return{c(){e=ie("confirm")},l(t){e=se(t,"confirm")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Xf(s){let e,t=Oe(Object.entries(s[3])),i=[];for(let o=0;o<t.length;o+=1)i[o]=Fr(Ur(s,t,o));return{c(){for(let o=0;o<i.length;o+=1)i[o].c();e=De()},l(o){for(let r=0;r<i.length;r+=1)i[r].l(o);e=De()},m(o,r){for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(o,r);M(o,e,r)},p(o,r){if(r&32462){t=Oe(Object.entries(o[3]));let a;for(a=0;a<t.length;a+=1){const l=Ur(o,t,a);i[a]?i[a].p(l,r):(i[a]=Fr(l),i[a].c(),i[a].m(e.parentNode,e))}for(;a<i.length;a+=1)i[a].d(1);i.length=t.length}},d(o){o&&m(e),_t(i,o)}}}function Qf(s){let e,t,i=s[4]+1+"",o,r;return{c(){e=_("div"),t=ie("Controller "),o=ie(i),r=ie(" not detected"),this.h()},l(a){e=b(a,"DIV",{style:!0});var l=L(e);t=se(l,"Controller "),o=se(l,i),r=se(l," not detected"),l.forEach(m),this.h()},h(){de(e,"font-weight","600"),de(e,"text-align","center"),de(e,"font-style","italic")},m(a,l){M(a,e,l),c(e,t),c(e,o),c(e,r)},p(a,l){l&16&&i!==(i=a[4]+1+"")&&be(o,i)},d(a){a&&m(e)}}}function Or(s){let e,t="+",i,o,r,a;function l(...d){return s[16](s[25],...d)}let n=s[26].type==Mi.Axis&&Vr(s);return{c(){e=_("div"),e.textContent=t,i=k(),n&&n.c(),o=De(),this.h()},l(d){e=b(d,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-14ayu74"&&(e.textContent=t),i=I(d),n&&n.l(d),o=De(),this.h()},h(){f(e,"class","map-element-delete")},m(d,h){M(d,e,h),M(d,i,h),n&&n.m(d,h),M(d,o,h),r||(a=Y(e,"click",l),r=!0)},p(d,h){s=d,s[26].type==Mi.Axis?n?n.p(s,h):(n=Vr(s),n.c(),n.m(o.parentNode,o)):n&&(n.d(1),n=null)},d(d){d&&(m(e),m(i),m(o)),n&&n.d(d),r=!1,a()}}}function Vr(s){let e,t,i,o;function r(d,h){return d[26].sign<0?Jf:Zf}let a=r(s),l=a(s);function n(...d){return s[17](s[26],...d)}return{c(){e=_("div"),l.c(),this.h()},l(d){e=b(d,"DIV",{class:!0,title:!0});var h=L(e);l.l(h),h.forEach(m),this.h()},h(){f(e,"class","axis-mode-toggle svelte-6wmc2y"),f(e,"title",t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])},m(d,h){M(d,e,h),l.m(e,null),i||(o=Y(e,"click",n),i=!0)},p(d,h){s=d,a===(a=r(s))&&l?l.p(s,h):(l.d(1),l=a(s),l&&(l.c(),l.m(e,null))),h&8&&t!==(t=s[26].sign<0?s[14][s[26].mode??0]:s[13][s[26].mode??0])&&f(e,"title",t)},d(d){d&&m(e),l.d(),i=!1,o()}}}function Zf(s){let e,t=s[11][s[26].mode??0]+"",i;return{c(){e=new Vo(!1),i=De(),this.h()},l(o){e=Ho(o,!1),i=De(),this.h()},h(){e.a=i},m(o,r){e.m(t,o,r),M(o,i,r)},p(o,r){r&8&&t!==(t=o[11][o[26].mode??0]+"")&&e.p(t)},d(o){o&&(m(i),e.d())}}}function Jf(s){let e,t=s[12][s[26].mode??0]+"",i;return{c(){e=new Vo(!1),i=De(),this.h()},l(o){e=Ho(o,!1),i=De(),this.h()},h(){e.a=i},m(o,r){e.m(t,o,r),M(o,i,r)},p(o,r){r&8&&t!==(t=o[12][o[26].mode??0]+"")&&e.p(t)},d(o){o&&(m(i),e.d())}}}function Hr(s){let e=(s[25]==s[1]?"Press an input":s[9](s[26]))+"",t;return{c(){t=ie(e)},l(i){t=se(i,e)},m(i,o){M(i,t,o)},p(i,o){o&10&&e!==(e=(i[25]==i[1]?"Press an input":i[9](i[26]))+"")&&be(t,e)},d(i){i&&m(t)}}}function Fr(s){let e,t,i=fs[s[25]]+"",o,r,a,l,n,d,h,u,g,p,v=s[26]&&s[1]!=s[25]&&Or(s),y=(s[26]||s[1]==s[25])&&Hr(s);function S(){return s[18](s[25])}return{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),a=_("div"),l=_("div"),v&&v.c(),n=k(),y&&y.c(),d=k(),h=_("div"),u=k(),this.h()},l(D){e=b(D,"DIV",{class:!0});var C=L(e);t=b(C,"DIV",{class:!0});var A=L(t);o=se(A,i),A.forEach(m),r=I(C),a=b(C,"DIV",{class:!0});var N=L(a);l=b(N,"DIV",{class:!0});var E=L(l);v&&v.l(E),n=I(E),y&&y.l(E),d=I(E),h=b(E,"DIV",{class:!0,style:!0}),L(h).forEach(m),E.forEach(m),N.forEach(m),u=I(C),C.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(h,"class","gamepad-value svelte-6wmc2y"),de(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),f(l,"class","map-element"),z(l,"map-element-mapping",s[25]==s[1]),f(a,"class","setting-element"),f(e,"class","setting-row")},m(D,C){M(D,e,C),c(e,t),c(t,o),c(e,r),c(e,a),c(a,l),v&&v.m(l,null),c(l,n),y&&y.m(l,null),c(l,d),c(l,h),c(e,u),g||(p=Y(a,"click",S),g=!0)},p(D,C){s=D,C&8&&i!==(i=fs[s[25]]+"")&&be(o,i),s[26]&&s[1]!=s[25]?v?v.p(s,C):(v=Or(s),v.c(),v.m(l,n)):v&&(v.d(1),v=null),s[26]||s[1]==s[25]?y?y.p(s,C):(y=Hr(s),y.c(),y.m(l,d)):y&&(y.d(1),y=null),C&12&&de(h,"width",((s[26]&&s[2][s[25]])??0)*100+"%"),C&10&&z(l,"map-element-mapping",s[25]==s[1])},d(D){D&&m(e),v&&v.d(),y&&y.d(),g=!1,p()}}}function $f(s){let e,t,i,o,r,a,l;function n(v,y){return v[5]?Kf:Yf}let d=n(s),h=d(s);function u(v,y){return v[0]==null?Qf:Xf}let g=u(s),p=g(s);return{c(){e=_("div"),t=_("div"),i=ie(`Mapping\r
        `),o=_("div"),h.c(),r=k(),p.c(),this.h()},l(v){e=b(v,"DIV",{class:!0,style:!0});var y=L(e);t=b(y,"DIV",{class:!0});var S=L(t);i=se(S,`Mapping\r
        `),o=b(S,"DIV",{class:!0});var D=L(o);h.l(D),D.forEach(m),S.forEach(m),r=I(y),p.l(y),y.forEach(m),this.h()},h(){f(o,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),de(e,"padding-top","1rem")},m(v,y){M(v,e,y),c(e,t),c(t,i),c(t,o),h.m(o,null),c(e,r),p.m(e,null),a||(l=Y(o,"click",s[15]),a=!0)},p(v,[y]){d!==(d=n(v))&&(h.d(1),h=d(v),h&&(h.c(),h.m(o,null))),g===(g=u(v))&&p?p.p(v,y):(p.d(1),p=g(v),p&&(p.c(),p.m(e,null)))},i:_e,o:_e,d(v){v&&m(e),h.d(),p.d(),a=!1,l()}}}function eu(s,e,t){let i=[],o=null,r=null,a;function l(j){if(r==j){t(1,r=null);return}t(1,r=j),a={axes:[...o.axes],buttons:o.buttons.map(Z=>({pressed:Z.pressed,value:Z.value}))}}function n(j){Mt.set("mapping",{...Mt.mapping,[j]:null})}let d={},h=Mt.mapping;function u(j){t(3,h=j)}let g=Mt.controllerIndex;function p(j){t(4,g=j)}let v=!1;function y(){var j;if(i=((j=navigator.getGamepads)==null?void 0:j.call(navigator))||[],!v&&i.length){if(i[g])v=!0;else for(let Z=0;Z<i.length;Z++)if(i[Z]){v=!0,Mt.set("controllerIndex",Z);break}}if(t(0,o=i[Mt.controllerIndex]),!o){t(1,r=!1);return}if(r){let Z;for(Z=0;Z<o.axes.length;Z++)if(a.axes[Z]-o.axes[Z]>.15){let F=0;a.axes[Z]>.5&&(F=2),Mt.set("mapping",{...Mt.mapping,[r]:{type:Mi.Axis,index:Z,sign:-1,max:1,mode:F}}),t(1,r=null);break}else if(a.axes[Z]-o.axes[Z]<-.15){let F=0;a.axes[Z]<-.5&&(F=2),Mt.set("mapping",{...Mt.mapping,[r]:{type:Mi.Axis,index:Z,sign:1,max:1,mode:F}}),t(1,r=null);break}if(r){for(Z=0;Z<o.buttons.length;Z++)if(a.buttons[Z].pressed!=o.buttons[Z].pressed||Math.abs(a.buttons[Z].value-o.buttons[Z].value)>.2){Mt.set("mapping",{...Mt.mapping,[r]:{type:Mi.Button,index:Z}}),t(1,r=null);break}}}else{let Z={},F,O;for(F in h)if(O=h[F],O)if(O.type==Mi.Axis){let P=o.axes[O.index];O.sign<0?O.mode==2?P=1-Math.max(0,P):O.mode==1?P=1-(P+1)/2:P=Math.min(1,Math.max(0,-P)):O.mode==2?P=Math.max(0,-P):O.mode==1?P=(P+1)/2:P=Math.max(0,Math.min(1,P)),Z[F]=P}else O.type==Mi.Button&&(Z[F]=o.buttons[O.index].value);else Z[F]=0;t(2,d=Z)}}nt(()=>{Mt.addListener("mapping",u),Mt.addListener("controllerIndex",p),ye.lockGamepad();let j=setInterval(y,25);return()=>{clearInterval(j),Mt.removeListener("mapping",u),Mt.removeListener("controllerIndex",p),ye.unlockGamepad()}});let S=!1;function D(){S?(Mt.set("mapping",{...Sd}),t(5,S=!1)):t(5,S=!0)}function C(j){return j.type==Mi.Axis?"Axis "+j.index+(j.sign<0?" [-]":" [+]"):"Button "+j.index}function A(j){j.mode?j.mode=(j.mode+1)%3:j.mode=1,u(h)}return[o,r,d,h,g,S,l,n,D,C,A,["0 &#9698; 1","-1 &#9698; 1","-1 &#9698; 0"],["0 &#9698; -1","1 &#9698; -1","1 &#9698; 0"],["Axis range begins at 0 and ends at 1","Axis range begins at -1 and ends at 1","Axis range begins at -1 and ends at 0"],["Axis range begins at 0 and ends at -1","Axis range begins at 1 and ends at -1","Axis range begins at 1 and ends at 0"],()=>D(),(j,Z)=>{n(j),Z.stopPropagation()},(j,Z)=>{A(j),Z.stopPropagation()},j=>l(j)]}class tu extends Ke{constructor(e){super(),Xe(this,e,eu,$f,Ye,{})}}function Gr(s,e,t){const i=s.slice();return i[46]=e[t],i}function qr(s,e,t){const i=s.slice();return i[49]=e[t][0],i[50]=e[t][1],i}function Br(s,e,t){const i=s.slice();return i[53]=e[t],i}function Wr(s){let e,t,i,o="+ New profile",r,a,l=Oe(s[1]),n=[];for(let d=0;d<l.length;d+=1)n[d]=jr(Br(s,l,d));return{c(){e=_("div");for(let d=0;d<n.length;d+=1)n[d].c();t=k(),i=_("div"),i.textContent=o,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);for(let u=0;u<n.length;u+=1)n[u].l(h);t=I(h),i=b(h,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(i)!=="svelte-1c7vjvm"&&(i.textContent=o),h.forEach(m),this.h()},h(){f(i,"class","profile-select-list-item svelte-iyvwtm"),de(i,"font-style","italic"),de(i,"color","var(--sr-primary-75)"),f(e,"class","profile-select-list svelte-iyvwtm")},m(d,h){M(d,e,h);for(let u=0;u<n.length;u+=1)n[u]&&n[u].m(e,null);c(e,t),c(e,i),r||(a=Y(i,"click",s[29]),r=!0)},p(d,h){if(h[0]&262146){l=Oe(d[1]);let u;for(u=0;u<l.length;u+=1){const g=Br(d,l,u);n[u]?n[u].p(g,h):(n[u]=jr(g),n[u].c(),n[u].m(e,t))}for(;u<n.length;u+=1)n[u].d(1);n.length=l.length}},d(d){d&&m(e),_t(n,d),r=!1,a()}}}function jr(s){let e,t=s[53]+"",i,o,r;function a(...l){return s[28](s[53],...l)}return{c(){e=_("div"),i=ie(t),this.h()},l(l){e=b(l,"DIV",{class:!0});var n=L(e);i=se(n,t),n.forEach(m),this.h()},h(){f(e,"class","profile-select-list-item svelte-iyvwtm")},m(l,n){M(l,e,n),c(e,i),o||(r=Y(e,"click",a),o=!0)},p(l,n){s=l,n[0]&2&&t!==(t=s[53]+"")&&be(i,t)},d(l){l&&m(e),o=!1,r()}}}function iu(s){let e,t,i="Error: Please load a valid .roads file",o,r,a="DISMISS",l,n;return{c(){e=_("div"),t=_("div"),t.textContent=i,o=k(),r=_("div"),r.textContent=a,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);t=b(h,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-fngkdw"&&(t.textContent=i),o=I(h),r=b(h,"DIV",{class:!0,"data-svelte-h":!0}),X(r)!=="svelte-jftli3"&&(r.textContent=a),h.forEach(m),this.h()},h(){f(t,"class","profile-msg-msg svelte-iyvwtm"),f(r,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(d,h){M(d,e,h),c(e,t),c(e,o),c(e,r),l||(n=Y(r,"click",s[25]),l=!0)},p:_e,d(d){d&&m(e),l=!1,n()}}}function su(s){let e,t,i,o,r,a,l,n,d="OVERWRITE",h,u,g="CANCEL",p,v;return{c(){e=_("div"),t=_("div"),i=ie("Overwrite existing profile "),o=_("span"),r=ie(s[8]),a=ie("?"),l=k(),n=_("div"),n.textContent=d,h=k(),u=_("div"),u.textContent=g,this.h()},l(y){e=b(y,"DIV",{class:!0});var S=L(e);t=b(S,"DIV",{class:!0});var D=L(t);i=se(D,"Overwrite existing profile "),o=b(D,"SPAN",{style:!0});var C=L(o);r=se(C,s[8]),C.forEach(m),a=se(D,"?"),D.forEach(m),l=I(S),n=b(S,"DIV",{class:!0,"data-svelte-h":!0}),X(n)!=="svelte-ayc6iv"&&(n.textContent=d),h=I(S),u=b(S,"DIV",{class:!0,"data-svelte-h":!0}),X(u)!=="svelte-1hop0aj"&&(u.textContent=g),S.forEach(m),this.h()},h(){de(o,"font-weight","1000"),f(t,"class","profile-msg-msg svelte-iyvwtm"),f(n,"class","profile-msg-action svelte-iyvwtm"),f(u,"class","profile-msg-action svelte-iyvwtm"),f(e,"class","profile-msg svelte-iyvwtm")},m(y,S){M(y,e,S),c(e,t),c(t,i),c(t,o),c(o,r),c(t,a),c(e,l),c(e,n),c(e,h),c(e,u),p||(v=[Y(n,"click",s[24]),Y(u,"click",s[25])],p=!0)},p(y,S){S[0]&256&&be(r,y[8])},d(y){y&&m(e),p=!1,it(v)}}}function Yr(s){let e,t,i=s[50].readable+"",o,r,a,l=s[50].convert(s[2][s[49]])+"",n;return{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),a=_("div"),n=ie(l),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);t=b(h,"DIV",{class:!0});var u=L(t);o=se(u,i),u.forEach(m),r=I(h),a=b(h,"DIV",{class:!0,style:!0});var g=L(a);n=se(g,l),g.forEach(m),h.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(a,"class","setting-value"),de(a,"font-family","Sono"),f(e,"class","setting-row")},m(d,h){M(d,e,h),c(e,t),c(t,o),c(e,r),c(e,a),c(a,n)},p(d,h){h[0]&4&&l!==(l=d[50].convert(d[2][d[49]])+"")&&be(n,l)},d(d){d&&m(e)}}}function Kr(s){let e,t="Worlds",i,o;function r(n,d){return n[10].length?au:ou}let a=r(s),l=a(s);return{c(){e=_("div"),e.textContent=t,i=k(),l.c(),o=De(),this.h()},l(n){e=b(n,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1ak7xmu"&&(e.textContent=t),i=I(n),l.l(n),o=De(),this.h()},h(){f(e,"class","setting-section-header")},m(n,d){M(n,e,d),M(n,i,d),l.m(n,d),M(n,o,d)},p(n,d){a===(a=r(n))&&l?l.p(n,d):(l.d(1),l=a(n),l&&(l.c(),l.m(o.parentNode,o)))},d(n){n&&(m(e),m(i),m(o)),l.d(n)}}}function ou(s){let e,t="No worlds yet driven";return{c(){e=_("div"),e.textContent=t,this.h()},l(i){e=b(i,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(e)!=="svelte-viu36h"&&(e.textContent=t),this.h()},h(){f(e,"class","setting-row"),de(e,"text-align","center"),de(e,"font-style","italic")},m(i,o){M(i,e,o)},p:_e,d(i){i&&m(e)}}}function au(s){let e,t=Oe(s[10]),i=[];for(let o=0;o<t.length;o+=1)i[o]=Xr(Gr(s,t,o));return{c(){e=_("div");for(let o=0;o<i.length;o+=1)i[o].c();this.h()},l(o){e=b(o,"DIV",{class:!0});var r=L(e);for(let a=0;a<i.length;a+=1)i[a].l(r);r.forEach(m),this.h()},h(){f(e,"class","worlds svelte-iyvwtm")},m(o,r){M(o,e,r);for(let a=0;a<i.length;a+=1)i[a]&&i[a].m(e,null)},p(o,r){if(r[0]&4203520){t=Oe(o[10]);let a;for(a=0;a<t.length;a+=1){const l=Gr(o,t,a);i[a]?i[a].p(l,r):(i[a]=Xr(l),i[a].c(),i[a].m(e,null))}for(;a<i.length;a+=1)i[a].d(1);i.length=t.length}},d(o){o&&m(e),_t(i,o)}}}function Xr(s){let e,t,i=s[46].key+"",o,r,a=s[46].dist+"",l,n,d,h,u=s[46].hash+"",g,p,v,y;function S(...D){return s[35](s[46],...D)}return{c(){e=_("div"),t=_("div"),o=ie(i),r=ie(" ("),l=ie(a),n=ie(")"),d=k(),h=_("div"),g=ie(u),p=k(),this.h()},l(D){e=b(D,"DIV",{class:!0});var C=L(e);t=b(C,"DIV",{class:!0});var A=L(t);o=se(A,i),r=se(A," ("),l=se(A,a),n=se(A,")"),A.forEach(m),d=I(C),h=b(C,"DIV",{class:!0,style:!0});var N=L(h);g=se(N,u),N.forEach(m),p=I(C),C.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(h,"class","setting-value"),de(h,"font-family","Sono"),f(e,"class","setting-row copiable svelte-iyvwtm"),z(e,"copied",s[46].i==s[13])},m(D,C){M(D,e,C),c(e,t),c(t,o),c(t,r),c(t,l),c(t,n),c(e,d),c(e,h),c(h,g),c(e,p),v||(y=Y(e,"click",S),v=!0)},p(D,C){s=D,C[0]&1024&&i!==(i=s[46].key+"")&&be(o,i),C[0]&1024&&a!==(a=s[46].dist+"")&&be(l,a),C[0]&1024&&u!==(u=s[46].hash+"")&&be(g,u),C[0]&9216&&z(e,"copied",s[46].i==s[13])},d(D){D&&m(e),v=!1,y()}}}function ru(s){let e,t,i,o,r,a,l="≡",n,d,h,u,g,p,v,y,S,D,C,A,N="Overview",E,R,H,Q,W=s[11]&&Wr(s);function ae(P,G){if(P[7])return su;if(P[9])return iu}let ee=ae(s),j=ee&&ee(s),Z=Oe(Object.entries(za)),F=[];for(let P=0;P<Z.length;P+=1)F[P]=Yr(qr(s,Z,P));let O=s[14]==!1&&Kr(s);return{c(){e=_("div"),t=_("div"),i=_("input"),o=k(),r=_("div"),a=_("div"),a.textContent=l,n=k(),W&&W.c(),d=k(),h=_("div"),u=ie(`Export\r
            `),g=_("a"),p=k(),v=_("div"),y=ie(`Load\r
            `),S=_("input"),D=k(),j&&j.c(),C=k(),A=_("div"),A.textContent=N,E=k();for(let P=0;P<F.length;P+=1)F[P].c();R=k(),O&&O.c(),this.h()},l(P){e=b(P,"DIV",{class:!0});var G=L(e);t=b(G,"DIV",{class:!0});var U=L(t);i=b(U,"INPUT",{class:!0,placeholder:!0}),o=I(U),r=b(U,"DIV",{class:!0});var $=L(r);a=b($,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(a)!=="svelte-edkqep"&&(a.textContent=l),n=I($),W&&W.l($),$.forEach(m),d=I(U),h=b(U,"DIV",{class:!0,title:!0});var re=L(h);u=se(re,`Export\r
            `),g=b(re,"A",{download:!0,target:!0,rel:!0,style:!0}),L(g).forEach(m),re.forEach(m),p=I(U),v=b(U,"DIV",{class:!0,title:!0});var le=L(v);y=se(le,`Load\r
            `),S=b(le,"INPUT",{style:!0,type:!0,accept:!0}),le.forEach(m),U.forEach(m),D=I(G),j&&j.l(G),C=I(G),A=b(G,"DIV",{class:!0,"data-svelte-h":!0}),X(A)!=="svelte-jc27zg"&&(A.textContent=N),E=I(G);for(let fe=0;fe<F.length;fe+=1)F[fe].l(G);R=I(G),O&&O.l(G),G.forEach(m),this.h()},h(){f(i,"class","profile-name profile-name-input svelte-iyvwtm"),f(i,"placeholder","Name your profile"),z(i,"profile-name-invalid",s[3]),f(a,"class","profile-btn-symbol svelte-iyvwtm"),de(a,"font-size","1.8rem"),f(r,"class","profile-btn profile-select svelte-iyvwtm"),z(r,"profile-select-active",s[11]),f(g,"download",""),f(g,"target","_blank"),f(g,"rel","noopener noreferrer"),de(g,"display","none"),f(h,"class","profile-btn profile-export svelte-iyvwtm"),f(h,"title","Export profile file to disk"),de(S,"display","none"),f(S,"type","file"),f(S,"accept",".roads"),f(v,"class","profile-btn profile-export svelte-iyvwtm"),f(v,"title","Load profile file from disk"),f(t,"class","profile-selection svelte-iyvwtm"),f(A,"class","setting-section-header"),f(e,"class","settings-list")},m(P,G){M(P,e,G),c(e,t),c(t,i),qs(i,s[0]),c(t,o),c(t,r),c(r,a),c(r,n),W&&W.m(r,null),s[32](r),c(t,d),c(t,h),c(h,u),c(h,g),s[33](g),c(t,p),c(t,v),c(v,y),c(v,S),s[34](S),c(e,D),j&&j.m(e,null),c(e,C),c(e,A),c(e,E);for(let U=0;U<F.length;U+=1)F[U]&&F[U].m(e,null);c(e,R),O&&O.m(e,null),H||(Q=[Y(i,"focus",s[23]),Y(i,"blur",s[16]),Y(i,"keydown",lu),Y(i,"input",s[15]),Y(i,"input",s[27]),Y(r,"click",s[17]),Y(r,"mouseenter",s[30]),Y(r,"mouseleave",s[31]),Y(h,"click",s[19]),Y(S,"change",s[21]),Y(v,"click",s[20])],H=!0)},p(P,G){if(G[0]&1&&i.value!==P[0]&&qs(i,P[0]),G[0]&8&&z(i,"profile-name-invalid",P[3]),P[11]?W?W.p(P,G):(W=Wr(P),W.c(),W.m(r,null)):W&&(W.d(1),W=null),G[0]&2048&&z(r,"profile-select-active",P[11]),ee===(ee=ae(P))&&j?j.p(P,G):(j&&j.d(1),j=ee&&ee(P),j&&(j.c(),j.m(e,C))),G[0]&4){Z=Oe(Object.entries(za));let U;for(U=0;U<Z.length;U+=1){const $=qr(P,Z,U);F[U]?F[U].p($,G):(F[U]=Yr($),F[U].c(),F[U].m(e,R))}for(;U<F.length;U+=1)F[U].d(1);F.length=Z.length}P[14]==!1?O?O.p(P,G):(O=Kr(P),O.c(),O.m(e,null)):O&&(O.d(1),O=null)},i:_e,o:_e,d(P){P&&m(e),W&&W.d(),s[32](null),s[33](null),s[34](null),j&&j.d(),_t(F,P),O&&O.d(),H=!1,it(Q)}}}const lu=s=>{s.code=="Enter"&&s.target.blur()};function nu(s,e,t){let i;Me(s,$t,x=>t(14,i=x));let o=[],r={};const a=()=>{let x=[Ge.name];for(let ve in Si)x.push(ve);t(1,o=x)};let l=Ge.name,n=!1,d,h,u=null,g=Ge.name,p=!1,v="What",y=null,S=!1;nt(()=>{const x=ve=>{t(2,r=Ge.getCopy()),ve!==l&&(t(0,l=ve),g=ve)};return Wi.saveCurrentProgress(),a(),Ge.addListener("name",x),ws.addListener("any",C),window.addEventListener("mouseup",ae),()=>{Ge.removeListener("name",x),ws.removeListener("any",C),window.removeEventListener("mouseup",ae)}});let D=[];function C(){let x=ws.history,ve=[],Ae=Object.keys(x),He=0;for(let Ee of Ae){let st=Object.keys(x[Ee]);for(let Fe of st){let je=Object.keys(x[Ee][Fe]);for(let gt of je)ve.push({i:He++,key:No[Ee]+" - "+xo[Fe]+" - "+gt,dist:Wn(x[Ee][Fe][gt].startNode*10),hash:Fs(Ee,Fe,gt,x[Ee][Fe][gt].startNode)})}}t(10,D=ve)}const A=()=>(t(3,n=l.length<=0||l in Si),n),N=()=>{A()?Ge.set("name",g,!1,!0):Ge.set("name",l),a(),U()};let E=!1;const R=()=>{t(11,E=!E)},H=(x,ve)=>{x.stopPropagation(),x.preventDefault(),Q(ve)},Q=x=>{t(11,E=!1);let ve=x===void 0;if(x!=Ge.name){if(Wi.storeCurrentProfile(),ve){let Ae=o.length+1;do x="Profile "+Ae,Ae++;while(o.indexOf(x)>=0)}Wi.loadStoredProfile(x),a()}};let W=!1;const ae=x=>{W||t(11,E=!1)};function ee(x){{let ve="data:text/json;charset=utf-8,"+encodeURIComponent(Wi.getSaveFile());d.setAttribute("href",ve),d.setAttribute("download",l+".roads"),d.click()}}function j(){h.click()}function Z(x){let ve=x.target.files[0],Ae=new FileReader;Ae.onload=He=>{try{F(JSON.parse(He.target.result))}catch(Ee){console.error("Failed to load profile"),console.error(Ee),t(9,S=!0)}},Ae.readAsText(ve)}function F(x){if(!x.profile||!x.profile.name||!x.settings||!x.version)throw new Error("Invalid file structure");let ve=x.profile.name;o.indexOf(ve)>=0?(t(8,v=ve),t(7,p=!0),y=x):(t(26,Si[ve]=x,Si),Q(ve))}let O=-1;function P(x,ve,Ae){t(13,O=ve),navigator.clipboard.writeText(Ae)}function G(){Le.lockKeys("profile")}function U(){Le.unlockKeys("profile")}function $(){if(!p)return;let x=y.profile.name;t(26,Si[x]=y,Si),x!==Ge.name&&Wi.storeCurrentProfile(),Wi.loadStoredProfile(x),a(),re()}function re(){t(7,p=!1),t(8,v=null),y=null,t(9,S=!1)}function le(){l=this.value,t(0,l)}const fe=(x,ve)=>H(ve,x),ue=x=>H(x,void 0),ce=()=>t(12,W=!0),K=()=>t(12,W=!1);function te(x){wt[x?"unshift":"push"](()=>{u=x,t(6,u)})}function ne(x){wt[x?"unshift":"push"](()=>{d=x,t(4,d)})}function q(x){wt[x?"unshift":"push"](()=>{h=x,t(5,h)})}const T=(x,ve)=>P(ve,x.i,x.hash);return s.$$.update=()=>{s.$$.dirty[0]&67108865&&t(3,n=l.length<=0||l in Si)},[l,o,r,n,d,h,u,p,v,S,D,E,W,O,i,A,N,R,H,ee,j,Z,P,G,$,re,Si,le,fe,ue,ce,K,te,ne,q,T]}class du extends Ke{constructor(e){super(),Xe(this,e,nu,ru,Ye,{},null,[-1,-1])}}function Qr(s,e,t){const i=s.slice();return i[14]=e[t][0],i[15]=e[t][1],i}function cu(s){let e;return{c(){e=ie("reset")},l(t){e=se(t,"reset")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function hu(s){let e;return{c(){e=ie("confirm")},l(t){e=se(t,"confirm")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Zr(s){let e,t="+",i,o;function r(...a){return s[8](s[14],...a)}return{c(){e=_("div"),e.textContent=t,this.h()},l(a){e=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-14ayu74"&&(e.textContent=t),this.h()},h(){f(e,"class","map-element-delete")},m(a,l){M(a,e,l),i||(o=Y(e,"click",r),i=!0)},p(a,l){s=a},d(a){a&&m(e),i=!1,o()}}}function Jr(s){let e=(s[14]==s[0]?"Click a mouse button":el(s[15]))+"",t;return{c(){t=ie(e)},l(i){t=se(i,e)},m(i,o){M(i,t,o)},p(i,o){o&5&&e!==(e=(i[14]==i[0]?"Click a mouse button":el(i[15]))+"")&&be(t,e)},d(i){i&&m(t)}}}function $r(s){let e,t,i=fs[s[14]]+"",o,r,a,l,n,d,h,u,g=s[15]!==null&&s[0]!=s[14]&&Zr(s),p=(s[15]!==null||s[0]==s[14])&&Jr(s);function v(){return s[9](s[14])}function y(){return s[10](s[14])}return{c(){e=_("div"),t=_("div"),o=ie(i),r=k(),a=_("div"),l=_("div"),g&&g.c(),n=k(),p&&p.c(),d=k(),this.h()},l(S){e=b(S,"DIV",{class:!0});var D=L(e);t=b(D,"DIV",{class:!0});var C=L(t);o=se(C,i),C.forEach(m),r=I(D),a=b(D,"DIV",{class:!0});var A=L(a);l=b(A,"DIV",{class:!0});var N=L(l);g&&g.l(N),n=I(N),p&&p.l(N),N.forEach(m),A.forEach(m),d=I(D),D.forEach(m),this.h()},h(){f(t,"class","setting-label"),f(l,"class","map-element"),z(l,"map-element-mapping",s[14]==s[0]),f(a,"class","setting-element"),f(e,"class","setting-row")},m(S,D){M(S,e,D),c(e,t),c(t,o),c(e,r),c(e,a),c(a,l),g&&g.m(l,null),c(l,n),p&&p.m(l,null),c(e,d),h||(u=[Y(a,"mousedown",v),Y(a,"click",y)],h=!0)},p(S,D){s=S,D&4&&i!==(i=fs[s[14]]+"")&&be(o,i),s[15]!==null&&s[0]!=s[14]?g?g.p(s,D):(g=Zr(s),g.c(),g.m(l,n)):g&&(g.d(1),g=null),s[15]!==null||s[0]==s[14]?p?p.p(s,D):(p=Jr(s),p.c(),p.m(l,null)):p&&(p.d(1),p=null),D&5&&z(l,"map-element-mapping",s[14]==s[0])},d(S){S&&m(e),g&&g.d(),p&&p.d(),h=!1,it(u)}}}function fu(s){let e,t,i,o,r,a,l;function n(p,v){return p[1]?hu:cu}let d=n(s),h=d(s),u=Oe(Object.entries(s[2])),g=[];for(let p=0;p<u.length;p+=1)g[p]=$r(Qr(s,u,p));return{c(){e=_("div"),t=_("div"),i=ie(`Mapping\r
        `),o=_("div"),h.c(),r=k();for(let p=0;p<g.length;p+=1)g[p].c();this.h()},l(p){e=b(p,"DIV",{class:!0,style:!0});var v=L(e);t=b(v,"DIV",{class:!0});var y=L(t);i=se(y,`Mapping\r
        `),o=b(y,"DIV",{class:!0});var S=L(o);h.l(S),S.forEach(m),y.forEach(m),r=I(v);for(let D=0;D<g.length;D+=1)g[D].l(v);v.forEach(m),this.h()},h(){f(o,"class","setting-section-header-reset"),f(t,"class","setting-section-header"),f(e,"class","settings-list"),de(e,"padding-top","1rem")},m(p,v){M(p,e,v),c(e,t),c(t,i),c(t,o),h.m(o,null),c(e,r);for(let y=0;y<g.length;y+=1)g[y]&&g[y].m(e,null);a||(l=Y(o,"click",s[7]),a=!0)},p(p,[v]){if(d!==(d=n(p))&&(h.d(1),h=d(p),h&&(h.c(),h.m(o,null))),v&61){u=Oe(Object.entries(p[2]));let y;for(y=0;y<u.length;y+=1){const S=Qr(p,u,y);g[y]?g[y].p(S,v):(g[y]=$r(S),g[y].c(),g[y].m(e,null))}for(;y<g.length;y+=1)g[y].d(1);g.length=u.length}},i:_e,o:_e,d(p){p&&m(e),h.d(),_t(g,p),a=!1,l()}}}function el(s){return s===null?null:s==0?"Left click":s==1?"Middle click":s==2?"Right click":"Button "+s}function uu(s,e,t){let i=null;function o(S){if(i!=null){for(let D in tt.mapping)tt.mapping[D]==S.button&&(tt.mapping[D]=null);tt.set("mapping",{...tt.mapping,[i]:S.button}),t(0,i=null),S.preventDefault(),S.stopPropagation()}}let r=!1;function a(S){i!=null?r=!0:r=!1}function l(S){if(!r){if(i==S){t(0,i=null),window.removeEventListener("mousedown",o);return}i==null&&window.addEventListener("mousedown",o,{once:!0}),t(0,i=S)}}function n(S){tt.set("mapping",{...tt.mapping,[S]:null})}let d=!1;function h(){d?(tt.set("mapping",{...jn}),t(1,d=!1)):t(1,d=!0)}let u=tt.mapping;return nt(()=>(tt.addListener("mapping",S=>{t(2,u=S)}),()=>{window.removeEventListener("mousedown",o)})),[i,d,u,a,l,n,h,()=>h(),(S,D)=>{n(S),D.stopPropagation()},S=>a(),S=>l(S)]}class vu extends Ke{constructor(e){super(),Xe(this,e,uu,fu,Ye,{})}}function tl(s){let e,t,i,o="HOME",r,a,l,n="GAMEPLAY",d,h,u="GRAPHICS",g,p,v="CONTROLS",y,S,D="AUDIO",C,A,N="PROFILE",E,R,H,Q,W,ae,ee,j,Z="COPY DEBUG LOG",F,O,P,G="CLOSE",U,$,re,le;const fe=[bu,_u,pu,gu,mu],ue=[];function ce(K,te){return K[7]==0?0:K[7]==1?1:K[7]==2?2:K[7]==3?3:K[7]==4?4:-1}return~(Q=ce(s))&&(W=ue[Q]=fe[Q](s)),{c(){e=_("div"),t=_("div"),i=_("div"),r=ie(o),a=k(),l=_("div"),l.textContent=n,d=k(),h=_("div"),h.textContent=u,g=k(),p=_("div"),p.textContent=v,y=k(),S=_("div"),S.textContent=D,C=k(),A=_("div"),A.textContent=N,E=k(),R=_("div"),H=_("div"),W&&W.c(),ae=k(),ee=_("div"),j=_("div"),j.textContent=Z,F=k(),O=k(),P=_("div"),P.textContent=G,this.h()},l(K){e=b(K,"DIV",{id:!0,class:!0});var te=L(e);t=b(te,"DIV",{id:!0,class:!0});var ne=L(t);i=b(ne,"DIV",{class:!0,style:!0});var q=L(i);r=se(q,o),q.forEach(m),a=I(ne),l=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),X(l)!=="svelte-d9155r"&&(l.textContent=n),d=I(ne),h=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),X(h)!=="svelte-1gh8wl0"&&(h.textContent=u),g=I(ne),p=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),X(p)!=="svelte-1t0y255"&&(p.textContent=v),y=I(ne),S=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),X(S)!=="svelte-95vled"&&(S.textContent=D),C=I(ne),A=b(ne,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(A)!=="svelte-1i1kut5"&&(A.textContent=N),ne.forEach(m),E=I(te),R=b(te,"DIV",{id:!0,class:!0});var T=L(R);H=b(T,"DIV",{id:!0,class:!0});var x=L(H);W&&W.l(x),x.forEach(m),T.forEach(m),ae=I(te),ee=b(te,"DIV",{id:!0,class:!0});var ve=L(ee);j=b(ve,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(j)!=="svelte-19upzay"&&(j.textContent=Z),F=I(ve),O=I(ve),P=b(ve,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(P)!=="svelte-172h0kq"&&(P.textContent=G),ve.forEach(m),te.forEach(m),this.h()},h(){f(i,"class","settings-header svelte-17zhvin"),de(i,"flex-basis","20%"),f(l,"class","settings-header svelte-17zhvin"),z(l,"settings-selected",s[7]==0),f(h,"class","settings-header svelte-17zhvin"),z(h,"settings-selected",s[7]==1),f(p,"class","settings-header svelte-17zhvin"),z(p,"settings-selected",s[7]==2),f(S,"class","settings-header svelte-17zhvin"),z(S,"settings-selected",s[7]==3),f(A,"class","settings-header svelte-17zhvin"),de(A,"flex-basis","20%"),de(A,"text-align","right"),z(A,"settings-selected",s[7]==4),f(t,"id","ui-settings-header"),f(t,"class","svelte-17zhvin"),z(t,"ui-settings-hidden",s[12]),f(H,"id","ui-settings-body-content"),f(H,"class","svelte-17zhvin"),f(R,"id","ui-settings-body"),f(R,"class","svelte-17zhvin"),z(R,"ui-settings-hidden",s[12]),f(j,"class","ui-btn ui-btn-active"),de(j,"background","none"),de(j,"border-color","var(--sr-primary-50)"),de(j,"color","var(--sr-primary)"),de(j,"line-height","1rem"),de(j,"font-size","0.8rem"),f(P,"class","ui-btn ui-btn-active"),de(P,"line-height","1rem"),de(P,"font-size","0.8rem"),f(ee,"id","ui-settings-footer"),f(ee,"class","svelte-17zhvin"),z(ee,"ui-settings-hidden",s[12]),f(e,"id","ui-settings"),f(e,"class","svelte-17zhvin")},m(K,te){M(K,e,te),c(e,t),c(t,i),c(i,r),c(t,a),c(t,l),c(t,d),c(t,h),c(t,g),c(t,p),c(t,y),c(t,S),c(t,C),c(t,A),c(e,E),c(e,R),c(R,H),~Q&&ue[Q].m(H,null),s[28](R),c(e,ae),c(e,ee),c(ee,j),c(ee,F),c(ee,O),c(ee,P),$=!0,re||(le=[Y(i,"click",s[19]),Y(l,"click",s[20]),Y(h,"click",s[21]),Y(p,"click",s[22]),Y(S,"click",s[23]),Y(A,"click",s[24]),Y(R,"scrollend",s[15]),Y(j,"click",s[16]),Y(P,"click",function(){Oo(s[2])&&s[2].apply(this,arguments)}),Y(e,"mouseenter",s[29]),Y(e,"mouseleave",s[30])],re=!0)},p(K,te){s=K,(!$||te[0]&128)&&z(l,"settings-selected",s[7]==0),(!$||te[0]&128)&&z(h,"settings-selected",s[7]==1),(!$||te[0]&128)&&z(p,"settings-selected",s[7]==2),(!$||te[0]&128)&&z(S,"settings-selected",s[7]==3),(!$||te[0]&128)&&z(A,"settings-selected",s[7]==4),(!$||te[0]&4096)&&z(t,"ui-settings-hidden",s[12]);let ne=Q;Q=ce(s),Q===ne?~Q&&ue[Q].p(s,te):(W&&(qe(),oe(ue[ne],1,1,()=>{ue[ne]=null}),Be()),~Q?(W=ue[Q],W?W.p(s,te):(W=ue[Q]=fe[Q](s),W.c()),J(W,1),W.m(H,null)):W=null),(!$||te[0]&4096)&&z(R,"ui-settings-hidden",s[12]),(!$||te[0]&4096)&&z(ee,"ui-settings-hidden",s[12])},i(K){$||(J(W),K&&pi(()=>{$&&(U||(U=Jt(e,Tt,{duration:100},!0)),U.run(1))}),$=!0)},o(K){oe(W),K&&(U||(U=Jt(e,Tt,{duration:100},!1)),U.run(0)),$=!1},d(K){K&&m(e),~Q&&ue[Q].d(),s[28](null),K&&U&&U.end(),re=!1,it(le)}}}function mu(s){let e,t;return e=new du({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function gu(s){let e,t;return e=new $i({props:{liveSetting:ps,settingsMeta:Yn}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function pu(s){let e,t,i,o;const r=[wu,yu],a=[];function l(n,d){return n[13]?0:1}return e=l(s),t=a[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){a[e].m(n,d),M(n,i,d),o=!0},p(n,d){let h=e;e=l(n),e===h?a[e].p(n,d):(qe(),oe(a[h],1,1,()=>{a[h]=null}),Be(),t=a[e],t?t.p(n,d):(t=a[e]=r[e](n),t.c()),J(t,1),t.m(i.parentNode,i))},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),a[e].d(n)}}}function _u(s){let e,t,i,o;function r(n,d){return Cu}let l=r()(s);return i=new $i({props:{liveSetting:We,settingsMeta:Kn}}),{c(){e=_("div"),l.c(),t=k(),xe(i.$$.fragment),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);l.l(d),d.forEach(m),t=I(n),ze(i.$$.fragment,n),this.h()},h(){f(e,"class","settings-blurb svelte-17zhvin")},m(n,d){M(n,e,d),l.m(e,null),M(n,t,d),Re(i,n,d),o=!0},p:_e,i(n){o||(J(i.$$.fragment,n),o=!0)},o(n){oe(i.$$.fragment,n),o=!1},d(n){n&&(m(e),m(t)),l.d(),Ue(i,n)}}}function bu(s){let e,t;return e=new $i({props:{liveSetting:he,settingsMeta:Xn}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function yu(s){let e,t,i="Keyboard",o,r,a="Mouse",l,n,d="Controller",h,u,g,p,v,y,S;const D=[Lu,Du,Su],C=[];function A(N,E){return N[8]==0?0:N[8]==1?1:2}return u=A(s),g=C[u]=D[u](s),{c(){e=_("div"),t=_("div"),t.textContent=i,o=k(),r=_("div"),r.textContent=a,l=k(),n=_("div"),n.textContent=d,h=k(),g.c(),p=De(),this.h()},l(N){e=b(N,"DIV",{class:!0});var E=L(e);t=b(E,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-ugcogi"&&(t.textContent=i),o=I(E),r=b(E,"DIV",{class:!0,"data-svelte-h":!0}),X(r)!=="svelte-1c4vzu2"&&(r.textContent=a),l=I(E),n=b(E,"DIV",{class:!0,"data-svelte-h":!0}),X(n)!=="svelte-14igtfd"&&(n.textContent=d),E.forEach(m),h=I(N),g.l(N),p=De(),this.h()},h(){f(t,"class","settings-tab svelte-17zhvin"),z(t,"tab-selected",s[8]==0),f(r,"class","settings-tab svelte-17zhvin"),z(r,"tab-selected",s[8]==1),f(n,"class","settings-tab svelte-17zhvin"),z(n,"tab-selected",s[8]==2),f(e,"class","settings-tabs svelte-17zhvin")},m(N,E){M(N,e,E),c(e,t),c(e,o),c(e,r),c(e,l),c(e,n),M(N,h,E),C[u].m(N,E),M(N,p,E),v=!0,y||(S=[Y(t,"click",s[25]),Y(r,"click",s[26]),Y(n,"click",s[27])],y=!0)},p(N,E){(!v||E[0]&256)&&z(t,"tab-selected",N[8]==0),(!v||E[0]&256)&&z(r,"tab-selected",N[8]==1),(!v||E[0]&256)&&z(n,"tab-selected",N[8]==2);let R=u;u=A(N),u!==R&&(qe(),oe(C[R],1,1,()=>{C[R]=null}),Be(),g=C[u],g||(g=C[u]=D[u](N),g.c()),J(g,1),g.m(p.parentNode,p))},i(N){v||(J(g),v=!0)},o(N){oe(g),v=!1},d(N){N&&(m(e),m(h),m(p)),C[u].d(N),y=!1,it(S)}}}function wu(s){let e,t;return e=new $i({props:{liveSetting:Li,settingsMeta:rd}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p:_e,i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Su(s){let e,t,i,o;return e=new $i({props:{liveSetting:Mt,settingsMeta:Dd}}),i=new tu({}),{c(){xe(e.$$.fragment),t=k(),xe(i.$$.fragment)},l(r){ze(e.$$.fragment,r),t=I(r),ze(i.$$.fragment,r)},m(r,a){Re(e,r,a),M(r,t,a),Re(i,r,a),o=!0},i(r){o||(J(e.$$.fragment,r),J(i.$$.fragment,r),o=!0)},o(r){oe(e.$$.fragment,r),oe(i.$$.fragment,r),o=!1},d(r){r&&m(t),Ue(e,r),Ue(i,r)}}}function Du(s){let e,t,i,o;return e=new $i({props:{liveSetting:tt,settingsMeta:Qn}}),i=new vu({}),{c(){xe(e.$$.fragment),t=k(),xe(i.$$.fragment)},l(r){ze(e.$$.fragment,r),t=I(r),ze(i.$$.fragment,r)},m(r,a){Re(e,r,a),M(r,t,a),Re(i,r,a),o=!0},i(r){o||(J(e.$$.fragment,r),J(i.$$.fragment,r),o=!0)},o(r){oe(e.$$.fragment,r),oe(i.$$.fragment,r),o=!1},d(r){r&&m(t),Ue(e,r),Ue(i,r)}}}function Lu(s){let e,t,i,o;return e=new $i({props:{liveSetting:Qt,settingsMeta:Ld}}),i=new jf({}),{c(){xe(e.$$.fragment),t=k(),xe(i.$$.fragment)},l(r){ze(e.$$.fragment,r),t=I(r),ze(i.$$.fragment,r)},m(r,a){Re(e,r,a),M(r,t,a),Re(i,r,a),o=!0},i(r){o||(J(e.$$.fragment,r),J(i.$$.fragment,r),o=!0)},o(r){oe(e.$$.fragment,r),oe(i.$$.fragment,r),o=!1},d(r){r&&m(t),Ue(e,r),Ue(i,r)}}}function Cu(s){let e;return{c(){e=ie("For good performance, ensure that your browser has hardware acceleration enabled")},l(t){e=se(t,"For good performance, ensure that your browser has hardware acceleration enabled")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function il(s){let e,t,i,o,r,a,l,n,d,h,u=s[0]&&sl(s),g=!s[9]&&!s[13]&&!Ao&&ol(s);return o=new Ff({props:{onHasFocus:s[36]}}),{c(){u&&u.c(),e=k(),t=_("div"),g&&g.c(),i=k(),xe(o.$$.fragment),r=k(),a=_("img"),this.h()},l(p){u&&u.l(p),e=I(p),t=b(p,"DIV",{id:!0,class:!0});var v=L(t);g&&g.l(v),i=I(v),ze(o.$$.fragment,v),r=I(v),a=b(v,"IMG",{class:!0,src:!0}),v.forEach(m),this.h()},h(){f(a,"class","ui-settings-bar-icon svelte-17zhvin"),Rt(a.src,l="/img/ico_settings.svg")||f(a,"src",l),z(a,"ui-settings-bar-icon-prompt",s[0]),f(t,"id","ui-settings-bar"),f(t,"class","svelte-17zhvin")},m(p,v){u&&u.m(p,v),M(p,e,v),M(p,t,v),g&&g.m(t,null),c(t,i),Re(o,t,null),c(t,r),c(t,a),n=!0,d||(h=[Y(a,"click",s[37]),Y(t,"mouseenter",s[38]),Y(t,"mouseleave",s[39])],d=!0)},p(p,v){p[0]?u?(u.p(p,v),v[0]&1&&J(u,1)):(u=sl(p),u.c(),J(u,1),u.m(e.parentNode,e)):u&&(qe(),oe(u,1,1,()=>{u=null}),Be()),!p[9]&&!p[13]&&!Ao?g?g.p(p,v):(g=ol(p),g.c(),g.m(t,i)):g&&(g.d(1),g=null);const y={};v[0]&512&&(y.onHasFocus=p[36]),o.$set(y),(!n||v[0]&1)&&z(a,"ui-settings-bar-icon-prompt",p[0])},i(p){n||(J(u),J(o.$$.fragment,p),n=!0)},o(p){oe(u),oe(o.$$.fragment,p),n=!1},d(p){p&&(m(e),m(t)),u&&u.d(p),g&&g.d(),Ue(o),d=!1,it(h)}}}function sl(s){let e,t='<span style="font-weight: 600">Low framerate?</span> <br/> <span style="font-size: 0.9rem">Adjust graphics settings here</span>',i,o,r,a;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(l){e=b(l,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-e8bk2z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-settings-bar-prompt svelte-17zhvin")},m(l,n){M(l,e,n),o=!0,r||(a=Y(e,"click",s[31]),r=!0)},p:_e,i(l){o||(l&&pi(()=>{o&&(i||(i=Jt(e,Tt,{delay:0,duration:500},!0)),i.run(1))}),o=!0)},o(l){l&&(i||(i=Jt(e,Tt,{delay:0,duration:500},!1)),i.run(0)),o=!1},d(l){l&&m(e),l&&i&&i.end(),r=!1,a()}}}function ol(s){let e,t,i,o,r,a,l,n=s[17]&&ku(s),d=!s[11]&&rl();return{c(){n&&n.c(),e=k(),t=_("a"),d&&d.c(),i=k(),o=_("img"),this.h()},l(h){n&&n.l(h),e=I(h),t=b(h,"A",{id:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var u=L(t);d&&d.l(u),i=I(u),o=b(u,"IMG",{id:!0,src:!0,alt:!0,class:!0}),u.forEach(m),this.h()},h(){f(o,"id","ui-settings-steam-icon"),Rt(o.src,r="/img/icon_steam_white.svg")||f(o,"src",r),f(o,"alt",""),f(o,"class","svelte-17zhvin"),f(t,"id","ui-settings-steam"),f(t,"target","_blank"),f(t,"rel","noopener noreferrer"),f(t,"href","https://store.steampowered.com/app/3431300/Slow_Roads/"),f(t,"alt",""),f(t,"class","svelte-17zhvin")},m(h,u){n&&n.m(h,u),M(h,e,u),M(h,t,u),d&&d.m(t,null),c(t,i),c(t,o),a||(l=Y(t,"mouseup",s[35]),a=!0)},p(h,u){h[17]&&n.p(h,u),h[11]?d&&(d.d(1),d=null):d||(d=rl(),d.c(),d.m(t,i))},d(h){h&&(m(e),m(t)),n&&n.d(h),d&&d.d(),a=!1,l()}}}function ku(s){let e,t,i,o,r,a,l=!s[10]&&al();return{c(){e=_("a"),l&&l.c(),t=k(),i=_("img"),this.h()},l(n){e=b(n,"A",{id:!0,style:!0,target:!0,rel:!0,href:!0,alt:!0,class:!0});var d=L(e);l&&l.l(d),t=I(d),i=b(d,"IMG",{id:!0,src:!0,alt:!0,class:!0}),d.forEach(m),this.h()},h(){f(i,"id","ui-settings-steam-icon"),Rt(i.src,o="/img/icon_itch_white.svg")||f(i,"src",o),f(i,"alt",""),f(i,"class","svelte-17zhvin"),f(e,"id","ui-settings-steam"),de(e,"margin-right","1rem"),f(e,"target","_blank"),f(e,"rel","noopener noreferrer"),f(e,"href","https://topographgames.itch.io/slow-roads"),f(e,"alt",""),f(e,"class","svelte-17zhvin")},m(n,d){M(n,e,d),l&&l.m(e,null),c(e,t),c(e,i),r||(a=[Y(e,"mouseenter",s[32]),Y(e,"mouseleave",s[33]),Y(e,"mouseup",s[34])],r=!0)},p(n,d){n[10]?l&&(l.d(1),l=null):l||(l=al(),l.c(),l.m(e,t))},d(n){n&&m(e),l&&l.d(),r=!1,it(a)}}}function al(s){let e;return{c(){e=ie("DOWNLOAD")},l(t){e=se(t,"DOWNLOAD")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function rl(s){let e;return{c(){e=ie("WISHLIST")},l(t){e=se(t,"WISHLIST")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Iu(s){let e,t,i,o=s[1]&&tl(s),r=s[5]&&!s[14]&&il(s);return{c(){o&&o.c(),e=k(),r&&r.c(),t=De()},l(a){o&&o.l(a),e=I(a),r&&r.l(a),t=De()},m(a,l){o&&o.m(a,l),M(a,e,l),r&&r.m(a,l),M(a,t,l),i=!0},p(a,l){a[1]?o?(o.p(a,l),l[0]&2&&J(o,1)):(o=tl(a),o.c(),J(o,1),o.m(e.parentNode,e)):o&&(qe(),oe(o,1,1,()=>{o=null}),Be()),a[5]&&!a[14]?r?(r.p(a,l),l[0]&16416&&J(r,1)):(r=il(a),r.c(),J(r,1),r.m(t.parentNode,t)):r&&(qe(),oe(r,1,1,()=>{r=null}),Be())},i(a){i||(J(o),J(r),i=!0)},o(a){oe(o),oe(r),i=!1},d(a){a&&(m(e),m(t)),o&&o.d(a),r&&r.d(a)}}}function Mu(s,e,t){let i,o,r;Me(s,ji,q=>t(12,i=q)),Me(s,$t,q=>t(13,o=q)),Me(s,To,q=>t(14,r=q));let{showSettings:a=!1}=e,{showPrompt:l=!1}=e,{closeSettings:n=()=>{}}=e,{openSettings:d=()=>{}}=e,{onShowSplash:h=q=>{}}=e,{showBar:u=!0}=e,g,p=0;function v(q){t(18,p=q.target.scrollTop)}let y=0,S=ye.hasGamepadInput?2:tt.useMouse?1:0,D=!1;const C=()=>{navigator.clipboard.writeText("```\n"+di.get()+"\n```"),console.log("Copied log to clipboard - paste & send in discord!")};let A=Ge.totalVisits>10,N=!1,E=!1;const R=()=>{t(10,N=lt.hasSeenItch),t(11,E=lt.hasSeenSteam)};nt(()=>(lt.addListener("any",R),()=>{lt.removeListener("any",R)}));const H=q=>{h(q)},Q=()=>{t(7,y=0)},W=()=>{t(7,y=1)},ae=()=>{t(7,y=2)},ee=()=>{t(7,y=3)},j=()=>{t(7,y=4)},Z=()=>{t(8,S=0)},F=()=>{t(8,S=1)},O=()=>{t(8,S=2)};function P(q){wt[q?"unshift":"push"](()=>{g=q,t(6,g),t(18,p)})}const G=()=>{ye.lockMouse(),Le.lockScroll("settings")},U=()=>{ye.unlockMouse(!1),Le.unlockScroll("settings")},$=()=>{t(0,l=!1),t(7,y=0)},re=()=>{t(10,N=!1)},le=()=>{t(10,N=lt.hasSeenItch)},fe=()=>{lt.set("hasSeenItch",!0)},ue=()=>{lt.set("hasSeenSteam",!0)},ce=q=>{t(9,D=q)},K=()=>{a?n():d()},te=()=>ye.lockMouse(),ne=()=>ye.unlockMouse(!1);return s.$$set=q=>{"showSettings"in q&&t(1,a=q.showSettings),"showPrompt"in q&&t(0,l=q.showPrompt),"closeSettings"in q&&t(2,n=q.closeSettings),"openSettings"in q&&t(3,d=q.openSettings),"onShowSplash"in q&&t(4,h=q.onShowSplash),"showBar"in q&&t(5,u=q.showBar)},s.$$.update=()=>{s.$$.dirty[0]&262208&&g&&t(6,g.scrollTop=p,g),s.$$.dirty[0]&1&&l==!0&&t(7,y=1)},[l,a,n,d,h,u,g,y,S,D,N,E,i,o,r,v,C,A,p,H,Q,W,ae,ee,j,Z,F,O,P,G,U,$,re,le,fe,ue,ce,K,te,ne]}class Au extends Ke{constructor(e){super(),Xe(this,e,Mu,Iu,Ye,{showSettings:1,showPrompt:0,closeSettings:2,openSettings:3,onShowSplash:4,showBar:5},null,[-1,-1])}}function ll(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function nl(s,e,t){const i=s.slice();return i[18]=e[t][0],i[19]=e[t][1],i}function dl(s){let e,t,i=s[18]+"",o,r,a=s[19]+"",l;return{c(){e=_("div"),t=_("div"),o=ie(i),r=_("div"),l=ie(a),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);t=b(d,"DIV",{class:!0});var h=L(t);o=se(h,i),h.forEach(m),r=b(d,"DIV",{class:!0});var u=L(r);l=se(u,a),u.forEach(m),d.forEach(m),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(n,d){M(n,e,d),c(e,t),c(t,o),c(e,r),c(r,l)},p(n,d){d&65536&&i!==(i=n[18]+"")&&be(o,i),d&65536&&a!==(a=n[19]+"")&&be(l,a)},d(n){n&&m(e)}}}function cl(s){let e,t,i=s[18]+"",o,r,a=(s[19].toFixed?s[19].toFixed(2):s[19])+"",l;return{c(){e=_("div"),t=_("div"),o=ie(i),r=_("div"),l=ie(a),this.h()},l(n){e=b(n,"DIV",{class:!0});var d=L(e);t=b(d,"DIV",{class:!0});var h=L(t);o=se(h,i),h.forEach(m),r=b(d,"DIV",{class:!0});var u=L(r);l=se(u,a),u.forEach(m),d.forEach(m),this.h()},h(){f(t,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(e,"class","debug-row svelte-1yramsp")},m(n,d){M(n,e,d),c(e,t),c(t,o),c(e,r),c(r,l)},p(n,d){d&131072&&i!==(i=n[18]+"")&&be(o,i),d&131072&&a!==(a=(n[19].toFixed?n[19].toFixed(2):n[19])+"")&&be(l,a)},d(n){n&&m(e)}}}function Eu(s){let e,t,i,o="hash",r,a,l,n,d,h="pos",u,g,p,v,y,S="tile",D,C,A,N,E,R="cell",H,Q,W,ae,ee="midline",j,Z,F,O="vehicle index",P,G=s[4].i+"",U,$,re,le,fe="head",ue,ce=s[5].i+"",K,te,ne,q,T="tail",x,ve=s[6].i+"",Ae,He,Ee,st="performance",Fe,je,gt,ei="view dist",ft,we,ot,St,pt,_i="detail",Yt,Ut,Pt,bt,Dt,bi="sim speed",dt,ut,at,ct,mt,ht,ti="fps",ii,qt,yi,et,Kt,mi="draw calls",Xt,ge,yt,Pi,Ni,sa="triangles",es,Es,Qs,xi,zi,oa="geometries",ts,Ts,Zs,Ri,aa="queue",Js,Ui,Oi,ra="jobs",is,Ps,$s,Vi,Hi,la="priority jobs",ss,Ns,eo,Fi,na="scene",to,xs,Gi,da="vehicle",io,os=Oe(Object.entries(s[16])),Nt=[];for(let ke=0;ke<os.length;ke+=1)Nt[ke]=dl(nl(s,os,ke));let as=Oe(Object.entries(s[17])),xt=[];for(let ke=0;ke<as.length;ke+=1)xt[ke]=cl(ll(s,as,ke));return{c(){e=_("div"),t=_("div"),i=_("div"),i.textContent=o,r=_("div"),a=ie(s[0]),l=k(),n=_("div"),d=_("div"),d.textContent=h,u=_("div"),g=ie(s[1]),p=k(),v=_("div"),y=_("div"),y.textContent=S,D=_("div"),C=ie(s[2]),A=k(),N=_("div"),E=_("div"),E.textContent=R,H=_("div"),Q=ie(s[3]),W=k(),ae=_("div"),ae.textContent=ee,j=k(),Z=_("div"),F=_("div"),F.textContent=O,P=_("div"),U=ie(G),$=k(),re=_("div"),le=_("div"),le.textContent=fe,ue=_("div"),K=ie(ce),te=k(),ne=_("div"),q=_("div"),q.textContent=T,x=_("div"),Ae=ie(ve),He=k(),Ee=_("div"),Ee.textContent=st,Fe=k(),je=_("div"),gt=_("div"),gt.textContent=ei,ft=_("div"),we=ie(s[7]),ot=k(),St=_("div"),pt=_("div"),pt.textContent=_i,Yt=_("div"),Ut=ie(s[8]),Pt=k(),bt=_("div"),Dt=_("div"),Dt.textContent=bi,dt=_("div"),ut=ie(s[9]),at=ie("x"),ct=k(),mt=_("div"),ht=_("div"),ht.textContent=ti,ii=_("div"),qt=ie(s[10]),yi=k(),et=_("div"),Kt=_("div"),Kt.textContent=mi,Xt=_("div"),ge=ie(s[11]),yt=k(),Pi=_("div"),Ni=_("div"),Ni.textContent=sa,es=_("div"),Es=ie(s[12]),Qs=k(),xi=_("div"),zi=_("div"),zi.textContent=oa,ts=_("div"),Ts=ie(s[13]),Zs=k(),Ri=_("div"),Ri.textContent=aa,Js=k(),Ui=_("div"),Oi=_("div"),Oi.textContent=ra,is=_("div"),Ps=ie(s[14]),$s=k(),Vi=_("div"),Hi=_("div"),Hi.textContent=la,ss=_("div"),Ns=ie(s[15]),eo=k(),Fi=_("div"),Fi.textContent=na,to=k();for(let ke=0;ke<Nt.length;ke+=1)Nt[ke].c();xs=k(),Gi=_("div"),Gi.textContent=da,io=k();for(let ke=0;ke<xt.length;ke+=1)xt[ke].c();this.h()},l(ke){e=b(ke,"DIV",{class:!0});var pe=L(e);t=b(pe,"DIV",{class:!0});var Ne=L(t);i=b(Ne,"DIV",{class:!0,"data-svelte-h":!0}),X(i)!=="svelte-1wk88r1"&&(i.textContent=o),r=b(Ne,"DIV",{class:!0});var wi=L(r);a=se(wi,s[0]),wi.forEach(m),Ne.forEach(m),l=I(pe),n=b(pe,"DIV",{class:!0});var so=L(n);d=b(so,"DIV",{class:!0,"data-svelte-h":!0}),X(d)!=="svelte-1g3ewex"&&(d.textContent=h),u=b(so,"DIV",{class:!0});var ca=L(u);g=se(ca,s[1]),ca.forEach(m),so.forEach(m),p=I(pe),v=b(pe,"DIV",{class:!0});var oo=L(v);y=b(oo,"DIV",{class:!0,"data-svelte-h":!0}),X(y)!=="svelte-1jksrql"&&(y.textContent=S),D=b(oo,"DIV",{class:!0});var ha=L(D);C=se(ha,s[2]),ha.forEach(m),oo.forEach(m),A=I(pe),N=b(pe,"DIV",{class:!0});var ao=L(N);E=b(ao,"DIV",{class:!0,"data-svelte-h":!0}),X(E)!=="svelte-l9fhq9"&&(E.textContent=R),H=b(ao,"DIV",{class:!0});var fa=L(H);Q=se(fa,s[3]),fa.forEach(m),ao.forEach(m),W=I(pe),ae=b(pe,"DIV",{class:!0,"data-svelte-h":!0}),X(ae)!=="svelte-1fe9op8"&&(ae.textContent=ee),j=I(pe),Z=b(pe,"DIV",{class:!0});var ro=L(Z);F=b(ro,"DIV",{class:!0,"data-svelte-h":!0}),X(F)!=="svelte-nhrrjr"&&(F.textContent=O),P=b(ro,"DIV",{class:!0});var ua=L(P);U=se(ua,G),ua.forEach(m),ro.forEach(m),$=I(pe),re=b(pe,"DIV",{class:!0});var lo=L(re);le=b(lo,"DIV",{class:!0,"data-svelte-h":!0}),X(le)!=="svelte-19s95zn"&&(le.textContent=fe),ue=b(lo,"DIV",{class:!0});var va=L(ue);K=se(va,ce),va.forEach(m),lo.forEach(m),te=I(pe),ne=b(pe,"DIV",{class:!0});var no=L(ne);q=b(no,"DIV",{class:!0,"data-svelte-h":!0}),X(q)!=="svelte-145fhfv"&&(q.textContent=T),x=b(no,"DIV",{class:!0});var ma=L(x);Ae=se(ma,ve),ma.forEach(m),no.forEach(m),He=I(pe),Ee=b(pe,"DIV",{class:!0,"data-svelte-h":!0}),X(Ee)!=="svelte-m5yv1e"&&(Ee.textContent=st),Fe=I(pe),je=b(pe,"DIV",{class:!0});var co=L(je);gt=b(co,"DIV",{class:!0,"data-svelte-h":!0}),X(gt)!=="svelte-pok5e0"&&(gt.textContent=ei),ft=b(co,"DIV",{class:!0});var ga=L(ft);we=se(ga,s[7]),ga.forEach(m),co.forEach(m),ot=I(pe),St=b(pe,"DIV",{class:!0});var ho=L(St);pt=b(ho,"DIV",{class:!0,"data-svelte-h":!0}),X(pt)!=="svelte-1e1xn7y"&&(pt.textContent=_i),Yt=b(ho,"DIV",{class:!0});var pa=L(Yt);Ut=se(pa,s[8]),pa.forEach(m),ho.forEach(m),Pt=I(pe),bt=b(pe,"DIV",{class:!0});var fo=L(bt);Dt=b(fo,"DIV",{class:!0,"data-svelte-h":!0}),X(Dt)!=="svelte-zjyrxb"&&(Dt.textContent=bi),dt=b(fo,"DIV",{class:!0});var uo=L(dt);ut=se(uo,s[9]),at=se(uo,"x"),uo.forEach(m),fo.forEach(m),ct=I(pe),mt=b(pe,"DIV",{class:!0});var vo=L(mt);ht=b(vo,"DIV",{class:!0,"data-svelte-h":!0}),X(ht)!=="svelte-1r6mdog"&&(ht.textContent=ti),ii=b(vo,"DIV",{class:!0});var _a=L(ii);qt=se(_a,s[10]),_a.forEach(m),vo.forEach(m),yi=I(pe),et=b(pe,"DIV",{class:!0});var mo=L(et);Kt=b(mo,"DIV",{class:!0,"data-svelte-h":!0}),X(Kt)!=="svelte-1a9hcos"&&(Kt.textContent=mi),Xt=b(mo,"DIV",{class:!0});var ba=L(Xt);ge=se(ba,s[11]),ba.forEach(m),mo.forEach(m),yt=I(pe),Pi=b(pe,"DIV",{class:!0});var go=L(Pi);Ni=b(go,"DIV",{class:!0,"data-svelte-h":!0}),X(Ni)!=="svelte-1l1j0g6"&&(Ni.textContent=sa),es=b(go,"DIV",{class:!0});var ya=L(es);Es=se(ya,s[12]),ya.forEach(m),go.forEach(m),Qs=I(pe),xi=b(pe,"DIV",{class:!0});var po=L(xi);zi=b(po,"DIV",{class:!0,"data-svelte-h":!0}),X(zi)!=="svelte-13w33n5"&&(zi.textContent=oa),ts=b(po,"DIV",{class:!0});var wa=L(ts);Ts=se(wa,s[13]),wa.forEach(m),po.forEach(m),Zs=I(pe),Ri=b(pe,"DIV",{class:!0,"data-svelte-h":!0}),X(Ri)!=="svelte-1gkc7zn"&&(Ri.textContent=aa),Js=I(pe),Ui=b(pe,"DIV",{class:!0});var _o=L(Ui);Oi=b(_o,"DIV",{class:!0,"data-svelte-h":!0}),X(Oi)!=="svelte-veharl"&&(Oi.textContent=ra),is=b(_o,"DIV",{class:!0});var Sa=L(is);Ps=se(Sa,s[14]),Sa.forEach(m),_o.forEach(m),$s=I(pe),Vi=b(pe,"DIV",{class:!0});var bo=L(Vi);Hi=b(bo,"DIV",{class:!0,"data-svelte-h":!0}),X(Hi)!=="svelte-1fnad0n"&&(Hi.textContent=la),ss=b(bo,"DIV",{class:!0});var Da=L(ss);Ns=se(Da,s[15]),Da.forEach(m),bo.forEach(m),eo=I(pe),Fi=b(pe,"DIV",{class:!0,"data-svelte-h":!0}),X(Fi)!=="svelte-7gmbxc"&&(Fi.textContent=na),to=I(pe);for(let qi=0;qi<Nt.length;qi+=1)Nt[qi].l(pe);xs=I(pe),Gi=b(pe,"DIV",{class:!0,"data-svelte-h":!0}),X(Gi)!=="svelte-zzbumo"&&(Gi.textContent=da),io=I(pe);for(let qi=0;qi<xt.length;qi+=1)xt[qi].l(pe);pe.forEach(m),this.h()},h(){f(i,"class","debug-label svelte-1yramsp"),f(r,"class","debug-val svelte-1yramsp"),f(t,"class","debug-row svelte-1yramsp"),f(d,"class","debug-label svelte-1yramsp"),f(u,"class","debug-val svelte-1yramsp"),f(n,"class","debug-row svelte-1yramsp"),f(y,"class","debug-label svelte-1yramsp"),f(D,"class","debug-val svelte-1yramsp"),f(v,"class","debug-row svelte-1yramsp"),f(E,"class","debug-label svelte-1yramsp"),f(H,"class","debug-val svelte-1yramsp"),f(N,"class","debug-row svelte-1yramsp"),f(ae,"class","debug-section svelte-1yramsp"),f(F,"class","debug-label svelte-1yramsp"),f(P,"class","debug-val svelte-1yramsp"),f(Z,"class","debug-row svelte-1yramsp"),f(le,"class","debug-label svelte-1yramsp"),f(ue,"class","debug-val svelte-1yramsp"),f(re,"class","debug-row svelte-1yramsp"),f(q,"class","debug-label svelte-1yramsp"),f(x,"class","debug-val svelte-1yramsp"),f(ne,"class","debug-row svelte-1yramsp"),f(Ee,"class","debug-section svelte-1yramsp"),f(gt,"class","debug-label svelte-1yramsp"),f(ft,"class","debug-val svelte-1yramsp"),f(je,"class","debug-row svelte-1yramsp"),f(pt,"class","debug-label svelte-1yramsp"),f(Yt,"class","debug-val svelte-1yramsp"),f(St,"class","debug-row svelte-1yramsp"),f(Dt,"class","debug-label svelte-1yramsp"),f(dt,"class","debug-val svelte-1yramsp"),f(bt,"class","debug-row svelte-1yramsp"),f(ht,"class","debug-label svelte-1yramsp"),f(ii,"class","debug-val svelte-1yramsp"),f(mt,"class","debug-row svelte-1yramsp"),f(Kt,"class","debug-label svelte-1yramsp"),f(Xt,"class","debug-val svelte-1yramsp"),f(et,"class","debug-row svelte-1yramsp"),f(Ni,"class","debug-label svelte-1yramsp"),f(es,"class","debug-val svelte-1yramsp"),f(Pi,"class","debug-row svelte-1yramsp"),f(zi,"class","debug-label svelte-1yramsp"),f(ts,"class","debug-val svelte-1yramsp"),f(xi,"class","debug-row svelte-1yramsp"),f(Ri,"class","debug-section svelte-1yramsp"),f(Oi,"class","debug-label svelte-1yramsp"),f(is,"class","debug-val svelte-1yramsp"),f(Ui,"class","debug-row svelte-1yramsp"),f(Hi,"class","debug-label svelte-1yramsp"),f(ss,"class","debug-val svelte-1yramsp"),f(Vi,"class","debug-row svelte-1yramsp"),f(Fi,"class","debug-section svelte-1yramsp"),f(Gi,"class","debug-section svelte-1yramsp"),f(e,"class","debug-cont svelte-1yramsp")},m(ke,pe){M(ke,e,pe),c(e,t),c(t,i),c(t,r),c(r,a),c(e,l),c(e,n),c(n,d),c(n,u),c(u,g),c(e,p),c(e,v),c(v,y),c(v,D),c(D,C),c(e,A),c(e,N),c(N,E),c(N,H),c(H,Q),c(e,W),c(e,ae),c(e,j),c(e,Z),c(Z,F),c(Z,P),c(P,U),c(e,$),c(e,re),c(re,le),c(re,ue),c(ue,K),c(e,te),c(e,ne),c(ne,q),c(ne,x),c(x,Ae),c(e,He),c(e,Ee),c(e,Fe),c(e,je),c(je,gt),c(je,ft),c(ft,we),c(e,ot),c(e,St),c(St,pt),c(St,Yt),c(Yt,Ut),c(e,Pt),c(e,bt),c(bt,Dt),c(bt,dt),c(dt,ut),c(dt,at),c(e,ct),c(e,mt),c(mt,ht),c(mt,ii),c(ii,qt),c(e,yi),c(e,et),c(et,Kt),c(et,Xt),c(Xt,ge),c(e,yt),c(e,Pi),c(Pi,Ni),c(Pi,es),c(es,Es),c(e,Qs),c(e,xi),c(xi,zi),c(xi,ts),c(ts,Ts),c(e,Zs),c(e,Ri),c(e,Js),c(e,Ui),c(Ui,Oi),c(Ui,is),c(is,Ps),c(e,$s),c(e,Vi),c(Vi,Hi),c(Vi,ss),c(ss,Ns),c(e,eo),c(e,Fi),c(e,to);for(let Ne=0;Ne<Nt.length;Ne+=1)Nt[Ne]&&Nt[Ne].m(e,null);c(e,xs),c(e,Gi),c(e,io);for(let Ne=0;Ne<xt.length;Ne+=1)xt[Ne]&&xt[Ne].m(e,null)},p(ke,[pe]){if(pe&1&&be(a,ke[0]),pe&2&&be(g,ke[1]),pe&4&&be(C,ke[2]),pe&8&&be(Q,ke[3]),pe&16&&G!==(G=ke[4].i+"")&&be(U,G),pe&32&&ce!==(ce=ke[5].i+"")&&be(K,ce),pe&64&&ve!==(ve=ke[6].i+"")&&be(Ae,ve),pe&128&&be(we,ke[7]),pe&256&&be(Ut,ke[8]),pe&512&&be(ut,ke[9]),pe&1024&&be(qt,ke[10]),pe&2048&&be(ge,ke[11]),pe&4096&&be(Es,ke[12]),pe&8192&&be(Ts,ke[13]),pe&16384&&be(Ps,ke[14]),pe&32768&&be(Ns,ke[15]),pe&65536){os=Oe(Object.entries(ke[16]));let Ne;for(Ne=0;Ne<os.length;Ne+=1){const wi=nl(ke,os,Ne);Nt[Ne]?Nt[Ne].p(wi,pe):(Nt[Ne]=dl(wi),Nt[Ne].c(),Nt[Ne].m(e,xs))}for(;Ne<Nt.length;Ne+=1)Nt[Ne].d(1);Nt.length=os.length}if(pe&131072){as=Oe(Object.entries(ke[17]));let Ne;for(Ne=0;Ne<as.length;Ne+=1){const wi=ll(ke,as,Ne);xt[Ne]?xt[Ne].p(wi,pe):(xt[Ne]=cl(wi),xt[Ne].c(),xt[Ne].m(e,null))}for(;Ne<xt.length;Ne+=1)xt[Ne].d(1);xt.length=as.length}},i:_e,o:_e,d(ke){ke&&m(e),_t(Nt,ke),_t(xt,ke)}}}function Tu(s,e,t){let i,o,r,a,l,n,d,h,u,g,p,v,y,S,D,C,A,N;return Me(s,$l,E=>t(0,i=E)),Me(s,Ql,E=>t(1,o=E)),Me(s,Zl,E=>t(2,r=E)),Me(s,Jl,E=>t(3,a=E)),Me(s,Yo,E=>t(4,l=E)),Me(s,Xl,E=>t(5,n=E)),Me(s,Kl,E=>t(6,d=E)),Me(s,en,E=>t(7,h=E)),Me(s,tn,E=>t(8,u=E)),Me(s,Zn,E=>t(9,g=E)),Me(s,jo,E=>t(10,p=E)),Me(s,Wl,E=>t(11,v=E)),Me(s,jl,E=>t(12,y=E)),Me(s,Yl,E=>t(13,S=E)),Me(s,Ko,E=>t(14,D=E)),Me(s,Mo,E=>t(15,C=E)),Me(s,Jn,E=>t(16,A=E)),Me(s,$n,E=>t(17,N=E)),[i,o,r,a,l,n,d,h,u,g,p,v,y,S,D,C,A,N]}class Pu extends Ke{constructor(e){super(),Xe(this,e,Tu,Eu,Ye,{})}}function Nu(s){let e,t,i,o,r;return{c(){e=_("div"),t=zs("svg"),i=zs("g"),o=zs("polyline"),r=zs("circle"),this.h()},l(a){e=b(a,"DIV",{id:!0,style:!0,class:!0});var l=L(e);t=Rs(l,"svg",{viewBox:!0,width:!0,height:!0});var n=L(t);i=Rs(n,"g",{transform:!0});var d=L(i);o=Rs(d,"polyline",{style:!0,points:!0,transform:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,fill:!0}),L(o).forEach(m),r=Rs(d,"circle",{fill:!0,r:!0}),L(r).forEach(m),d.forEach(m),n.forEach(m),l.forEach(m),this.h()},h(){de(o,"filter","drop-shadow( 0px 0px 6px var(--sr-white) )"),f(o,"points",""),f(o,"transform","translate(0 0)"),f(o,"stroke","var(--sr-white)"),f(o,"stroke-width",10),f(o,"stroke-linecap","round"),f(o,"fill","none"),f(r,"fill","var(--sr-primary)"),f(r,"r","2"),f(i,"transform","translate(80 96) scale(-0.5 -0.5)"),f(t,"viewBox","0 0 160 160"),f(t,"width","100%"),f(t,"height","100%"),f(e,"id","upcoming-container"),de(e,"opacity",s[1]?"1":"0"),f(e,"class","svelte-1wl5x4o"),z(e,"upcoming-top",s[0]==1),z(e,"upcoming-bottom",s[0]==0)},m(a,l){M(a,e,l),c(e,t),c(t,i),c(i,o),s[5](o),c(i,r),s[6](r),s[7](t)},p(a,[l]){l&2&&de(e,"opacity",a[1]?"1":"0"),l&1&&z(e,"upcoming-top",a[0]==1),l&1&&z(e,"upcoming-bottom",a[0]==0)},i:_e,o:_e,d(a){a&&m(e),s[5](null),s[6](null),s[7](null)}}}const ko=16,rs=16;function xu(s,e,t){let{position:i=1}=e,o=!0,r,a,l,n;const d=1/rs;class h{constructor(D,C,A,N){B(this,"svg");B(this,"lineDOM");B(this,"underlineDOM");B(this,"points");B(this,"origin",{x:0,z:0});B(this,"seenIndex",0);B(this,"loadedNode",null);B(this,"baseA");B(this,"subNode",0);B(this,"angles",[]);B(this,"pos",{x:0,y:0});B(this,"ticking",!1);B(this,"onLoadProgressBound",this.onLoadProgress.bind(this));B(this,"lerp");B(this,"i");B(this,"l");B(this,"l1");B(this,"p");B(this,"pA");B(this,"tA");B(this,"transform");B(this,"progressCounter",0);B(this,"tickTimer",0);B(this,"onTickBound",this.tick.bind(this));this.svg=D,this.underlineDOM=C,this.lineDOM=A,this.points=this.lineDOM.points,this.circleDOM=N,this.loadedNode=Ie.vehicleNode,this.seenIndex=Ie.vehicleNode.i,this.baseA=Ie.vehicleNode.a,this.angles.push(this.baseA),this.pA=this.baseA,this.pos.x=this.loadedNode.p.x,this.pos.y=this.loadedNode.p.z,vi.addListener(this.onLoadProgressBound),this.onLoadProgress(vi.value)}onLoadProgress(D){D<1&&this.ticking?(Qe.removeSlowListener(this.onTickBound),this.ticking=!1):this.ticking||(Qe.addSlowListener(this.onTickBound),this.ticking=!0)}makePoint(D,C){let A=this.svg.createSVGPoint();return A.x=D,A.y=C,A}destroy(){Qe.removeSlowListener(this.onTickBound),vi.removeListener(this.onLoadProgressBound)}tick(){if(this.lerp=Math.floor(Cd(V.position.x,V.position.z,Ie.vehicleNode)*rs),!(this.loadedNode.i==Ie.vehicleNode.i+ko&&this.lerp<=this.subNode)){for(;this.loadedNode.i<Ie.vehicleNode.i+ko;){for(this.i=this.subNode;this.i<rs;this.i++)this.l=this.i/rs,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);this.loadedNode=this.loadedNode.next,this.progressCounter++,this.progressCounter>100&&Math.abs(this.loadedNode.a-this.baseA)<.1&&(this.baseA=this.loadedNode.a,this.progressCounter=0),this.subNode=0}for(this.i=this.subNode;this.i<this.lerp;this.i++)this.l=this.i/rs,this.l1=1-this.l,this.p=this.makePoint(this.loadedNode.p.x*this.l1+this.loadedNode.next.p.x*this.l,this.loadedNode.p.z*this.l1+this.loadedNode.next.p.z*this.l),this.points.appendItem(this.p),this.baseA-=this.loadedNode.next.da*d,this.angles.push(this.baseA);for(this.subNode=this.lerp;this.points.length>ko*rs;)this.points.removeItem(0),this.angles.shift(),this.pos=this.points.getItem(0)}this.pA=this.pA*.95+this.angles[0]*.05,this.transform="rotate("+(90-this.pA*180/Math.PI)+")",this.transform+=" translate("+this.pos.x*-1+" "+this.pos.y*-1+")",this.lineDOM.setAttribute("transform",this.transform),this.circleDOM.setAttribute("cx",this.pos.x),this.circleDOM.setAttribute("cy",this.pos.y),this.circleDOM.setAttribute("transform",this.transform)}}function u(){t(1,o=he.showUpcomingRoad==ka.ALWAYS||he.showUpcomingRoad==ka.MANUAL&&!Vt.value)}let g=null;nt(()=>(g||(g=new h(r,a,l,n)),he.addListener("showUpcomingRoad",u),Vt.addListener(u),()=>{g&&g.destroy(),he.removeListener("showUpcomingRoad",u),Vt.addListener(u)}));function p(S){wt[S?"unshift":"push"](()=>{l=S,t(3,l)})}function v(S){wt[S?"unshift":"push"](()=>{n=S,t(4,n)})}function y(S){wt[S?"unshift":"push"](()=>{r=S,t(2,r)})}return s.$$set=S=>{"position"in S&&t(0,i=S.position)},[i,o,r,l,n,p,v,y]}class zu extends Ke{constructor(e){super(),Xe(this,e,xu,Nu,Ye,{position:0})}}function hl(s){let e,t,i,o,r,a=s[1]==!1&&fl(s),l=s[0]==Pe.UTurn&&gl(),n=s[0]==Pe.Onward&&pl();return{c(){e=_("div"),a&&a.c(),t=k(),l&&l.c(),i=k(),n&&n.c(),this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);a&&a.l(h),t=I(h),l&&l.l(h),i=I(h),n&&n.l(h),h.forEach(m),this.h()},h(){f(e,"class","prompt-main svelte-1bwut3z")},m(d,h){M(d,e,h),a&&a.m(e,null),c(e,t),l&&l.m(e,null),c(e,i),n&&n.m(e,null),r=!0},p(d,h){d[1]==!1?a?a.p(d,h):(a=fl(d),a.c(),a.m(e,t)):a&&(a.d(1),a=null),d[0]==Pe.UTurn?l||(l=gl(),l.c(),l.m(e,i)):l&&(l.d(1),l=null),d[0]==Pe.Onward?n||(n=pl(),n.c(),n.m(e,null)):n&&(n.d(1),n=null)},i(d){r||(d&&pi(()=>{r&&(o||(o=Jt(e,Tt,{duration:500},!0)),o.run(1))}),r=!0)},o(d){d&&(o||(o=Jt(e,Tt,{duration:500},!1)),o.run(0)),r=!1},d(d){d&&m(e),a&&a.d(),l&&l.d(),n&&n.d(),d&&o&&o.end()}}}function fl(s){let e,t,i,o=s[0]==Pe.Intro&&ul(s),r=s[0]==Pe.Reset&&vl(),a=s[0]==Pe.Boost&&ml();return{c(){o&&o.c(),e=k(),r&&r.c(),t=k(),a&&a.c(),i=De()},l(l){o&&o.l(l),e=I(l),r&&r.l(l),t=I(l),a&&a.l(l),i=De()},m(l,n){o&&o.m(l,n),M(l,e,n),r&&r.m(l,n),M(l,t,n),a&&a.m(l,n),M(l,i,n)},p(l,n){l[0]==Pe.Intro?o||(o=ul(l),o.c(),o.m(e.parentNode,e)):o&&(o.d(1),o=null),l[0]==Pe.Reset?r||(r=vl(),r.c(),r.m(t.parentNode,t)):r&&(r.d(1),r=null),l[0]==Pe.Boost?a||(a=ml(),a.c(),a.m(i.parentNode,i)):a&&(a.d(1),a=null)},d(l){l&&(m(e),m(t),m(i)),o&&o.d(l),r&&r.d(l),a&&a.d(l)}}}function ul(s){let e,t,i='<div class="prompt-intro-key-group svelte-1bwut3z" style="margin-top: -5.5rem; margin-bottom: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">W</div></div> <div class="prompt-intro-key-group svelte-1bwut3z" style="gap: 0.2rem"><div class="prompt-indicator prompt-key svelte-1bwut3z">A</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">S</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">D</div></div> <div class="prompt-label svelte-1bwut3z">Drive</div>',o,r,a,l='<div class="prompt-intro-key-group svelte-1bwut3z"><div class="prompt-indicator prompt-key svelte-1bwut3z">Q</div> <div class="prompt-indicator prompt-key svelte-1bwut3z">E</div></div> <div class="prompt-label svelte-1bwut3z">Change scene</div>';function n(u,g){return Ru}let h=n()(s);return{c(){e=_("div"),t=_("div"),t.innerHTML=i,o=k(),h.c(),r=k(),a=_("div"),a.innerHTML=l,this.h()},l(u){e=b(u,"DIV",{class:!0});var g=L(e);t=b(g,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-1bhx1mg"&&(t.innerHTML=i),o=I(g),h.l(g),r=I(g),a=b(g,"DIV",{class:!0,"data-svelte-h":!0}),X(a)!=="svelte-ipq03a"&&(a.innerHTML=l),g.forEach(m),this.h()},h(){f(t,"class","prompt-intro-group svelte-1bwut3z"),f(a,"class","prompt-intro-group svelte-1bwut3z"),f(e,"class","prompt-intro svelte-1bwut3z")},m(u,g){M(u,e,g),c(e,t),c(e,o),h.m(e,null),c(e,r),c(e,a)},d(u){u&&m(e),h.d()}}}function Ru(s){let e,t='<div class="prompt-indicator prompt-key svelte-1bwut3z">F</div> <div class="prompt-label svelte-1bwut3z">Autodrive</div>';return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-14wluom"&&(e.innerHTML=t),this.h()},h(){f(e,"class","prompt-intro-group svelte-1bwut3z")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function vl(s){let e,t="R",i,o,r="Return to the road";return{c(){e=_("div"),e.textContent=t,i=k(),o=_("div"),o.textContent=r,this.h()},l(a){e=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-10ltmgr"&&(e.textContent=t),i=I(a),o=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-191j6e8"&&(o.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),f(o,"class","prompt-label svelte-1bwut3z")},m(a,l){M(a,e,l),M(a,i,l),M(a,o,l)},d(a){a&&(m(e),m(i),m(o))}}}function ml(s){let e,t="Shift",i,o,r="Hold to boost";return{c(){e=_("div"),e.textContent=t,i=k(),o=_("div"),o.textContent=r,this.h()},l(a){e=b(a,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(e)!=="svelte-1io7xvc"&&(e.textContent=t),i=I(a),o=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-x75hd1"&&(o.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-key svelte-1bwut3z"),de(e,"max-width","100%"),f(o,"class","prompt-label svelte-1bwut3z")},m(a,l){M(a,e,l),M(a,i,l),M(a,o,l)},d(a){a&&(m(e),m(i),m(o))}}}function gl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="/img/ico_uturn.svg"/>',i,o,r="Turn back";return{c(){e=_("div"),e.innerHTML=t,i=k(),o=_("div"),o.textContent=r,this.h()},l(a){e=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1d3i2xq"&&(e.innerHTML=t),i=I(a),o=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-138exdi"&&(o.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(o,"class","prompt-label svelte-1bwut3z")},m(a,l){M(a,e,l),M(a,i,l),M(a,o,l)},d(a){a&&(m(e),m(i),m(o))}}}function pl(s){let e,t='<img class="prompt-icon-img svelte-1bwut3z" alt="" src="/img/ico_onwards.svg"/>',i,o,r="Ever onward";return{c(){e=_("div"),e.innerHTML=t,i=k(),o=_("div"),o.textContent=r,this.h()},l(a){e=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1jx2teq"&&(e.innerHTML=t),i=I(a),o=b(a,"DIV",{class:!0,"data-svelte-h":!0}),X(o)!=="svelte-miq92b"&&(o.textContent=r),this.h()},h(){f(e,"class","prompt-indicator prompt-icon svelte-1bwut3z"),f(o,"class","prompt-label svelte-1bwut3z")},m(a,l){M(a,e,l),M(a,i,l),M(a,o,l)},d(a){a&&(m(e),m(i),m(o))}}}function Uu(s){let e,t=s[0]>Pe.None&&hl(s);return{c(){t&&t.c(),e=De()},l(i){t&&t.l(i),e=De()},m(i,o){t&&t.m(i,o),M(i,e,o)},p(i,[o]){i[0]>Pe.None?t?(t.p(i,o),o&1&&J(t,1)):(t=hl(i),t.c(),J(t,1),t.m(e.parentNode,e)):t&&(qe(),oe(t,1,1,()=>{t=null}),Be())},i(i){J(t)},o(i){oe(t)},d(i){i&&m(e),t&&t.d(i)}}}function Ou(s,e,t){let i;Me(s,$t,r=>t(1,i=r));let o=Pe.None;return nt(()=>{function r(a){t(0,o=a)}return Ze.addListener(r),()=>{Ze.removeListener(r)}}),[o,i]}class Vu extends Ke{constructor(e){super(),Xe(this,e,Ou,Uu,Ye,{})}}function Hu(s){let e,t=`<br class="svelte-nq8k2y"/>
                        The live event has now ended and leaderboards are disabled.<br class="svelte-nq8k2y"/><br class="svelte-nq8k2y"/>
                        Join the Discord server to be notified of the next one!`;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1r85705"&&(e.innerHTML=t),this.h()},h(){f(e,"class","splash-minititle svelte-nq8k2y")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function _l(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(o){e=b(o,"DIV",{id:!0,class:!0}),L(e).forEach(m),t=I(o),i=b(o,"DIV",{id:!0,class:!0}),L(i).forEach(m),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-nq8k2y"),f(i,"id","splash-bg"),f(i,"class","svelte-nq8k2y")},m(o,r){M(o,e,r),M(o,t,r),M(o,i,r)},d(o){o&&(m(e),m(t),m(i))}}}function Fu(s){let e,t,i,o,r,a,l,n,d,h,u="Driftmas 2025",g,p,v,y=s[6]?"continue":"begin",S,D,C,A,N,E,R,H,Q,W,ae="CC BY-NC-ND 4.0 International License",ee,j,Z='from <a class="splash-smallprint-link svelte-nq8k2y" href="https://topograph.io" target="_blank" rel="noopener noreferrer">topograph.io</a> © 2025',F,O,P=`<a target="_blank" rel="noopener noreferrer" href="https://discord.gg/TNf9bBrZmR" alt="" class="splash-main-button svelte-nq8k2y"><img src="/img/icon_discord_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Join the Discord</a> <a href="#about" class="splash-main-button svelte-nq8k2y" style="padding-top: 2rem;"><span style="font-size: 1.5rem" class="svelte-nq8k2y">Rules &amp; Prizes</span> <br class="svelte-nq8k2y"/> <span style="font-size: 2rem" class="svelte-nq8k2y">▾</span></a> <a target="_blank" rel="noopener noreferrer" href="https://store.steampowered.com/app/3431300/Slow_Roads/" alt="" class="splash-main-button svelte-nq8k2y"><img src="/img/icon_steam_white.svg" alt="" class="splash-main-button-icon svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                    Wishlist on Steam</a>`,G,U,$=`<div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black);"><div class="splash-body-wrapper svelte-nq8k2y" style="margin: 5rem 0"><div class="splash-blurb-corner-tl svelte-nq8k2y"></div> <div class="splash-blurb-corner-tr svelte-nq8k2y"></div> <div class="splash-blurb svelte-nq8k2y"><strong class="svelte-nq8k2y">Driftmas</strong> is the annual Slow Roads winter rally event. Compete to set the fastest time on the extra-slippery 5km track for a chance to win prizes and immortalisation in the game!</div> <div class="splash-blurb-corner-bl svelte-nq8k2y"></div> <div class="splash-blurb-corner-br svelte-nq8k2y"></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">The event is now over!</div> <div class="splash-body-text svelte-nq8k2y">Congratulations to the winners! This year&#39;s event was by far the biggest, with <strong class="svelte-nq8k2y">over 3,800</strong> taking part, completing <strong class="svelte-nq8k2y">over 8,500</strong> runs, and making <strong class="svelte-nq8k2y">over 75,000</strong> attempts. Thanks to all for taking part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        The server will remain active for the rest of January, at which point this page will be retired to an offline version.
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        More community events are planned for the future - make sure you join the Discord server to be notified and take part!
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                        You can try the previous events here:
                        <br class="svelte-nq8k2y"/> <br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas24.slowroads.io">Driftmas 2024</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas23.slowroads.io">Driftmas 2023</a><br class="svelte-nq8k2y"/>
                         - <a class="splash-body-link svelte-nq8k2y" href="https://driftmas22.slowroads.io">Driftmas 2022</a><br class="svelte-nq8k2y"/></div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black)"><div class="splash-body-wrapper svelte-nq8k2y" style="text-align: center; font-size: 1.1rem;"><div class="splash-body-header svelte-nq8k2y">Champions</div> <div class="splash-two-cols svelte-nq8k2y"><div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">GAMEPAD</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">NIIOH</span><br class="svelte-nq8k2y"/>03:23:946</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">meehdrescherstudios</span><br class="svelte-nq8k2y"/>03:25:640</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">mattsg</span><br class="svelte-nq8k2y"/>03:27:633</span></div></div> <div class="splash-col svelte-nq8k2y"><div class="splash-body-text lb-header svelte-nq8k2y">KEYBOARD + MOUSE</div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #f5d442">- 1st Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">drift__</span><br class="svelte-nq8k2y"/>03:25:274</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #cdd1d4">- 2nd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">AccountableMenace</span><br class="svelte-nq8k2y"/>03:27:321</span></div> <div class="splash-body-text svelte-nq8k2y"><div class="splash-prize svelte-nq8k2y" style="color: #e37c2d">- 3rd Place -</div> <span class="lb-time svelte-nq8k2y"><span class="lb-name svelte-nq8k2y">Ena</span><br class="svelte-nq8k2y"/>03:28:909</span></div></div></div> <br class="svelte-nq8k2y"/> <div class="splash-body-text svelte-nq8k2y" style="font-style: italic; font-size: 0.9rem;">Champions receive Discord Nitro and the top 20 receive keys for the Steam release of Slow Roads!</div></div></div> <div class="splash-body-section svelte-nq8k2y" style="background: var(--sr-black-50)"><div class="splash-body-wrapper svelte-nq8k2y"><div class="splash-body-header svelte-nq8k2y">Tips &amp; Tricks</div> <div class="splash-body-bullets svelte-nq8k2y"><div class="splash-body-bullet svelte-nq8k2y">Deep snow will drag your wheels - try to stay central in the road and avoid berms</div> <div class="splash-body-bullet svelte-nq8k2y">Try to drive slowly and steadily to minimise crashes</div> <div class="splash-body-bullet svelte-nq8k2y">Avoid braking while turning - brake early and accelerate through the corner</div> <div class="splash-body-bullet svelte-nq8k2y">Tap the handbrake to kick the rear out into a turn</div> <div class="splash-body-bullet svelte-nq8k2y">Combine the handbrake with regular braking to slow more quickly</div> <div class="splash-body-bullet svelte-nq8k2y">Braking early and steering around a corner is usually faster than skidding</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget you can tweak control settings to your liking</div> <div class="splash-body-bullet svelte-nq8k2y">Don&#39;t forget there is a boost button</div> <div class="splash-body-bullet svelte-nq8k2y">If you make a mistake, complete the run anyway; the best practice is through repetition of the whole route</div> <div class="splash-body-bullet svelte-nq8k2y">If you keep crashing, focus on completing entire runs slowly and carefully before gradually increasing speed</div> <div class="splash-body-bullet svelte-nq8k2y">Different camera angles or settings may feel easier to control - try a few alternatives</div> <div class="splash-body-bullet svelte-nq8k2y">Different weathers do not have different physics conditions but can affect visibility - see which you prefer (use Q and E to switch)</div> <div class="splash-body-bullet svelte-nq8k2y">Bored of the normal route? Add #samtfird to the end of the URL and refresh the page for an inverted route. You can also try #nosnow or #allsnow.</div></div></div></div>`,re,le,fe,ue,ce=Hu(),K=!s[6]&&_l();return{c(){e=_("div"),t=_("div"),i=_("div"),o=_("canvas"),r=k(),a=_("div"),l=_("img"),d=k(),h=_("div"),h.textContent=u,g=k(),p=k(),v=_("div"),S=ie(y),D=k(),ce&&ce.c(),C=k(),A=_("div"),N=_("span"),E=ie(jt),R=k(),H=_("br"),Q=ie(`\r
                This work is licensed under a `),W=_("a"),W.textContent=ae,ee=k(),j=_("div"),j.innerHTML=Z,F=k(),O=_("div"),O.innerHTML=P,G=k(),U=_("div"),U.innerHTML=$,re=k(),K&&K.c(),this.h()},l(te){e=b(te,"DIV",{id:!0,class:!0});var ne=L(e);t=b(ne,"DIV",{id:!0,class:!0});var q=L(t);i=b(q,"DIV",{id:!0,class:!0});var T=L(i);o=b(T,"CANVAS",{id:!0,class:!0}),L(o).forEach(m),r=I(T),a=b(T,"DIV",{id:!0,class:!0});var x=L(a);l=b(x,"IMG",{class:!0,src:!0,alt:!0}),d=I(x),h=b(x,"DIV",{class:!0,"data-svelte-h":!0}),X(h)!=="svelte-fudtz6"&&(h.textContent=u),g=I(x),p=I(x),v=b(x,"DIV",{id:!0,class:!0});var ve=L(v);S=se(ve,y),ve.forEach(m),D=I(x),ce&&ce.l(x),x.forEach(m),C=I(T),A=b(T,"DIV",{class:!0});var Ae=L(A);N=b(Ae,"SPAN",{class:!0});var He=L(N);E=se(He,jt),He.forEach(m),R=I(Ae),H=b(Ae,"BR",{class:!0}),Q=se(Ae,`\r
                This work is licensed under a `),W=b(Ae,"A",{rel:!0,class:!0,href:!0,target:!0,"data-svelte-h":!0}),X(W)!=="svelte-u8p6bq"&&(W.textContent=ae),Ae.forEach(m),ee=I(T),j=b(T,"DIV",{class:!0,"data-svelte-h":!0}),X(j)!=="svelte-1078k7q"&&(j.innerHTML=Z),F=I(T),O=b(T,"DIV",{class:!0,"data-svelte-h":!0}),X(O)!=="svelte-k9wub"&&(O.innerHTML=P),T.forEach(m),G=I(q),U=b(q,"DIV",{id:!0,class:!0,"data-svelte-h":!0}),X(U)!=="svelte-1cn4vpt"&&(U.innerHTML=$),re=I(q),K&&K.l(q),q.forEach(m),ne.forEach(m),this.h()},h(){f(o,"id","splash-canvas"),f(o,"class","svelte-nq8k2y"),f(l,"class","splash-logo svelte-nq8k2y"),Rt(l.src,n="/img/logo-stacked-white.svg")||f(l,"src",n),f(l,"alt",""),f(h,"class","splash-subtitle svelte-nq8k2y"),f(v,"id","splash-begin"),f(v,"class","svelte-nq8k2y"),z(v,"dm-disabled",!s[4]),f(a,"id","splash-title"),f(a,"class","svelte-nq8k2y"),f(N,"class","splash-smallprint-link svelte-nq8k2y"),f(H,"class","svelte-nq8k2y"),f(W,"rel","license noopener noreferrer"),f(W,"class","splash-smallprint-link svelte-nq8k2y"),f(W,"href","http://creativecommons.org/licenses/by-nc-nd/4.0/"),f(W,"target","_blank"),f(A,"class","splash-smallprint splash-lr svelte-nq8k2y"),f(j,"class","splash-smallprint splash-ll svelte-nq8k2y"),f(O,"class","splash-main-buttons svelte-nq8k2y"),f(i,"id","splash-main"),f(i,"class","svelte-nq8k2y"),f(U,"id","about"),f(U,"class","svelte-nq8k2y"),f(t,"id",le=s[5]?"splash-dynamic":"splash-fixed"),f(t,"class","svelte-nq8k2y"),f(e,"id","splash"),f(e,"class","svelte-nq8k2y")},m(te,ne){M(te,e,ne),c(e,t),c(t,i),c(i,o),s[7](o),c(i,r),c(i,a),c(a,l),c(a,d),c(a,h),c(a,g),c(a,p),c(a,v),c(v,S),s[9](v),c(a,D),ce&&ce.m(a,null),c(i,C),c(i,A),c(A,N),c(N,E),c(A,R),c(A,H),c(A,Q),c(A,W),c(i,ee),c(i,j),c(i,F),c(i,O),c(t,G),c(t,U),c(t,re),K&&K.m(t,null),fe||(ue=[Y(v,"touchstart",s[10],{passive:!0}),Y(v,"click",s[11])],fe=!0)},p(te,[ne]){ne&64&&y!==(y=te[6]?"continue":"begin")&&be(S,y),ne&16&&z(v,"dm-disabled",!te[4]),te[6]?K&&(K.d(1),K=null):K||(K=_l(),K.c(),K.m(t,null)),ne&32&&le!==(le=te[5]?"splash-dynamic":"splash-fixed")&&f(t,"id",le)},i:_e,o:_e,d(te){te&&m(e),s[7](null),s[9](null),ce&&ce.d(),K&&K.d(),fe=!1,it(ue)}}}function Gu(s,e,t){let i,o;Me(s,$t,D=>t(5,i=D)),Me(s,As,D=>t(6,o=D));let{toggleSplash:r=()=>{}}=e,a,l="Player",n,d=!0;function h(D){D.code=="Enter"&&a.click()}let u;nt(()=>{window.addEventListener("keydown",h),t(3,n.width=window.innerWidth,n),t(3,n.height=window.innerHeight,n);let D=window.innerWidth,C=window.innerHeight;u=n.getContext("2d"),u.globalAlpha=.8,u.globalCompositeOperation="lighter",u.fillStyle="white";const A=()=>{t(3,n.width=window.innerWidth,n),t(3,n.height=window.innerHeight,n),D=window.innerWidth,C=window.innerHeight};window.addEventListener("resize",A);let N=[],E=.5,R=.04+E*.06,H=.1+E*.3;for(let ee=0;ee<20+E*230;ee++)N.push({x:Math.random()*D,y:Math.random()*C,s:.5+Math.random()*4,t:Math.random()*Math.PI});let Q=Date.now(),W;const ae=()=>{if(!n)return;W=requestAnimationFrame(()=>ae());let ee=Date.now()-Q;Q=Date.now(),u.clearRect(0,0,n.width,n.height);for(let j of N)j.y+=ee*j.s*R,j.x+=ee*j.s*Math.sin(j.t*j.s)*(H/10)+ee*H,j.t+=ee*.001,j.y>n.height&&(j.y-=n.height),j.x>n.width&&(j.x-=n.width),u.fillStyle="#fffb",u.beginPath(),u.arc(j.x,j.y,j.s,0,Math.PI*2),u.fill()};return ae(),()=>{window.removeEventListener("keydown",h),cancelAnimationFrame(W),window.removeEventListener("resize",A)}});function g(D){wt[D?"unshift":"push"](()=>{n=D,t(3,n)})}function p(){l=this.value,t(1,l)}function v(D){wt[D?"unshift":"push"](()=>{a=D,t(2,a)})}const y=()=>{he.set("touchscreen",!0)},S=()=>{d&&r()};return s.$$set=D=>{"toggleSplash"in D&&t(0,r=D.toggleSplash)},s.$$.update=()=>{s.$$.dirty&2&&(t(4,d=(l==null?void 0:l.length)>1),kd.set("username",l),localStorage.setItem("username",l))},[r,l,a,n,d,i,o,g,p,v,y,S]}class qu extends Ke{constructor(e){super(),Xe(this,e,Gu,Fu,Ye,{toggleSplash:0})}}function bl(s,e,t){const i=s.slice();return i[12]=e[t],i}function yl(s){let e,t="Progress is saved automatically";return{c(){e=_("span"),e.textContent=t,this.h()},l(i){e=b(i,"SPAN",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-f6s17h"&&(e.textContent=t),this.h()},h(){f(e,"class","splash-quit-msg svelte-1qk9rrh")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function Bu(s){let e,t,i,o,r,a,l,n,d,h,u="See full details",g,p,v=Oe(s[2]),y=[];for(let S=0;S<v.length;S+=1)y[S]=wl(bl(s,v,S));return{c(){e=_("div"),t=ie("New version - "),i=ie(jt),o=k(),r=_("hr"),a=k();for(let S=0;S<y.length;S+=1)y[S].c();l=k(),n=_("hr"),d=k(),h=_("div"),h.textContent=u,this.h()},l(S){e=b(S,"DIV",{class:!0});var D=L(e);t=se(D,"New version - "),i=se(D,jt),o=I(D),r=b(D,"HR",{class:!0}),a=I(D);for(let C=0;C<y.length;C+=1)y[C].l(D);l=I(D),n=b(D,"HR",{class:!0}),d=I(D),h=b(D,"DIV",{class:!0,"data-svelte-h":!0}),X(h)!=="svelte-5v1n0f"&&(h.textContent=u),D.forEach(m),this.h()},h(){f(r,"class","svelte-1qk9rrh"),f(n,"class","svelte-1qk9rrh"),f(h,"class","splash-version-see-more svelte-1qk9rrh"),f(e,"class","splash-new-version svelte-1qk9rrh")},m(S,D){M(S,e,D),c(e,t),c(e,i),c(e,o),c(e,r),c(e,a);for(let C=0;C<y.length;C+=1)y[C]&&y[C].m(e,null);c(e,l),c(e,n),c(e,d),c(e,h),g||(p=Y(h,"click",s[7]),g=!0)},p(S,D){if(D&4){v=Oe(S[2]);let C;for(C=0;C<v.length;C+=1){const A=bl(S,v,C);y[C]?y[C].p(A,D):(y[C]=wl(A),y[C].c(),y[C].m(e,l))}for(;C<y.length;C+=1)y[C].d(1);y.length=v.length}},d(S){S&&m(e),_t(y,S),g=!1,p()}}}function wl(s){let e,t=s[12]+"",i;return{c(){e=_("div"),i=ie(t),this.h()},l(o){e=b(o,"DIV",{class:!0});var r=L(e);i=se(r,t),r.forEach(m),this.h()},h(){f(e,"class","splash-version-change svelte-1qk9rrh")},m(o,r){M(o,e,r),c(e,i)},p(o,r){r&4&&t!==(t=o[12]+"")&&be(i,t)},d(o){o&&m(e)}}}function Wu(s){let e,t;return e=new Ln({props:{showChangelog:s[1],onShowChangelog:s[8]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o&2&&(r.showChangelog=i[1]),o&2&&(r.onShowChangelog=i[8]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function ju(s){let e,t,i=`<img src="/img/icon_discord.svg" alt="" class="splash-main-button-icon svelte-1qk9rrh"/> <br/>
                    Join the Discord`,o,r,a=`<img src="/img/icon_steam.svg" alt="" class="splash-main-button-icon svelte-1qk9rrh"/> <br/>
                    Wishlist on Steam`,l,n;return{c(){e=_("div"),t=_("div"),t.innerHTML=i,o=k(),r=_("div"),r.innerHTML=a,this.h()},l(d){e=b(d,"DIV",{class:!0});var h=L(e);t=b(h,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-x64jut"&&(t.innerHTML=i),o=I(h),r=b(h,"DIV",{class:!0,"data-svelte-h":!0}),X(r)!=="svelte-1tvwbf3"&&(r.innerHTML=a),h.forEach(m),this.h()},h(){f(t,"class","splash-main-button svelte-1qk9rrh"),f(r,"class","splash-main-button svelte-1qk9rrh"),f(e,"class","splash-main-buttons svelte-1qk9rrh")},m(d,h){M(d,e,h),c(e,t),c(e,o),c(e,r),l||(n=[Y(t,"click",s[9]),Y(r,"click",s[10])],l=!0)},p:_e,d(d){d&&m(e),l=!1,it(n)}}}function Sl(s){let e,t,i;return{c(){e=_("div"),t=k(),i=_("div"),this.h()},l(o){e=b(o,"DIV",{id:!0,class:!0}),L(e).forEach(m),t=I(o),i=b(o,"DIV",{id:!0,class:!0}),L(i).forEach(m),this.h()},h(){f(e,"id","splash-bg-overlay"),f(e,"class","svelte-1qk9rrh"),f(i,"id","splash-bg"),f(i,"class","svelte-1qk9rrh")},m(o,r){M(o,e,r),M(o,t,r),M(o,i,r)},d(o){o&&(m(e),m(t),m(i))}}}function Yu(s){let e,t,i,o,r,a,l,n,d="web edition",h,u,g,p=s[3]?"continue":"begin",v,y,S,D="quit",C,A,N,E,R,H,Q,W,ae,ee,j=`from <strong>topograph.io</strong> © 2026 	
                <span style="margin: 0 0.5rem;">·</span>
                All rights reserved`,Z,F,O,P,G,U=s[3]&&yl(),$=!Zt&&Ai&&Bu(s),re=!Zt&&Wu(s),le=!Zt&&ju(s),fe=!s[3]&&Sl();return{c(){e=_("div"),t=_("div"),i=_("div"),o=_("div"),r=_("img"),l=k(),n=_("div"),n.textContent=d,h=k(),u=_("div"),g=_("div"),v=ie(p),y=k(),S=_("div"),S.textContent=D,C=k(),U&&U.c(),A=k(),N=_("div"),E=_("span"),R=ie("Version "),H=ie(jt),Q=k(),$&&$.c(),W=k(),re&&re.c(),ae=k(),ee=_("div"),ee.innerHTML=j,Z=k(),le&&le.c(),F=k(),fe&&fe.c(),this.h()},l(ue){e=b(ue,"DIV",{id:!0,class:!0});var ce=L(e);t=b(ce,"DIV",{id:!0,class:!0});var K=L(t);i=b(K,"DIV",{id:!0,class:!0});var te=L(i);o=b(te,"DIV",{id:!0,class:!0});var ne=L(o);r=b(ne,"IMG",{class:!0,src:!0,alt:!0}),l=I(ne),n=b(ne,"DIV",{class:!0,"data-svelte-h":!0}),X(n)!=="svelte-szn3l"&&(n.textContent=d),h=I(ne),u=b(ne,"DIV",{class:!0});var q=L(u);g=b(q,"DIV",{class:!0});var T=L(g);v=se(T,p),T.forEach(m),y=I(q),S=b(q,"DIV",{class:!0,"data-svelte-h":!0}),X(S)!=="svelte-1i9wxa8"&&(S.textContent=D),C=I(q),U&&U.l(q),q.forEach(m),ne.forEach(m),A=I(te),N=b(te,"DIV",{class:!0});var x=L(N);E=b(x,"SPAN",{class:!0,tabindex:!0});var ve=L(E);R=se(ve,"Version "),H=se(ve,jt),ve.forEach(m),x.forEach(m),Q=I(te),$&&$.l(te),W=I(te),re&&re.l(te),ae=I(te),ee=b(te,"DIV",{class:!0,"data-svelte-h":!0}),X(ee)!=="svelte-1p526yl"&&(ee.innerHTML=j),Z=I(te),le&&le.l(te),te.forEach(m),F=I(K),fe&&fe.l(K),K.forEach(m),ce.forEach(m),this.h()},h(){f(r,"class","splash-logo svelte-1qk9rrh"),Rt(r.src,a="/img/logo-stacked.svg")||f(r,"src",a),f(r,"alt",""),f(n,"class","splash-subtitle svelte-1qk9rrh"),f(g,"class","splash-btn svelte-1qk9rrh"),f(S,"class","splash-btn splash-btn-outline svelte-1qk9rrh"),f(u,"class","splash-btns svelte-1qk9rrh"),f(o,"id","splash-title"),f(o,"class","svelte-1qk9rrh"),f(E,"class","splash-smallprint-link svelte-1qk9rrh"),f(E,"tabindex",-1),f(N,"class","splash-smallprint splash-lr svelte-1qk9rrh"),f(ee,"class","splash-smallprint splash-ll svelte-1qk9rrh"),f(i,"id","splash-main"),f(i,"class","svelte-1qk9rrh"),f(t,"id","splash-fixed"),f(t,"class","svelte-1qk9rrh"),f(e,"id","splash"),f(e,"class","svelte-1qk9rrh")},m(ue,ce){M(ue,e,ce),c(e,t),c(t,i),c(i,o),c(o,r),c(o,l),c(o,n),c(o,h),c(o,u),c(u,g),c(g,v),c(u,y),c(u,S),c(u,C),U&&U.m(u,null),c(i,A),c(i,N),c(N,E),c(E,R),c(E,H),c(i,Q),$&&$.m(i,null),c(i,W),re&&re.m(i,null),c(i,ae),c(i,ee),c(i,Z),le&&le.m(i,null),c(t,F),fe&&fe.m(t,null),O=!0,P||(G=[Y(g,"click",function(){Oo(s[0])&&s[0].apply(this,arguments)}),Y(S,"click",s[4]),Y(E,"click",s[6])],P=!0)},p(ue,[ce]){s=ue,(!O||ce&8)&&p!==(p=s[3]?"continue":"begin")&&be(v,p),s[3]?U||(U=yl(),U.c(),U.m(u,null)):U&&(U.d(1),U=null),!Zt&&Ai&&$.p(s,ce),Zt||re.p(s,ce),Zt||le.p(s,ce),s[3]?fe&&(fe.d(1),fe=null):fe||(fe=Sl(),fe.c(),fe.m(t,null))},i(ue){O||(J(re),O=!0)},o(ue){oe(re),O=!1},d(ue){ue&&m(e),U&&U.d(),$&&$.d(),re&&re.d(),le&&le.d(),fe&&fe.d(),P=!1,it(G)}}}function Ku(s,e,t){let i;Me(s,As,y=>t(3,i=y));let{toggleSplash:o=()=>{}}=e;const r=()=>{window.api?(console.log("Quitting"),window.api.quit()):console.log("No API to quit! Please press Ctrl+W to exit")};let a=!1,l=[],n=Ai&&Ws[2]==jt[2];for(let y of Zo)if(ln(y.version,Ws)>0)y.quickChanges&&(jt[4]==0||n)&&l.push(...y.quickChanges);else break;l.length>12&&(l=l.slice(0,12)),nt(()=>{const y=S=>{S.code=="Enter"&&o()};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y)}});const d=y=>{window.api&&window.api.openExternal(y)},h=()=>t(1,a=!a),u=()=>t(1,a=!a),g=y=>t(1,a=y),p=()=>d("https://discord.gg/TNf9bBrZmR"),v=()=>d("https://store.steampowered.com/app/3431300/Slow_Roads/");return s.$$set=y=>{"toggleSplash"in y&&t(0,o=y.toggleSplash)},[o,a,l,i,r,d,h,u,g,p,v]}class Xu extends Ke{constructor(e){super(),Xe(this,e,Ku,Yu,Ye,{toggleSplash:0})}}function Dl(s){let e,t,i,o,r;return{c(){e=_("div"),t=_("div"),i=_("div"),o=k(),r=_("div"),this.h()},l(a){e=b(a,"DIV",{class:!0,style:!0});var l=L(e);t=b(l,"DIV",{class:!0,style:!0});var n=L(t);i=b(n,"DIV",{class:!0}),L(i).forEach(m),n.forEach(m),o=I(l),r=b(l,"DIV",{class:!0}),L(r).forEach(m),l.forEach(m),this.h()},h(){f(i,"class","ui-mouse-marker svelte-1wf96xp"),f(t,"class","ui-mouse-marker-container svelte-1wf96xp"),de(t,"transform","translateX("+s[1]+"%)"),f(r,"class","ui-mouse-center svelte-1wf96xp"),f(e,"class","ui-mouse svelte-1wf96xp"),de(e,"width",s[0]*100+"%")},m(a,l){M(a,e,l),c(e,t),c(t,i),c(e,o),c(e,r)},p(a,l){l&2&&de(t,"transform","translateX("+a[1]+"%)"),l&1&&de(e,"width",a[0]*100+"%")},d(a){a&&m(e)}}}function Qu(s){let e,t,i="RESET",o,r,a=s[2]&&Dl(s);return{c(){a&&a.c(),e=k(),t=_("div"),t.textContent=i,this.h()},l(l){a&&a.l(l),e=I(l),t=b(l,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-ndyj9k"&&(t.textContent=i),this.h()},h(){f(t,"class","ui-mouse-reset svelte-1wf96xp")},m(l,n){a&&a.m(l,n),M(l,e,n),M(l,t,n),o||(r=Y(t,"click",s[3]),o=!0)},p(l,[n]){l[2]?a?a.p(l,n):(a=Dl(l),a.c(),a.m(e.parentNode,e)):a&&(a.d(1),a=null)},i:_e,o:_e,d(l){l&&(m(e),m(t)),a&&a.d(l),o=!1,r()}}}function Zu(s,e,t){let i=0;function o(h){t(0,i=h)}let r=0;function a(h){t(1,r=100-(h+1)/2*100)}let l=!1;function n(h){t(2,l=h)}return nt(()=>(tt.addListener("steerBarWidth",o),tt.addListener("currentSteer",a),tt.addListener("showSteerIndicator",n),()=>{tt.removeListener("steerBarWidth",o),tt.removeListener("currentSteer",a),tt.removeListener("showSteerIndicator",n)})),[i,r,l,()=>ye.resetByMouse()]}class Ju extends Ke{constructor(e){super(),Xe(this,e,Zu,Qu,Ye,{})}}function Ll(s){let e,t="<",i,o;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(e)!=="svelte-140lecd"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),de(e,"left","-0.5rem")},m(r,a){M(r,e,a),i||(o=Y(e,"click",s[6]),i=!0)},p:_e,d(r){r&&m(e),i=!1,o()}}}function Cl(s){let e,t=">",i,o;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,style:!0,"data-svelte-h":!0}),X(e)!=="svelte-1dqn5zw"&&(e.textContent=t),this.h()},h(){f(e,"class","dash-autodrive-mode-arrow svelte-itei5"),de(e,"right","-0.5rem")},m(r,a){M(r,e,a),i||(o=Y(e,"click",s[7]),i=!0)},p:_e,d(r){r&&m(e),i=!1,o()}}}function $u(s){let e,t,i,o,r,a,l,n,d,h,u,g=s[2]&&s[0]&&Ll(s),p=s[2]&&s[0]&&Cl(s);return{c(){e=_("div"),g&&g.c(),t=k(),i=_("div"),o=k(),r=_("div"),a=ie(s[1]),l=k(),n=_("div"),d=k(),p&&p.c(),this.h()},l(v){e=b(v,"DIV",{id:!0,class:!0});var y=L(e);g&&g.l(y),t=I(y),i=b(y,"DIV",{class:!0,style:!0}),L(i).forEach(m),o=I(y),r=b(y,"DIV",{class:!0});var S=L(r);a=se(S,s[1]),S.forEach(m),l=I(y),n=b(y,"DIV",{class:!0,style:!0}),L(n).forEach(m),d=I(y),p&&p.l(y),y.forEach(m),this.h()},h(){f(i,"class","dash-autodrive-bracket svelte-itei5"),de(i,"border-right","none"),z(i,"dash-autodrive-bracket-active",s[0]),f(r,"class","dash-autodrive-text svelte-itei5"),f(n,"class","dash-autodrive-bracket svelte-itei5"),de(n,"border-left","none"),z(n,"dash-autodrive-bracket-active",s[0]),f(e,"id","dash-autodrive"),f(e,"class","svelte-itei5"),z(e,"dash-autodrive-active",s[0])},m(v,y){M(v,e,y),g&&g.m(e,null),c(e,t),c(e,i),c(e,o),c(e,r),c(r,a),c(e,l),c(e,n),c(e,d),p&&p.m(e,null),h||(u=[Y(e,"click",s[8]),Y(e,"mouseenter",s[3]),Y(e,"mouseleave",s[4])],h=!0)},p(v,[y]){v[2]&&v[0]?g?g.p(v,y):(g=Ll(v),g.c(),g.m(e,t)):g&&(g.d(1),g=null),y&1&&z(i,"dash-autodrive-bracket-active",v[0]),y&2&&be(a,v[1]),y&1&&z(n,"dash-autodrive-bracket-active",v[0]),v[2]&&v[0]?p?p.p(v,y):(p=Cl(v),p.c(),p.m(e,null)):p&&(p.d(1),p=null),y&1&&z(e,"dash-autodrive-active",v[0])},i:_e,o:_e,d(v){v&&m(e),g&&g.d(),p&&p.d(),h=!1,it(u)}}}function ev(s,e,t){let i=!1,o="AUTODRIVE",r=!1;function a(v){t(0,i=v)}function l(v){v==Xi.FULL?t(1,o="AUTODRIVE"):v==Xi.SPEED?t(1,o="AUTOSPEED"):v==Xi.STEER&&t(1,o="AUTOSTEER")}function n(){t(2,r=!0)}function d(){t(2,r=!1)}function h(v){let S=he.autodriveMode+v;S<0?S=2:S>2&&(S=0),he.set("autodriveMode",S)}return nt(()=>(Vt.addListener(a),he.addListener("autodriveMode",l),()=>{Vt.removeListener(a),he.removeListener("autodriveMode",l)})),[i,o,r,n,d,h,v=>{v.preventDefault(),v.stopPropagation(),h(-1)},v=>{v.preventDefault(),v.stopPropagation(),h(1)},()=>Vt.set(!i)]}class tv extends Ke{constructor(e){super(),Xe(this,e,ev,$u,Ye,{})}}function kl(s){let e,t,i,o;const r=[ov,sv,iv],a=[];function l(n,d){return 2}return e=l(),t=a[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){a[e].m(n,d),M(n,i,d),o=!0},p(n,d){t.p(n,d)},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),a[e].d(n)}}}function iv(s){let e,t;return e=new Gh({props:{toggleSplash:s[50]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o[0]&16401&&(r.toggleSplash=i[50]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function sv(s){let e,t;return e=new qu({props:{toggleSplash:s[49]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o[0]&1&&(r.toggleSplash=i[49]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function ov(s){let e,t;return e=new Xu({props:{toggleSplash:s[48]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o[0]&16401&&(r.toggleSplash=i[48]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Il(s){let e,t,i,o="Low Performance Detected",r,a,l,n="Dismiss",d,h;function u(v,y){return av}let p=u()(s);return{c(){e=_("div"),t=_("div"),i=_("div"),i.textContent=o,r=k(),p.c(),a=k(),l=_("div"),l.textContent=n,this.h()},l(v){e=b(v,"DIV",{class:!0});var y=L(e);t=b(y,"DIV",{class:!0});var S=L(t);i=b(S,"DIV",{class:!0,"data-svelte-h":!0}),X(i)!=="svelte-13a2ixe"&&(i.textContent=o),r=I(S),p.l(S),a=I(S),l=b(S,"DIV",{class:!0,"data-svelte-h":!0}),X(l)!=="svelte-6a9fjy"&&(l.textContent=n),S.forEach(m),y.forEach(m),this.h()},h(){f(i,"class","hwa-title svelte-bgj4yc"),f(l,"class","hwa-dismiss svelte-bgj4yc"),f(t,"class","hwa-main svelte-bgj4yc"),f(e,"class","hwa-container svelte-bgj4yc")},m(v,y){M(v,e,y),c(e,t),c(t,i),c(t,r),p.m(t,null),c(t,a),c(t,l),d||(h=Y(l,"click",s[44]),d=!0)},p:_e,d(v){v&&m(e),p.d(),d=!1,h()}}}function av(s){let e,t='Make sure you have <span style="font-weight: 600">hardware acceleration</span> enabled in your browser and OS settings, then restart your browser.';return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-1tdhr9z"&&(e.innerHTML=t),this.h()},h(){f(e,"class","hwa-body svelte-bgj4yc")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function rv(s){let e,t="PAUSED",i,o;return{c(){e=_("div"),e.textContent=t,this.h()},l(r){e=b(r,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-fhlkwc"&&(e.textContent=t),this.h()},h(){f(e,"class","paused svelte-bgj4yc")},m(r,a){M(r,e,a),o=!0},p:_e,i(r){o||(r&&pi(()=>{o&&(i||(i=Jt(e,Tt,{duration:100},!0)),i.run(1))}),o=!0)},o(r){r&&(i||(i=Jt(e,Tt,{duration:100},!1)),i.run(0)),o=!1},d(r){r&&m(e),r&&i&&i.end()}}}function lv(s){let e,t,i="Error",o,r,a,l=s[26].type+"",n,d,h,u=s[26].msg+"",g,p,v,y,S,D="Reload",C,A,N,E,R,H="COPY LOG",Q,W;function ae(F,O){return nv}let j=ae()(s),Z=s[27]==!1&&Ml(s);return{c(){e=_("div"),t=_("div"),t.textContent=i,o=k(),r=_("div"),a=_("div"),n=ie(l),d=k(),h=_("div"),g=ie(u),p=k(),v=_("div"),y=ie(`Sorry, something went wrong - please try reloading.
                    
                    
                    `),S=_("div"),S.textContent=D,C=k(),j.c(),A=k(),N=_("div"),Z&&Z.c(),E=k(),R=_("div"),R.textContent=H,this.h()},l(F){e=b(F,"DIV",{class:!0});var O=L(e);t=b(O,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-et9hky"&&(t.textContent=i),o=I(O),r=b(O,"DIV",{class:!0});var P=L(r);a=b(P,"DIV",{class:!0});var G=L(a);n=se(G,l),G.forEach(m),d=I(P),h=b(P,"DIV",{class:!0});var U=L(h);g=se(U,u),U.forEach(m),P.forEach(m),p=I(O),v=b(O,"DIV",{class:!0});var $=L(v);y=se($,`Sorry, something went wrong - please try reloading.
                    
                    
                    `),S=b($,"DIV",{class:!0,"data-svelte-h":!0}),X(S)!=="svelte-tpxv7y"&&(S.textContent=D),C=I($),j.l($),$.forEach(m),A=I(O),N=b(O,"DIV",{class:!0});var re=L(N);Z&&Z.l(re),E=I(re),R=b(re,"DIV",{class:!0,"data-svelte-h":!0}),X(R)!=="svelte-131fhbm"&&(R.textContent=H),re.forEach(m),O.forEach(m),this.h()},h(){f(t,"class","error-title svelte-bgj4yc"),f(a,"class","error-type svelte-bgj4yc"),f(h,"class","error-msg svelte-bgj4yc"),f(r,"class","error-display svelte-bgj4yc"),f(S,"class","ui-btn ui-btn-active error-reload svelte-bgj4yc"),f(v,"class","error-watdo svelte-bgj4yc"),f(R,"class","error-log-copy svelte-bgj4yc"),f(N,"class","error-log svelte-bgj4yc"),f(e,"class","error svelte-bgj4yc"),z(e,"error-touch",s[27])},m(F,O){M(F,e,O),c(e,t),c(e,o),c(e,r),c(r,a),c(a,n),c(r,d),c(r,h),c(h,g),c(e,p),c(e,v),c(v,y),c(v,S),c(v,C),j.m(v,null),c(e,A),c(e,N),Z&&Z.m(N,null),c(N,E),c(N,R),Q||(W=[Y(S,"click",s[45]),Y(R,"click",s[52])],Q=!0)},p(F,O){O[0]&67108864&&l!==(l=F[26].type+"")&&be(n,l),O[0]&67108864&&u!==(u=F[26].msg+"")&&be(g,u),j.p(F,O),F[27]==!1?Z?Z.p(F,O):(Z=Ml(F),Z.c(),Z.m(N,E)):Z&&(Z.d(1),Z=null),O[0]&134217728&&z(e,"error-touch",F[27])},i:_e,o:_e,d(F){F&&m(e),j.d(),Z&&Z.d(),Q=!1,it(W)}}}function nv(s){let e,t,i="click here",o,r,a;return{c(){e=ie("If this keeps happening, "),t=_("a"),t.textContent=i,o=ie(" to try a different seed."),this.h()},l(l){e=se(l,"If this keeps happening, "),t=b(l,"A",{href:!0,class:!0,"data-svelte-h":!0}),X(t)!=="svelte-9g2e47"&&(t.textContent=i),o=se(l," to try a different seed."),this.h()},h(){f(t,"href","#"),f(t,"class","ui-link svelte-bgj4yc")},m(l,n){M(l,e,n),M(l,t,n),M(l,o,n),r||(a=Y(t,"click",s[51]),r=!0)},p:_e,d(l){l&&(m(e),m(t),m(o)),r=!1,a()}}}function Ml(s){let e,t=s[26].log+"",i;return{c(){e=_("pre"),i=ie(t),this.h()},l(o){e=b(o,"PRE",{id:!0,class:!0});var r=L(e);i=se(r,t),r.forEach(m),this.h()},h(){f(e,"id","error-log-content"),f(e,"class","svelte-bgj4yc")},m(o,r){M(o,e,r),c(e,i)},p(o,r){r[0]&67108864&&t!==(t=o[26].log+"")&&be(i,t)},d(o){o&&m(e)}}}function Al(s){let e,t;return e=new Pu({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function dv(s){let e,t=`<span style="font-size: 1.25rem">UNLICENSED EMBED</span> <br/>
                Play the original ad-free on <a class="ui-mb-a svelte-bgj4yc" href="https://slowroads.io">slowroads.io</a>`;return{c(){e=_("div"),e.innerHTML=t,this.h()},l(i){e=b(i,"DIV",{class:!0,"data-svelte-h":!0}),X(e)!=="svelte-hmosml"&&(e.innerHTML=t),this.h()},h(){f(e,"class","ui-mb svelte-bgj4yc")},m(i,o){M(i,e,o)},d(i){i&&m(e)}}}function cv(s){let e,t,i,o,r,a,l,n,d,h,u,g,p,v,y,S,D=(s[38]*s[20]).toFixed(1)+"",C,A,N,E,R,H,Q,W=(s[39]*s[21]).toFixed(1)+"",ae,ee,j,Z,F,O,P,G,U;e=new Vu({});let $=s[25]&&El(),re=fv(s),le=s[8]&&Pl(s),fe=s[14]&&Nl(s),ue=s[35]&&xl(),ce=s[36]&&zl();h=new zu({props:{position:s[27]?1:0}});let K=mv(),te=s[27]==!1&&Rl(s),ne=s[37]&&!s[27]&&Ul(),q=(s[27]||s[7]==1)&&Ol();return{c(){xe(e.$$.fragment),t=k(),$&&$.c(),i=k(),re&&re.c(),o=k(),le&&le.c(),r=k(),fe&&fe.c(),a=k(),l=_("div"),ue&&ue.c(),n=k(),ce&&ce.c(),d=k(),xe(h.$$.fragment),u=k(),K&&K.c(),g=k(),p=_("div"),te&&te.c(),v=k(),y=_("div"),ne&&ne.c(),S=k(),C=ie(D),A=k(),N=_("div"),E=ie(s[22]),R=k(),H=_("div"),Q=_("div"),ae=ie(W),ee=k(),j=_("div"),Z=ie(s[23]),F=k(),O=_("div"),P=k(),q&&q.c(),G=De(),this.h()},l(T){ze(e.$$.fragment,T),t=I(T),$&&$.l(T),i=I(T),re&&re.l(T),o=I(T),le&&le.l(T),r=I(T),fe&&fe.l(T),a=I(T),l=b(T,"DIV",{class:!0});var x=L(l);ue&&ue.l(x),n=I(x),ce&&ce.l(x),x.forEach(m),d=I(T),ze(h.$$.fragment,T),u=I(T),K&&K.l(T),g=I(T),p=b(T,"DIV",{class:!0});var ve=L(p);te&&te.l(ve),v=I(ve),y=b(ve,"DIV",{class:!0});var Ae=L(y);ne&&ne.l(Ae),S=I(Ae),C=se(Ae,D),Ae.forEach(m),A=I(ve),N=b(ve,"DIV",{class:!0});var He=L(N);E=se(He,s[22]),He.forEach(m),ve.forEach(m),R=I(T),H=b(T,"DIV",{class:!0});var Ee=L(H);Q=b(Ee,"DIV",{class:!0});var st=L(Q);ae=se(st,W),st.forEach(m),ee=I(Ee),j=b(Ee,"DIV",{class:!0});var Fe=L(j);Z=se(Fe,s[23]),Fe.forEach(m),Ee.forEach(m),F=I(T),O=b(T,"DIV",{class:!0}),L(O).forEach(m),P=I(T),q&&q.l(T),G=De(),this.h()},h(){f(l,"class","dash-icons svelte-bgj4yc"),z(l,"dash-icons-bottom",s[7]!=1),z(l,"dash-icons-top",s[27]||s[7]==1),f(y,"class","stat-value svelte-bgj4yc"),f(N,"class","stat-unit svelte-bgj4yc"),f(p,"class","stat speed svelte-bgj4yc"),z(p,"speed-touch",s[27]),z(p,"stat-bottom",s[7]!=1),z(p,"stat-top",s[27]||s[7]==1),f(Q,"class","stat-value svelte-bgj4yc"),f(j,"class","stat-unit svelte-bgj4yc"),f(H,"class","stat distance svelte-bgj4yc"),z(H,"distance-touch",s[27]),z(H,"stat-bottom",s[7]==0),z(H,"stat-top",s[27]),f(O,"class","stat-underlay svelte-bgj4yc"),z(O,"underlay-top",s[27]||s[7]==1)},m(T,x){Re(e,T,x),M(T,t,x),$&&$.m(T,x),M(T,i,x),re&&re.m(T,x),M(T,o,x),le&&le.m(T,x),M(T,r,x),fe&&fe.m(T,x),M(T,a,x),M(T,l,x),ue&&ue.m(l,null),c(l,n),ce&&ce.m(l,null),M(T,d,x),Re(h,T,x),M(T,u,x),K&&K.m(T,x),M(T,g,x),M(T,p,x),te&&te.m(p,null),c(p,v),c(p,y),ne&&ne.m(y,null),c(y,S),c(y,C),c(p,A),c(p,N),c(N,E),M(T,R,x),M(T,H,x),c(H,Q),c(Q,ae),c(H,ee),c(H,j),c(j,Z),M(T,F,x),M(T,O,x),M(T,P,x),q&&q.m(T,x),M(T,G,x),U=!0},p(T,x){T[25]?$?x[0]&33554432&&J($,1):($=El(),$.c(),J($,1),$.m(i.parentNode,i)):$&&(qe(),oe($,1,1,()=>{$=null}),Be()),re.p(T,x),T[8]?le?le.p(T,x):(le=Pl(T),le.c(),le.m(r.parentNode,r)):le&&(le.d(1),le=null),T[14]?fe?(fe.p(T,x),x[0]&16384&&J(fe,1)):(fe=Nl(T),fe.c(),J(fe,1),fe.m(a.parentNode,a)):fe&&(qe(),oe(fe,1,1,()=>{fe=null}),Be()),T[35]?ue?x[1]&16&&J(ue,1):(ue=xl(),ue.c(),J(ue,1),ue.m(l,n)):ue&&(qe(),oe(ue,1,1,()=>{ue=null}),Be()),T[36]?ce?x[1]&32&&J(ce,1):(ce=zl(),ce.c(),J(ce,1),ce.m(l,null)):ce&&(qe(),oe(ce,1,1,()=>{ce=null}),Be()),(!U||x[0]&128)&&z(l,"dash-icons-bottom",T[7]!=1),(!U||x[0]&134217856)&&z(l,"dash-icons-top",T[27]||T[7]==1);const ve={};x[0]&134217728&&(ve.position=T[27]?1:0),h.$set(ve),T[27]==!1?te?te.p(T,x):(te=Rl(T),te.c(),te.m(p,v)):te&&(te.d(1),te=null),T[37]&&!T[27]?ne?x[0]&134217728|x[1]&64&&J(ne,1):(ne=Ul(),ne.c(),J(ne,1),ne.m(y,S)):ne&&(qe(),oe(ne,1,1,()=>{ne=null}),Be()),(!U||x[0]&1048576|x[1]&128)&&D!==(D=(T[38]*T[20]).toFixed(1)+"")&&be(C,D),(!U||x[0]&4194304)&&be(E,T[22]),(!U||x[0]&134217728)&&z(p,"speed-touch",T[27]),(!U||x[0]&128)&&z(p,"stat-bottom",T[7]!=1),(!U||x[0]&134217856)&&z(p,"stat-top",T[27]||T[7]==1),(!U||x[0]&2097152|x[1]&256)&&W!==(W=(T[39]*T[21]).toFixed(1)+"")&&be(ae,W),(!U||x[0]&8388608)&&be(Z,T[23]),(!U||x[0]&134217728)&&z(H,"distance-touch",T[27]),(!U||x[0]&128)&&z(H,"stat-bottom",T[7]==0),(!U||x[0]&134217728)&&z(H,"stat-top",T[27]),(!U||x[0]&134217856)&&z(O,"underlay-top",T[27]||T[7]==1),T[27]||T[7]==1?q||(q=Ol(),q.c(),q.m(G.parentNode,G)):q&&(q.d(1),q=null)},i(T){U||(J(e.$$.fragment,T),J($),J(re),J(fe),J(ue),J(ce),J(h.$$.fragment,T),J(K),J(ne),U=!0)},o(T){oe(e.$$.fragment,T),oe($),oe(re),oe(fe),oe(ue),oe(ce),oe(h.$$.fragment,T),oe(K),oe(ne),U=!1},d(T){T&&(m(t),m(i),m(o),m(r),m(a),m(l),m(d),m(u),m(g),m(p),m(R),m(H),m(F),m(O),m(P),m(G)),Ue(e,T),$&&$.d(T),re&&re.d(T),le&&le.d(T),fe&&fe.d(T),ue&&ue.d(),ce&&ce.d(),Ue(h,T),K&&K.d(T),te&&te.d(),ne&&ne.d(),q&&q.d(T)}}}function hv(s){let e,t,i,o,r=s[28]&&Vl(s);return{c(){e=_("div"),r&&r.c(),this.h()},l(a){e=b(a,"DIV",{class:!0});var l=L(e);r&&r.l(l),l.forEach(m),this.h()},h(){f(e,"class","load-bar svelte-bgj4yc"),z(e,"load-bar-init",s[6])},m(a,l){M(a,e,l),r&&r.m(e,null),o=!0},p(a,l){a[28]?r?r.p(a,l):(r=Vl(a),r.c(),r.m(e,null)):r&&(r.d(1),r=null),(!o||l[0]&64)&&z(e,"load-bar-init",a[6])},i(a){o||(a&&pi(()=>{o&&(i&&i.end(1),t=Fo(e,Tt,{duration:100}),t.start())}),o=!0)},o(a){t&&t.invalidate(),a&&(i=Go(e,Tt,{delay:100,duration:300})),o=!1},d(a){a&&m(e),r&&r.d(),a&&i&&i.end()}}}function El(s){let e,t;return e=new Ju({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function fv(s){let e,t,i=s[12]==1&&Tl(s);return{c(){i&&i.c(),e=De()},l(o){i&&i.l(o),e=De()},m(o,r){i&&i.m(o,r),M(o,e,r),t=!0},p(o,r){o[12]==1?i?(i.p(o,r),r[0]&4096&&J(i,1)):(i=Tl(o),i.c(),J(i,1),i.m(e.parentNode,e)):i&&(qe(),oe(i,1,1,()=>{i=null}),Be())},i(o){t||(J(i),t=!0)},o(o){oe(i),t=!1},d(o){o&&m(e),i&&i.d(o)}}}function Tl(s){let e,t,i,o,r,a;return t=new Sf({props:{showConfig:s[8],openConfig:s[57],closeConfig:s[58]}}),{c(){e=_("div"),xe(t.$$.fragment),o=k(),r=De()},l(l){e=b(l,"DIV",{});var n=L(e);ze(t.$$.fragment,n),n.forEach(m),o=I(l),r=De()},m(l,n){M(l,e,n),Re(t,e,null),M(l,o,n),M(l,r,n),a=!0},p(l,n){const d={};n[0]&256&&(d.showConfig=l[8]),n[0]&256&&(d.openConfig=l[57]),n[0]&256&&(d.closeConfig=l[58]),t.$set(d)},i(l){a||(J(t.$$.fragment,l),l&&pi(()=>{a&&(i||(i=Jt(e,Tt,{duration:100},!0)),i.run(1))}),a=!0)},o(l){oe(t.$$.fragment,l),l&&(i||(i=Jt(e,Tt,{duration:100},!1)),i.run(0)),a=!1},d(l){l&&(m(e),m(o),m(r)),Ue(t),l&&i&&i.end()}}}function Pl(s){let e,t,i;return{c(){e=_("div"),this.h()},l(o){e=b(o,"DIV",{id:!0,class:!0}),L(e).forEach(m),this.h()},h(){f(e,"id","config-close"),f(e,"class","svelte-bgj4yc")},m(o,r){M(o,e,r),t||(i=Y(e,"click",s[59]),t=!0)},p:_e,d(o){o&&m(e),t=!1,i()}}}function Nl(s){let e,t,i,o;const r=[vv,uv],a=[];function l(n,d){return 0}return e=l(),t=a[e]=r[e](s),{c(){t.c(),i=De()},l(n){t.l(n),i=De()},m(n,d){a[e].m(n,d),M(n,i,d),o=!0},p(n,d){t.p(n,d)},i(n){o||(J(t),o=!0)},o(n){oe(t),o=!1},d(n){n&&m(i),a[e].d(n)}}}function uv(s){let e,t;return e=new Wh({props:{enabled:!s[8]&&!s[1]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o[0]&258&&(r.enabled=!i[8]&&!i[1]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function vv(s){let e,t;return e=new Kh({props:{enabled:!s[8]&&!s[1]}}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},p(i,o){const r={};o[0]&258&&(r.enabled=!i[8]&&!i[1]),e.$set(r)},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function xl(s){let e,t,i,o,r;return{c(){e=_("img"),this.h()},l(a){e=b(a,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),de(e,"right","3rem"),Rt(e.src,t="/img/ico_steer_lock.svg")||f(e,"src",t)},m(a,l){M(a,e,l),r=!0},i(a){r||(a&&pi(()=>{r&&(o&&o.end(1),i=Fo(e,Tt,{duration:100}),i.start())}),r=!0)},o(a){i&&i.invalidate(),a&&(o=Go(e,Tt,{duration:400})),r=!1},d(a){a&&m(e),a&&o&&o.end()}}}function zl(s){let e,t,i,o;return{c(){e=_("img"),this.h()},l(r){e=b(r,"IMG",{class:!0,style:!0,src:!0}),this.h()},h(){f(e,"class","dash-icon svelte-bgj4yc"),de(e,"right","0rem"),Rt(e.src,t="/img/ico_brake.svg")||f(e,"src",t)},m(r,a){M(r,e,a),o=!0},i(r){o||(r&&pi(()=>{o&&(i||(i=Jt(e,Tt,{duration:200},!0)),i.run(1))}),o=!0)},o(r){r&&(i||(i=Jt(e,Tt,{duration:200},!1)),i.run(0)),o=!1},d(r){r&&m(e),r&&i&&i.end()}}}function mv(s){let e,t;return e=new tv({}),{c(){xe(e.$$.fragment)},l(i){ze(e.$$.fragment,i)},m(i,o){Re(e,i,o),t=!0},i(i){t||(J(e.$$.fragment,i),t=!0)},o(i){oe(e.$$.fragment,i),t=!1},d(i){Ue(e,i)}}}function Rl(s){let e,t,i,o,r,a,l="▲",n,d,h,u,g="▼",p,v,y,S="▲",D,C,A,N,E="▼",R,H;return{c(){e=_("div"),t=_("img"),o=k(),r=_("div"),a=_("div"),a.textContent=l,n=k(),d=ie(s[18]),h=k(),u=_("div"),u.textContent=g,p=k(),v=_("div"),y=_("div"),y.textContent=S,D=k(),C=ie(s[17]),A=k(),N=_("div"),N.textContent=E,this.h()},l(Q){e=b(Q,"DIV",{class:!0});var W=L(e);t=b(W,"IMG",{class:!0,alt:!0,src:!0}),o=I(W),r=b(W,"DIV",{class:!0});var ae=L(r);a=b(ae,"DIV",{class:!0,"data-svelte-h":!0}),X(a)!=="svelte-178mwg7"&&(a.textContent=l),n=I(ae),d=se(ae,s[18]),h=I(ae),u=b(ae,"DIV",{class:!0,"data-svelte-h":!0}),X(u)!=="svelte-1kexe0n"&&(u.textContent=g),ae.forEach(m),p=I(W),v=b(W,"DIV",{class:!0});var ee=L(v);y=b(ee,"DIV",{class:!0,"data-svelte-h":!0}),X(y)!=="svelte-1nsidbo"&&(y.textContent=S),D=I(ee),C=se(ee,s[17]),A=I(ee),N=b(ee,"DIV",{class:!0,"data-svelte-h":!0}),X(N)!=="svelte-uwpd61"&&(N.textContent=E),ee.forEach(m),W.forEach(m),this.h()},h(){f(t,"class","sc-icon svelte-bgj4yc"),f(t,"alt",""),Rt(t.src,i=s[16]?"/img/ico_lock_closed.svg":"/img/ico_lock_open.svg")||f(t,"src",i),z(t,"sc-icon-active",s[16]),f(a,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),z(a,"sc-hidden",!s[19]),f(u,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),z(u,"sc-hidden",!s[19]),f(r,"class","sc-val svelte-bgj4yc"),z(r,"sc-hidden",!s[16]),f(y,"class","sc-arrow sc-arrow-up svelte-bgj4yc"),f(N,"class","sc-arrow sc-arrow-down svelte-bgj4yc"),f(v,"class","sc-label svelte-bgj4yc"),z(v,"sc-hidden",!s[19]||!s[16]),f(e,"class","sc-main svelte-bgj4yc")},m(Q,W){M(Q,e,W),c(e,t),c(e,o),c(e,r),c(r,a),c(r,n),c(r,d),c(r,h),c(r,u),c(e,p),c(e,v),c(v,y),c(v,D),c(v,C),c(v,A),c(v,N),R||(H=[Y(t,"click",s[42]),Y(a,"click",Xo),Y(u,"click",Qo),Y(y,"click",s[60]),Y(N,"click",s[61]),Y(e,"mouseenter",s[62]),Y(e,"mouseleave",s[63])],R=!0)},p(Q,W){W[0]&65536&&!Rt(t.src,i=Q[16]?"/img/ico_lock_closed.svg":"/img/ico_lock_open.svg")&&f(t,"src",i),W[0]&65536&&z(t,"sc-icon-active",Q[16]),W[0]&524288&&z(a,"sc-hidden",!Q[19]),W[0]&262144&&be(d,Q[18]),W[0]&524288&&z(u,"sc-hidden",!Q[19]),W[0]&65536&&z(r,"sc-hidden",!Q[16]),W[0]&131072&&be(C,Q[17]),W[0]&589824&&z(v,"sc-hidden",!Q[19]||!Q[16])},d(Q){Q&&m(e),R=!1,it(H)}}}function Ul(s){let e,t,i,o,r;return{c(){e=_("img"),this.h()},l(a){e=b(a,"IMG",{class:!0,src:!0}),this.h()},h(){f(e,"class","stat-icon svelte-bgj4yc"),Rt(e.src,t="/img/ico_boost.svg")||f(e,"src",t)},m(a,l){M(a,e,l),r=!0},i(a){r||(a&&pi(()=>{r&&(o&&o.end(1),i=Fo(e,Tt,{duration:100}),i.start())}),r=!0)},o(a){i&&i.invalidate(),a&&(o=Go(e,Tt,{duration:400})),r=!1},d(a){a&&m(e),a&&o&&o.end()}}}function Ol(s){let e;return{c(){e=_("div"),this.h()},l(t){e=b(t,"DIV",{class:!0}),L(e).forEach(m),this.h()},h(){f(e,"class","menu-underlay svelte-bgj4yc")},m(t,i){M(t,e,i)},d(t){t&&m(e)}}}function Vl(s){let e,t,i="LOADING",o,r,a,l,n,d=(s[13]??"")+"",h;return{c(){e=_("div"),t=_("div"),t.textContent=i,o=k(),r=_("div"),a=_("div"),l=k(),n=_("div"),h=ie(d),this.h()},l(u){e=b(u,"DIV",{class:!0});var g=L(e);t=b(g,"DIV",{class:!0,"data-svelte-h":!0}),X(t)!=="svelte-1mn9znm"&&(t.textContent=i),o=I(g),r=b(g,"DIV",{class:!0});var p=L(r);a=b(p,"DIV",{class:!0,style:!0}),L(a).forEach(m),p.forEach(m),l=I(g),n=b(g,"DIV",{class:!0});var v=L(n);h=se(v,d),v.forEach(m),g.forEach(m),this.h()},h(){f(t,"class","load-bar-prog svelte-bgj4yc"),f(a,"class","load-bar-bar-fill svelte-bgj4yc"),de(a,"width",s[12]*100+"%"),f(r,"class","load-bar-bar svelte-bgj4yc"),f(n,"class","load-bar-stage svelte-bgj4yc"),f(e,"class","load-bar-main svelte-bgj4yc")},m(u,g){M(u,e,g),c(e,t),c(e,o),c(e,r),c(r,a),c(e,l),c(e,n),c(n,h)},p(u,g){g[0]&4096&&de(a,"width",u[12]*100+"%"),g[0]&8192&&d!==(d=(u[13]??"")+"")&&be(h,d)},d(u){u&&m(e)}}}function gv(s){let e,t,i,o,r,a,l,n,d,h,u,g,p,v,y,S,D,C,A,N,E=s[0]&&kl(s),R=s[10]&&Il(s);const H=[lv,rv],Q=[];function W(P,G){return P[26]?0:P[24]&&!P[1]?1:-1}~(r=W(s))&&(a=Q[r]=H[r](s));let ae=s[11]&&Al(),ee=s[41]&&dv();h=new Au({props:{showSettings:s[1],showPrompt:s[9],openSettings:s[53],closeSettings:s[54],showBar:s[5],onShowSplash:s[55]}});let j=rn;const Z=[hv,cv],F=[];function O(P,G){return P[12]<1?0:P[5]&&!P[24]&&!P[1]&&!P[2]?1:-1}return~(p=O(s))&&(v=F[p]=Z[p](s)),{c(){E&&E.c(),e=k(),R&&R.c(),t=k(),i=_("div"),o=_("div"),a&&a.c(),l=k(),ae&&ae.c(),n=k(),ee&&ee.c(),d=k(),xe(h.$$.fragment),u=k(),g=k(),v&&v.c(),S=k(),D=_("canvas"),this.h()},l(P){E&&E.l(P),e=I(P),R&&R.l(P),t=I(P),i=b(P,"DIV",{id:!0,tabindex:!0,autofocus:!0,class:!0});var G=L(i);o=b(G,"DIV",{id:!0,class:!0});var U=L(o);a&&a.l(U),l=I(U),ae&&ae.l(U),n=I(U),ee&&ee.l(U),d=I(U),ze(h.$$.fragment,U),u=I(U),g=I(U),v&&v.l(U),U.forEach(m),S=I(G),D=b(G,"CANVAS",{class:!0}),L(D).forEach(m),G.forEach(m),this.h()},h(){f(o,"id",y=s[14]?"ui-dynamic":"ui-fixed"),f(o,"class","svelte-bgj4yc"),f(D,"class","svelte-bgj4yc"),z(D,"canvas-paused",s[24]||s[1]||s[2]),f(i,"id","main"),f(i,"tabindex",-1),f(i,"autofocus",""),f(i,"class","svelte-bgj4yc")},m(P,G){E&&E.m(P,G),M(P,e,G),R&&R.m(P,G),M(P,t,G),M(P,i,G),c(i,o),~r&&Q[r].m(o,null),c(o,l),ae&&ae.m(o,null),c(o,n),ee&&ee.m(o,null),c(o,d),Re(h,o,null),c(o,u),c(o,g),~p&&F[p].m(o,null),s[64](o),c(i,S),c(i,D),s[65](D),s[66](i),C=!0,i.focus(),A||(N=Y(i,"contextmenu",pv),A=!0)},p(P,G){P[0]?E?(E.p(P,G),G[0]&1&&J(E,1)):(E=kl(P),E.c(),J(E,1),E.m(e.parentNode,e)):E&&(qe(),oe(E,1,1,()=>{E=null}),Be()),P[10]?R?R.p(P,G):(R=Il(P),R.c(),R.m(t.parentNode,t)):R&&(R.d(1),R=null);let U=r;r=W(P),r===U?~r&&Q[r].p(P,G):(a&&(qe(),oe(Q[U],1,1,()=>{Q[U]=null}),Be()),~r?(a=Q[r],a?a.p(P,G):(a=Q[r]=H[r](P),a.c()),J(a,1),a.m(o,l)):a=null),P[11]?ae?G[0]&2048&&J(ae,1):(ae=Al(),ae.c(),J(ae,1),ae.m(o,n)):ae&&(qe(),oe(ae,1,1,()=>{ae=null}),Be());const $={};G[0]&2&&($.showSettings=P[1]),G[0]&512&&($.showPrompt=P[9]),G[0]&2&&($.openSettings=P[53]),G[0]&2&&($.closeSettings=P[54]),G[0]&32&&($.showBar=P[5]),h.$set($);let re=p;p=O(P),p===re?~p&&F[p].p(P,G):(v&&(qe(),oe(F[re],1,1,()=>{F[re]=null}),Be()),~p?(v=F[p],v?v.p(P,G):(v=F[p]=Z[p](P),v.c()),J(v,1),v.m(o,null)):v=null),(!C||G[0]&16384&&y!==(y=P[14]?"ui-dynamic":"ui-fixed"))&&f(o,"id",y),(!C||G[0]&16777222)&&z(D,"canvas-paused",P[24]||P[1]||P[2])},i(P){C||(J(E),J(a),J(ae),J(h.$$.fragment,P),J(j),J(v),C=!0)},o(P){oe(E),oe(a),oe(ae),oe(h.$$.fragment,P),oe(j),oe(v),C=!1},d(P){P&&(m(e),m(t),m(i)),E&&E.d(P),R&&R.d(P),~r&&Q[r].d(),ae&&ae.d(),ee&&ee.d(),Ue(h),~p&&F[p].d(),s[64](null),s[65](null),s[66](null),A=!1,N()}}}const pv=s=>{s.stopPropagation(),s.preventDefault()};function _v(s,e,t){let i,o,r,a,l,n,d,h,u,g,p,v,y,S,D;Me(s,ji,ge=>t(47,i=ge)),Me(s,Sn,ge=>t(26,o=ge)),Me(s,$t,ge=>t(27,r=ge)),Me(s,As,ge=>t(28,a=ge)),Me(s,$l,ge=>t(29,l=ge)),Me(s,en,ge=>t(30,n=ge)),Me(s,tn,ge=>t(31,d=ge)),Me(s,Yo,ge=>t(32,h=ge)),Me(s,Ko,ge=>t(33,u=ge)),Me(s,jo,ge=>t(34,g=ge)),Me(s,vn,ge=>t(35,p=ge)),Me(s,fn,ge=>t(36,v=ge)),Me(s,un,ge=>t(37,y=ge)),Me(s,zo,ge=>t(38,S=ge)),Me(s,Ro,ge=>t(39,D=ge));const C=["KILOMETERS PER HOUR","MILES PER HOUR"],A=["KILOMETERS","MILES"],N=Dn(),E=window.self!==window.top;let R=!0,H=i,Q=!0,W=he.hudPosition,ae=!1,ee=!1,j=!1,Z=!1,F=!1,O=he.showDebug,P=0,G="",U=Bs.value,$,re,le,fe,ue=null,ce=!0,K="CRUISE",te=80,ne=!1;function q(){t(16,ce=$e.speedControl),ce&&(t(17,K=$e.speedControlMode==Eo.Cruise?"CRUISE":"MAX"),t(18,te=Math.round(Math.round($e.speedControlTarget*Fe/5)*5)))}function T(){$e.set("speedControl",!$e.speedControl)}function x(ge){$e.set("speedControlMode",($e.speedControlMode+ge+2)%2)}let ve=0,Ae=()=>{ue.onMount($,re,le),re.focus(),fe=new ResizeObserver(yt=>{ue.setSize(re.offsetWidth,re.offsetHeight)}),fe.observe(re),Le.addListener("Escape",()=>{F?(t(2,F=!1),Qe.resume()):H&&ft?ji.set(!H):!ee&&ft?Qe.resume():t(1,ee=!ee)}),Le.addListener(Qt.mapping.ToggleDebug,()=>{he.set("showDebug",!he.showDebug)});const ge=yt=>{$t.set(yt)};he.addListener("touchscreen",ge),he.addListener("showDebug",yt=>{t(11,O=yt)}),he.addListener("hideUI",yt=>{t(5,R=!yt)}),he.addListener("hudPosition",yt=>{t(7,W=yt)}),$e.addListener("speedControl",q),$e.addListener("speedControlMode",q),$e.addListener("speedControlTarget",q),Zi.addListener(yt=>{yt!=ve&&(q(),ge(he.touchscreen),t(11,O=he.showDebug),t(5,R=!he.hideUI),t(7,W=he.hudPosition),ve=yt)}),lt.hasSeenSettings||(ns.addListener("fps",yt=>{yt&&!lt.hasSeenSettings&&t(9,j=!0)}),ns.addListener("hwa",yt=>{yt&&!lt.hasSeenHWAWarning&&t(10,Z=!0)}))};function He(ge){t(12,P=ge),ge>=1&&t(6,Q=!1)}function Ee(ge){t(13,G=ge)}let st=1,Fe=1,je=C[0],gt=A[0];function ei(ge){t(20,st=Io[he.units]),t(21,Fe=ed[he.units]),t(22,je=C[he.units]),t(23,gt=A[he.units]),q()}let ft=!1;function we(ge){t(24,ft=ge)}let ot=!1;function St(ge){t(25,ot=ge)}function pt(ge){ge&&t(10,Z=!0)}nt(()=>(ue&&Ae(),vi.addListener(He),Ra.addListener(Ee),he.addListener("units",ei),Qe.addStateListener(we),tt.addListener("useMouse",St),Bs.addListener(ge=>t(14,U=ge)),ns.addListener("hwa",pt),()=>{vi.removeListener(He),Ra.removeListener(Ee),he.removeListener("units",ei),tt.removeListener("useMouse",St),ns.removeListener("hwa",pt),Qe.removeStateListener(we),Qe.destroy()})),Tn(()=>{ue&&(ue.onDestroy(),fe.disconnect())});function _i(){t(10,Z=!1),Qe.unlock()}function Yt(){location.reload()}const Ut=ge=>{H&&U&&re.requestFullscreen&&re.requestFullscreen(),ji.set(!H)},Pt=ge=>{ds.init(),ji.set(!H)},bt=ge=>{H&&U&&re.requestFullscreen&&re.requestFullscreen(),ji.set(!H)},Dt=()=>{Wi.forceNewSeed(),Yt()},bi=ge=>{navigator.clipboard.writeText("```\n"+document.getElementById("error-log-content").innerHTML+"\n```")},dt=()=>t(1,ee=!0),ut=()=>t(1,ee=!1),at=ge=>{ji.set(!0),document.fullscreenElement&&document.exitFullscreen()},ct=ge=>t(2,F=ge),mt=()=>t(8,ae=!0),ht=()=>t(8,ae=!1),ti=()=>t(8,ae=!1),ii=()=>x(1),qt=()=>x(-1),yi=()=>{t(19,ne=!0)},et=()=>{t(19,ne=!1)};function Kt(ge){wt[ge?"unshift":"push"](()=>{le=ge,t(15,le)})}function mi(ge){wt[ge?"unshift":"push"](()=>{$=ge,t(3,$)})}function Xt(ge){wt[ge?"unshift":"push"](()=>{re=ge,t(4,re)})}return s.$$.update=()=>{s.$$.dirty[1]&65536&&t(0,H=i),s.$$.dirty[0]&2&&ee&&(lt.set("hasSeenSettings",!0),t(9,j=!1),Qe.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&2&&(ee||(Qe.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&4&&F&&(Qe.pause(),Le.setMouseEnabled(!1)),s.$$.dirty[0]&4&&(F||(Qe.resume(),Le.setMouseEnabled(!0))),s.$$.dirty[0]&25|s.$$.dirty[1]&32768&&!H&&!ue&&(t(46,ue=new bh),$&&re&&Ae())},[H,ee,F,$,re,R,Q,W,ae,j,Z,O,P,G,U,le,ce,K,te,ne,st,Fe,je,gt,ft,ot,o,r,a,l,n,d,h,u,g,p,v,y,S,D,N,E,T,x,_i,Yt,ue,i,Ut,Pt,bt,Dt,bi,dt,ut,at,ct,mt,ht,ti,ii,qt,yi,et,Kt,mi,Xt]}class Av extends Ke{constructor(e){super(),Xe(this,e,_v,gv,Ye,{},null,[-1,-1,-1])}}export{Av as component};
