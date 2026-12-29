import{a as Qi}from"./chunks/chunk-V2SWVJAK.js";import{$ as nt,B as gt,C as Ve,D as ue,E as Z,Ea as Wi,F as ae,G as _,Ia as Bi,J as ce,Ja as lt,K as J,Ka as Yi,L as Ce,M as at,Ma as kt,N as Qe,O as Xe,P as de,Q as rt,R as ji,Ra as ct,S as yt,Sa as xi,T as Ze,Ta as Ct,U as Fi,Ua as Gi,V as we,Y as Oi,Z as qi,_ as Rt,a as je,aa as P,b as Fe,d as it,da as mi,e as zt,f as Di,g as ot,ga as Vi,h as Li,ha as Xi,i as st,ia as Te,j as fi,l as be,na as le,o as Me,oa as he,pa as Ui,q as Hi,qa as vt,r as ke,ra as bt,s as ne,sa as Pt,t as Ge,ta as Ue,ua as Ne,va as At,ya as Ni}from"./chunks/chunk-TJXWAWUJ.js";var Zi={type:"change"},yi={type:"start"},Ki={type:"end"},It=new Rt,$i=new Oi,Co=Math.cos(70*ue.DEG2RAD),ie=new _,fe=2*Math.PI,W={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gi=1e-6,Dt=class extends Ct{constructor(e,t=null){super(e,t),this.state=W.NONE,this.target=new _,this.cursor=new _,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:je.ROTATE,MIDDLE:je.DOLLY,RIGHT:je.PAN},this.touches={ONE:Fe.ROTATE,TWO:Fe.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new _,this._lastQuaternion=new ae,this._lastTargetPosition=new _,this._quat=new ae().setFromUnitVectors(e.up,new _(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xi,this._sphericalDelta=new xi,this._scale=1,this._panOffset=new _,this._rotateStart=new Z,this._rotateEnd=new Z,this._rotateDelta=new Z,this._panStart=new Z,this._panEnd=new Z,this._panDelta=new Z,this._dollyStart=new Z,this._dollyEnd=new Z,this._dollyDelta=new Z,this._dollyDirection=new _,this._mouse=new Z,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Do.bind(this),this._onPointerDown=Io.bind(this),this._onPointerUp=Lo.bind(this),this._onContextMenu=Xo.bind(this),this._onMouseWheel=Fo.bind(this),this._onKeyDown=Oo.bind(this),this._onTouchStart=qo.bind(this),this._onTouchMove=Vo.bind(this),this._onMouseDown=Ho.bind(this),this._onMouseMove=jo.bind(this),this._interceptControlDown=Uo.bind(this),this._interceptControlUp=No.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=W.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Zi),this.update(),this.state=W.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ie.copy(t).sub(this.target),ie.applyQuaternion(this._quat),this._spherical.setFromVector3(ie),this.autoRotate&&this.state===W.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(i)&&isFinite(o)&&(i<-Math.PI?i+=fe:i>Math.PI&&(i-=fe),o<-Math.PI?o+=fe:o>Math.PI&&(o-=fe),i<=o?this._spherical.theta=Math.max(i,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+o)/2?Math.max(i,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(ie.setFromSpherical(this._spherical),ie.applyQuaternion(this._quatInverse),t.copy(this.target).add(ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=ie.length();r=this._clampDistance(a*this._scale);let d=a-r;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),s=!!d}else if(this.object.isOrthographicCamera){let a=new _(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=d!==this.object.zoom;let l=new _(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(It.origin.copy(this.object.position),It.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(It.direction))<Co?this.object.lookAt(this.target):($i.setFromNormalAndCoplanarPoint(this.object.up,this.target),It.intersectPlane($i,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>gi||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gi||this._lastTargetPosition.distanceToSquared(this.target)>gi?(this.dispatchEvent(Zi),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fe/60*this.autoRotateSpeed*e:fe/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ie.setFromMatrixColumn(t,0),ie.multiplyScalar(-e),this._panOffset.add(ie)}_panUp(e,t){this.screenSpacePanning===!0?ie.setFromMatrixColumn(t,1):(ie.setFromMatrixColumn(t,0),ie.crossVectors(this.object.up,ie)),ie.multiplyScalar(e),this._panOffset.add(ie)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;ie.copy(o).sub(this.target);let s=ie.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),o=e-i.left,s=t-i.top,r=i.width,a=i.height;this._mouse.x=o/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fe*this._rotateDelta.x/t.clientHeight),this._rotateUp(fe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(i,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(i,o)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,o=e.pageY-t.y,s=Math.sqrt(i*i+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),o=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fe*this._rotateDelta.x/t.clientHeight),this._rotateUp(fe*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(i,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,o=e.pageY-t.y,s=Math.sqrt(i*i+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Z,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Io(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Do(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Lo(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ki),this.state=W.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ho(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=W.DOLLY;break;case je.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=W.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=W.ROTATE}break;case je.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=W.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=W.PAN}break;default:this.state=W.NONE}this.state!==W.NONE&&this.dispatchEvent(yi)}function jo(n){switch(this.state){case W.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case W.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case W.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Fo(n){this.enabled===!1||this.enableZoom===!1||this.state!==W.NONE||(n.preventDefault(),this.dispatchEvent(yi),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ki))}function Oo(n){this.enabled!==!1&&this._handleKeyDown(n)}function qo(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=W.TOUCH_ROTATE;break;case Fe.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=W.TOUCH_PAN;break;default:this.state=W.NONE}break;case 2:switch(this.touches.TWO){case Fe.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=W.TOUCH_DOLLY_PAN;break;case Fe.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=W.TOUCH_DOLLY_ROTATE;break;default:this.state=W.NONE}break;default:this.state=W.NONE}this.state!==W.NONE&&this.dispatchEvent(yi)}function Vo(n){switch(this._trackPointer(n),this.state){case W.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case W.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case W.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case W.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=W.NONE}}function Xo(n){this.enabled!==!1&&n.preventDefault()}function Uo(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function No(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $e=new ct,ee=new _,We=new _,$=new ae,Ji={X:new _(1,0,0),Y:new _(0,1,0),Z:new _(0,0,1)},vi={type:"change"},eo={type:"mouseDown",mode:null},to={type:"mouseUp",mode:null},io={type:"objectChange"},Ot=class extends Ct{constructor(e,t=null){super(void 0,t);let i=new wi(this);this._root=i;let o=new Ei;this._gizmo=o,i.add(o);let s=new Si;this._plane=s,i.add(s);let r=this;function a(h,y){let m=y;Object.defineProperty(r,h,{get:function(){return m!==void 0?m:y},set:function(g){m!==g&&(m=g,s[h]=g,o[h]=g,r.dispatchEvent({type:h+"-changed",value:g}),r.dispatchEvent(vi))}}),r[h]=y,s[h]=y,o[h]=y}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let d=new _,l=new _,p=new ae,f=new ae,x=new _,S=new ae,E=new _,b=new _,A=new _,H=0,u=new _;a("worldPosition",d),a("worldPositionStart",l),a("worldQuaternion",p),a("worldQuaternionStart",f),a("cameraPosition",x),a("cameraQuaternion",S),a("pointStart",E),a("pointEnd",b),a("rotationAxis",A),a("rotationAngle",H),a("eye",u),this._offset=new _,this._startNorm=new _,this._endNorm=new _,this._cameraScale=new _,this._parentPosition=new _,this._parentQuaternion=new ae,this._parentQuaternionInv=new ae,this._parentScale=new _,this._worldScaleStart=new _,this._worldQuaternionInv=new ae,this._worldScale=new _,this._positionStart=new _,this._quaternionStart=new ae,this._scaleStart=new _,this._getPointer=Wo.bind(this),this._onPointerDown=Yo.bind(this),this._onPointerHover=Bo.bind(this),this._onPointerMove=Go.bind(this),this._onPointerUp=Qo.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&$e.setFromCamera(e,this.camera);let t=bi(this._gizmo.picker[this.mode],$e);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&$e.setFromCamera(e,this.camera);let t=bi(this._plane,$e,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,eo.mode=this.mode,this.dispatchEvent(eo)}}pointerMove(e){let t=this.axis,i=this.mode,o=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),o===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&$e.setFromCamera(e,this.camera);let r=bi(this._plane,$e,!0);if(r){if(this.pointEnd.copy(r.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),o.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(o.position.applyQuaternion($.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(o.position.x=Math.round(o.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(o.position.y=Math.round(o.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(o.position.z=Math.round(o.position.z/this.translationSnap)*this.translationSnap),o.position.applyQuaternion(this._quaternionStart)),s==="world"&&(o.getWorldPosition(ee),t.search("X")!==-1&&(ee.x=Math.round(ee.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(ee.y=Math.round(ee.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(ee.z=Math.round(ee.z/this.translationSnap)*this.translationSnap),o.position.copy(o.parent.worldToLocal(ee)))),o.position.x=Math.max(this.minX,Math.min(this.maxX,o.position.x)),o.position.y=Math.max(this.minY,Math.min(this.maxY,o.position.y)),o.position.z=Math.max(this.minZ,Math.min(this.maxZ,o.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),We.set(a,a,a)}else ee.copy(this.pointStart),We.copy(this.pointEnd),ee.applyQuaternion(this._worldQuaternionInv),We.applyQuaternion(this._worldQuaternionInv),We.divide(ee),t.search("X")===-1&&(We.x=1),t.search("Y")===-1&&(We.y=1),t.search("Z")===-1&&(We.z=1);o.scale.copy(this._scaleStart).multiply(We),this.scaleSnap&&(t.search("X")!==-1&&(o.scale.x=Math.round(o.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(o.scale.y=Math.round(o.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(o.scale.z=Math.round(o.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(ee.setFromMatrixPosition(this.camera.matrixWorld)),d=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(ee.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(Ji[t]),ee.copy(Ji[t]),s==="local"&&ee.applyQuaternion(this.worldQuaternion),ee.cross(this.eye),ee.length()===0?d=!0:this.rotationAngle=this._offset.dot(ee.normalize())*a),(t==="E"||d)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(o.quaternion.copy(this._quaternionStart),o.quaternion.multiply($.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),o.quaternion.copy($.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),o.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(vi),this.dispatchEvent(io)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(to.mode=this.mode,this.dispatchEvent(to)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(vi),this.dispatchEvent(io),this.pointStart.copy(this.pointEnd))}getRaycaster(){return $e}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,o){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(o),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(o),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(o),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(o)}};function Wo(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,o,s,r;return t!==null?(i=t.x,o=e.height-t.y-t.w,s=t.z,r=t.w):(i=0,o=0,s=e.width,r=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-o)/r*2+1,button:n.button}}}function Bo(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function Yo(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function Go(n){this.enabled&&this.pointerMove(this._getPointer(n))}function Qo(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function bi(n,e,t){let i=e.intersectObject(n,!0);for(let o=0;o<i.length;o++)if(i[o].object.visible||t)return i[o];return!1}var Lt=new at,Y=new _(0,1,0),oo=new _(0,0,0),so=new Ce,Ht=new ae,Ft=new ae,Ie=new _,qt=new Ce,St=new _(1,0,0),Ke=new _(0,1,0),_t=new _(0,0,1),jt=new _,wt=new _,Et=new _,wi=class extends Qe{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(qt.copy(this.parent.matrixWorld).invert(),qt.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},Ei=class extends Qe{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new nt({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new Xi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let o=t.clone();o.opacity=.5;let s=e.clone();s.color.setHex(16711680);let r=e.clone();r.color.setHex(65280);let a=e.clone();a.color.setHex(255);let d=e.clone();d.color.setHex(16711680),d.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let p=e.clone();p.color.setHex(255),p.opacity=.5;let f=e.clone();f.opacity=.25;let x=e.clone();x.color.setHex(16776960),x.opacity=.25;let S=e.clone();S.color.setHex(16776960);let E=e.clone();E.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:r,zAxis:a,active:S,xAxisTransparent:d,yAxisTransparent:l,zAxisTransparent:p,activeTransparent:x};let b=new he(0,.04,.1,12);b.translate(0,.05,0);let A=new le(.08,.08,.08);A.translate(0,.04,0);let H=new we;H.setAttribute("position",new Ze([0,0,0,1,0,0],3));let u=new he(.0075,.0075,.5,3);u.translate(0,.25,0);function h(q,N){let B=new Ue(q,.0075,3,64,N*Math.PI*2);return B.rotateY(Math.PI/2),B.rotateX(Math.PI/2),B}function y(){let q=new we;return q.setAttribute("position",new Ze([0,0,0,1,1,1],3)),q}let m={X:[[new P(b,s),[.5,0,0],[0,0,-Math.PI/2]],[new P(b,s),[-.5,0,0],[0,0,Math.PI/2]],[new P(u,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new P(b,r),[0,.5,0]],[new P(b,r),[0,-.5,0],[Math.PI,0,0]],[new P(u,r)]],Z:[[new P(b,a),[0,0,.5],[Math.PI/2,0,0]],[new P(b,a),[0,0,-.5],[-Math.PI/2,0,0]],[new P(u,a),null,[Math.PI/2,0,0]]],XYZ:[[new P(new vt(.1,0),f),[0,0,0]]],XY:[[new P(new le(.15,.15,.01),p),[.15,.15,0]]],YZ:[[new P(new le(.15,.15,.01),d),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new P(new le(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},g={X:[[new P(new he(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new P(new he(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new P(new he(.2,0,.6,4),i),[0,.3,0]],[new P(new he(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new P(new he(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new P(new he(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new P(new vt(.2,0),i)]],XY:[[new P(new le(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new P(new le(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new P(new le(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},M={START:[[new P(new vt(.01,2),o),null,null,null,"helper"]],END:[[new P(new vt(.01,2),o),null,null,null,"helper"]],DELTA:[[new Te(y(),o),null,null,null,"helper"]],X:[[new Te(H,o),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Te(H,o),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Te(H,o),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},w={XYZE:[[new P(h(.5,1),E),null,[0,Math.PI/2,0]]],X:[[new P(h(.5,.5),s)]],Y:[[new P(h(.5,.5),r),null,[0,0,-Math.PI/2]]],Z:[[new P(h(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new P(h(.75,1),x),null,[0,Math.PI/2,0]]]},C={AXIS:[[new Te(H,o),[-1e3,0,0],null,[1e6,1,1],"helper"]]},k={XYZE:[[new P(new Pt(.25,10,8),i)]],X:[[new P(new Ue(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new P(new Ue(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new P(new Ue(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new P(new Ue(.75,.1,2,24),i)]]},L={X:[[new P(A,s),[.5,0,0],[0,0,-Math.PI/2]],[new P(u,s),[0,0,0],[0,0,-Math.PI/2]],[new P(A,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new P(A,r),[0,.5,0]],[new P(u,r)],[new P(A,r),[0,-.5,0],[0,0,Math.PI]]],Z:[[new P(A,a),[0,0,.5],[Math.PI/2,0,0]],[new P(u,a),[0,0,0],[Math.PI/2,0,0]],[new P(A,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new P(new le(.15,.15,.01),p),[.15,.15,0]]],YZ:[[new P(new le(.15,.15,.01),d),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new P(new le(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new P(new le(.1,.1,.1),f)]]},I={X:[[new P(new he(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new P(new he(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new P(new he(.2,0,.6,4),i),[0,.3,0]],[new P(new he(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new P(new he(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new P(new he(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new P(new le(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new P(new le(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new P(new le(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new P(new le(.2,.2,.2),i),[0,0,0]]]},R={X:[[new Te(H,o),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Te(H,o),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Te(H,o),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function D(q){let N=new Qe;for(let B in q)for(let X=q[B].length;X--;){let U=q[B][X][0].clone(),V=q[B][X][1],G=q[B][X][2],te=q[B][X][3],Q=q[B][X][4];U.name=B,U.tag=Q,V&&U.position.set(V[0],V[1],V[2]),G&&U.rotation.set(G[0],G[1],G[2]),te&&U.scale.set(te[0],te[1],te[2]),U.updateMatrix();let K=U.geometry.clone();K.applyMatrix4(U.matrix),U.geometry=K,U.renderOrder=1/0,U.position.set(0,0,0),U.rotation.set(0,0,0),U.scale.set(1,1,1),N.add(U)}return N}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=D(m)),this.add(this.gizmo.rotate=D(w)),this.add(this.gizmo.scale=D(L)),this.add(this.picker.translate=D(g)),this.add(this.picker.rotate=D(k)),this.add(this.picker.scale=D(I)),this.add(this.helper.translate=D(M)),this.add(this.helper.rotate=D(C)),this.add(this.helper.scale=D(R)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Ft;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let o=[];o=o.concat(this.picker[this.mode].children),o=o.concat(this.gizmo[this.mode].children),o=o.concat(this.helper[this.mode].children);for(let s=0;s<o.length;s++){let r=o[s];r.visible=!0,r.rotation.set(0,0,0),r.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),r.scale.set(1,1,1).multiplyScalar(a*this.size/4),r.tag==="helper"){r.visible=!1,r.name==="AXIS"?(r.visible=!!this.axis,this.axis==="X"&&($.setFromEuler(Lt.set(0,0,0)),r.quaternion.copy(i).multiply($),Math.abs(Y.copy(St).applyQuaternion(i).dot(this.eye))>.9&&(r.visible=!1)),this.axis==="Y"&&($.setFromEuler(Lt.set(0,0,Math.PI/2)),r.quaternion.copy(i).multiply($),Math.abs(Y.copy(Ke).applyQuaternion(i).dot(this.eye))>.9&&(r.visible=!1)),this.axis==="Z"&&($.setFromEuler(Lt.set(0,Math.PI/2,0)),r.quaternion.copy(i).multiply($),Math.abs(Y.copy(_t).applyQuaternion(i).dot(this.eye))>.9&&(r.visible=!1)),this.axis==="XYZE"&&($.setFromEuler(Lt.set(0,Math.PI/2,0)),Y.copy(this.rotationAxis),r.quaternion.setFromRotationMatrix(so.lookAt(oo,Y,Ke)),r.quaternion.multiply($),r.visible=this.dragging),this.axis==="E"&&(r.visible=!1)):r.name==="START"?(r.position.copy(this.worldPositionStart),r.visible=this.dragging):r.name==="END"?(r.position.copy(this.worldPosition),r.visible=this.dragging):r.name==="DELTA"?(r.position.copy(this.worldPositionStart),r.quaternion.copy(this.worldQuaternionStart),ee.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),ee.applyQuaternion(this.worldQuaternionStart.clone().invert()),r.scale.copy(ee),r.visible=this.dragging):(r.quaternion.copy(i),this.dragging?r.position.copy(this.worldPositionStart):r.position.copy(this.worldPosition),this.axis&&(r.visible=this.axis.search(r.name)!==-1));continue}r.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(r.name==="X"&&Math.abs(Y.copy(St).applyQuaternion(i).dot(this.eye))>.99&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1),r.name==="Y"&&Math.abs(Y.copy(Ke).applyQuaternion(i).dot(this.eye))>.99&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1),r.name==="Z"&&Math.abs(Y.copy(_t).applyQuaternion(i).dot(this.eye))>.99&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1),r.name==="XY"&&Math.abs(Y.copy(_t).applyQuaternion(i).dot(this.eye))<.2&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1),r.name==="YZ"&&Math.abs(Y.copy(St).applyQuaternion(i).dot(this.eye))<.2&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1),r.name==="XZ"&&Math.abs(Y.copy(Ke).applyQuaternion(i).dot(this.eye))<.2&&(r.scale.set(1e-10,1e-10,1e-10),r.visible=!1)):this.mode==="rotate"&&(Ht.copy(i),Y.copy(this.eye).applyQuaternion($.copy(i).invert()),r.name.search("E")!==-1&&r.quaternion.setFromRotationMatrix(so.lookAt(this.eye,oo,Ke)),r.name==="X"&&($.setFromAxisAngle(St,Math.atan2(-Y.y,Y.z)),$.multiplyQuaternions(Ht,$),r.quaternion.copy($)),r.name==="Y"&&($.setFromAxisAngle(Ke,Math.atan2(Y.x,Y.z)),$.multiplyQuaternions(Ht,$),r.quaternion.copy($)),r.name==="Z"&&($.setFromAxisAngle(_t,Math.atan2(Y.y,Y.x)),$.multiplyQuaternions(Ht,$),r.quaternion.copy($))),r.visible=r.visible&&(r.name.indexOf("X")===-1||this.showX),r.visible=r.visible&&(r.name.indexOf("Y")===-1||this.showY),r.visible=r.visible&&(r.name.indexOf("Z")===-1||this.showZ),r.visible=r.visible&&(r.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),r.visible=r.visible&&(r.name.indexOf("XY")===-1||this.showXY),r.visible=r.visible&&(r.name.indexOf("YZ")===-1||this.showYZ),r.visible=r.visible&&(r.name.indexOf("XZ")===-1||this.showXZ),r.visible=r.visible&&(r.name!=="E"||this.showE),r.visible=r.visible&&(r.name!=="XYZE"||this.showXYZE),r.material._color=r.material._color||r.material.color.clone(),r.material._opacity=r.material._opacity||r.material.opacity,r.material.color.copy(r.material._color),r.material.opacity=r.material._opacity,this.enabled&&this.axis&&(r.name===this.axis?(r.material.color.copy(this.materialLib.active.color),r.material.opacity=1):this.axis.split("").some(function(d){return r.name===d})&&(r.material.color.copy(this.materialLib.active.color),r.material.opacity=1))}super.updateMatrixWorld(e)}},Si=class extends P{constructor(){super(new bt(1e5,1e5,2,2),new nt({visible:!1,wireframe:!0,side:it,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),jt.copy(St).applyQuaternion(t==="local"?this.worldQuaternion:Ft),wt.copy(Ke).applyQuaternion(t==="local"?this.worldQuaternion:Ft),Et.copy(_t).applyQuaternion(t==="local"?this.worldQuaternion:Ft),Y.copy(wt),this.mode){case"translate":case"scale":switch(this.axis){case"X":Y.copy(this.eye).cross(jt),Ie.copy(jt).cross(Y);break;case"Y":Y.copy(this.eye).cross(wt),Ie.copy(wt).cross(Y);break;case"Z":Y.copy(this.eye).cross(Et),Ie.copy(Et).cross(Y);break;case"XY":Ie.copy(Et);break;case"YZ":Ie.copy(jt);break;case"XZ":Y.copy(Et),Ie.copy(wt);break;case"XYZ":case"E":Ie.set(0,0,0);break}break;default:Ie.set(0,0,0)}Ie.length()===0?this.quaternion.copy(this.cameraQuaternion):(qt.lookAt(ee.set(0,0,0),Ie,Y),this.quaternion.setFromRotationMatrix(qt)),super.updateMatrixWorld(e)}};var ao=new we;ao.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3));var Zo=new kt(-1,1,1,-1,0,1),$o=`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;function Ee(n,e={},t={}){return new Ne({glslVersion:Ve,vertexShader:$o,fragmentShader:n,uniforms:e,depthTest:!1,depthWrite:!1,...t})}var ze=class{constructor(e){this.mesh=new P(ao,e),this.mesh.frustumCulled=!1}get material(){return this.mesh.material}set material(e){this.mesh.material=e}render(e,t){e.setRenderTarget(t),e.render(this.mesh,Zo)}};var Oe=256,Ko=8,Mt=[600,85,12,2.1],Vt=9.81,Jo=74e-6,_i=300,Ut=`
precision highp float;
precision highp int;
#define N ${Oe}
#define PI 3.14159265359
#define G ${Vt.toFixed(2)}
#define ST ${Jo.toExponential()}
vec2 cmul(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
float omega(float k) { return sqrt(G * k + ST * k * k * k); }
`,es=Ut+`
uniform vec4 uSpecA[2]; // scale, angle, spreadBlend, swell
uniform vec4 uSpecB[2]; // alpha, peakOmega, gamma, shortWavesFade
uniform vec4 uLength;
uniform vec4 uCut;      // c0 hi, c1 hi, c2 hi, -
uniform float uCapFade; // short-wave fade for cascade 3 (cascades 0-2 use uSpecB.w)
uniform uint uSeed;
out vec4 outColor;

uvec2 pcg2d(uvec2 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  v.x += v.y * 1664525u; v.y += v.x * 1664525u;
  v ^= v >> 16u;
  return v;
}

vec2 gauss(ivec2 id, int c) {
  uvec2 h = pcg2d(uvec2(id) + uvec2(uint(c) * 7919u, uint(c) * 104729u) + uSeed);
  float u1 = (float(h.x) + 1.0) / 4294967296.0;
  float u2 = float(h.y) / 4294967296.0;
  float r = sqrt(-2.0 * log(u1));
  return r * vec2(cos(2.0 * PI * u2), sin(2.0 * PI * u2));
}

float jonswap(float w, vec4 a, vec4 b) {
  float wp = b.y;
  float sigma = w <= wp ? 0.07 : 0.09;
  float r = exp(-(w - wp) * (w - wp) / (2.0 * sigma * sigma * wp * wp));
  float iw = 1.0 / w;
  float q = wp * iw;
  return a.x * b.x * G * G * iw * iw * iw * iw * iw * exp(-1.25 * q * q * q * q) * pow(b.z, r);
}

float normalisation(float s) {
  float s2 = s * s, s3 = s2 * s, s4 = s3 * s;
  if (s < 5.0) return -0.000564 * s4 + 0.00776 * s3 - 0.044 * s2 + 0.192 * s + 0.163;
  return -4.80e-08 * s4 + 1.07e-05 * s3 - 9.53e-04 * s2 + 5.90e-02 * s + 3.93e-01;
}

float directional(float theta, float w, vec4 a, vec4 b) {
  float x = w / b.y;
  float s = x > 1.0 ? 9.77 * pow(x, -2.5) : 6.97 * pow(x, 5.0);
  s += 16.0 * tanh(min(x, 20.0)) * a.w * a.w;
  float t = theta - a.y;
  float cosine2s = normalisation(s) * pow(abs(cos(0.5 * t)), 2.0 * s);
  return mix(2.0 / PI * cos(t) * cos(t), cosine2s, a.z);
}

vec2 h0(ivec2 id, int c) {
  float L = uLength[c];
  float dk = 2.0 * PI / L;
  vec2 k = vec2(id - N / 2) * dk;
  float kl = length(k);
  float lo = c == 0 ? 1e-4 : uCut[c - 1];
  float hi = c == 3 ? 1e4 : uCut[c];
  if (kl < lo || kl > hi) return vec2(0.0);
  float w = omega(kl);
  float dwdk = (G + 3.0 * ST * kl * kl) / (2.0 * w);
  float theta = atan(k.y, k.x);
  float S = 0.0;
  for (int i = 0; i < 2; i++) {
    if (uSpecA[i].x <= 0.0) continue;
    float fade = c == 3 ? uCapFade : uSpecB[i].w;
    S += jonswap(w, uSpecA[i], uSpecB[i]) * directional(theta, w, uSpecA[i], uSpecB[i])
       * exp(-fade * fade * kl * kl);
  }
  return gauss(id, c) * sqrt(2.0 * S * dwdk / kl * dk * dk);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int c = p.y / N;
  ivec2 id = ivec2(p.x, p.y - c * N);
  vec2 a = h0(id, c);
  vec2 b = h0((N - id) % N, c);
  outColor = vec4(a, b.x, -b.y); // h0(k), conj(h0(-k))
}`,ts=Ut+`
uniform highp sampler2D uH0;
uniform vec4 uLength;
uniform float uTime;
layout(location = 0) out vec4 out0;
layout(location = 1) out vec4 out1;

// two real fields packed as one complex spectrum: IFFT(A + iB) = a + ib
vec2 pack2(vec2 a, vec2 b) { return vec2(a.x - b.y, a.y + b.x); }

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int c = p.y / N;
  vec2 k = vec2(ivec2(p.x, p.y - c * N) - N / 2) * (2.0 * PI / uLength[c]);
  float kl = length(k);
  float ik = kl > 1e-6 ? 1.0 / kl : 0.0;
  const float W0 = 2.0 * PI / ${_i.toFixed(1)};
  // \u03C9 = n\xB7W0; phase reduced to [0, 2\u03C0) before sin/cos (the capillary cascade reaches \u03C9 \u2248 130)
  float ph = 2.0 * PI * fract(floor(omega(kl) / W0) * (uTime / ${_i.toFixed(1)}));
  vec2 e = vec2(cos(ph), sin(ph));
  vec4 h0 = texelFetch(uH0, p, 0);
  vec2 h = cmul(h0.xy, e) + cmul(h0.zw, vec2(e.x, -e.y));
  vec2 ih = vec2(-h.y, h.x);

  vec2 dx = ih * k.x * ik, dz = ih * k.y * ik;
  vec2 dxdx = -h * k.x * k.x * ik, dzdz = -h * k.y * k.y * ik, dxdz = -h * k.x * k.y * ik;
  vec2 dydx = ih * k.x, dydz = ih * k.y;

  out0 = vec4(pack2(dx, dz), pack2(h, dxdz));
  out1 = vec4(pack2(dydx, dydz), pack2(dxdx, dzdz));
}`,is=Ut+`
uniform highp sampler2D uIn0;
uniform highp sampler2D uIn1;
uniform int uSub;      // sub-transform size 2..N
uniform int uVertical;
layout(location = 0) out vec4 out0;
layout(location = 1) out vec4 out1;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  int i = uVertical == 1 ? p.y % N : p.x;
  int hs = uSub >> 1;
  int e = (i / uSub) * hs + (i & (hs - 1));
  ivec2 pe, po;
  if (uVertical == 1) { int base = p.y - i; pe = ivec2(p.x, base + e); po = ivec2(p.x, base + e + N / 2); }
  else { pe = ivec2(e, p.y); po = ivec2(e + N / 2, p.y); }
  float a = 2.0 * PI * float(i & (uSub - 1)) / float(uSub);
  vec2 tw = vec2(cos(a), sin(a));
  vec4 e0 = texelFetch(uIn0, pe, 0), o0 = texelFetch(uIn0, po, 0);
  vec4 e1 = texelFetch(uIn1, pe, 0), o1 = texelFetch(uIn1, po, 0);
  out0 = vec4(e0.xy + cmul(tw, o0.xy), e0.zw + cmul(tw, o0.zw));
  out1 = vec4(e1.xy + cmul(tw, o1.xy), e1.zw + cmul(tw, o1.zw));
}`,os=Ut+`
uniform highp sampler2D uIn0;
uniform highp sampler2D uIn1;
uniform sampler2D uPrev;
uniform int uCascade;
uniform float uLambda;
uniform float uDt;
uniform float uFoamRecovery;
layout(location = 0) out vec4 outDisp;
layout(location = 1) out vec4 outSlope;

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  ivec2 p = id + ivec2(0, uCascade * N);
  // undo the centred-k frequency shift
  float s = ((id.x + id.y) & 1) == 0 ? 1.0 : -1.0;
  vec4 a = texelFetch(uIn0, p, 0) * s; // Dx, Dz, Dy, Dxz
  vec4 b = texelFetch(uIn1, p, 0) * s; // Dyx, Dyz, Dxx, Dzz
  float dxx = uLambda * b.z, dzz = uLambda * b.w, dxz = uLambda * a.w;
  float jac = (1.0 + dxx) * (1.0 + dzz) - dxz * dxz;
  vec2 slope = b.xy / max(vec2(1.0 + dxx, 1.0 + dzz), vec2(0.2));
  float prev = texelFetch(uPrev, id, 0).w;
  // foam follows the jacobian down instantly and recovers at a dt-based rate
  float turb = min(jac, prev + uDt * uFoamRecovery / max(jac, 0.5));
  outDisp = vec4(uLambda * a.x, a.z, uLambda * a.y, turb);
  outSlope = vec4(slope, slope * slope);
}`;function ro(n,e){let t=e*1e3;return{alpha:.076*Math.pow(Vt*t/(n*n),-.22),peakOmega:22*Math.pow(n*t/(Vt*Vt),-.33)}}var Mi=()=>({windSpeed:9,windDirection:20,fetchKm:120,spreadBlend:.85,windSwell:.25,gamma:3.3,shortWavesFade:.04,capillaryFade:.08,waveScale:1,swellScale:.7,swellWindSpeed:7,swellDirection:-15,swellFetchKm:900,swellSwell:1,choppiness:.85,foamRecovery:.7,timeScale:1}),Xt=class{constructor(e,t=Mi()){this.renderer=e,this.params=t,this.time=0,this.dirty=!0,this.parity=0;let i={type:ke,minFilter:be,magFilter:be,depthBuffer:!1,generateMipmaps:!1},o=Oe*Mt.length;this.h0RT=new J(Oe,o,i);let s={...i,type:ne,count:2};this.ping=new J(Oe,o,s),this.pong=new J(Oe,o,s);let r={type:ne,minFilter:Hi,magFilter:Me,wrapS:st,wrapT:st,generateMipmaps:!0,anisotropy:e.capabilities.getMaxAnisotropy(),depthBuffer:!1,count:2};this.out=Mt.map(()=>[new J(Oe,Oe,r),new J(Oe,Oe,r)]);let a=e.getClearColor(new de),d=e.getClearAlpha();e.setClearColor(0,1);for(let p of this.out)for(let f of p)e.setRenderTarget(f),e.clear(!0,!1,!1);e.setClearColor(a,d),e.setRenderTarget(null);let l=new ce(...Mt);this.initMat=Ee(es,{uSpecA:{value:[new ce,new ce]},uSpecB:{value:[new ce,new ce]},uLength:{value:l},uCut:{value:new ce(...Mt.slice(1).map(p=>2*Math.PI/p*6),0)},uCapFade:{value:0},uSeed:{value:1337}}),this.evolveMat=Ee(ts,{uH0:{value:this.h0RT.texture},uLength:{value:l},uTime:{value:0}}),this.fftMat=Ee(is,{uIn0:{value:null},uIn1:{value:null},uSub:{value:2},uVertical:{value:0}}),this.assembleMat=Ee(os,{uIn0:{value:null},uIn1:{value:null},uPrev:{value:null},uCascade:{value:0},uLambda:{value:1},uDt:{value:0},uFoamRecovery:{value:.45}}),this.quad=new ze(this.initMat),this.lengths=Mt,this.displacement=this.out.map(p=>p[0].textures[0]),this.slope=this.out.map(p=>p[0].textures[1])}updateSpectrum(){let e=this.params,t=this.initMat.uniforms,i=ro(e.windSpeed,e.fetchKm),o=ro(e.swellWindSpeed,e.swellFetchKm),s=ue.degToRad;t.uSpecA.value[0].set(e.waveScale,s(e.windDirection),e.spreadBlend,e.windSwell),t.uSpecB.value[0].set(i.alpha,i.peakOmega,e.gamma,e.shortWavesFade),t.uSpecA.value[1].set(e.swellScale*e.waveScale,s(e.swellDirection),1,e.swellSwell),t.uSpecB.value[1].set(o.alpha,o.peakOmega,e.gamma,e.shortWavesFade),t.uCapFade.value=e.capillaryFade,this.quad.material=this.initMat,this.quad.render(this.renderer,this.h0RT),this.dirty=!1}update(e,t){let i=this.params;t?.begin("sim.evolve"),this.dirty&&this.updateSpectrum(),e*=i.timeScale,this.time=(this.time+e)%_i;let o=this.renderer,s=this.quad;this.evolveMat.uniforms.uTime.value=this.time,s.material=this.evolveMat,s.render(o,this.ping),t?.begin("sim.fft");let r=this.ping,a=this.pong,d=this.fftMat.uniforms;s.material=this.fftMat;for(let f=0;f<2;f++){d.uVertical.value=f;for(let x=1;x<=Ko;x++)d.uSub.value=1<<x,d.uIn0.value=r.textures[0],d.uIn1.value=r.textures[1],s.render(o,a),[r,a]=[a,r]}t?.begin("sim.assemble");let l=this.assembleMat.uniforms;l.uIn0.value=r.textures[0],l.uIn1.value=r.textures[1],l.uLambda.value=i.choppiness,l.uDt.value=e,l.uFoamRecovery.value=i.foamRecovery,s.material=this.assembleMat;let p=this.parity^1;for(let f=0;f<this.out.length;f++)l.uCascade.value=f,l.uPrev.value=this.out[f][this.parity].textures[0],s.render(o,this.out[f][p]),this.displacement[f]=this.out[f][p].textures[0],this.slope[f]=this.out[f][p].textures[1];this.parity=p}};var Nt=6,Ti=32,ss=`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,as=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 fragColor;
`,no=`
uniform sampler2D tSrc;
uniform vec2 uTexel; // source texel size
#ifdef PREFILTER
uniform vec4 uCurve; // threshold-knee, 2*knee, 0.25/knee, threshold
uniform float uClamp;
#endif

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

vec3 tap(vec2 o) {
  vec3 c = texture(tSrc, vUv + o * uTexel).rgb;
#ifdef PREFILTER
  c = max(c, 0.0); // negatives (and NaN on most GPUs) -> 0
  float l = max(luma(c), 1e-4);
  c *= min(1.0, uClamp / l);
  l = min(l, uClamp);
  float q = clamp(l - uCurve.x, 0.0, uCurve.y);
  c *= max(uCurve.z * q * q, l - uCurve.w) / l;
#endif
  return c;
}

void main() {
  vec3 a = tap(vec2(-2.0, 2.0)), b = tap(vec2(0.0, 2.0)), c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0)), e = tap(vec2(0.0, 0.0)), f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0)), k = tap(vec2(1.0, 1.0)), l = tap(vec2(-1.0, -1.0)), m = tap(vec2(1.0, -1.0));
  vec3 g0 = (a + b + d + e) * 0.25, g1 = (b + c + e + f) * 0.25;
  vec3 g2 = (d + e + g + h) * 0.25, g3 = (e + f + h + i) * 0.25;
  vec3 g4 = (j + k + l + m) * 0.25;
#ifdef PREFILTER
  float w0 = 0.125 / (1.0 + luma(g0)), w1 = 0.125 / (1.0 + luma(g1));
  float w2 = 0.125 / (1.0 + luma(g2)), w3 = 0.125 / (1.0 + luma(g3));
  float w4 = 0.5 / (1.0 + luma(g4));
  vec3 r = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
#else
  vec3 r = g4 * 0.5 + (g0 + g1 + g2 + g3) * 0.125;
#endif
  fragColor = vec4(r, 1.0);
}`,rs=`
uniform sampler2D tSrc;
uniform vec2 uTexel; // source (coarser) texel size
void main() {
  vec4 d = uTexel.xyxy * vec4(1.0, 1.0, -1.0, 0.0);
  vec3 s = texture(tSrc, vUv - d.xy).rgb + texture(tSrc, vUv - d.wy).rgb * 2.0 + texture(tSrc, vUv - d.zy).rgb
    + texture(tSrc, vUv + d.zw).rgb * 2.0 + texture(tSrc, vUv).rgb * 4.0 + texture(tSrc, vUv + d.xw).rgb * 2.0
    + texture(tSrc, vUv + d.zy).rgb + texture(tSrc, vUv + d.wy).rgb * 2.0 + texture(tSrc, vUv + d.xy).rgb;
  fragColor = vec4(s * (1.0 / 16.0), 1.0);
}`,ns=`
uniform sampler2D tSrc;
uniform vec2 uJitter; // [0,1)^2
void main() {
  float s = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    vec2 o = (vec2(float(i), float(j)) + uJitter) * 0.25 - 0.5;
    vec3 c = max(texture(tSrc, vUv + o * ${(1/Ti).toFixed(8)}).rgb, 0.0);
    s += log2(clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 1e-4, 64.0));
  }
  fragColor = vec4(s * (1.0 / 16.0), 0.0, 0.0, 1.0);
}`,ls=`
uniform sampler2D tSrc;  // metering target, linear filtered
uniform sampler2D tPrev; // previous 1x1 state
uniform vec2 uK;         // blend factor when scene brightens (x) / darkens (y); 1 = snap
uniform vec2 uRange;     // allowed log2 luminance range (from min/max exposure)
void main() {
  float sum = 0.0;
  for (int j = 0; j < 16; j++) for (int i = 0; i < 16; i++)
    sum += texture(tSrc, (vec2(float(i), float(j)) + 0.5) * (1.0 / 16.0)).r;
  float t = clamp(sum * (1.0 / 256.0), uRange.x, uRange.y);
  float prev = texelFetch(tPrev, ivec2(0), 0).r;
  float k = t > prev ? uK.x : uK.y;
  float s = k >= 1.0 ? t : prev + (t - prev) * k;
  if (isnan(s)) s = t;
  fragColor = vec4(s, 0.0, 0.0, 1.0);
}`,cs=`
uniform sampler2D tHdr;
uniform sampler2D tBloom;
uniform sampler2D tExp;   // 1x1 adapted log2 average luminance
uniform float uExposure;  // exposure compensation (auto) or absolute exposure
uniform float uAuto;      // 1 = auto exposure
uniform vec3 uExpo;       // keyValue, minExposure, maxExposure
uniform float uBloom;
uniform vec2 uLook;       // AgX look: power (contrast), saturation
uniform float uFrame;     // 0..255, dither seed
uniform float uDroplets;  // 0..1
uniform float uTime;      // seconds, wraps at 4096
uniform float uAspect;    // width / height
uniform float uResY;      // height in pixels

const mat3 SRGB_TO_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 REC2020_TO_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 AGX_INSET = mat3(
  vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
  vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
  vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
const mat3 AGX_OUTSET = mat3(
  vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
  vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
  vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
const float AGX_MIN_EV = -12.47393;
const float AGX_MAX_EV = 4.026069;

vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x, x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

vec3 agx(vec3 c) {
  c = AGX_INSET * (SRGB_TO_REC2020 * c);
  c = clamp((log2(max(c, 1e-10)) - AGX_MIN_EV) / (AGX_MAX_EV - AGX_MIN_EV), 0.0, 1.0);
  c = agxContrast(c);
  // AgX "punchy"-style look in the encoded domain
  c = pow(max(c, 0.0), vec3(uLook.x));
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = l + uLook.y * (c - l);
  c = AGX_OUTSET * c;
  return clamp(REC2020_TO_SRGB * pow(max(c, 0.0), vec3(2.2)), 0.0, 1.0);
}

// Dave Hoskins hash without sine
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}

// ---- lens droplets (only evaluated when uDroplets > 0) -----------------------------------------
// All lengths are in screen-height units (p = vUv * vec2(aspect, 1)). Each drop is a tiny lens: the
// image under it is sampled from the mirrored side of its centre, sample = centre - (K-1) * d, so it
// looks inverted and slightly magnified, with a faint dark rim.
const float DROP_K = 1.8;

// d: pixel - drop centre, r: radius. Returns (uv offset, darkening).
vec3 lensDrop(vec2 d, float r) {
  float dist = length(d);
  float cov = clamp((r - dist) * uResY + 0.5, 0.0, 1.0); // 1px AA
  if (cov <= 0.0) return vec3(0.0);
  return vec3(-d * DROP_K * cov, 0.22 * smoothstep(0.6, 1.0, dist / r) * cov);
}

// One drop (at most) per grid cell, kept inside its cell so only the own cell is tested.
vec3 dropLayer(vec2 p, float scale, float density, float seed) {
  vec2 q = p * scale + seed * 17.31;
  vec2 id = floor(q);
  vec3 h = hash33(vec3(id, seed)), g = hash33(vec3(id + 57.0, seed));
  if (h.x > density) return vec3(0.0);
  float fade = clamp((uDroplets - g.x * 0.8) * 6.0, 0.0, 1.0); // drops dry up one by one (order = g.x)
  float rf = mix(0.10, 0.24, h.y * h.y);                          // radius, cell units
  vec2 c = rf + vec2(h.z, g.y) * (1.0 - 2.0 * rf);
  return lensDrop((fract(q) - c) / scale, rf * fade / scale);
}

// A drop sliding down the lens, leaving a thin wet trail above it. speed in cycles/s.
// Head enters above the screen and leaves below with its trail fully off-screen, so the wrap never pops.
vec3 streak(vec2 p, float id, float speed, float amp) {
  const float R = 0.016, L = 0.45, W = 0.0035;
  float u = uTime * speed + id * 0.37;
  float cyc = mod(floor(u), 128.0), f = fract(u);
  f += 0.012 * sin(f * 47.0); // stick-slip
  vec3 h = hash33(vec3(id, cyc, 5.1));
  float x0 = (0.08 + 0.84 * h.x) * uAspect;
  float hy = mix(1.0 + R, -R - L, f);
  float hx = x0 + 0.006 * sin(hy * 14.0 + h.y * 6.28);
  vec3 o = lensDrop(p - vec2(hx, hy), R * amp);
  float ty = p.y - hy;
  if (ty > 0.0 && ty < L) {
    float a = smoothstep(0.0, 0.03, ty) * (1.0 - ty / L) * amp;
    float tx = (p.x - x0 - 0.006 * sin(p.y * 14.0 + h.y * 6.28)) / W;
    float cov = clamp((1.0 - abs(tx)) * W * uResY + 0.5, 0.0, 1.0) * a;
    o += vec3(-tx * W * DROP_K * cov, 0.0, 0.12 * smoothstep(0.5, 1.0, abs(tx)) * cov);
  }
  return o;
}

// Returns (uv offset, darkening).
vec3 droplets() {
  vec2 p = vUv * vec2(uAspect, 1.0);
  float sa = smoothstep(0.0, 0.4, uDroplets);
  vec3 a = dropLayer(p, 6.0, 0.30, 0.0) + dropLayer(p, 10.0, 0.20, 1.0) + dropLayer(p, 17.0, 0.06, 2.0)
    + streak(p, 0.0, 0.0625, sa) + streak(p, 1.0, 0.03125, sa);
  return vec3(a.xy / vec2(uAspect, 1.0), min(a.z, 0.5));
}

void main() {
  float ex = uExposure;
  if (uAuto > 0.5) ex *= clamp(uExpo.x * exp2(-texelFetch(tExp, ivec2(0), 0).r), uExpo.y, uExpo.z);

  vec2 uv = vUv;
  float dark = 0.0;
  if (uDroplets > 0.001) {
    vec3 dr = droplets();
    uv += dr.xy;
    dark = dr.z;
  }

  vec3 c = (texture(tHdr, uv).rgb + texture(tBloom, uv).rgb * uBloom) * (ex * (1.0 - dark));
  vec2 d = (vUv - 0.5) * 1.41421356; // |d|^2 = 1 at corners
  c = agx(c) * (1.0 - 0.08 * dot(d, d));
  vec3 o = mix(pow(c, vec3(1.0 / 2.4)) * 1.055 - 0.055, c * 12.92, vec3(lessThanEqual(c, vec3(0.0031308))));

  // TPDF dither, +-1/255, after sRGB encoding and before the 8-bit store
  vec3 n = hash33(vec3(gl_FragCoord.xy, uFrame)) + hash33(vec3(gl_FragCoord.xy, uFrame + 17.0));
  fragColor = vec4(o + (n - 1.0) * (1.0 / 255.0), 1.0);
}`,ht=(n,e,t={},i={})=>new Ne({glslVersion:Ve,vertexShader:ss,fragmentShader:as+n,uniforms:e,defines:t,depthTest:!1,depthWrite:!1,...i}),Wt=class{params={exposure:1,autoExposure:!0,freezeDither:!1,keyValue:.18,adaptUp:2.5,adaptDown:1,minExposure:.05,maxExposure:20,bloomStrength:.06,bloomThreshold:1,bloomClamp:64,contrast:1.12,saturation:1.3,droplets:0};constructor(e){this.renderer=e,this.geometry=new we,this.geometry.setAttribute("position",new Ze([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new P(this.geometry),this.mesh.frustumCulled=!1,this.camera=new kt(-1,1,1,-1,0,1);let t=()=>({tSrc:{value:null},uTexel:{value:null}});this.matPre=ht(no,{...t(),uCurve:{value:new ce},uClamp:{value:64}},{PREFILTER:1}),this.matDown=ht(no,t()),this.matUp=ht(rs,t(),{},{blending:zt,blendEquation:Di,blendSrc:ot,blendDst:ot}),this.matMeter=ht(ns,{tSrc:{value:null},uJitter:{value:new Z}}),this.matAdapt=ht(ls,{tSrc:{value:null},tPrev:{value:null},uK:{value:new Z(1,1)},uRange:{value:new Z(-8,4)}}),this.matComp=ht(cs,{tHdr:{value:null},tBloom:{value:null},tExp:{value:null},uExposure:{value:1},uAuto:{value:1},uExpo:{value:new _(.18,.05,20)},uBloom:{value:0},uLook:{value:new Z(1,1)},uFrame:{value:0},uDroplets:{value:0},uTime:{value:0},uAspect:{value:1},uResY:{value:1}}),this.levels=[],this.texel=[new Z];for(let s=0;s<Nt;s++)this.levels.push(new J(1,1,{type:ne,format:Ge,minFilter:Me,magFilter:Me,wrapS:fi,wrapT:fi,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1})),this.texel.push(new Z);this.meterRT=new J(Ti,Ti,{type:ne,format:Ge,minFilter:Me,magFilter:Me,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1});let i=e.extensions.has("EXT_color_buffer_float");this.adapt=[0,1].map(()=>new J(1,1,{type:i?ke:ne,format:Ge,minFilter:be,magFilter:be,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1})),this._cur=0,this._snap=!0,this._frame=0,this._time=0;let o=e.getDrawingBufferSize(new Z);this.setSize(o.x,o.y)}setSize(e,t){let i=Math.max(1,Math.floor(e)),o=Math.max(1,Math.floor(t));this.matComp.uniforms.uAspect.value=i/o,this.matComp.uniforms.uResY.value=o,this._snap=!0,this.texel[0].set(1/i,1/o);for(let s=0;s<Nt;s++)i=Math.max(1,Math.floor(i/2)),o=Math.max(1,Math.floor(o/2)),this.levels[s].setSize(i,o),this.texel[s+1].set(1/i,1/o)}_pass(e,t){this.mesh.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.mesh,this.camera)}_blit(e,t,i,o){e.uniforms.tSrc.value=t,e.uniforms.uTexel.value=i,this._pass(e,o)}_meterExposure(e,t){let i=this.params,o=this.matMeter.uniforms,s=this.matAdapt.uniforms,r=this._frame;o.tSrc.value=e,o.uJitter.value.set(r*.7548776662466927%1,r*.5698402909980532%1),this._pass(this.matMeter,this.meterRT);let a=Math.max(i.keyValue,1e-4),d=Math.max(Math.min(i.minExposure,i.maxExposure),1e-4),l=Math.max(i.minExposure,i.maxExposure,1e-4);s.tSrc.value=this.meterRT.texture,s.tPrev.value=this.adapt[this._cur].texture,s.uK.value.set(this._snap?1:1-Math.exp(-t*i.adaptUp),this._snap?1:1-Math.exp(-t*i.adaptDown)),s.uRange.value.set(Math.log2(a/l),Math.log2(a/d)),this._cur^=1,this._pass(this.matAdapt,this.adapt[this._cur]),this._snap=!1}render(e,t=1/60){let i=this.renderer,o=this.params,s=this.levels,r=this.texel;t=t>0?Math.min(t,1):0,o.freezeDither||(this._frame=this._frame+1&255),this._time=(this._time+t)%4096;let a=i.getRenderTarget(),d=i.autoClear,l=i.info.autoReset;i.autoClear=!1,i.info.autoReset=!1,o.autoExposure?this._meterExposure(e,t):this._snap=!0;let p=o.bloomThreshold,f=Math.max(p*.5,1e-4),x=this.matPre.uniforms;if(x.uCurve.value.set(p-f,2*f,.25/f,p),x.uClamp.value=o.bloomClamp,o.bloomStrength>0){this._blit(this.matPre,e,r[0],s[0]);for(let E=1;E<Nt;E++)this._blit(this.matDown,s[E-1].texture,r[E],s[E]);for(let E=Nt-2;E>=0;E--)this._blit(this.matUp,s[E+1].texture,r[E+2],s[E])}let S=this.matComp.uniforms;S.tHdr.value=e,S.tBloom.value=s[0].texture,S.tExp.value=this.adapt[this._cur].texture,S.uExposure.value=o.exposure,S.uAuto.value=o.autoExposure?1:0,S.uExpo.value.set(o.keyValue,Math.min(o.minExposure,o.maxExposure),Math.max(o.minExposure,o.maxExposure)),S.uLook.value.set(o.contrast,o.saturation),S.uBloom.value=o.bloomStrength,S.uFrame.value=this._frame,S.uDroplets.value=Math.min(Math.max(o.droplets,0),1),S.uTime.value=this._time,this._pass(this.matComp,null),i.setRenderTarget(a),i.autoClear=d,i.info.autoReset=l}dispose(){for(let e of this.levels)e.dispose();this.meterRT.dispose();for(let e of this.adapt)e.dispose();for(let e of[this.matPre,this.matDown,this.matUp,this.matMeter,this.matAdapt,this.matComp])e.dispose();this.geometry.dispose()}};var ds=1;function hs(n={}){return{id:ds++,name:"Light",enabled:!0,color:"#8660ff",intensity:170,x:-3,y:5,z:1,targetX:0,targetZ:0,spread:64,focus:.3,softness:.65,size:.25,...n}}var Bt=class{lights=[];selectedId=null;get selected(){return this.lights.find(e=>e.id===this.selectedId)}add(e={}){if(this.lights.length>=4)return null;let t=hs({name:`Light ${this.lights.length+1}`,...e});return this.lights.push(t),this.selectedId=t.id,t}duplicate(){let e=this.selected;if(!e)return null;let{id:t,...i}=e;return this.add({...i,name:`${e.name} copy`,x:Math.min(10,e.x+1)})}remove(){this.lights=this.lights.filter(e=>e.id!==this.selectedId),this.selectedId=this.lights[0]?.id??null}preset(e){this.lights=[],this.selectedId=null,e==="cross"?(this.add({name:"Glacier",color:"#32cfff",x:-4,y:4.5,z:1,targetX:-1.5,intensity:130,spread:66}),this.add({name:"Amber",color:"#ff9e37",x:4,y:5.5,z:-2,targetX:2,targetZ:-1,intensity:200,spread:62})):e==="white"?this.add({name:"White study",color:"#ffffff",x:-2,y:5,z:-2,intensity:180,spread:42,focus:.5,size:.16}):(this.add({name:"Ultraviolet",color:"#7551ff",x:-3,y:4.5,z:-1,intensity:230,spread:78,targetX:-1}),this.add({name:"Blue hour",color:"#2448ff",x:4,y:5,z:1,intensity:145,spread:70,targetX:2,targetZ:-1})),this.selectedId=this.lights[0].id}},Yt=class{generation=0;events=[];lastTime=-1/0;lastPoint=null;add(e,t,i,o,s,r=!1,a={}){if(r&&(i-this.lastTime<.075||this.lastPoint&&Math.hypot(e-this.lastPoint.x,t-this.lastPoint.z)<o*.28))return!1;if(a.feedback){let d=this.events.findIndex(l=>l.feedback);if(this.events.filter(l=>l.feedback).length>=4||this.events.length===16){if(d<0)return!1;this.events.splice(d,1)}}else this.events.length===16&&this.events.shift();return this.events.push({x:e,z:t,time:i,radius:o,strength:s,y:a.y??0,spray:a.spray??(r?.15:1),feedback:!!a.feedback,bodyId:a.bodyId}),a.feedback||(this.lastTime=i,this.lastPoint={x:e,z:t}),!0}active(e){return this.events.filter(t=>e-t.time<18)}clear(){this.events=[],this.lastTime=-1/0,this.lastPoint=null,this.generation++}},lo=()=>({shape:"sphere",preset:"violet",mode:"interact",camera:"surface",paused:!1,waveStrength:.65,direction:24,detail:1.1,choppiness:.8,speed:.7,brushSize:.45,brushStrength:.28,floorDepth:3,floorVisible:!0,exposure:1.05,bloom:.16,clarity:.8,scattering:.45,caustics:1,resolution:1,causticQuality:384});var ps=100*1024*1024,us=512*1024*1024,Qt=16;function fs(n){return Math.max(1,Math.ceil(Math.max(n.triangles/125e3,n.drawCalls/16,n.bytes/(32*1024*1024))))}function Zt(n,e=null){let t=n.reduce((o,s)=>o+(s.cost??1),0),i=e?.cost??1;return{used:t,cost:i,remaining:Math.max(0,Math.floor((Qt-t)/i))}}function ms(n){let e=new DataView(n);if(n.byteLength<20||e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2||e.getUint32(8,!0)!==n.byteLength)throw new Error("This is not a valid GLB 2.0 file.");let t=e.getUint32(12,!0);if(e.getUint32(16,!0)!==1313821514||t+20>n.byteLength)throw new Error("The GLB file is incomplete.");let i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,t)));if([...i.buffers??[],...i.images??[]].some(s=>s.uri&&!s.uri.startsWith("data:")))throw new Error("Export a self-contained GLB with embedded geometry and textures.");let o=new Set(["KHR_materials_unlit","KHR_mesh_quantization","EXT_meshopt_compression","KHR_texture_transform","KHR_materials_clearcoat","KHR_materials_dispersion","KHR_materials_ior","KHR_materials_sheen","KHR_materials_specular","KHR_materials_transmission","KHR_materials_volume","KHR_materials_emissive_strength","KHR_materials_iridescence","KHR_materials_anisotropy","EXT_texture_webp","EXT_texture_avif","EXT_mesh_gpu_instancing"]);for(let s of i.extensionsRequired??[])if(!o.has(s))throw new Error(`This model requires ${s}. Export a GLB with uncompressed geometry and PNG or JPEG textures to preserve its appearance.`);if((i.meshes??[]).some(s=>s.primitives.some(r=>r.extensions?.KHR_draco_mesh_compression)))throw new Error("Export the GLB without Draco compression; geometry and textures will be kept at full detail.");if((i.textures??[]).some(s=>s.extensions?.KHR_texture_basisu))throw new Error("Export the GLB with PNG or JPEG textures instead of KTX2 textures.");return n}function $t(n){let e=new Set,t=new Set,i=new Set;n?.scene?.traverse(s=>{s.geometry&&e.add(s.geometry);for(let r of Array.isArray(s.material)?s.material:[s.material])if(r){t.add(r);for(let a of Object.values(r))a?.isTexture&&i.add(a)}});for(let s of e)s.dispose();for(let s of t)s.dispose();let o=new Set;for(let s of i)s.source?.data&&o.add(s.source.data),s.dispose();for(let s of o)s.close?.()}function xs(n,e){n.updateMatrixWorld(!0);let t=new ji().setFromObject(n,!0),i=t.getSize(new _),o=t.getCenter(new _),s=Math.max(i.x,i.y,i.z),r=new Set,a=new Set,d=0,l=0,p=0,f=0,x=!1;n.traverseVisible(u=>{if(u.isLine||u.isPoints)throw new Error("Export this model as triangle meshes; line and point primitives are not supported.");if(!u.isMesh)return;let h=u.geometry,y=h.attributes.position;if(!y)return;for(let g=0;g<y.count;g++)if(!Number.isFinite(y.getX(g)+y.getY(g)+y.getZ(g)))throw new Error("The model contains invalid coordinates.");d+=Math.floor((h.index?.count??y.count)/3)*(u.isInstancedMesh?u.count:1);let m=Array.isArray(u.material)?u.material:[u.material];x||=m.some(g=>g.isMeshBasicMaterial),l+=Math.max(1,h.groups.length)*(m.some(g=>g.transmission>0)?3:1);for(let g of[h.index,...Object.values(h.attributes),...Object.values(h.morphAttributes).flat(),u.instanceMatrix,u.instanceColor]){let M=(g?.data?.array??g?.array)?.buffer;M&&r.add(M)}for(let g of m)for(let M of Object.values(g))M?.isTexture&&a.add(M)});for(let u of r)p+=u.byteLength;let S=new Set;for(let u of a){if(S.has(u.source))continue;S.add(u.source);let h=u.source.data;f=Math.max(f,h?.width??0,h?.height??0),p+=(h?.width??1)*(h?.height??1)*4*(u.generateMipmaps?4/3:1)}if(!d)throw new Error("No usable triangle mesh was found in this file.");if(!Number.isFinite(s)||s<1e-8)throw new Error("The model has invalid bounds.");let E={triangles:d,drawCalls:l,bytes:p,maxTextureDimension:f},b=fs(E);if(b>Qt)throw new Error("This model exceeds the scene budget at full detail. Export a lighter copy, or use fewer/lower-resolution textures. No detail has been reduced.");let A=new Xe,H=new Xe;return H.position.copy(o).negate(),H.add(n),A.add(H),A.scale.setScalar(1/s),A.updateMatrixWorld(!0),{name:e,scene:A,extent:i.divideScalar(s),stats:E,cost:b,unlit:x,lighting:"studio",sourceTriangles:d}}async function co(n,e=()=>{}){if(!n||n.size>ps)throw new Error("Choose a model smaller than 100 MB.");let t=n.name.split(".").pop().toLowerCase();if(!["glb","obj","stl"].includes(t))throw new Error("Choose a GLB, OBJ, or STL file.");let i;try{if(e("Reading original geometry and materials\u2026"),t==="obj"){let{OBJLoader:o}=await import("./chunks/OBJLoader-JDMNI4YZ.js"),s=await n.text();if(/^\s*mtllib\s+/m.test(s))throw new Error("This OBJ references a separate material file. Export a GLB with embedded materials and textures to keep its appearance.");i=new o().parse(s)}else if(t==="stl"){let{STLLoader:o}=await import("./chunks/STLLoader-M47MPSAF.js"),s=new o().parse(await n.arrayBuffer());i=new Xe,i.add(new P(s,new At({color:12896464,roughness:.45,vertexColors:!!s.attributes.color})))}else{let[{GLTFLoader:o},{MeshoptDecoder:s}]=await Promise.all([import("./chunks/GLTFLoader-AY75GM3H.js"),import("./chunks/meshopt_decoder.module-AS77BMSU.js")]),r=new Wi,a=!1;if(r.onError=()=>{a=!0},r.setURLModifier(l=>{if(l.startsWith("blob:")||l.startsWith("data:"))return l;throw new Error("Export a self-contained GLB with embedded textures.")}),i=(await new o(r).setMeshoptDecoder(s).parseAsync(ms(await n.arrayBuffer()),"")).scene,a)throw new Error("A model texture could not be opened. Export a GLB with embedded PNG or JPEG textures.")}return e("Checking scene capacity\u2026"),xs(i,n.name)}catch(o){throw i&&$t({scene:i}),o}}var Gt=class{models=[];revision=0;nextId=1;constructor(e=1/0){this.maxTextureSize=e}add(e){if(e.stats.maxTextureDimension>this.maxTextureSize)throw new Error(`A model texture exceeds this device\u2019s ${this.maxTextureSize}px limit. Export smaller textures; this upload has not been resized.`);if(this.models.reduce((i,o)=>i+o.stats.bytes,0)+e.stats.bytes>us)throw new Error("The model library is full. Remove an uploaded model to free memory.");let t={...e,id:`model-${this.nextId++}`};return this.models.push(t),this.revision++,t}get(e){return this.models.find(t=>t.id===e)}remove(e){let t=this.get(e);this.models=this.models.filter(i=>i.id!==e),$t(t),this.revision++}};var me=Qt,Re=.35,Pe=1.5,gs=1.2,De=["sphere","pyramid","cube"],Kt=n=>Re+(Pe-Re)*Math.min(1,Math.max(0,n/gs)),Se=(n,e,t)=>Math.max(e,Math.min(t,n)),O=(n,e,t)=>new _(n,e,t),Jt=class{generation=0;current=null;pending=new Set;begin(e,t,i){if(this.current)return null;let o={kind:e,start:t,pointerId:i,generation:this.generation,hit:null,end:null};return this.current=o,this.pending.add(o),o}relocate(e){return e!==this.current?null:(e.revision=(e.revision??0)+1,e.resolved=!1,e.revision)}resolve(e,t,i=0){return!this.pending.has(e)||e.generation!==this.generation||i!==(e.revision??0)?null:(e.hit=t,e.resolved=!0,this.finish(e))}release(e,t){let i=this.current;return!i||i.pointerId!==e?null:(i.end=t,this.current=null,this.finish(i))}finish(e){return!e.resolved||e.end===null?null:(this.pending.delete(e),e.hit?{kind:e.kind,hit:e.hit,size:Kt(e.end-e.start)}:null)}preview(e){let t=this.current;return t?.hit?{kind:t.kind,hit:t.hit,size:Kt(e-t.start)}:null}cancel(){this.generation++,this.current=null,this.pending.clear()}},Ri=[];for(let n of[-.5,.5])for(let e of[-.5,.5])for(let t of[-.5,.5])Ri.push(O(n,e,t));var zi=[O(-.5,-.25,-.5),O(.5,-.25,-.5),O(.5,-.25,.5),O(-.5,-.25,.5),O(0,.75,0)],ft={cube:{vertices:Ri,normals:[O(1,0,0),O(0,1,0),O(0,0,1)],edges:[O(1,0,0),O(0,1,0),O(0,0,1)],volume:1,bottom:.5},pyramid:{vertices:zi,normals:[O(0,-1,0),O(1,.5,0).normalize(),O(-1,.5,0).normalize(),O(0,.5,1).normalize(),O(0,.5,-1).normalize()],edges:[O(1,0,0),O(0,0,1),...zi.slice(0,4).map(n=>zi[4].clone().sub(n).normalize())],volume:1/3,bottom:.25},sphere:{vertices:[],normals:[],edges:[],volume:Math.PI/6,bottom:.5}};function ys(n){let e=[],t=ft[n].bottom;for(let i=0;i<4;i++)for(let o=0;o<4;o++)for(let s=0;s<4;s++){let r=O((i+.5)/4-.5,(o+.5)/4-t,(s+.5)/4-.5);n==="sphere"&&r.length()>.5||n==="pyramid"&&Math.max(Math.abs(r.x),Math.abs(r.z))+.5*r.y>.375||e.push(r)}return e}for(let n of De)ft[n].samples=ys(n);function vs(n){let e=n.extent.clone().max(O(.04,.04,.04));return{...ft.cube,vertices:Ri.map(t=>t.clone().multiply(e)),samples:ft.cube.samples.map(t=>t.clone().multiply(e)),volume:e.x*e.y*e.z,bottom:e.y/2}}function pt(n){let e=n.geometry??ft[n.kind];return{vertices:e.vertices.map(t=>t.clone().multiplyScalar(n.size).applyQuaternion(n.rotation).add(n.position)),normals:e.normals.map(t=>t.clone().applyQuaternion(n.rotation)),edges:e.edges.map(t=>t.clone().applyQuaternion(n.rotation))}}function ut(n,e,t){if(n.kind==="sphere"){let s=n.position.dot(t);return[s-n.size/2,s+n.size/2]}let i=1/0,o=-1/0;for(let s of e.vertices){let r=s.dot(t);i=Math.min(i,r),o=Math.max(o,r)}return[i,o]}function bs(n,e){let t=e.position.clone().sub(n.position);if(t.length()>n.radius+e.radius)return null;if(n.kind==="sphere"&&e.kind==="sphere"){let d=t.length(),l=(n.size+e.size)/2-d;return l>0?{normal:d>1e-6?t.divideScalar(d):O(1,0,0),depth:l}:null}let i=pt(n),o=pt(e),s=[...i.normals,...o.normals];for(let d of i.edges)for(let l of o.edges)s.push(d.clone().cross(l));if(n.kind==="sphere"||e.kind==="sphere"){let d=n.kind==="sphere"?n.position:e.position,l=n.kind==="sphere"?o:i;for(let p of l.vertices){s.push(p.clone().sub(d));for(let f of l.edges){let x=d.clone().sub(p);s.push(x.addScaledVector(f,-x.dot(f)))}}}let r=1/0,a=null;for(let d of s){if(d.lengthSq()<1e-9)continue;d.normalize();let l=ut(n,i,d),p=ut(e,o,d),f=Math.min(l[1]-p[0],p[1]-l[0]);if(f<=0)return null;f<r&&(r=f,a=d.clone(),t.dot(a)<0&&a.negate())}return a?{normal:a,depth:r}:null}var ei=class{bodies=[];selectedId=null;get selected(){return this.bodies.find(e=>e.id===this.selectedId)??null}select(e){return this.selectedId=this.bodies.some(t=>t.id===e)?e:null,this.selected}generation=0;nextId=1;accumulator=0;lastQueryTime=-1/0;time=0;moveSession=null;add(e,t,i,o=null){if(!De.includes(e)&&o?.id!==e)throw new Error("Unknown shape");if(i=Se(i,Re,o?3:Pe),!Zt(this.bodies,o).remaining)if(!o&&this.bodies.length===me&&this.bodies.every(p=>De.includes(p.kind)))this.bodies.shift();else return null;let s=o?vs(o):ft[e],r=this.nextId++,a=O(Se(t.x,-9,9),t.y+2+s.bottom*i,Se(t.z,-9,9)),d={id:r,kind:e,size:i,cost:o?.cost??1,geometry:s,position:a,velocity:O(0,0,0),rotation:new ae().setFromAxisAngle(O(0,1,0),r*2.4),angularVelocity:O(0,0,0),entered:!1,mass:s.volume*i**3*.38,radius:e==="sphere"?i/2:Math.max(...s.vertices.map(p=>p.length()))*i,samples:s.samples.map(p=>p.clone().multiplyScalar(i)),water:s.samples.map(()=>({height:t.y,x:a.x,z:a.z,sx:0,sz:0,vy:0}))};o&&d.rotation.identity();let l=O(0,0,0);for(let p of d.samples)l.add(O(p.y*p.y+p.z*p.z,p.x*p.x+p.z*p.z,p.x*p.x+p.y*p.y));return l.multiplyScalar(d.mass/d.samples.length),d.invInertia=O(1/Math.max(l.x,1e-5),1/Math.max(l.y,1e-5),1/Math.max(l.z,1e-5)),this.bodies.push(d),this.selectedId=d.id,this.generation++,d}resizeModel(e,t){let i=this.bodies.find(o=>o.id===e);return!i||De.includes(i.kind)?!1:this.resizeBody(e,t)}resizeBody(e,t){let i=this.bodies.find(r=>r.id===e);if(!i||!Number.isFinite(t))return!1;this.endMove();let o=Se(t,Re,De.includes(i.kind)?Pe:3),s=o/i.size;i.size=o,i.radius*=s,i.mass*=s**3,i.invInertia.divideScalar(s**5);for(let r of i.samples)r.multiplyScalar(s);return i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),this.generation++,!0}setSuspended(e,t){let i=this.bodies.find(o=>o.id===e);return i?(this.endMove(),i.suspended=!!t,i.velocity.set(0,0,0),i.angularVelocity.set(0,0,0),t||(i.poseAngles=null,this.rearmImpact(i)),this.generation++,!0):!1}rearmImpact(e){ut(e,pt(e),O(0,1,0))[0]>Math.max(...e.water.map(i=>i.height))+.08&&(e.entered=!1)}constrain(e,t){let i=pt(e);for(let[o,s,r]of[[O(1,0,0),-10,10],[O(0,0,1),-10,10],[O(0,1,0),-t,8]]){let[a,d]=ut(e,i,o);e.position.addScaledVector(o,a<s?s-a:d>r?r-d:0)}}pose(e,t,i=3){let o=this.bodies.find(a=>a.id===e),s=["x","y","z","size","tilt","turn","roll"];if(!o||!Object.keys(t).length||Object.entries(t).some(([a,d])=>!s.includes(a)||!Number.isFinite(d)))return!1;this.endMove(),t.size!==void 0&&this.resizeBody(e,t.size);for(let a of["x","y","z"])t[a]!==void 0&&(o.position[a]=t[a]);let r=o.poseAngles?.clone()??new at().setFromQuaternion(o.rotation,"XYZ");for(let[a,d]of[["tilt","x"],["turn","y"],["roll","z"]])t[a]!==void 0&&(r[d]=Se(t[a],-180,180)*Math.PI/180);return o.rotation.setFromEuler(r).normalize(),o.poseAngles=r,this.constrain(o,i),this.setSuspended(e,!0),!0}remove(e){this.moveSession?.body.id===e&&this.endMove(),this.bodies=this.bodies.filter(t=>t.id!==e),this.selectedId===e&&(this.selectedId=null),this.generation++}clear(){this.endMove(),this.bodies=[],this.selectedId=null,this.generation++,this.accumulator=0,this.lastQueryTime=-1/0}removeModel(e){this.moveSession?.body.kind===e&&this.endMove(),this.bodies=this.bodies.filter(t=>t.kind!==e),this.generation++,this.selected||(this.selectedId=null)}beginMove(e,t,i=new _(0,1,0)){if(this.moveSession)return!1;let o=this.bodies.find(r=>r.id===e);if(!o)return!1;let s=ut(o,pt(o),O(0,1,0)).map(r=>r-o.position.y);return this.moveSession={body:o,hit:t.clone(),normal:i.clone().normalize(),bounds:s,position:o.position.clone(),velocity:o.velocity.clone(),angularVelocity:o.angularVelocity.clone()},o.held=!0,o.velocity.set(0,0,0),o.angularVelocity.set(0,0,0),this.generation++,!0}move(e,t=3){let i=this.moveSession;if(!i)return!1;let o=e.direction.dot(i.normal);if(Math.abs(o)<1e-4)return!1;let s=i.hit.clone().sub(e.origin).dot(i.normal)/o;if(s<0||s>100)return!1;let{body:r,position:a,hit:d}=i,l=e.at(s,new _).sub(d).add(a),p=10-r.radius;return r.position.set(Se(l.x,-p,p),Se(l.y,-t-i.bounds[0]+.01,8-i.bounds[1]),Se(l.z,-p,p)),this.generation++,!0}endMove(e=!1){let t=this.moveSession;if(!t)return;let{body:i}=t;if(e)i.position.copy(t.position),i.velocity.copy(t.velocity),i.angularVelocity.copy(t.angularVelocity);else{let o=Math.max(...i.water.map(s=>s.height));i.position.y+t.bounds[0]>o+.08&&(i.entered=!1)}i.held=!1,this.moveSession=null,this.generation++}query(){let e=[];for(let t of this.bodies)for(let i of t.samples){let o=i.clone().applyQuaternion(t.rotation).add(t.position);e.push(o.x,o.z)}return{generation:this.generation,time:this.time,points:new Float32Array(e)}}ingest(e,t){if(e.generation!==this.generation||e.time<=this.lastQueryTime||t.length!==e.points.length*2)return!1;let i=e.time-this.lastQueryTime,o=0;for(let s of this.bodies)for(let r of s.water){let a=t[o*4],d=e.points[o*2],l=e.points[o*2+1],p=r.height+r.sx*(d-r.x)+r.sz*(l-r.z);r.vy=Number.isFinite(i)&&i>0?Se((a-p)/i,-1,1):0,Object.assign(r,{height:a,sx:t[o*4+1],sz:t[o*4+2],x:d,z:l}),o++}return this.lastQueryTime=e.time,!0}impulse(e,t,i,o=null){for(let s of this.bodies){if(!s.entered||s.held||s.suspended||s.id===o)continue;let r=O(s.position.x-e,0,s.position.z-t),a=r.length();a<.001||a>4||s.velocity.addScaledVector(r.normalize(),Math.min(.7,i)*Math.exp(-a*.8))}}step(e,t,i=()=>{}){if(e<=0)return;let o=1/120;for(this.accumulator+=Math.min(e,.1);this.accumulator>=o;){this.accumulator-=o,this.time+=o;for(let s of this.bodies)this.integrate(s,o,t,i);for(let s=0;s<2;s++)for(let r=0;r<this.bodies.length;r++)for(let a=r+1;a<this.bodies.length;a++)this.collide(this.bodies[r],this.bodies[a])}}integrate(e,t,i,o){if(e.held||e.suspended)return;let s=O(0,-9.81*e.mass,0),r=O(0,0,0),a=e.rotation.clone().invert(),d=!1,l=0;for(let S=0;S<e.samples.length;S++){let E=e.samples[S].clone().applyQuaternion(e.rotation),b=E.clone().add(e.position),A=e.water[S],H=A.height+Se(A.sx*(b.x-A.x)+A.sz*(b.z-A.z),-.25,.25),u=Se((H-b.y)/(e.size/4)+.5,0,1);if(u<=0)continue;d=!0,l=H;let h=e.angularVelocity.clone().cross(E).add(e.velocity),y=e.mass/e.samples.length,m=O(-h.x*y*3.5*u,9.81*y/.38*u-(h.y-A.vy)*y*7*u,-h.z*y*3.5*u);s.add(m),r.add(E.clone().cross(m))}if(d&&!e.entered){e.entered=!0;let S=Se(.12+e.size*Math.max(0,-e.velocity.y)*.09,.15,.8),E={x:e.position.x,z:e.position.z,y:l,radius:e.size*.55,strength:S,bodyId:e.id};o(E),this.impulse(E.x,E.z,S,e.id)}e.velocity.addScaledVector(s,t/e.mass).clampLength(0,10),e.position.addScaledVector(e.velocity,t);let p=r.applyQuaternion(a).multiply(e.invInertia).applyQuaternion(e.rotation);e.angularVelocity.addScaledVector(p,t).multiplyScalar(Math.exp(-t*(d?3:.15))).clampLength(0,4);let f=e.angularVelocity.length();f>1e-6&&e.rotation.premultiply(new ae().setFromAxisAngle(e.angularVelocity.clone().divideScalar(f),f*t)).normalize();let x=pt(e);for(let[S,E,b]of[[O(1,0,0),-10,10],[O(0,0,1),-10,10],[O(0,1,0),-i,1/0]]){let[A,H]=ut(e,x,S),u=A<E?E-A:H>b?b-H:0;if(!u)continue;e.position.addScaledVector(S,u);let h=e.velocity.dot(S);h*u<0&&e.velocity.addScaledVector(S,-h*1.08),e.angularVelocity.multiplyScalar(.95)}}collide(e,t){let i=bs(e,t);if(!i)return;let{normal:o,depth:s}=i,r=e.held||e.suspended?0:1/e.mass,a=t.held||t.suspended?0:1/t.mass,d=r+a;if(!d)return;let l=Math.max(0,s-.001)*.75/d;e.position.addScaledVector(o,-l*r),t.position.addScaledVector(o,l*a);let p=t.velocity.clone().sub(e.velocity).dot(o);if(p>=0)return;let f=-1.08*p/d;e.velocity.addScaledVector(o,-f*r),t.velocity.addScaledVector(o,f*a);let x=t.velocity.clone().sub(e.velocity);x.addScaledVector(o,-x.dot(o));let S=o.clone().cross(x).multiplyScalar(.08);!e.held&&!e.suspended&&e.angularVelocity.add(S),!t.held&&!t.suspended&&t.angularVelocity.sub(S)}};var ho=`
precision highp float;
uniform sampler2D uDisp,uSlope,uSwellDisp,uSwellSlope;
uniform float uWaveStrength;
in vec2 vUv;
out vec4 outColor;
vec3 displacement(vec2 p){return (textureLod(uDisp,p/12.0,0.0).xyz+textureLod(uSwellDisp,p/24.0,0.0).xyz*.24)*uWaveStrength;}
void main(){
  vec2 p=vUv*24.0,q=p;
  for(int i=0;i<3;i++)q=p-displacement(q).xz;
  float h=displacement(q).y;
  vec2 slope=(textureLod(uSlope,q/12.0,.6).xy+textureLod(uSwellSlope,q/24.0,.6).xy*(.24*85.0/24.0))*uWaveStrength;
  float bound=1.0+h*h/4.0;
  outColor=vec4(h/sqrt(bound),slope/pow(bound,1.5),textureLod(uDisp,q/12.0,0.0).w);
}`,mt=`
precision highp float;
precision highp int;
uniform sampler2D uSurface, uDetail;
uniform float uWaveStrength, uDetailStrength, uChoppiness;
uniform int uRippleCount,uTraceSteps;
uniform vec4 uRipples[${16}];
uniform float uRippleSize[${16}];
const float PI = 3.14159265359;
vec3 impact(vec2 p) {
  vec3 result = vec3(0.0);
  for (int i = 0; i < uRippleCount; i++) {
    vec4 e = uRipples[i];
    if(e.w <= 0.0) continue;
    vec2 delta = p - e.xy;
    float r = max(length(delta), 0.001), age = max(e.z, 0.0), L = max(uRippleSize[i],0.1);
    float speed=1.6+0.6*sqrt(L), width=L*0.65+0.16;
    float d=r-speed*age;
    // Outside the Gaussian support the contribution is below a tenth of a
    // millimeter. Skip expensive trig/exp work without changing visible rings.
    if(abs(d)>width*4.0 && (age>0.8 || r>L*3.0))continue;
    // An immediate crater rebounds into a mound, followed by a travelling ring.
    float q=r/L, core=exp(-q*q*1.5);
    float pulse=-exp(-age*12.0)+0.85*exp(-pow((age-0.24)/0.17,2.0));
    float h=e.w*pulse*core;
    float dh=h*(-3.0*r/(L*L));
    float envelope=exp(-d*d/(2.0*width*width));
    float fade=(1.0-exp(-age*14.0))*exp(-age*0.7);
    float k=3.5/width, phase=k*d;
    float amplitude=e.w*0.65*fade*L/(L+r);
    h+=amplitude*envelope*cos(phase);
    dh+=amplitude*envelope*((-d/(width*width)-1.0/(L+r))*cos(phase)-k*sin(phase));
    result+=vec3(h,delta/r*dh);
  }
  // Smooth saturation bounds overlapping impacts, including their derivatives.
  float bound=1.0+result.x*result.x/(0.7*0.7);
  result=vec3(result.x/sqrt(bound),result.yz/pow(bound,1.5));
  return result;
}
// Return height and slopes; rendering, caustics, picks and both physics queries
// all use this same world-space evaluation.
vec3 wave(vec2 p) {
  vec3 field=textureLod(uSurface,p/24.0,0.0).xyz;
  float h=field.x;vec2 slope=field.yz;
  slope += textureLod(uDetail, p / 2.1, 0.7).xy * uDetailStrength * 0.22;
  return vec3(h, slope) + impact(p);
}
vec3 normalAt(vec2 p) { vec3 w=wave(p); return normalize(vec3(-w.y,1.0,-w.z)); }
float hitWater(vec3 ro, vec3 rd) {
  if (abs(rd.y)<0.0001) return -1.0;
  // Restrict the solve to a slab containing all supported wave displacements.
  float a=(-2.8-ro.y)/rd.y, b=(2.8-ro.y)/rd.y;
  float lo=max(0.001,min(a,b)),hi=min(100.0,max(a,b));
  if(hi<=lo)return -1.0;
  float t=clamp(-ro.y/rd.y,lo,hi);
  for(int i=0;i<uTraceSteps;i++) {
    vec3 p=ro+rd*t,w=wave(p.xz);
    float error=p.y-w.x;
    if(abs(error)<0.002)return t;
    if(error*rd.y>0.0)hi=t;else lo=t;
    float derivative=rd.y-dot(w.yz,rd.xz);
    float candidate=t-error/(abs(derivative)<0.02?(derivative<0.0?-0.02:0.02):derivative);
    t=candidate>lo && candidate<hi?candidate:(lo+hi)*0.5;
  }
  return abs((ro+rd*t).y-wave((ro+rd*t).xz).x)<0.06?t:-1.0;
}
`,ti=`
uniform vec3 uLightPos[4], uLightDir[4], uLightColor[4];
uniform vec4 uBeam[4]; // outer cosine, focus, edge softness, source radius
uniform float uDepth, uClarity;
vec3 absorption() { return vec3(0.18,0.075,0.035)/max(uClarity,0.15); }
vec3 lightAt(int i, vec3 p) {
  vec3 d = p-uLightPos[i];
  float dist2 = dot(d,d);
  float c = dot(normalize(d),uLightDir[i]);
  float edge = mix(0.005,0.85,uBeam[i].z);
  float cone = smoothstep(uBeam[i].x,mix(uBeam[i].x,1.0,edge),c);
  float center = pow(clamp((c-uBeam[i].x)/(1.0-uBeam[i].x),0.0,1.0),uBeam[i].y*5.0);
  return uLightColor[i]*cone*mix(1.0,center,uBeam[i].y)/max(dist2,0.3);
}
float fresnel(float cosine) { return 0.02037+0.97963*pow(1.0-clamp(cosine,0.0,1.0),5.0); }
// Schlick alone is inaccurate at the underwater critical angle. Exact dielectric
// Fresnel approaches total internal reflection continuously instead of popping.
float internalFresnel(float cosine) {
  float ci=clamp(cosine,0.0,1.0), st2=1.333*1.333*(1.0-ci*ci);
  if(st2>=1.0)return 1.0;
  float ct=sqrt(1.0-st2);
  float rs=(1.333*ci-ct)/(1.333*ci+ct);
  float rp=(ci-1.333*ct)/(ci+1.333*ct);
  return 0.5*(rs*rs+rp*rp);
}
`,Pi=`
uniform sampler2D uCausticAtlas;
uniform float uAtlasSize, uCausticStrength;
vec3 sliceLight(int i,int slice,vec3 p) {
  vec2 tile=vec2(float(i),float(slice));
  vec2 uv=p.xz/24.0+0.5;
  if(any(lessThan(uv,vec2(0.0))) || any(greaterThan(uv,vec2(1.0)))) return vec3(0.0);
  float pad=2.0/uAtlasSize;
  vec2 lo=(tile+pad)/vec2(4.0,3.0), hi=(tile+1.0-pad)/vec2(4.0,3.0);
  vec2 atlasUv=(tile+uv)/vec2(4.0,3.0);
  float radius=(0.6+uBeam[i].w*(-p.y)/max(uLightPos[i].y,0.5)*uAtlasSize/24.0)/uAtlasSize;
  vec2 off=radius/vec2(4.0,3.0);
  vec3 c=texture(uCausticAtlas,clamp(atlasUv,lo,hi)).rgb*0.4;
  c+=texture(uCausticAtlas,clamp(atlasUv+vec2(off.x,off.y),lo,hi)).rgb*0.15;
  c+=texture(uCausticAtlas,clamp(atlasUv+vec2(-off.x,off.y),lo,hi)).rgb*0.15;
  c+=texture(uCausticAtlas,clamp(atlasUv+vec2(off.x,-off.y),lo,hi)).rgb*0.15;
  c+=texture(uCausticAtlas,clamp(atlasUv-off,lo,hi)).rgb*0.15;
  return c;
}
// Ray integration already averages many samples. Keep its atlas lookup cheap;
// the visible floor uses the source-size filter above at full resolution.
vec3 volumeSlice(int i,int slice,vec3 p) {
  vec2 uv=p.xz/24.0+0.5;
  if(any(lessThan(uv,vec2(0.0))) || any(greaterThan(uv,vec2(1.0))))return vec3(0.0);
  uv=clamp(uv,vec2(1.0/uAtlasSize),vec2(1.0-1.0/uAtlasSize));
  return texture(uCausticAtlas,(vec2(float(i),float(slice))+uv)/vec2(4.0,3.0)).rgb;
}
vec3 waterLight(int i,vec3 p) {
  float d=clamp(-p.y/uDepth,0.0,1.0);
  if(d<0.25) return mix(lightAt(i,vec3(p.x,0.0,p.z))*0.98,volumeSlice(i,0,p),d/0.25);
  if(d<0.55) return mix(volumeSlice(i,0,p),volumeSlice(i,1,p),(d-0.25)/0.3);
  return mix(volumeSlice(i,1,p),volumeSlice(i,2,p),(d-0.55)/0.45);
}
`,po=mt+ti+`
in vec3 position;
uniform int uLightIndex;
uniform float uSliceDepth;
out vec2 vOriginal;
out vec3 vEnergy;
void main() {
  vec2 xz=position.xy*24.0;
  vec3 w=wave(xz), p=vec3(xz.x,w.x,xz.y);
  vec3 n=normalize(vec3(-w.y,1.0,-w.z));
  vec3 incident=normalize(p-uLightPos[uLightIndex]);
  vec3 ray=refract(incident,n,1.0/1.333);
  float travel=max((uSliceDepth+p.y)/max(-ray.y,0.05),0.0);
  vec2 landed=p.xz+ray.xz*travel;
  float incidence=max(dot(-incident,n),0.0);
  vEnergy=lightAt(uLightIndex,p)*incidence*(1.0-fresnel(incidence))*exp(-absorption()*travel);
  vOriginal=xz;
  gl_Position=vec4(landed/12.0,0.0,1.0);
}`,uo=`
precision highp float;
in vec2 vOriginal;
in vec3 vEnergy;
uniform float uAtlasSize;
out vec4 outColor;
void main() {
  vec2 a=dFdx(vOriginal), b=dFdy(vOriginal);
  float ratio=abs(a.x*b.y-a.y*b.x)*pow(uAtlasSize/24.0,2.0);
  outColor=vec4(vEnergy*min(ratio,12.0),0.0);
}`,fo=`
uniform int uShapeCount;
uniform vec4 uShapes[${me}]; // center, size
uniform vec4 uShapeRotation[${me}];
uniform int uShapeKind[${me}]; // sphere, pyramid, cube
int shapeHitIndex;
vec3 rotateQ(vec3 p,vec4 q) {return p+2.0*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
vec4 planeAt(int kind,int j) {
  if(kind==2) {
    if(j==0)return vec4(1,0,0,0.5);if(j==1)return vec4(-1,0,0,0.5);
    if(j==2)return vec4(0,1,0,0.5);if(j==3)return vec4(0,-1,0,0.5);
    if(j==4)return vec4(0,0,1,0.5);return vec4(0,0,-1,0.5);
  }
  if(j==0)return vec4(0,-1,0,0.25);
  if(j==1)return vec4(1,0.5,0,0.375);if(j==2)return vec4(-1,0.5,0,0.375);
  if(j==3)return vec4(0,0.5,1,0.375);return vec4(0,0.5,-1,0.375);
}
float primitive(vec3 ro,vec3 rd,int kind,out vec3 normal) {
  if(kind==0) {
    float b=dot(ro,rd),c=dot(ro,ro)-0.25,d=b*b-c;
    if(d<0.0)return -1.0;
    float t=-b-sqrt(d);if(t<0.001)t=-b+sqrt(d);
    normal=normalize(ro+rd*t);return t;
  }
  float nearT=-1e5,farT=1e5;vec3 nearN=vec3(0),farN=vec3(0);
  for(int j=0;j<6;j++) {
    if(kind==1 && j==5)break;
    vec4 plane=planeAt(kind,j);float denom=dot(plane.xyz,rd),dist=plane.w-dot(plane.xyz,ro);
    if(abs(denom)<0.000001) {if(dist<0.0)return -1.0;continue;}
    float t=dist/denom;
    if(denom<0.0 && t>nearT){nearT=t;nearN=plane.xyz;}
    if(denom>0.0 && t<farT){farT=t;farN=plane.xyz;}
    if(nearT>farT)return -1.0;
  }
  normal=normalize(nearT>0.001?nearN:farN);return nearT>0.001?nearT:farT;
}
float hitShapes(vec3 ro,vec3 rd,float limit,out vec3 normal) {
  float nearest=limit;bool found=false;shapeHitIndex=-1;
  for(int i=0;i<uShapeCount;i++) {
    vec4 body=uShapes[i];vec3 offset=ro-body.xyz;
    // Cheap bounding sphere rejection before transforming a ray into local space.
    float along=-dot(offset,rd),radius=body.w*0.87;
    if(along+radius<0.0 || along-radius>nearest || dot(offset,offset)-along*along>radius*radius)continue;
    vec4 q=uShapeRotation[i],invQ=vec4(-q.xyz,q.w);vec3 n;
    vec3 localOrigin=rotateQ(offset,invQ)/body.w,localDirection=rotateQ(rd,invQ);
    if(uShapeKind[i]==3)continue;
    float t=primitive(localOrigin,localDirection,uShapeKind[i],n)*body.w;
    if(t>0.002 && t<nearest){nearest=t;normal=rotateQ(n,q);found=true;shapeHitIndex=i;}
  }
  return found?nearest:-1.0;
}
`,mo=mt+ti+Pi+fo+`
in vec2 vUv;
uniform vec3 uBackdrop;
uniform mat4 uInverseProjection,uCameraWorld,uViewProjection;
uniform vec3 uCamera;
uniform float uFloorVisible,uScattering;
uniform sampler2D uVolume;
out vec4 outColor;
vec3 rayDirection(vec2 uv) {
  vec4 v=uInverseProjection*vec4(uv*2.0-1.0,1.0,1.0);
  return normalize((uCameraWorld*vec4(v.xyz/v.w,0.0)).xyz);
}
uniform bool uModelsVisible;
uniform sampler2D uModelColor,uModelPosition,uMirrorColor,uMirrorPosition;
uniform mat4 uMirrorProjection;
uniform vec3 uModelMin,uModelMax;
bool layerBounds(vec3 ro,vec3 rd,vec3 boundsMin,vec3 boundsMax,float limit,out float begin,out float end) {
  vec3 safe=mix(vec3(.00001),rd,greaterThan(abs(rd),vec3(.00001)));
  vec3 a=(boundsMin-ro)/safe,b=(boundsMax-ro)/safe,lo=min(a,b),hi=max(a,b);
  begin=max(.005,max(lo.x,max(lo.y,lo.z)));end=min(limit,min(hi.x,min(hi.y,hi.z)));
  return end>begin;
}
float modelLayer(vec3 ro,vec3 rd,float limit,bool reflected,bool wet,out vec4 color) {
  if(!uModelsVisible)return -1.0;
  float begin,end;if(!layerBounds(ro,rd,uModelMin,uModelMax,limit,begin,end))return -1.0;
  mat4 projection=reflected?uMirrorProjection:uViewProjection;
  // Screen-space secondary rays retain full-resolution mesh silhouettes. A
  // mirrored layer supplies reflected surfaces that the primary camera cannot see.
  float previous=begin;
  for(int i=0;i<=48;i++) {
    float f=float(i)/48.0,t=mix(begin,end,f);
    vec3 p=ro+rd*t;vec4 clip=projection*vec4(p,1.0);
    if(clip.w<=0.0)continue;
    vec2 uv=clip.xy/clip.w*.5+.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))){previous=t;continue;}
    vec4 surface=reflected?texture(uMirrorPosition,uv):texture(uModelPosition,uv);
    if(surface.w>.5) {
      float along=dot(surface.xyz-ro,rd);
      float error=length(surface.xyz-(ro+rd*along));
      if(along>0.004 && along<limit && along>=previous-.08 && along<=t+.08 && error<.07) {
        if((surface.y<wave(surface.xz).x)==wet){color=reflected?texture(uMirrorColor,uv):texture(uModelColor,uv);return along;}
      }
    }
    previous=t;
  }
  return -1.0;
}
vec3 floorColor(vec3 p) {
  if(uFloorVisible<0.5 || max(abs(p.x),abs(p.z))>10.0) return uBackdrop * 0.08;
  vec3 light=vec3(0.0);
  for(int i=0;i<4;i++) {
    if(dot(uLightColor[i],vec3(1.0))<0.001) continue;
    light+=sliceLight(i,2,p);
  }
  return light*0.12*uCausticStrength + uBackdrop * 0.08;
}
vec3 volume(vec3 origin,vec3 direction,float distance) {
  vec3 sum=vec3(0.0);
  float stepSize=min(distance,18.0)/12.0;
  for(int j=0;j<12;j++) {
    float t=(float(j)+0.5)*stepSize;
    vec3 p=origin+direction*t;
    if(p.y>0.05 || p.y < -uDepth) continue;
    for(int i=0;i<4;i++) {
      if(dot(uLightColor[i],vec3(1.0))<0.001) continue;
      vec3 ray=normalize(p-uLightPos[i]);
      float mu=dot(-direction,ray), g=0.35;
      float phase=(1.0-g*g)/(4.0*PI*pow(max(1.0+g*g-2.0*g*mu,0.1),1.5));
      sum+=waterLight(i,p)*exp(-absorption()*t)*phase*stepSize*uScattering*0.22;
    }
  }
  return sum;
}
vec3 shapeColor(vec3 p,vec3 n,vec3 view) {
  float waterY=wave(p.xz).x;
  vec3 col=vec3(0.0);bool wet=p.y<waterY;
  for(int i=0;i<4;i++) {
    if(dot(uLightColor[i],vec3(1.0))<0.001)continue;
    vec3 l=normalize(uLightPos[i]-p),h=normalize(l+view);
    vec3 illumination=wet?waterLight(i,p)*uCausticStrength:lightAt(i,p);
    float diffuse=max(dot(n,l),0.0);
    float sheen=pow(max(dot(n,h),0.0),48.0)*0.45;
    col+=illumination*(vec3(0.72,0.74,0.78)*(diffuse+0.055)/PI+sheen);
    // A restrained bounce from the illuminated water keeps satin faces readable
    // outside a spotlight cone; switching all lights off still gives black.
    if(!wet)col+=lightAt(i,vec3(p.x,waterY,p.z))*vec3(0.72,0.74,0.78)*0.045/(1.0+max(0.0,p.y-waterY));
  }
  return col;
}
vec3 throughWater(vec3 p,vec3 ray) {
  float dist=ray.y < -0.001 ? max((-uDepth-p.y)/ray.y,0.0) : 18.0;
  vec3 n;float t=hitShapes(p+ray*0.005,ray,dist,n);
  vec4 modelColor;float modelT=modelLayer(p,ray,t>0.0?t:dist,false,true,modelColor);
  if(modelT>0.0)return modelColor.rgb*exp(-absorption()*modelT);
  if(t>0.0)return shapeColor(p+ray*t,n,-ray)*exp(-absorption()*t);
  return ray.y < -0.001 ? floorColor(p+ray*dist)*exp(-absorption()*dist) : vec3(0.0);
}
vec3 solidAboveWater(vec3 p,vec3 ray,bool reflected) {
  vec3 n;float t=hitShapes(p+ray*0.005,ray,100.0,n);
  vec4 modelColor;float modelT=modelLayer(p,ray,t>0.0?t:100.0,reflected,false,modelColor);
  if(modelT>0.0)return modelColor.rgb;
  return t>0.0?shapeColor(p+ray*t,n,-ray):uBackdrop;
}
vec3 specular(vec3 p,vec3 n,vec3 view) {
  vec3 sum=vec3(0.0);
  float nv=max(dot(n,view),0.001);
  for(int i=0;i<4;i++) {
    if(dot(uLightColor[i],vec3(1.0))<0.001) continue;
    vec3 delta=uLightPos[i]-p, l=normalize(delta), h=normalize(l+view);
    float nl=max(dot(n,l),0.0), nh=max(dot(n,h),0.0), vh=max(dot(view,h),0.0);
    float rough=clamp(0.035+uBeam[i].w/length(delta)*0.7,0.035,0.45);
    float a2=rough*rough, d=nh*nh*(a2-1.0)+1.0;
    float D=a2/(PI*d*d);
    float vis=0.5/max(nl*sqrt(nv*nv*(1.0-a2)+a2)+nv*sqrt(nl*nl*(1.0-a2)+a2),0.001);
    sum+=lightAt(i,p)*D*vis*fresnel(vh)*nl;
  }
  return sum;
}
uniform bool uFluidVisible;
uniform sampler2D uFluidNormal,uFluidPosition,uFluidMirrorNormal,uFluidMirrorPosition;
uniform mat4 uFluidMirrorProjection;
uniform vec3 uFluidMin,uFluidMax;
float fluidLayer(vec3 ro,vec3 rd,float limit,bool reflected,out vec3 position,out vec3 normal) {
  if(!uFluidVisible)return -1.0;
  float begin,end;if(!layerBounds(ro,rd,uFluidMin,uFluidMax,limit,begin,end))return -1.0;
  mat4 projection=reflected?uFluidMirrorProjection:uViewProjection;
  float previous=begin;
  for(int i=0;i<=24;i++) {
    float f=float(i)/24.0,t=mix(begin,end,f);
    vec4 clip=projection*vec4(ro+rd*t,1.0);if(clip.w<=0.0)continue;
    vec2 uv=clip.xy/clip.w*.5+.5;
    if(any(lessThan(uv,vec2(0)))||any(greaterThan(uv,vec2(1)))){previous=t;continue;}
    vec4 surface=reflected?texture(uFluidMirrorPosition,uv):texture(uFluidPosition,uv);
    if(surface.w>.5) {
      float along=dot(surface.xyz-ro,rd),error=length(surface.xyz-(ro+rd*along));
      if(along>.015 && along<limit && along>=previous-.06 && along<=t+.06 && error<.055 && surface.y>wave(surface.xz).x-.025) {
        position=surface.xyz;normal=normalize((reflected?texture(uFluidMirrorNormal,uv):texture(uFluidNormal,uv)).xyz);return along;
      }
    }
    previous=t;
  }
  return -1.0;
}
vec3 fluidEnvironment(vec3 origin,vec3 ray,bool reflected) {
  if(origin.y<wave(origin.xz).x)return throughWater(origin,ray);
  float waterT=hitWater(origin,ray),limit=waterT>0.0?waterT:100.0;
  vec3 on;float ot=hitShapes(origin+ray*.005,ray,limit,on);
  vec4 mc;float mt=modelLayer(origin,ray,ot>0.0?ot:limit,reflected,false,mc);
  if(mt>0.0)return mc.rgb;
  if(ot>0.0)return shapeColor(origin+ray*ot,on,-ray);
  if(waterT>0.0) {
    vec3 waterP=origin+ray*waterT,wn=normalAt(waterP.xz);
    if(dot(wn,-ray)<0.0)wn=-wn;
    float wf=fresnel(dot(wn,-ray));
    return throughWater(waterP,refract(ray,wn,1.0/1.333))*(1.0-wf)+solidAboveWater(waterP,reflect(ray,wn),true)*wf+specular(waterP,wn,-ray);
  }
  return vec3(0.0);
}
vec3 fluidColor(vec3 p,vec3 n,vec3 rd) {
  if(dot(n,-rd)<0.0)n=-n;
  vec3 inside=refract(rd,n,1.0/1.333),exitPoint=p+inside*.16;
  // One optical bounce through the extracted surface. The bounded thickness
  // represents a local sheet; secondary rays use the original model layers.
  vec3 transmitted=fluidEnvironment(exitPoint,inside,false);
  float f=fresnel(dot(n,-rd));
  vec3 reflected=fluidEnvironment(p+reflect(rd,n)*.005,reflect(rd,n),true);
  vec3 col=mix(transmitted*exp(-absorption()*.16),reflected,f)+specular(p,n,-rd);
  for(int i=0;i<4;i++)if(dot(uLightColor[i],vec3(1.0))>.001)col+=lightAt(i,p)*vec3(.004,.008,.012)*(1.0-f);
  return col;
}
vec3 aboveWater(vec3 p,vec3 ray,bool reflected) {
  vec3 n;float limit=hitShapes(p+ray*.005,ray,100.0,n);
  vec4 modelColor;float mt=modelLayer(p,ray,limit>0.0?limit:100.0,reflected,false,modelColor);
  if(mt>0.0)limit=mt;
  vec3 fp,fn;float t=fluidLayer(p,ray,limit>0.0?limit:100.0,reflected,fp,fn);
  return t>0.0?fluidColor(fp,fn,ray):mt>0.0?modelColor.rgb:limit>0.0?shapeColor(p+ray*limit,n,-ray):uBackdrop;
}
`,xo=mo+`
void main() {
  vec3 rd=rayDirection(vUv), ro=uCamera;
  bool underwater=ro.y<wave(ro.xz).x;
  float t=hitWater(ro,rd);
  vec3 col=uBackdrop;
  if(!underwater) {
    if(t>0.0) {
      vec3 p=ro+rd*t, n=normalAt(p.xz);
      if(dot(n,-rd)<0.0) n=-n;
      vec3 ray=refract(rd,n,1.0/1.333);
      float f=fresnel(dot(n,-rd));
      col=throughWater(p,ray)*(1.0-f)+aboveWater(p,reflect(rd,n),true)*f+specular(p,n,-rd);
      col=mix(col,uBackdrop,smoothstep(10.0,15.0,max(abs(p.x),abs(p.z))));
    }
  } else {
    float floorT=rd.y < -0.001 ? (-uDepth-ro.y)/rd.y : 100.0;
    if(t>0.0 && t<floorT) {
      vec3 p=ro+rd*t, n=-normalAt(p.xz);
      if(dot(n,-rd)<0.0) n=-n;
      vec3 exitRay=refract(rd,n,1.333);
      float f=internalFresnel(dot(n,-rd));
      col=throughWater(p,reflect(rd,n))*f;
      if(f<1.0)col+=aboveWater(p,exitRay,false)*(1.0-f);
      if(f<1.0) for(int i=0;i<4;i++) {
        vec3 delta=uLightPos[i]-p;
        float radius=max(uBeam[i].w,0.035)/length(delta);
        float alignment=dot(exitRay,normalize(delta));
        col+=lightAt(i,p)*(1.0-f)*smoothstep(cos(radius*1.8),cos(radius*0.5),alignment)*3.0;
      }
      col=col*exp(-absorption()*t);
    } else col=throughWater(ro,rd);
  }
  vec3 objectNormal;
  float objectT=hitShapes(ro,rd,t>0.0?t:100.0,objectNormal);
  vec3 fog=texture(uVolume,vUv).rgb;
  if(objectT>0.0) {
    col=shapeColor(ro+rd*objectT,objectNormal,-rd);
    if(underwater)col*=exp(-absorption()*objectT);else fog=vec3(0.0);
  }
  if(uModelsVisible) {
    vec4 model=texture(uModelPosition,vUv);
    float modelT=dot(model.xyz-ro,rd),limit=objectT>0.0?objectT:t>0.0?t:100.0;
    if(underwater && rd.y<-.001)limit=min(limit,(-uDepth-ro.y)/rd.y);
    if(model.w>.5 && modelT>0.0 && modelT<limit) {
      vec4 shade=texture(uModelColor,vUv);
      if(underwater)shade.rgb*=exp(-absorption()*modelT);else fog=vec3(0.0);
      col=shade.rgb+col*(1.0-shade.a);objectT=modelT;
    }
  }
  if(uFluidVisible && !underwater) {
    vec4 fluid=texture(uFluidPosition,vUv);
    float fluidT=dot(fluid.xyz-ro,rd),limit=objectT>0.0?objectT:t>0.0?t:100.0;
    if(fluid.w>.5 && fluidT>0.0 && fluidT<limit && fluid.y>wave(fluid.xz).x-.025) {
      col=fluidColor(fluid.xyz,normalize(texture(uFluidNormal,vUv).xyz),rd);fog=vec3(0.0);objectT=fluidT;
    }
  }
  col+=fog;
  float depthT=objectT>0.0?objectT:t>0.0?t:100.0;
  if(underwater && rd.y< -0.001)depthT=min(depthT,(-uDepth-ro.y)/rd.y);
  vec4 clip=uViewProjection*vec4(ro+rd*depthT,1.0);
  gl_FragDepth=clamp(clip.z/clip.w*0.5+0.5,0.0,1.0);
  outColor=vec4(max(col,vec3(0.0)),1.0);
}`,go=mo+`
void main() {
  vec3 ro=uCamera,rd=rayDirection(vUv),col=vec3(0.0);
  float t=hitWater(ro,rd);
  if(ro.y < wave(ro.xz).x) {
    float floorT=rd.y < -0.001 ? max((-uDepth-ro.y)/rd.y,0.0) : 100.0;
    float dist=t>0.0 ? min(t,floorT) : floorT;
    vec3 n;float objectT=hitShapes(ro,rd,dist,n);
    col=volume(ro,rd,objectT>0.0?objectT:dist);
  } else if(t>0.0) {
    vec3 p=ro+rd*t,n=normalAt(p.xz);
    if(dot(n,-rd)<0.0)n=-n;
    vec3 ray=refract(rd,n,1.0/1.333);
    float dist=ray.y < -0.001 ? max((-uDepth-p.y)/ray.y,0.0) : 18.0;
    vec3 objectNormal;float objectT=hitShapes(p+ray*0.005,ray,dist,objectNormal);
    col=volume(p,ray,objectT>0.0?objectT:dist)*(1.0-fresnel(dot(n,-rd)));
    col*=1.0-smoothstep(10.0,15.0,max(abs(p.x),abs(p.z)));
  }
  outColor=vec4(col,1.0);
}`,yo=mt+fo+`
uniform vec3 uRayOrigin,uRayDirection;
uniform bool uPickObjects;
uniform float uDepth;
out vec4 outColor;
void pickScene(){
  vec3 ro=uRayOrigin,rd=uRayDirection;
  float t=hitWater(ro,rd);
  vec3 p=ro+rd*t;
  outColor=vec4(p,t>0.0 && max(abs(p.x),abs(p.z))<10.0 ? 1.0 : 0.0);
  if(!uPickObjects)return;
  vec3 n;float limit=t>0.0?t:100.0;
  bool submerged=ro.y<wave(ro.xz).x;
  if(submerged && rd.y< -0.001)limit=min(limit,(-uDepth-ro.y)/rd.y);
  float objectT=hitShapes(ro,rd,limit,n);
  if(objectT>0.0) {outColor=vec4(ro+rd*objectT,float(shapeHitIndex+2));return;}
  // Pick the visible submerged surface along the same refracted ray as VIEW.
  // Reflections intentionally remain water interactions, not duplicate handles.
  if(t>0.0) {
    n=normalAt(p.xz);if(dot(n,-rd)<0.0)n=-n;
    vec3 ray=refract(rd,n,submerged?1.333:1.0/1.333);
    if(length(ray)<0.001)return;
    vec3 origin=p+ray*0.005;
    float floorT=!submerged && ray.y< -0.001?max((-uDepth-p.y)/ray.y,0.0):100.0;
    objectT=hitShapes(origin,ray,floorT,n);
    if(objectT>0.0)outColor=vec4(origin+ray*objectT,float(shapeHitIndex+2));
  }
}
void main(){
  if(gl_FragCoord.x<1.0){pickScene();return;}
  vec3 ro=uRayOrigin,rd=uRayDirection;float t=hitWater(ro,rd);
  vec3 p=ro+rd*t,n=normalAt(p.xz);if(dot(n,-rd)<0.0)n=-n;
  outColor=gl_FragCoord.x<2.0?vec4(n,ro.y<wave(ro.xz).x?1.0:0.0):vec4(p,t);
}`,Ai=mt+`
uniform sampler2D uQueries;
out vec4 outColor;
void main() {
  vec2 point=texelFetch(uQueries,ivec2(gl_FragCoord.xy),0).xy;
  outColor=vec4(wave(point),1.0);
}`;var oi=class extends P{constructor(e,t,i=!1,o=!1,s=1e4){let r=new we;super(r,t),this.isMarchingCubes=!0;let a=this,d=new Float32Array(36),l=new Float32Array(36),p=new Float32Array(36);this.enableUvs=i,this.enableColors=o,this.init=function(u){this.resolution=u,this.isolation=80,this.size=u,this.size2=this.size*this.size,this.size3=this.size2*this.size,this.halfsize=this.size/2,this.delta=2/this.size,this.yd=this.size,this.zd=this.size2,this.field=new Float32Array(this.size3),this.normal_cache=new Float32Array(this.size3*3),this.palette=new Float32Array(this.size3*3),this.count=0;let h=s*3;this.positionArray=new Float32Array(h*3);let y=new yt(this.positionArray,3);y.setUsage(gt),r.setAttribute("position",y),this.normalArray=new Float32Array(h*3);let m=new yt(this.normalArray,3);if(m.setUsage(gt),r.setAttribute("normal",m),this.enableUvs){this.uvArray=new Float32Array(h*2);let g=new yt(this.uvArray,2);g.setUsage(gt),r.setAttribute("uv",g)}if(this.enableColors){this.colorArray=new Float32Array(h*3);let g=new yt(this.colorArray,3);g.setUsage(gt),r.setAttribute("color",g)}r.boundingSphere=new Fi(new _,1)};function f(u,h,y){return u+(h-u)*y}function x(u,h,y,m,g,M,w,C,k,L){let I=(y-w)/(C-w),R=a.normal_cache;d[h+0]=m+I*a.delta,d[h+1]=g,d[h+2]=M,l[h+0]=f(R[u+0],R[u+3],I),l[h+1]=f(R[u+1],R[u+4],I),l[h+2]=f(R[u+2],R[u+5],I),p[h+0]=f(a.palette[k*3+0],a.palette[L*3+0],I),p[h+1]=f(a.palette[k*3+1],a.palette[L*3+1],I),p[h+2]=f(a.palette[k*3+2],a.palette[L*3+2],I)}function S(u,h,y,m,g,M,w,C,k,L){let I=(y-w)/(C-w),R=a.normal_cache;d[h+0]=m,d[h+1]=g+I*a.delta,d[h+2]=M;let D=u+a.yd*3;l[h+0]=f(R[u+0],R[D+0],I),l[h+1]=f(R[u+1],R[D+1],I),l[h+2]=f(R[u+2],R[D+2],I),p[h+0]=f(a.palette[k*3+0],a.palette[L*3+0],I),p[h+1]=f(a.palette[k*3+1],a.palette[L*3+1],I),p[h+2]=f(a.palette[k*3+2],a.palette[L*3+2],I)}function E(u,h,y,m,g,M,w,C,k,L){let I=(y-w)/(C-w),R=a.normal_cache;d[h+0]=m,d[h+1]=g,d[h+2]=M+I*a.delta;let D=u+a.zd*3;l[h+0]=f(R[u+0],R[D+0],I),l[h+1]=f(R[u+1],R[D+1],I),l[h+2]=f(R[u+2],R[D+2],I),p[h+0]=f(a.palette[k*3+0],a.palette[L*3+0],I),p[h+1]=f(a.palette[k*3+1],a.palette[L*3+1],I),p[h+2]=f(a.palette[k*3+2],a.palette[L*3+2],I)}function b(u){let h=u*3;a.normal_cache[h]===0&&(a.normal_cache[h+0]=a.field[u-1]-a.field[u+1],a.normal_cache[h+1]=a.field[u-a.yd]-a.field[u+a.yd],a.normal_cache[h+2]=a.field[u-a.zd]-a.field[u+a.zd])}function A(u,h,y,m,g){let M=m+1,w=m+a.yd,C=m+a.zd,k=M+a.yd,L=M+a.zd,I=m+a.yd+a.zd,R=M+a.yd+a.zd,D=0,q=a.field[m],N=a.field[M],B=a.field[w],X=a.field[k],U=a.field[C],V=a.field[L],G=a.field[I],te=a.field[R];q<g&&(D|=1),N<g&&(D|=2),B<g&&(D|=8),X<g&&(D|=4),U<g&&(D|=16),V<g&&(D|=32),G<g&&(D|=128),te<g&&(D|=64);let Q=ws[D];if(Q===0)return 0;let K=a.delta,Ae=u+K,_e=h+K,se=y+K;Q&1&&(b(m),b(M),x(m*3,0,g,u,h,y,q,N,m,M)),Q&2&&(b(M),b(k),S(M*3,3,g,Ae,h,y,N,X,M,k)),Q&4&&(b(w),b(k),x(w*3,6,g,u,_e,y,B,X,w,k)),Q&8&&(b(m),b(w),S(m*3,9,g,u,h,y,q,B,m,w)),Q&16&&(b(C),b(L),x(C*3,12,g,u,h,se,U,V,C,L)),Q&32&&(b(L),b(R),S(L*3,15,g,Ae,h,se,V,te,L,R)),Q&64&&(b(I),b(R),x(I*3,18,g,u,_e,se,G,te,I,R)),Q&128&&(b(C),b(I),S(C*3,21,g,u,h,se,U,G,C,I)),Q&256&&(b(m),b(C),E(m*3,24,g,u,h,y,q,U,m,C)),Q&512&&(b(M),b(L),E(M*3,27,g,Ae,h,y,N,V,M,L)),Q&1024&&(b(k),b(R),E(k*3,30,g,Ae,_e,y,X,te,k,R)),Q&2048&&(b(w),b(I),E(w*3,33,g,u,_e,y,B,G,w,I)),D<<=4;let oe,pe,He,ye=0,xe=0;for(;ii[D+xe]!=-1;)oe=D+xe,pe=oe+1,He=oe+2,H(d,l,p,3*ii[oe],3*ii[pe],3*ii[He]),xe+=3,ye++;return ye}function H(u,h,y,m,g,M){let w=a.count*3;if(a.positionArray[w+0]=u[m],a.positionArray[w+1]=u[m+1],a.positionArray[w+2]=u[m+2],a.positionArray[w+3]=u[g],a.positionArray[w+4]=u[g+1],a.positionArray[w+5]=u[g+2],a.positionArray[w+6]=u[M],a.positionArray[w+7]=u[M+1],a.positionArray[w+8]=u[M+2],a.material.flatShading===!0){let C=(h[m+0]+h[g+0]+h[M+0])/3,k=(h[m+1]+h[g+1]+h[M+1])/3,L=(h[m+2]+h[g+2]+h[M+2])/3;a.normalArray[w+0]=C,a.normalArray[w+1]=k,a.normalArray[w+2]=L,a.normalArray[w+3]=C,a.normalArray[w+4]=k,a.normalArray[w+5]=L,a.normalArray[w+6]=C,a.normalArray[w+7]=k,a.normalArray[w+8]=L}else a.normalArray[w+0]=h[m+0],a.normalArray[w+1]=h[m+1],a.normalArray[w+2]=h[m+2],a.normalArray[w+3]=h[g+0],a.normalArray[w+4]=h[g+1],a.normalArray[w+5]=h[g+2],a.normalArray[w+6]=h[M+0],a.normalArray[w+7]=h[M+1],a.normalArray[w+8]=h[M+2];if(a.enableUvs){let C=a.count*2;a.uvArray[C+0]=u[m+0],a.uvArray[C+1]=u[m+2],a.uvArray[C+2]=u[g+0],a.uvArray[C+3]=u[g+2],a.uvArray[C+4]=u[M+0],a.uvArray[C+5]=u[M+2]}a.enableColors&&(a.colorArray[w+0]=y[m+0],a.colorArray[w+1]=y[m+1],a.colorArray[w+2]=y[m+2],a.colorArray[w+3]=y[g+0],a.colorArray[w+4]=y[g+1],a.colorArray[w+5]=y[g+2],a.colorArray[w+6]=y[M+0],a.colorArray[w+7]=y[M+1],a.colorArray[w+8]=y[M+2]),a.count+=3}this.addBall=function(u,h,y,m,g,M){let w=Math.sign(m);m=Math.abs(m);let C=M!=null,k=new de(u,h,y);if(C)try{k=M instanceof de?M:Array.isArray(M)?new de(Math.min(Math.abs(M[0]),1),Math.min(Math.abs(M[1]),1),Math.min(Math.abs(M[2]),1)):new de(M)}catch{k=new de(u,h,y)}let L=this.size*Math.sqrt(m/g),I=y*this.size,R=h*this.size,D=u*this.size,q=Math.floor(I-L);q<1&&(q=1);let N=Math.floor(I+L);N>this.size-1&&(N=this.size-1);let B=Math.floor(R-L);B<1&&(B=1);let X=Math.floor(R+L);X>this.size-1&&(X=this.size-1);let U=Math.floor(D-L);U<1&&(U=1);let V=Math.floor(D+L);V>this.size-1&&(V=this.size-1);let G,te,Q,K,Ae,_e,se,oe,pe,He,ye;for(Q=q;Q<N;Q++)for(Ae=this.size2*Q,oe=Q/this.size-y,pe=oe*oe,te=B;te<X;te++)for(K=Ae+this.size*te,se=te/this.size-h,He=se*se,G=U;G<V;G++)if(_e=G/this.size-u,ye=m/(1e-6+_e*_e+He+pe)-g,ye>0){this.field[K+G]+=ye*w;let xe=Math.sqrt((G-D)*(G-D)+(te-R)*(te-R)+(Q-I)*(Q-I))/L,xt=1-xe*xe*xe*(xe*(xe*6-15)+10);this.palette[(K+G)*3+0]+=k.r*xt,this.palette[(K+G)*3+1]+=k.g*xt,this.palette[(K+G)*3+2]+=k.b*xt}},this.addPlaneX=function(u,h){let y=this.size,m=this.yd,g=this.zd,M=this.field,w,C,k,L,I,R,D,q=y*Math.sqrt(u/h);for(q>y&&(q=y),w=0;w<q;w++)if(R=w/y,L=R*R,I=u/(1e-4+L)-h,I>0)for(C=0;C<y;C++)for(D=w+C*m,k=0;k<y;k++)M[g*k+D]+=I},this.addPlaneY=function(u,h){let y=this.size,m=this.yd,g=this.zd,M=this.field,w,C,k,L,I,R,D,q,N=y*Math.sqrt(u/h);for(N>y&&(N=y),C=0;C<N;C++)if(R=C/y,L=R*R,I=u/(1e-4+L)-h,I>0)for(D=C*m,w=0;w<y;w++)for(q=D+w,k=0;k<y;k++)M[g*k+q]+=I},this.addPlaneZ=function(u,h){let y=this.size,m=this.yd,g=this.zd,M=this.field,w,C,k,L,I,R,D,q,N=y*Math.sqrt(u/h);for(N>y&&(N=y),k=0;k<N;k++)if(R=k/y,L=R*R,I=u/(1e-4+L)-h,I>0)for(D=g*k,C=0;C<y;C++)for(q=D+C*m,w=0;w<y;w++)M[q+w]+=I},this.setCell=function(u,h,y,m){let g=this.size2*y+this.size*h+u;this.field[g]=m},this.getCell=function(u,h,y){let m=this.size2*y+this.size*h+u;return this.field[m]},this.blur=function(u=1){let h=this.field,y=h.slice(),m=this.size,g=this.size2;for(let M=0;M<m;M++)for(let w=0;w<m;w++)for(let C=0;C<m;C++){let k=g*C+m*w+M,L=y[k],I=1;for(let R=-1;R<=1;R+=2){let D=R+M;if(!(D<0||D>=m))for(let q=-1;q<=1;q+=2){let N=q+w;if(!(N<0||N>=m))for(let B=-1;B<=1;B+=2){let X=B+C;if(X<0||X>=m)continue;let U=g*X+m*N+D,V=y[U];I++,L+=u*(V-L)/I}}}h[k]=L}},this.reset=function(){for(let u=0;u<this.size3;u++)this.normal_cache[u*3]=0,this.field[u]=0,this.palette[u*3]=this.palette[u*3+1]=this.palette[u*3+2]=0},this.update=function(){this.count=0;let u=this.size-2;for(let h=1;h<u;h++){let y=this.size2*h,m=(h-this.halfsize)/this.halfsize;for(let g=1;g<u;g++){let M=y+this.size*g,w=(g-this.halfsize)/this.halfsize;for(let C=1;C<u;C++){let k=(C-this.halfsize)/this.halfsize,L=M+C;A(k,w,m,L,this.isolation)}}}this.geometry.setDrawRange(0,this.count),r.getAttribute("position").needsUpdate=!0,r.getAttribute("normal").needsUpdate=!0,this.enableUvs&&(r.getAttribute("uv").needsUpdate=!0),this.enableColors&&(r.getAttribute("color").needsUpdate=!0),this.count/3>s&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")},this.init(e)}},ws=new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),ii=new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);var si=1/90,et=.095,tt=et*2.1,Es=n=>Math.max(480,1200-n.reduce((e,t)=>e+(t.cost??1),0)*45),Be=tt,Le=Be*Be,qe=(n,e,t)=>Math.max(e,Math.min(t,n)),vo=n=>n<Le?(1-n/Le)**3:0,ri=0;for(let n=-2;n<=2;n++)for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)ri+=vo((n*n+e*e+t*t)*et**2);var ai=(n,e,t)=>(n+1024)*4194304+(e+1024)*2048+t+1024,ge=new _;function Ss(n){if(n.kind==="sphere")return{radius:n.size*.5,inside:(a,d)=>Math.hypot(a,d)<n.size*.5+.025};let e=n.geometry.vertices.map(a=>a.clone().multiplyScalar(n.size).applyQuaternion(n.rotation)).sort((a,d)=>a.x-d.x||a.z-d.z),t=(a,d,l)=>(d.x-a.x)*(l.z-a.z)-(d.z-a.z)*(l.x-a.x),i=a=>{let d=[];for(let l of a){for(;d.length>=2&&t(d.at(-2),d.at(-1),l)<=0;)d.pop();d.push(l)}return d},o=i(e),s=i([...e].reverse()),r=[...o.slice(0,-1),...s.slice(0,-1)];return{radius:Math.max(...e.map(a=>Math.hypot(a.x,a.z))),inside:(a,d)=>r.every((l,p)=>{let f=r[(p+1)%r.length];return(f.x-l.x)*(d-l.z)-(f.z-l.z)*(a-l.x)>=-.025*Math.hypot(f.x-l.x,f.z-l.z)})}}function _s(n,e){if(ge.set(n.x,n.y,n.z).sub(e.position),ge.lengthSq()>(e.radius+et)**2)return!1;ge.applyQuaternion(e.rotation.clone().conjugate());let t=et*.28;if(e.kind==="sphere"){let i=e.size*.5+t,o=ge.length();if(o>=i)return!1;o<1e-6?ge.set(0,i,0):ge.multiplyScalar(i/o)}else{let i=1/0,o=null;for(let s of e.geometry.normals){let r=-1/0;for(let d of e.geometry.vertices)r=Math.max(r,d.dot(s)*e.size);let a=r+t-ge.dot(s);if(a<=0)return!1;if(a<i&&(i=a,o=s),e.geometry.normals.length===3){let d=r+t+ge.dot(s);if(d<=0)return!1;d<i&&(i=d,o=s.clone().negate())}}if(!o)return!1;ge.addScaledVector(o,i)}return ge.applyQuaternion(e.rotation).add(e.position),n.x=ge.x,n.y=ge.y,n.z=ge.z,!0}var ni=class{particles=[];generation=0;nextId=1;time=0;accumulator=0;revision=0;budget=1200;seen=new WeakSet;rippleGeneration=-1;returned=0;returnPool=[];lastReturn=0;lastQueryTime=-1/0;clear(){this.particles=[],this.returnPool=[],this.accumulator=0,this.lastQueryTime=-1/0,this.generation++,this.revision++}sync(e,t,i,o){this.rippleGeneration!==e.generation&&(this.clear(),this.rippleGeneration=e.generation),this.budget=Es(i);for(let s of e.active(t))this.seen.has(s)||(this.seen.add(s),o&&s.spray>0&&t-s.time<.15&&t>=s.time&&this.emit(s,s.bodyId===void 0?null:i.find(r=>r.id===s.bodyId)))}emit(e,t=null){let i=this.budget-this.particles.length;if(i<24)return 0;let o=t?Ss(t):null,s=o?Math.min(3,o.radius+.22):qe(e.radius,.15,.9),r=qe(Math.sqrt(e.strength/.28),.35,1.7),a=qe(e.spray??1,.1,1),d=Math.min(i,Math.round((140+s*260)*a)),l=[],p=et;for(let f=0;f<3;f++)for(let x=-Math.ceil(s/p);x<=Math.ceil(s/p);x++)for(let S=-Math.ceil(s/p);S<=Math.ceil(s/p);S++){let E=x*p,b=S*p,A=Math.hypot(E,b);if(A>s||A<s*.35||o?.inside(E,b))continue;let H=Math.atan2(b,E),u=1+.18*Math.sin(H*5+e.x)+.12*Math.cos(H*3-e.z);l.push({id:this.nextId++,x:e.x+E,y:(e.y??0)+(f+.2)*p,z:e.z+b,vx:E/Math.max(A,.01)*r*.85,vy:(.3+4.2*(A/s)**2)*r*u*Math.sqrt(a),vz:b/Math.max(A,.01)*r*.85,age:0,water:e.y??0,sx:0,sz:0,waterX:e.x+E,waterZ:e.z+b,lambda:0,density:0,neighbors:[]})}return l.sort((f,x)=>Math.hypot(f.x-e.x,f.z-e.z)-Math.hypot(x.x-e.x,x.z-e.z)),this.particles.push(...l.slice(0,d)),this.revision++,Math.min(d,l.length)}step(e,t=[],i=3,o=()=>{}){if(!(e<=0))for(this.accumulator+=Math.min(e,.1);this.accumulator+1e-10>=si;)this.advance(si,t,i,o),this.accumulator-=si,this.time+=si}advance(e,t,i,o){let s=this.particles;if(!s.length)return;let r=new Map;for(let l of s){l.ox=l.x,l.oy=l.y,l.oz=l.z,l.vy-=9.81*e,l.x+=l.vx*e,l.y+=l.vy*e,l.z+=l.vz*e,l.age+=e;let p=ai(Math.floor(l.x/Be),Math.floor(l.y/Be),Math.floor(l.z/Be));r.has(p)||r.set(p,[]),r.get(p).push(l)}for(let l of s){l.neighbors.length=0;let p=Math.floor(l.x/Be),f=Math.floor(l.y/Be),x=Math.floor(l.z/Be);for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++)for(let b=-1;b<=1;b++){let A=r.get(ai(p+S,f+E,x+b));if(A)for(let H of A)H!==l&&(l.x-H.x)**2+(l.y-H.y)**2+(l.z-H.z)**2<Le&&l.neighbors.length<64&&l.neighbors.push(H)}}for(let l=0;l<3;l++){for(let p of s){let f=1,x=0,S=0,E=0,b=0;for(let A of p.neighbors){let H=p.x-A.x,u=p.y-A.y,h=p.z-A.z,y=H*H+u*u+h*h;if(y>=Le)continue;f+=vo(y);let m=-6/Le*(1-y/Le)**2/ri;x+=m*H,S+=m*u,E+=m*h,b+=m*m*y}p.density=f/ri,p.lambda=-Math.max(0,p.density-1)/(b+x*x+S*S+E*E+.001)}for(let p of s){let f=0,x=0,S=0;for(let b of p.neighbors){let A=p.x-b.x,H=p.y-b.y,u=p.z-b.z,h=A*A+H*H+u*u;if(h>=Le||h<1e-10)continue;let y=-6/Le*(1-h/Le)**2/ri,m=h>et**2?35e-6*(1-h/Le):0,g=(p.lambda+b.lambda)*y-m/Math.sqrt(h);f+=g*A,x+=g*H,S+=g*u}let E=Math.min(1,et*.25/Math.max(1e-9,Math.hypot(f,x,S)));p.dx=f*E,p.dy=x*E,p.dz=S*E}for(let p of s)p.x+=p.dx,p.y+=p.dy,p.z+=p.dz}let a=new Map,d=[];for(let l of s){for(let f of t)_s(l,f);l.x=qe(l.x,-9.95,9.95),l.z=qe(l.z,-9.95,9.95),l.y=Math.max(-i+.03,l.y),l.vx=qe((l.x-l.ox)/e,-9,9)*.997,l.vy=qe((l.y-l.oy)/e,-12,12)*.997,l.vz=qe((l.z-l.oz)/e,-9,9)*.997;let p=l.water+qe((l.x-l.waterX)*l.sx+(l.z-l.waterZ)*l.sz,-.25,.25);if(l.age>.12&&l.vy<0&&l.y<p+.025){let f=ai(Math.floor(l.x/.7),0,Math.floor(l.z/.7)),x=a.get(f)??{x:0,z:0,y:0,energy:0,count:0};x.x+=l.x,x.z+=l.z,x.y+=p,x.energy+=Math.min(8,-l.vy),x.count++,a.set(f,x),this.returned++}else l.age<3.5&&d.push(l)}if(this.returnPool.push(...a.values()),(this.time-this.lastReturn>=.14||!d.length)&&this.returnPool.length){let l=new Map;for(let p of this.returnPool){let f=ai(Math.floor(p.x/p.count/1.5),0,Math.floor(p.z/p.count/1.5)),x=l.get(f)??{x:0,y:0,z:0,energy:0,count:0};for(let S of["x","y","z","energy","count"])x[S]+=p[S];l.set(f,x)}for(let p of[...l.values()].sort((f,x)=>x.energy-f.energy).slice(0,4))o({x:p.x/p.count,z:p.z/p.count,y:p.y/p.count,radius:.3+Math.sqrt(p.count)*.025,strength:Math.min(.13,p.energy*8e-4)});this.lastReturn=this.time,this.returnPool=[]}this.particles=d,this.revision++}query(){return{generation:this.generation,time:this.time,ids:this.particles.map(e=>e.id),points:this.particles.flatMap(e=>[e.x,e.z])}}ingest(e,t){if(e.generation!==this.generation||this.time-e.time>.25||e.time<this.lastQueryTime)return!1;this.lastQueryTime=e.time;let i=new Map(this.particles.map(o=>[o.id,o]));for(let o=0;o<e.ids.length;o++){let s=i.get(e.ids[o]);!s||!Number.isFinite(t[o*4])||(s.water=t[o*4],s.sx=t[o*4+1],s.sz=t[o*4+2],s.waterX=e.points[o*2],s.waterZ=e.points[o*2+1])}return!0}};var bo=`
precision highp float;
in vec3 position,normal;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
out vec3 vWorld,vNormal;
void main(){
  vec4 p=vec4(position,1.0);vec3 n=normal;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
  #endif
  vWorld=(modelMatrix*p).xyz;vNormal=normalize(mat3(modelMatrix)*n);
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
}`,Ms=`
precision highp float;
in vec3 vWorld,vNormal;
layout(location=0) out vec4 surfaceNormal;
layout(location=1) out vec4 surfacePosition;
void main(){surfaceNormal=vec4(normalize(vNormal),0.16);surfacePosition=vec4(vWorld,1.0);}`,wo=()=>new J(1,1,{type:ne,count:2,depthBuffer:!0,minFilter:be,magFilter:be});function Ts(n){let e=new Map,t=tt*1.8,i=(s,r,a)=>`${s},${r},${a}`;for(let s of n){let r=i(Math.floor(s.x/t),Math.floor(s.y/t),Math.floor(s.z/t));e.has(r)||e.set(r,[]),e.get(r).push(s)}let o=[];for(;e.size;){let s=e.keys().next().value,r=[s],a=[];a.push(...e.get(s)),e.delete(s);for(let d=0;d<r.length;d++){let[l,p,f]=r[d].split(",").map(Number);for(let x=-1;x<=1;x++)for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let b=i(l+x,p+S,f+E),A=e.get(b);A&&(a.push(...A),e.delete(b),r.push(b))}}o.push(a)}return o.sort((s,r)=>r.length-s.length)}var li=class{constructor(e){this.scene=new rt,this.direct=wo(),this.reflected=wo(),this.mirror=new lt,this.projection=new Ce,this.revision=-1,this.generation=-1,this.lastUpdate=-1/0;let t=new Ne({glslVersion:Ve,vertexShader:bo,fragmentShader:Ms,side:it});this.surfaces=Array.from({length:4},()=>{let o=new oi(40,t,!1,!1,24e3);return o.isolation=.6,o.frustumCulled=!1,o.visible=!1,this.scene.add(o),o});let i=t.clone();i.vertexShader=`precision highp float;
in mat4 instanceMatrix;
`+bo,i.defines={USE_INSTANCING:""},this.droplets=new Vi(new Ui(1,1),i,1200),this.droplets.frustumCulled=!1,this.droplets.count=0,this.scene.add(this.droplets),Object.assign(e,{uFluidVisible:{value:!1},uFluidNormal:{value:this.direct.textures[0]},uFluidPosition:{value:this.direct.textures[1]},uFluidMin:{value:new _},uFluidMax:{value:new _},uFluidMirrorNormal:{value:this.reflected.textures[0]},uFluidMirrorPosition:{value:this.reflected.textures[1]},uFluidMirrorProjection:{value:this.projection}}),this.uniforms=e}resize(e,t){this.direct.setSize(e,t),this.reflected.setSize(e,t)}update(e){if(this.generation!==e.generation&&(this.generation=e.generation,this.lastUpdate=-1/0),this.uniforms.uFluidVisible.value=e.particles.length>0,this.revision===e.revision||e.particles.length&&e.time-this.lastUpdate<1/30)return;this.revision=e.revision,this.lastUpdate=e.time;let t=this.uniforms.uFluidMin.value.set(1/0,1/0,1/0),i=this.uniforms.uFluidMax.value.set(-1/0,-1/0,-1/0);for(let r of e.particles)t.min(new _(r.x,r.y,r.z)),i.max(new _(r.x,r.y,r.z));t.addScalar(-tt),i.addScalar(tt);for(let r of this.surfaces)r.visible=!1;this.droplets.count=0;let o=new Ce,s=0;for(let r of Ts(e.particles)){if(s>=4||r.length<5){for(let u of r)o.makeScale(.065,.065,.065),o.setPosition(u.x,u.y,u.z),this.droplets.setMatrixAt(this.droplets.count++,o);continue}let a=this.surfaces[s++],d=e.budget<800?32:40;a.resolution!==d&&(a.geometry.dispose(),a.init(d)),a.isolation=.6,a.reset(),a.visible=!0;let l=new _(1/0,1/0,1/0),p=new _(-1/0,-1/0,-1/0);for(let u of r)l.min(new _(u.x,u.y,u.z)),p.max(new _(u.x,u.y,u.z));let f=p.clone().sub(l),x=Math.ceil((Math.max(f.x,f.y,f.z)+tt*4)/.25)*.25;a.position.copy(l).add(p).multiplyScalar(.5),a.scale.setScalar(x/2);let S=d,E=x/S,b=a.position.clone().addScalar(-x/2),A=tt,H=A*A;for(let u of r){let h=(u.x-b.x)/E,y=(u.y-b.y)/E,m=(u.z-b.z)/E,g=A/E;for(let M=Math.max(1,Math.floor(m-g));M<=Math.min(S-2,Math.ceil(m+g));M++)for(let w=Math.max(1,Math.floor(y-g));w<=Math.min(S-2,Math.ceil(y+g));w++)for(let C=Math.max(1,Math.floor(h-g));C<=Math.min(S-2,Math.ceil(h+g));C++){let k=((C-h)**2+(w-y)**2+(M-m)**2)*E*E;k<H&&(a.field[C+w*S+M*S*S]+=(1-k/H)**3)}}a.update(),a.geometry.setDrawRange(0,Math.min(a.count,a.geometry.attributes.position.count))}this.droplets.instanceMatrix.needsUpdate=!0}render(e,t){if(!this.uniforms.uFluidVisible.value)return;this.mirror.copy(t),this.mirror.position.y*=-1;let i=t.getWorldDirection(new _);i.y*=-1,this.mirror.up.copy(t.up),this.mirror.up.y*=-1,this.mirror.lookAt(this.mirror.position.clone().add(i)),this.mirror.updateMatrixWorld(!0),this.projection.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);let o=e.getClearColor(new de),s=e.getClearAlpha();e.setClearColor(0,0),e.setRenderTarget(this.direct),e.clear(),e.render(this.scene,t),e.setRenderTarget(this.reflected),e.clear(),e.render(this.scene,this.mirror),e.setClearColor(o,s),e.setRenderTarget(null)}};function Eo(n,e="studio"){if(e==="original"||!n.isMeshBasicMaterial)return n.clone();let t=new At({roughness:.72,metalness:0});qi.prototype.copy.call(t,n),t.color.copy(n.color);for(let i of["map","alphaMap","aoMap","aoMapIntensity","lightMap","lightMapIntensity","envMap","wireframe","wireframeLinewidth","flatShading"])n[i]!==void 0&&(t[i]=n[i]);return t}var So=()=>new J(1,1,{type:ne,count:2,depthBuffer:!0,minFilter:be,magFilter:be}),ci=class{constructor(e,t){this.renderer=e,this.uniforms=t,this.scene=new rt,this.instances=new Map,this.direct=So(),this.reflected=So(),this.mirror=new lt,this.projection=new Ce,this.raycaster=new ct,this.lights=Array.from({length:4},()=>{let i=new Yi;return i.decay=2,this.scene.add(i,i.target),i}),Object.assign(t,{uModelsVisible:{value:!1},uModelColor:{value:this.direct.textures[0]},uModelPosition:{value:this.direct.textures[1]},uMirrorColor:{value:this.reflected.textures[0]},uMirrorPosition:{value:this.reflected.textures[1]},uMirrorProjection:{value:this.projection},uModelMin:{value:new _},uModelMax:{value:new _}})}resize(e,t){this.direct.setSize(e,t),this.reflected.setSize(e,t)}material(e,t){let i=Eo(e,t);return i.toneMapped=!1,i.onBeforeCompile=o=>{Object.assign(o.uniforms,this.uniforms),o.vertexShader=`varying vec3 vModelWorld;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 modelPoint=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          modelPoint=instanceMatrix*modelPoint;
        #endif
        vModelWorld=(modelMatrix*modelPoint).xyz;`),o.fragmentShader=`varying vec3 vModelWorld;
layout(location=1) out vec4 modelWorldOutput;
`+(mt+ti+Pi).replace(/\bPI\b/g,"WATER_PI")+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
        ${i.isMeshBasicMaterial?"":`float surfaceY=wave(vModelWorld.xz).x;
        if(vModelWorld.y<surfaceY) {
          vec3 caustic=vec3(0.0);
          for(int i=0;i<4;i++)if(dot(uLightColor[i],vec3(1.0))>.001)caustic+=waterLight(i,vModelWorld);
          outgoingLight+=diffuseColor.rgb*caustic*uCausticStrength*0.12;
        } else {
          vec3 bounce=vec3(0.0);
          for(int i=0;i<4;i++)if(dot(uLightColor[i],vec3(1.0))>.001)bounce+=lightAt(i,vec3(vModelWorld.x,surfaceY,vModelWorld.z));
          outgoingLight+=diffuseColor.rgb*bounce*0.045/(1.0+max(0.0,vModelWorld.y-surfaceY));
        }
        `}
        #include <opaque_fragment>
        if(diffuseColor.a<0.01)discard;
        modelWorldOutput=vec4(vModelWorld,1.0);`)},i.customProgramCacheKey=()=>"studio-original-material-v2",i}sync(e,t,i){let o=this.uniforms.uModelMin.value.set(1/0,1/0,1/0),s=this.uniforms.uModelMax.value.set(-1/0,-1/0,-1/0),r=new Set(e.map(a=>a.id));for(let[a,d]of this.instances)if(!r.has(a)||d.lighting!==(t?.get(d.kind)?.lighting??"studio")){this.scene.remove(d.group);for(let l of d.materials)l.dispose();for(let l of d.skeletons)l.dispose();this.instances.delete(a)}for(let a of e){let d=t?.get(a.kind);if(!d)continue;o.min(a.position.clone().addScalar(-a.radius-.08)),s.max(a.position.clone().addScalar(a.radius+.08));let l=this.instances.get(a.id);if(!l){let p=new Xe,f=Qi(d.scene),x=new Map,S=new Set;p.add(f),f.traverse(E=>{if(!E.isMesh)return;E.userData.bodyId=a.id,E.isSkinnedMesh&&S.add(E.skeleton);let b=A=>(x.has(A)||x.set(A,this.material(A,d.lighting)),x.get(A));E.material=Array.isArray(E.material)?E.material.map(b):b(E.material)}),l={group:p,materials:[...x.values()],skeletons:S,kind:a.kind,lighting:d.lighting??"studio"},this.instances.set(a.id,l),this.scene.add(p)}l.group.position.copy(a.position),l.group.quaternion.copy(a.rotation),l.group.scale.setScalar(a.size)}this.lights.forEach((a,d)=>{let l=i[d];a.visible=!!l?.enabled,l&&(a.position.set(l.x,l.y,l.z),a.target.position.set(l.targetX,0,l.targetZ),a.color.set(l.color),a.intensity=l.intensity,a.angle=ue.degToRad(l.spread/2),a.penumbra=l.softness)}),this.scene.updateMatrixWorld(!0),this.uniforms.uModelsVisible.value=this.instances.size>0}render(e){if(!this.instances.size)return;let t=this.renderer;this.mirror.copy(e),this.mirror.position.y*=-1;let i=e.getWorldDirection(new _);i.y*=-1,this.mirror.up.copy(e.up),this.mirror.up.y*=-1,this.mirror.lookAt(this.mirror.position.clone().add(i)),this.mirror.updateMatrixWorld(!0),this.projection.multiplyMatrices(this.mirror.projectionMatrix,this.mirror.matrixWorldInverse);let o=t.getClearColor(new de),s=t.getClearAlpha();t.setClearColor(0,0),t.setRenderTarget(this.direct),t.clear(),t.render(this.scene,e),t.setRenderTarget(this.reflected),t.clear(),t.render(this.scene,this.mirror),t.setClearColor(o,s),t.setRenderTarget(null)}pick(e,t=100){this.raycaster.ray.copy(e),this.raycaster.near=.002,this.raycaster.far=t;let i=this.raycaster.intersectObjects([...this.instances.values()].map(o=>o.group),!0)[0];return i?(i.point.bodyId=i.object.userData.bodyId,i.point):null}};var F=n=>({value:n}),di=class{time=0;dirty=!0;pickPending=!1;constructor(e,t,i,o,s,r,a){Object.assign(this,{renderer:e,camera:t,settings:i,lights:o,ripples:s,shapes:r,models:a}),this.ocean=new Xt(e,{...Mi(),windSpeed:5,fetchKm:20,swellScale:.18,waveScale:1,timeScale:1}),this.post=new Wt(e),Object.assign(this.post.params,{autoExposure:!1,contrast:1.04,saturation:1.15,bloomThreshold:.8}),this.hdr=new J(1,1,{type:ne,depthBuffer:!0}),this.volumeTarget=new J(1,1,{type:ne,depthBuffer:!1}),this.atlas=new J(1,1,{type:ne,depthBuffer:!1,minFilter:Me}),this.pickTarget=new J(3,1,{type:ke,depthBuffer:!1}),this.surfaceTarget=new J(512,512,{type:ne,depthBuffer:!1,wrapS:st,wrapT:st,minFilter:Me,magFilter:Me}),this.uniforms={uBackdrop:F(new de(0)),uDisp:F(null),uSlope:F(null),uDetail:F(null),uSwellDisp:F(null),uSwellSlope:F(null),uSurface:F(this.surfaceTarget.texture),uWaveStrength:F(1),uDetailStrength:F(1),uChoppiness:F(1),uRippleCount:F(0),uTraceSteps:F(8),uRipples:F(Array.from({length:16},()=>new ce)),uRippleSize:F(Array(16).fill(.3)),uRippleExtra:F(Array.from({length:16},()=>new Z)),uShapeCount:F(0),uShapes:F(Array.from({length:me},()=>new ce)),uShapeRotation:F(Array.from({length:me},()=>new ce(0,0,0,1))),uShapeKind:F(Array(me).fill(0)),uPickObjects:F(!1),uViewProjection:F(new Ce),uLightPos:F(Array.from({length:4},()=>new _)),uLightDir:F(Array.from({length:4},()=>new _(0,-1,0))),uLightColor:F(Array.from({length:4},()=>new de(0,0,0))),uBeam:F(Array.from({length:4},()=>new ce)),uDepth:F(3),uClarity:F(1),uScattering:F(.5),uFloorVisible:F(1),uCausticStrength:F(1),uCausticAtlas:F(this.atlas.texture),uAtlasSize:F(384),uCamera:F(t.position),uInverseProjection:F(t.projectionMatrixInverse),uCameraWorld:F(t.matrixWorld),uLightIndex:F(0),uSliceDepth:F(3),uRayOrigin:F(new _),uRayDirection:F(new _),uVolume:F(this.volumeTarget.texture)},this.meshModels=new ci(e,this.uniforms),this.surfacePass=new ze(Ee(ho,this.uniforms)),this.view=new ze(Ee(xo,this.uniforms,{depthTest:!0,depthWrite:!0,depthFunc:Li})),this.splash=new li(this.uniforms),this.fluid=new ni,this.fluidQueryInput=new mi(new Float32Array(1200*4),1200,1,Ge,ke),this.fluidQueryTarget=new J(1200,1,{type:ke,depthBuffer:!1}),this.fluidQueryPass=new ze(Ee(Ai,{...this.uniforms,uQueries:F(this.fluidQueryInput)})),this.fluidQueryPending=!1,this.lastFluidQuery=-1/0,this.queryInput=new mi(new Float32Array(1024*4),1024,1,Ge,ke),this.queryTarget=new J(1024,1,{type:ke,depthBuffer:!1}),this.queryPass=new ze(Ee(Ai,{...this.uniforms,uQueries:F(this.queryInput)})),this.queryPending=!1,this.pickQueue=Promise.resolve(),this.volume=new ze(Ee(go,this.uniforms)),this.picker=new ze(Ee(yo,this.uniforms)),this.causticMaterial=new Ne({glslVersion:Ve,vertexShader:po,fragmentShader:uo,uniforms:this.uniforms,depthTest:!1,depthWrite:!1,side:it,blending:zt,blendSrc:ot,blendDst:ot}),this.causticMesh=new P(new bt(1,1,160,160),this.causticMaterial),this.causticMesh.frustumCulled=!1,this.passCamera=new Bi,this.setCausticQuality(i.causticQuality)}setCausticQuality(e){this.atlas.setSize(e*4,e*3),this.uniforms.uAtlasSize.value=e,this.causticMesh.geometry.dispose();let t=e>=512?192:e>=384?160:112;this.causticMesh.geometry=new bt(1,1,t,t),this.dirty=!0}resize(e,t){this.hdr.setSize(e,t),this.meshModels.resize(e,t),this.splash.resize(e,t),this.volumeTarget.setSize(Math.max(1,Math.floor(e/2)),Math.max(1,Math.floor(t/2))),this.post.setSize(e,t)}sync(){let e=this.uniforms,t=this.settings;e.uWaveStrength.value=t.waveStrength,e.uDetailStrength.value=t.detail,e.uChoppiness.value=t.choppiness,e.uDepth.value=t.floorDepth,e.uClarity.value=t.clarity,e.uScattering.value=t.scattering,e.uFloorVisible.value=+t.floorVisible,e.uCausticStrength.value=t.caustics,this.ocean.params.windDirection!==t.direction&&(this.ocean.params.windDirection=t.direction,this.ocean.dirty=!0),this.ocean.params.choppiness=t.choppiness;for(let o=0;o<4;o++){let s=this.lights.lights[o];e.uLightColor.value[o].setRGB(0,0,0),s&&(s.y=Math.max(.6,s.y),e.uLightPos.value[o].set(s.x,s.y,s.z),e.uLightDir.value[o].set(s.targetX,0,s.targetZ).sub(e.uLightPos.value[o]).normalize(),e.uLightColor.value[o].set(s.color).multiplyScalar(s.enabled?s.intensity:0),e.uBeam.value[o].set(Math.cos(ue.degToRad(s.spread/2)),s.focus,s.softness,s.size))}let i=this.ripples.active(this.time);e.uRippleCount.value=i.length;for(let o=0;o<16;o++){let s=i[o];e.uRipples.value[o].set(s?.x??0,s?.z??0,s?this.time-s.time:0,s?.strength??0),e.uRippleSize.value[o]=s?.radius??.3,e.uRippleExtra.value[o].set(s?.y??0,s?.spray??0)}e.uShapeCount.value=this.shapes.bodies.length,this.shapes.bodies.forEach((o,s)=>{e.uShapes.value[s].set(o.position.x,o.position.y,o.position.z,o.size),e.uShapeRotation.value[s].copy(o.rotation);let r=De.indexOf(o.kind);e.uShapeKind.value[s]=r<0?3:r}),this.meshModels.sync(this.shapes.bodies,this.models,this.lights.lights),this.post.params.exposure=t.exposure,this.post.params.bloomStrength=t.bloom,this.post.params.freezeDither=t.paused||t.speed===0}renderCaustics(){let e=this.renderer,t=this.uniforms.uAtlasSize.value,i=e.getViewport(new ce);e.setRenderTarget(this.atlas),e.setScissorTest(!1),e.setClearColor(0,0),e.clear(),e.setScissorTest(!0);for(let o=0;o<this.lights.lights.length;o++){let s=this.lights.lights[o];if(!(!s.enabled||!s.intensity)){this.uniforms.uLightIndex.value=o;for(let r=0;r<3;r++)this.uniforms.uSliceDepth.value=this.settings.floorDepth*[.25,.55,1][r],e.setViewport(o*t,r*t,t,t),e.setScissor(o*t,r*t,t,t),e.render(this.causticMesh,this.passCamera)}}e.setScissorTest(!1),e.setRenderTarget(null),e.setViewport(i)}render(e){let t=this.settings.paused?0:Math.min(e,.05)*this.settings.speed;this.time+=t,this.shapes.step(t,this.settings.floorDepth,i=>{this.ripples.add(i.x,i.z,this.time,i.radius,i.strength,!1,{y:i.y,spray:1,bodyId:i.bodyId})}),this.fluid.sync(this.ripples,this.time,this.shapes.bodies,t>0),this.fluid.step(t,this.shapes.bodies,this.settings.floorDepth,i=>{this.ripples.add(i.x,i.z,this.time,i.radius,i.strength,!1,{y:i.y,spray:0,feedback:!0})}),this.splash.update(this.fluid),this.sync(),(t>0||this.dirty)&&(this.ocean.update(t),this.uniforms.uDisp.value=this.ocean.displacement[2],this.uniforms.uSlope.value=this.ocean.slope[2],this.uniforms.uDetail.value=this.ocean.slope[3],this.uniforms.uSwellDisp.value=this.ocean.displacement[1],this.uniforms.uSwellSlope.value=this.ocean.slope[1],this.surfacePass.render(this.renderer,this.surfaceTarget),this.renderer.setRenderTarget(null),this.renderCaustics(),this.dirty=!1),t>0&&(this.submitHeights(),this.submitFluidHeights()),this.camera.updateMatrixWorld(),this.uniforms.uViewProjection.value.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.meshModels.render(this.camera),this.splash.render(this.renderer,this.camera),this.volume.render(this.renderer,this.volumeTarget),this.view.render(this.renderer,this.hdr),this.post.render(this.hdr.texture,t),this.renderer.setRenderTarget(null)}submitFluidHeights(){if(this.fluidQueryPending||!this.fluid.particles.length||this.time-this.lastFluidQuery<.05)return;let e=this.fluid.query(),t=e.ids.length;for(let o=0;o<t;o++)this.fluidQueryInput.image.data.set([e.points[o*2],e.points[o*2+1],0,0],o*4);this.fluidQueryInput.needsUpdate=!0,this.fluidQueryPass.render(this.renderer,this.fluidQueryTarget),this.renderer.setRenderTarget(null),this.fluidQueryPending=!0,this.lastFluidQuery=this.time;let i=new Float32Array(t*4);this.renderer.readRenderTargetPixelsAsync(this.fluidQueryTarget,0,0,t,1,i).then(()=>this.fluid.ingest(e,i)).catch(o=>console.warn("Fluid water sample unavailable",o)).finally(()=>{this.fluidQueryPending=!1})}submitHeights(){if(this.queryPending||!this.shapes.bodies.length)return;let e=this.shapes.query(),t=e.points.length/2;for(let o=0;o<t;o++)this.queryInput.image.data.set([e.points[o*2],e.points[o*2+1],0,0],o*4);this.queryInput.needsUpdate=!0,this.queryPass.render(this.renderer,this.queryTarget),this.renderer.setRenderTarget(null),this.queryPending=!0;let i=new Float32Array(t*4);this.renderer.readRenderTargetPixelsAsync(this.queryTarget,0,0,t,1,i).then(()=>this.shapes.ingest(e,i)).catch(o=>console.warn("Water sample unavailable",o)).finally(()=>{this.queryPending=!1})}pick(e,t=!1,i=!1){if(!t&&this.pickPending)return Promise.resolve(null);let o=this.pickQueue.then(()=>this.performPick(e,i));return this.pickQueue=o.catch(()=>null),o}async performPick(e,t){this.pickPending=!0;try{this.sync();let i=this.shapes.bodies.map(f=>f.id);this.uniforms.uPickObjects.value=t,this.uniforms.uRayOrigin.value.copy(e.origin),this.uniforms.uRayDirection.value.copy(e.direction),this.picker.render(this.renderer,this.pickTarget),this.renderer.setRenderTarget(null);let o=new Float32Array(12);await this.renderer.readRenderTargetPixelsAsync(this.pickTarget,0,0,3,1,o);let s=o[3]>.5?new _(o[0],o[1],o[2]):null;if(s&&o[3]>1.5&&(s.bodyId=i[Math.round(o[3])-2]),!t||!this.meshModels.instances.size)return s;let r=o[11],a=o[7]>.5,d=r>0?r:100;a&&e.direction.y<-.001&&(d=Math.min(d,(-this.settings.floorDepth-e.origin.y)/e.direction.y));let l=s?s.distanceTo(e.origin):1/0,p=this.meshModels.pick(e,Math.min(d,l));if(p)return p;if(s?.bodyId!==void 0&&l<d-.01)return s;if(r>0){let f=new _().fromArray(o,4),x=a?1.333:1/1.333,S=f.dot(e.direction),E=1-x*x*(1-S*S);if(E>=0){let b=e.direction.clone().multiplyScalar(x).addScaledVector(f,-x*S-Math.sqrt(E)).normalize(),A=new _().fromArray(o,8).addScaledVector(b,.005),H=!a&&b.y<-.001?Math.max(0,(-this.settings.floorDepth-A.y)/b.y):100;s?.bodyId!==void 0&&(H=Math.min(H,A.distanceTo(s)));let u=this.meshModels.pick(new Rt(A,b),H);if(u)return u}}return s}finally{this.pickPending=!1}}};async function _o(n,e){return await new Promise(t=>requestAnimationFrame(()=>setTimeout(t,0))),co(n,e)}var Mo={wave:'<svg viewBox="0 0 32 24" fill="none"><path d="M2 8c4-8 8 8 14 0s10 8 14 0M2 16c4-8 8 8 14 0s10 8 14 0" stroke="currentColor" stroke-width="1.5"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke="currentColor"/><circle cx="12" cy="12" r="3" stroke="currentColor"/></svg>'};function To(n,e){n.parentElement.querySelector("[data-small-list]")?.remove();let t=[...n.options].filter(o=>o.value);if(n.hidden=t.length>0&&t.length<=4,!n.hidden)return;let i=document.createElement("span");i.className="looks inline-choices",i.dataset.smallList="",i.setAttribute("role","group"),i.setAttribute("aria-label",e);for(let o of t){let s=document.createElement("button");s.type="button",s.textContent=o.textContent,s.dataset.choice=o.value,s.setAttribute("aria-pressed",String(n.value===o.value)),s.onclick=r=>{r.preventDefault(),n.value=o.value,n.dispatchEvent(new Event("change",{bubbles:!0}))},i.append(s)}n.after(i)}var hi=class{tab="lights";hidden=!1;constructor(e,t,i){Object.assign(this,{settings:e,lights:t,actions:i}),document.querySelector("#app").innerHTML=`
      <header class="topbar chrome"><a class="brand" href="/" aria-label="Joel Hoke home"><span class="jh-studio-badge"><svg xmlns="http://www.w3.org/2000/svg" viewBox="337 -10 194 214" class="jh-studio-mark" aria-hidden="true"><path d="M381.685 42.9401H410.615L393.305 139.47C392.435 144.23 390.955 148.53 388.895 152.24C386.845 155.94 384.315 159.14 381.385 161.74C378.455 164.33 375.095 166.38 371.395 167.83C367.685 169.27 363.735 170.13 359.665 170.36L359.025 170.4L357.155 182.47L358.075 182.45C363.735 182.33 369.235 181.29 374.425 179.37C379.615 177.44 384.415 174.69 388.695 171.2C392.985 167.7 396.655 163.3 399.615 158.12C402.565 152.95 404.675 146.92 405.885 140.18L425.215 31.2101L425.375 30.3101H383.775L381.685 42.9401Z" fill="currentColor"/><path d="M496.305 99.59C497.605 91.55 498.985 83.16 500.435 74.4C501.885 65.65 503.265 57.25 504.565 49.21C505.865 41.17 507.065 33.79 508.135 27.06C509.215 20.33 510.065 14.89 510.695 10.72H498.195L488.955 68.24H429.075L427.105 79.85H487.105L477.835 138.26H505.015L506.485 126.68H491.835C492.085 125.14 492.355 123.52 492.645 121.82C493.785 115.03 495.005 107.62 496.315 99.58L496.305 99.59Z" fill="currentColor"/></svg></span><span>Dark Water</span></a>
      <div class="topright"><button id="hide-ui" class="icon-button" title="Hide interface \xB7 H" aria-label="Hide interface">${Mo.eye}</button></div></header>
      <section class="study chrome"><div class="looks" aria-label="Lighting presets"><button data-preset="violet" class="active"><i style="--swatch:#8863ff"></i>Violet</button><button data-preset="cross"><i style="--swatch:#50d6dc"></i>Cross-light</button><button data-preset="white"><i style="--swatch:#e6e7ed"></i>White</button></div></section>
      <aside class="inspector chrome" aria-label="Studio controls"><nav class="tabs" aria-label="Control sections"><button data-tab="lights" class="active">Lights <span id="light-count">02</span></button><button data-tab="objects">Objects</button><button data-tab="water">Water</button><button data-tab="scene">Scene</button></nav><div id="panel"></div></aside>
      <div class="view-switch chrome"><button data-camera="surface" class="active">Surface</button><button data-camera="overhead">Overhead</button><button data-camera="underwater">Underwater</button></div>
      <footer class="bottom chrome"><div class="tools" role="toolbar" aria-label="Interaction mode"><button data-mode="interact" class="active" title="Click water to splash \xB7 Drag shapes to move \xB7 Drag empty space to orbit \xB7 Shift-drag water for ripples \xB7 Right-drag to pan \xB7 Scroll to zoom \xB7 1 or 3"><span>\u25CE</span> Interact</button><button data-mode="lights" title="Move and aim lights \xB7 2"><span>\u2727</span> Lights</button><button data-mode="shapes" title="Drop floating shapes \xB7 4"><span>\u25C7</span> Shapes</button><div class="divider"></div><button id="pause" title="Pause water \xB7 Space" aria-label="Pause water">\u2161</button></div></footer>
      <div id="shape-indicator" hidden aria-hidden="true"><svg viewBox="0 0 100 100"><circle class="indicator-sphere" cx="50" cy="50" r="45"/><path class="indicator-pyramid" d="M50 5 95 95H5Z"/><rect class="indicator-cube" x="5" y="5" width="90" height="90" rx="2"/></svg><i></i><span></span></div>
      <div id="interaction-hint" class="interaction-hint chrome" hidden>Drag to orbit \xB7 Click water to splash<br>Drag shapes to lift or submerge \xB7 Shift-drag for ripples</div>
      <section id="shape-tray" class="shape-tray chrome" aria-label="Shape tools" hidden>
        <div class="shape-options" role="group" aria-label="Shape type">
          <button data-shape="sphere" aria-label="Sphere" aria-pressed="true" title="Sphere"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/></svg><span>Sphere</span></button>
          <button data-shape="pyramid" aria-label="Pyramid" aria-pressed="false" title="Pyramid"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 21 20H3Z"/></svg><span>Pyramid</span></button>
          <button data-shape="cube" aria-label="Cube" aria-pressed="false" title="Cube"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="1"/></svg><span>Cube</span></button>
        </div>
        <div class="model-tools">
          <input id="model-file" type="file" accept=".glb,.obj,.stl" aria-label="Upload 3D model" hidden/>
          <button id="upload-model" class="add-button">\uFF0B Upload 3D model</button>
          <div id="model-selection" hidden><select id="model-select" aria-label="Uploaded model"><option value="">Choose uploaded model</option></select><button id="remove-model" aria-label="Remove selected model and its copies" title="Remove model and its copies">Remove</button></div>
          <div id="model-placement" hidden>
            <button id="add-model" class="add-button">Add a copy</button>
            <div class="section-label">Model lighting</div><div class="looks inline-choices" role="group" aria-label="Model lighting"><button data-model-lighting="studio">Studio lights</button><button data-model-lighting="original">As exported</button></div>
            <p id="model-lighting-note" class="model-note"></p>
            <div class="model-adjustments"><label>Size <input id="model-size" aria-label="Model size" type="number" min="0.35" max="3" step="0.05" value="1.5"/> m</label><label>Turn <input id="model-angle" aria-label="Model rotation" type="number" min="-180" max="180" step="5" value="0"/> \xB0</label></div>
            <p class="model-note">Adjusts the latest copy \xB7 Drag to move in Interact</p>
          </div>
          <p class="model-note">GLB, OBJ, STL \xB7 Up to 100 MB \xB7 Original detail<br>GLB preserves embedded materials and textures.<br>Scene capacity adapts to each model. Files stay on your device.</p>
          <p id="model-status" class="model-note" role="status" aria-live="polite"></p>
        </div>
        <div class="shape-growth"><div id="shape-growth-fill"></div></div>
        <div class="shape-help"><span id="shape-size">Click to drop \xB7 Hold to grow</span><span id="shape-count">0 / ${me}</span></div>
        <div class="shape-foot"><span>${Re}\u2013${Pe.toFixed(1)} m \xB7 Hold to grow shapes</span><button id="clear-shapes">Clear shapes</button></div>
      </section>
      <button id="restore-ui" hidden aria-label="Show controls" title="Show controls \xB7 H">${Mo.eye}</button><div id="toast" role="status"></div>`,document.querySelectorAll("[data-preset]").forEach(s=>s.onclick=()=>i.preset(s.dataset.preset)),document.querySelectorAll("[data-tab]").forEach(s=>s.onclick=()=>{this.tab=s.dataset.tab,this.renderPanel()}),document.querySelectorAll("[data-mode]").forEach(s=>s.onclick=()=>i.mode(s.dataset.mode)),document.querySelectorAll("[data-camera]").forEach(s=>s.onclick=()=>i.camera(s.dataset.camera)),document.querySelectorAll("[data-shape]").forEach(s=>s.onclick=()=>i.shape(s.dataset.shape)),document.querySelector("#clear-shapes").onclick=()=>i.clearShapes();let o=document.querySelector("#model-file");document.querySelector("#upload-model").onclick=()=>o.click(),o.onchange=()=>{let s=o.files[0];o.value="",s&&i.uploadModel(s)},document.querySelector("#model-select").onchange=s=>{s.target.value&&i.shape(s.target.value)},document.querySelector("#remove-model").onclick=()=>i.removeModel(),document.querySelector("#add-model").onclick=()=>i.addModel(),document.querySelectorAll("[data-model-lighting]").forEach(s=>s.onclick=()=>i.modelLighting(s.dataset.modelLighting)),document.querySelector("#model-size").onchange=s=>i.modelTransform("size",+s.target.value),document.querySelector("#model-angle").onchange=s=>i.modelTransform("angle",+s.target.value),document.querySelector("#pause").onclick=()=>i.pause(),document.querySelector("#hide-ui").onclick=()=>this.toggle(),document.querySelector("#restore-ui").onclick=()=>this.toggle(),this.renderPanel()}toggle(){this.hidden=!this.hidden,document.body.classList.toggle("clean",this.hidden),document.querySelector("#restore-ui").hidden=!this.hidden,this.actions.visibility(!this.hidden)}toast(e){let t=document.querySelector("#toast");t.textContent=e,t.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>t.classList.remove("show"),2500)}slider(e,t,i,o,s,r="",a="settings"){let d=(a==="light"?this.lights.selected:this.settings)[e];return`<label class="slider-control"><span>${t}<span class="number-wrap"><input type="number" data-key="${e}" data-scope="${a}" min="${i}" max="${o}" step="${s}" value="${d}" aria-label="${t} value"/><small>${r}</small></span></span><input type="range" data-key="${e}" data-scope="${a}" min="${i}" max="${o}" step="${s}" value="${d}" aria-label="${t}"/></label>`}renderPanel(){document.querySelectorAll("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===this.tab));let e=(...a)=>this.slider(...a),t=(a,d,l,p,f,x="")=>e(a,d,l,p,f,x,"light"),i="";if(this.tab==="lights"){i='<div class="light-list">';for(let d of this.lights.lights)i+=`<div class="light-row ${d.id===this.lights.selectedId?"selected":""}"><button data-select="${d.id}" class="light-select"><i style="--swatch:${d.color}"></i><span>${d.name}</span></button><button data-toggle-light="${d.id}" class="light-toggle" aria-label="${d.enabled?"Disable":"Enable"} ${d.name}" title="Toggle light">${d.enabled?"\u25CF":"\u25CB"}</button></div>`;i+=`</div><button id="add-light" class="add-button" ${this.lights.lights.length>=4?"disabled":""}>\uFF0B Add light</button>`;let a=this.lights.selected;a&&(i+=`<div class="section-label space actions-only"><div><button id="duplicate-light" title="Duplicate light" ${this.lights.lights.length>=4?"disabled":""}>Duplicate</button><button id="delete-light" title="Delete light">Delete</button></div></div><label class="color-row">Color <span><input aria-label="Light color" type="color" id="light-color" value="${a.color}"/></span></label>`,i+=t("intensity","Intensity",0,600,1),i+='<div class="section-label space">Beam <div><button data-beam="spot">Spot</button><button data-beam="flood">Flood</button></div></div>',i+=t("spread","Spread",10,140,1,"\xB0")+t("focus","Focus",0,1,.01)+t("softness","Edge softness",0,1,.01)+t("size","Source size",.03,1.5,.01,"m"),i+='<div class="section-label space">Position <div><button data-handle="position" class="active">Move</button><button data-handle="aim">Aim</button></div></div>',i+=t("x","Position X",-10,10,.1,"m")+t("z","Position Z",-10,10,.1,"m")+t("y","Height",.6,12,.1,"m")+t("targetX","Aim X",-10,10,.1,"m")+t("targetZ","Aim Z",-10,10,.1,"m"))}else if(this.tab==="objects"){let a=this.actions.objectState(),d=a.selected;if(i='<label class="select-row">Selected object<select id="object-select" aria-label="Selected object"></select></label>',d){let l=(p,f,x,S,E,b)=>`<label>${f}<span><input data-object-key="${p}" aria-label="Object ${f.toLowerCase()}" type="number" min="${x}" max="${S}" step="${E}" value="${Number(d[p].toFixed(2))}"/><small>${b}</small></span></label>`;i+=`<label class="check-row">Suspend in place<input id="object-suspended" aria-label="Suspend in place" type="checkbox" ${d.suspended?"checked":""}/></label><p id="object-motion" class="panel-note"></p>`,i+='<div class="section-label space">Position</div><div class="object-fields">'+l("x","X",-10,10,.1,"m")+l("y","Height",-this.settings.floorDepth,8,.1,"m")+l("z","Z",-10,10,.1,"m")+"</div>",i+='<div class="section-label space">Size</div><div class="object-fields">'+l("size","Size",Re,d.maxSize,.05,"m")+'</div><p class="panel-note">Uniform scale \xB7 Original proportions preserved</p>',i+='<div class="section-label space">Rotation</div><div class="object-fields">'+l("tilt","Tilt",-180,180,5,"\xB0")+l("turn","Turn",-180,180,5,"\xB0")+l("roll","Roll",-180,180,5,"\xB0")+"</div>",i+='<div class="object-actions"><button id="object-level" class="text-button">Reset rotation</button><button id="object-remove" class="text-button">Remove object</button></div><p class="panel-note">Editing holds this object in place. Turn off suspension to restore gravity and buoyancy. Drag it in Interact to move it with your view.</p>'}else i+='<p class="empty">Click an object in Interact, or choose one above. Add shapes and uploaded models with the Shapes tool.</p>';this.objectSignature=JSON.stringify([a.objects.map(l=>l.id),d?.id])}else this.tab==="water"?(i=e("floorDepth","Water depth",1,6,.1,"m"),i+=e("waveStrength","Wave strength",0,2,.01)+e("direction","Wind direction",-180,180,1,"\xB0")+e("detail","Ripple detail",0,3,.01)+e("choppiness","Choppiness",0,1.5,.01)+e("speed","Animation speed",0,2,.05,"\xD7"),i+='<div class="section-label space">Brush</div>',i+=e("brushSize","Brush radius",.1,1.2,.05,"m")+e("brushStrength","Strength",.02,.5,.01,"m"),i+='<button id="clear-ripples" class="text-button">Clear ripples</button>'):(i="",i+=e("exposure","Exposure",.1,3,.05)+e("bloom","Bloom",0,.6,.01)+e("clarity","Water clarity",.2,2,.05)+e("scattering","Scattering",0,2,.01)+e("caustics","Caustic strength",0,3,.05),i+='<div class="section-break"></div>',i+=`<label class="check-row">Submerged floor<input id="floor-visible" type="checkbox" ${this.settings.floorVisible?"checked":""}/></label><div class="section-label space">Quality</div>`,i+=e("resolution","Render scale",.5,1.5,.05,"\xD7"),i+=`<div class="section-label">Caustic detail</div><div class="looks inline-choices" role="group" aria-label="Caustic detail">${[[256,"Low"],[384,"Balanced"],[512,"High"]].map(([a,d])=>`<button data-quality="${a}" aria-pressed="${a===this.settings.causticQuality}">${d}</button>`).join("")}</div><button id="profile" class="add-button">Measure performance</button><p id="profile-result" class="panel-note" aria-live="polite"></p><div class="performance"><span id="fps"></span><span id="render-size"></span></div>`);if(document.querySelector("#panel").innerHTML=i,this.tab==="objects"){let a=this.actions.objectState(),d=document.querySelector("#object-select");d.add(new Option("Choose an object",""));for(let x of a.objects)d.add(new Option(x.name,String(x.id)));d.value=a.selected?String(a.selected.id):"",d.onchange=()=>this.actions.selectObject(d.value?+d.value:null),To(d,"Selected object"),document.querySelectorAll("[data-object-key]").forEach(x=>x.onchange=()=>{x.value!==""&&Number.isFinite(+x.value)&&this.actions.objectPose({[x.dataset.objectKey]:+x.value}),this.syncObjects()});let l=document.querySelector("#object-suspended");l&&(l.onchange=()=>this.actions.suspendObject(l.checked));let p=document.querySelector("#object-level");p&&(p.onclick=()=>this.actions.objectPose({tilt:0,turn:0,roll:0}));let f=document.querySelector("#object-remove");f&&(f.onclick=()=>this.actions.removeObject()),this.syncObjects()}document.querySelector("#light-count").textContent=`${this.lights.lights.length}/4`,document.querySelectorAll("input[data-key]").forEach(a=>a.oninput=()=>{if(a.value==="")return;let d=Math.max(+a.min,Math.min(+a.max,+a.value)),l=a.dataset.scope==="light"?this.lights.selected:this.settings;!Number.isFinite(d)||!l||(l[a.dataset.key]=d,document.querySelectorAll(`input[data-key="${a.dataset.key}"]`).forEach(p=>{p!==a&&(p.value=d)}),this.actions.change(a.dataset.key))}),document.querySelectorAll("[data-select]").forEach(a=>a.onclick=()=>this.actions.select(+a.dataset.select)),document.querySelectorAll("[data-toggle-light]").forEach(a=>a.onclick=()=>{let d=this.lights.lights.find(l=>l.id===+a.dataset.toggleLight);d.enabled=!d.enabled,this.actions.change(),this.renderPanel()});let o=(a,d)=>{let l=document.getElementById(a);l&&(l.onclick=d)};o("add-light",()=>this.actions.add()),o("duplicate-light",()=>this.actions.duplicate()),o("delete-light",()=>this.actions.remove()),o("profile",()=>this.actions.profile()),o("clear-ripples",()=>this.actions.clearRipples());let s=document.querySelector("#light-color");s&&(s.oninput=()=>{this.lights.selected.color=s.value,this.actions.change()}),document.querySelectorAll("[data-beam]").forEach(a=>a.onclick=()=>{Object.assign(this.lights.selected,a.dataset.beam==="spot"?{spread:32,focus:.7,softness:.3}:{spread:105,focus:.05,softness:.85}),this.actions.change(),this.renderPanel()}),document.querySelectorAll("[data-handle]").forEach(a=>a.onclick=()=>this.actions.handle(a.dataset.handle));let r=document.querySelector("#floor-visible");r&&(r.onchange=()=>{this.settings.floorVisible=r.checked,this.actions.change()}),document.querySelectorAll("[data-quality]").forEach(a=>a.onclick=()=>{this.settings.causticQuality=Number(a.dataset.quality),this.actions.change("causticQuality"),document.querySelectorAll("[data-quality]").forEach(d=>d.setAttribute("aria-pressed",String(d===a)))})}syncObjects(){if(this.tab!=="objects")return;let e=this.actions.objectState(),t=e.selected;if(JSON.stringify([e.objects.map(o=>o.id),t?.id])!==this.objectSignature){this.renderPanel();return}t&&(document.querySelector("#object-suspended").checked=!!t.suspended,document.querySelector("#object-motion").textContent=t.suspended?"Suspended \xB7 Fixed position and rotation":this.settings.paused||this.settings.speed===0?"Paused \xB7 Physics resumes with the water":"Free to float \xB7 Gravity and buoyancy active",document.querySelectorAll("[data-object-key]").forEach(o=>{document.activeElement!==o&&(o.value=Number(t[o.dataset.objectKey].toFixed(2)))}))}syncValues(){document.querySelectorAll("input[data-key]").forEach(e=>{let t=e.dataset.scope==="light"?this.lights.selected:this.settings;t&&document.activeElement!==e&&(e.value=t[e.dataset.key])})}modelList(e){this.models=e;let t=document.querySelector("#model-select");t.replaceChildren(new Option("Choose uploaded model",""));for(let i of e)t.add(new Option(i.name,i.id));To(t,"Uploaded model"),document.querySelector("#model-selection").hidden=e.length===0,this.update()}modelStatus(e,t=!1,i=!1){let o=document.querySelector("#model-status");o.textContent=e,o.classList.toggle("model-error",i);let s=document.querySelector("#upload-model");s.disabled=t,s.textContent=t?"Opening model\u2026":"\uFF0B Upload 3D model"}update(){let e=this.settings;document.querySelector("#shape-tray").hidden=e.mode!=="shapes",document.querySelector("#interaction-hint").hidden=e.mode!=="interact",document.querySelectorAll("[data-shape]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.shape===e.shape))),document.querySelector("#model-select").value=e.shape.startsWith("model-")?e.shape:"",document.querySelectorAll("#model-selection [data-choice]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.choice===e.shape)));let t=this.models?.find(i=>i.id===e.shape);document.querySelector("#remove-model").disabled=!t,document.querySelector("#model-placement").hidden=!t,t&&(document.querySelectorAll("[data-model-lighting]").forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.modelLighting===(t.lighting??"studio")))),document.querySelector("#model-lighting-note").textContent=t.unlit?t.lighting==="original"?"Unlit surfaces keep their exported appearance.":"Unlit surfaces respond to studio lights. Original textures stay intact.":"Original surface finish, illuminated by studio lights.",document.querySelector("#model-size").value=t.size??1.5,document.querySelector("#model-angle").value=t.angle??0),document.querySelectorAll("[data-mode]").forEach(i=>i.classList.toggle("active",i.dataset.mode===e.mode)),document.querySelectorAll("[data-camera]").forEach(i=>i.classList.toggle("active",i.dataset.camera===e.camera)),document.querySelectorAll("[data-preset]").forEach(i=>i.classList.toggle("active",i.dataset.preset===e.preset)),document.querySelector("#pause").textContent=e.paused?"\u25B7":"\u2161",document.querySelector("#pause").setAttribute("aria-label",e.paused?"Resume water":"Pause water")}shapeIndicator(e,t=30){let i=document.querySelector("#shape-indicator");if(i.hidden=!e,!e)return;let{x:o,y:s,kind:r,size:a,pending:d}=e;i.dataset.kind=r.startsWith("model-")?"cube":r,i.classList.toggle("maximum",a>=Pe),i.classList.toggle("pending",d),Object.assign(i.style,{left:`${o}px`,top:`${s}px`,width:`${t}px`,height:`${t}px`}),i.querySelector("span").textContent=d?"Finding water\u2026":`${a.toFixed(2)} m${a>=Pe?" \xB7 Maximum":""}`}shapeStatus(e,t,i={remaining:me-e,used:e},o=null){let s=`${e}:${t?.size.toFixed(2)??""}:${i.remaining}:${o?.id}:${this.settings.paused}:${this.settings.speed}`;s!==this.lastShapeStatus&&(this.lastShapeStatus=s,document.querySelector("#shape-count").textContent=`${e} ${e===1?"object":"objects"} \xB7 ${i.remaining} more ${o?"copies":"shapes"}`,document.querySelector("#shape-count").title="Capacity depends on geometry, materials, and texture memory. Simple shapes alone replace the oldest at 16.",document.querySelector("#shape-size").textContent=o?"Original model detail":t?`${t.size.toFixed(2)} m${t.size>=Pe?" \xB7 Maximum":" \xB7 Release to drop"}`:"Click to drop \xB7 Hold to grow",document.querySelector("#shape-growth-fill").style.transform=`scaleX(${t?(t.size-Re)/(Pe-Re):0})`,document.querySelector("#clear-shapes").disabled=e===0,document.querySelector("#add-model").disabled=!o||i.remaining===0||this.settings.paused||this.settings.speed===0,document.querySelector("#model-size").disabled=this.settings.paused||this.settings.speed===0,document.querySelector("#model-angle").disabled=this.settings.paused||this.settings.speed===0)}stats(e,t,i,o){let s=document.querySelector("#fps");s&&(s.textContent=`${Math.round(e)} FPS / ${t.toFixed(1)} MS`,document.querySelector("#render-size").textContent=`${i} \xD7 ${o}`)}};function zo(n){let e=new URLSearchParams(location.hash.slice(1)).get("gallery");if(!e||e.length>2e6)return null;try{let t=n(JSON.parse(e));return t&&history.replaceState(history.state,"",location.pathname+location.search),t}catch{return null}}function zs({settings:n,playing:e,frame:t}){let i=(s,r,a)=>Number.isFinite(s)&&s>=r&&s<=a,o=(s,r=3)=>Array.isArray(s)&&s.length===r&&s.every(a=>i(a,-1e5,1e5));return typeof e!="boolean"||!["surface","overhead","underwater"].includes(n.view)||!["drop","orbit","move","ripple"].includes(n.tool)||!De.includes(n.shape)||!Array.isArray(n.colors)||n.colors.length!==2||!n.colors.every(s=>typeof s=="string"&&/^#[a-f0-9]{6}$/i.test(s))||!i(n.waves,0,2)||!i(n.speed,0,2)||!i(n.bloom,0,.6)||!i(n.exposure,.3,2)||!i(n.radius,.15,1.2)||!i(n.intensity,.1,2)||!o(t.eye)||!o(t.target)||!Number.isFinite(t.time)||!Array.isArray(t.bodies)||t.bodies.length>me||!t.bodies.every(s=>De.includes(s.kind)&&i(s.size,Re,Pe)&&Number.isSafeInteger(s.id)&&s.id>0&&o(s.position)&&o(s.rotation,4)&&o(s.velocity)&&o(s.angularVelocity))?null:{settings:n,playing:e,frame:t}}function pi(n){document.body.classList.add("fatal");let e=document.createElement("div");e.className="error";let t=document.createElement("h1");t.textContent="The studio needs your GPU";let i=document.createElement("p");i.textContent=n;let o=document.createElement("button");o.textContent="Reload studio",o.onclick=()=>location.reload(),e.append(t,i,o),document.body.append(e)}try{Rs()}catch(n){console.error(n),pi(n.message)}function Rs(){let n=document.createElement("canvas");n.id="water-canvas",n.setAttribute("aria-label","Interactive water and light studio");let e=n.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!e||!e.getExtension("EXT_color_buffer_float")||!e.getExtension("OES_texture_float_linear"))throw new Error("This experiment requires WebGL 2 with floating-point rendering and filtering. Enable hardware acceleration and open it in a current desktop browser.");document.body.prepend(n);let t=new Gi({canvas:n,context:e,antialias:!1});t.autoClear=!1,t.debug.onShaderError=(c,v,T,z)=>{let j=[c.getProgramInfoLog(v),c.getShaderInfoLog(T),c.getShaderInfoLog(z)].join(`
`);console.error(j),pi("A water shader could not compile on this GPU. The browser console contains the details.")};let i=new lt(48,1,.05,150),o=new Dt(i,n);o.enableDamping=!0,o.dampingFactor=.08,o.minDistance=.5,o.maxDistance=30,o.maxPolarAngle=Math.PI*.94;let s=lo(),r=new Bt,a=new Yt,d=zo(zs);r.preset(d?"cross":"violet");let l=new ei,p=new Jt,f=new Gt(t.capabilities.maxTextureSize),x=new di(t,i,s,r,a,l,f);if(d){let{settings:c,playing:v,frame:T}=d;Object.assign(s,{preset:"cross",shape:c.shape,camera:c.view,mode:c.tool==="drop"?"shapes":"interact",paused:!v,waveStrength:c.waves,speed:c.speed,exposure:c.exposure,bloom:c.bloom,brushSize:c.radius}),r.lights.forEach((z,j)=>{z.color=c.colors[j],z.intensity*=c.intensity}),x.uniforms.uBackdrop.value.set(c.lightTheme?"#c0ccd4":"#0d1420"),x.time=T.time;for(let z of T.bodies){l.nextId=z.id;let j=l.add(z.kind,{x:z.position[0],y:0,z:z.position[2]},z.size);j.position.fromArray(z.position),j.rotation.fromArray(z.rotation).normalize(),j.velocity.fromArray(z.velocity),j.angularVelocity.fromArray(z.angularVelocity),j.entered=!!z.entered}l.select(T.selected)}let S=!1,E=new rt,b=new Ot(i,n);b.setSize(.7),E.add(b.getHelper());let A=new Qe,H=new Qe;E.add(A,H);let u="position",h,y=!1,m=null,g=0,M=new ct,w=new Z,C=new Pt(.11,14,10),k=new Xe;E.add(k);let L=new P(new Ue(.22,.018,8,40),new nt({color:"#d4bbff",depthTest:!1}));L.rotation.x=-Math.PI/2,E.add(L);let I=new Te(new we,new Ni({color:"#ad90d2",transparent:!0,opacity:.35,dashSize:.13,gapSize:.13,depthTest:!1}));E.add(I);let R={fps:0,frameMs:0,width:0,height:0,frames:0,samples:[]},D=null,q=performance.now(),N=q,B=0;function X(c=!1){let v=r.selected;if(c){for(;k.children.length;){let z=k.children[0];k.remove(z),z.material.dispose()}for(let z of r.lights){let j=new P(C,new nt({color:z.color,depthTest:!1}));j.userData.lightId=z.id,k.add(j)}}for(let z of k.children){let j=r.lights.find(re=>re.id===z.userData.lightId);j&&(z.position.set(j.x,j.y,j.z),z.material.color.set(j.color),z.scale.setScalar(j.id===r.selectedId?1.4:1))}v&&(A.position.set(v.x,v.y,v.z),H.position.set(v.targetX,0,v.targetZ),L.position.copy(H.position),I.geometry.dispose(),I.geometry=new we().setFromPoints([A.position,H.position]),I.computeLineDistances());let T=s.mode==="lights"&&!h?.hidden;k.visible=T,L.visible=T&&!!v,I.visible=T&&!!v,T&&v?(b.attach(u==="position"?A:H),b.showY=u==="position"):b.detach(),document.querySelectorAll("[data-handle]").forEach(z=>z.classList.toggle("active",z.dataset.handle===u))}function U(){let c=Math.max(1,Math.round(innerWidth*s.resolution)),v=Math.max(1,Math.round(innerHeight*s.resolution));t.setPixelRatio(1),t.setSize(c,v,!1),x.resize(c,v),i.aspect=innerWidth/innerHeight,i.updateProjectionMatrix(),innerWidth>900&&!h?.hidden?i.setViewOffset(innerWidth,innerHeight,140,0,innerWidth,innerHeight):i.clearViewOffset(),Object.assign(R,{width:c,height:v})}function V(){g++,m=null,l.endMove(!0),p.cancel(),x.preview=null,h?.shapeIndicator(null),h?.shapeStatus(l.bodies.length,null),n.style.cursor=G()?"crosshair":"grab"}let G=()=>s.mode==="shapes"&&!f.get(s.shape);function te(){let c=s.mode==="interact"&&!h?.hidden;o.mouseButtons.LEFT=c?null:je.ROTATE,o.touches.ONE=c?null:Fe.ROTATE,o.enableRotate=h?.hidden||!G(),o.enablePan=o.enableRotate}function Q(c){if(c==="speed"&&s.speed===0&&V(),x.dirty=!0,c==="resolution"&&U(),c==="causticQuality"&&x.setCausticQuality(s.causticQuality),c==="floorDepth"){i.position.y=Math.max(-s.floorDepth+.15,i.position.y),o.target.y=Math.max(-s.floorDepth+.2,o.target.y);for(let v of l.bodies)v.suspended&&l.constrain(v,s.floorDepth);l.generation++}X()}function K(c){V(),s.mode=["navigate","disturb"].includes(c)?"interact":c,te(),n.style.cursor=G()?"crosshair":"grab",X(),h?.update()}function Ae(){let c=i.position.clone(),v=o.target.clone(),T=o.enableDamping;o.enableDamping=!1,o.update(),i.position.copy(c),o.target.copy(v),o.update(),o.enableDamping=T}function _e(c){V(),Ae(),s.camera=c,c==="overhead"?(i.position.set(0,17,.01),o.target.set(0,0,0)):c==="underwater"?(i.position.set(0,-s.floorDepth*.48,6),o.target.set(0,-s.floorDepth*.4,-1)):(i.position.set(8,7.4,11.5),o.target.set(0,-.25,0)),o.update(),h?.update()}let se={change:Q,mode:K,camera:_e,objectState(){let c=z=>`${f.get(z.kind)?.name??z.kind[0].toUpperCase()+z.kind.slice(1)} \xB7 ${z.id}`,v=l.selected,T=v?v.poseAngles??new at().setFromQuaternion(v.rotation,"XYZ"):null;return{objects:l.bodies.map(z=>({id:z.id,name:c(z)})),selected:v?{id:v.id,name:c(v),...v.position,size:v.size,maxSize:f.get(v.kind)?3:1.5,suspended:!!v.suspended,tilt:T.x*180/Math.PI,turn:T.y*180/Math.PI,roll:T.z*180/Math.PI}:null}},selectObject(c){l.select(c),h.tab="objects",h.renderPanel()},objectPose(c){V(),l.pose(l.selectedId,c,s.floorDepth)&&(x.dirty=!0,h.syncObjects())},suspendObject(c){V(),l.setSuspended(l.selectedId,c),x.dirty=!0,h.syncObjects()},removeObject(){let c=l.selectedId;V(),l.remove(c),x.dirty=!0,h.syncObjects()},select(c){r.selectedId=c,X(),h.renderPanel()},add(){r.add()&&(x.dirty=!0,K("lights"),X(!0),h.renderPanel())},duplicate(){r.duplicate()&&(x.dirty=!0,X(!0),h.renderPanel())},remove(){r.remove(),x.dirty=!0,X(!0),h.renderPanel()},preset(c){V(),s.preset=c,r.preset(c),a.clear(),x.dirty=!0,X(!0),h.renderPanel(),h.update()},pause(){V(),s.paused=!s.paused,h.update()},handle(c){u=c,K("lights"),X()},clearRipples(){V(),a.clear(),x.dirty=!0,h.toast("Ripples cleared")},shape(c){V(),s.shape=c,K("shapes")},async uploadModel(c){if(S||!c)return null;V();let v=g;S=!0,h.modelStatus("Opening model\u2026",!0);try{let T=await _o(c,re=>h.modelStatus(re,!0)),z;try{z=f.add(T)}catch(re){throw $t(T),re}h.modelList(f.models),v===g&&!h.hidden&&(se.shape(z.id),se.addModel()),x.dirty=!0;let j=l.bodies.some(re=>re.kind===z.id);return h.modelStatus(`${z.name} \xB7 ${z.stats.triangles.toLocaleString()} triangles, original detail. ${j?"Move it in Interact.":"Ready to add when there is room and the water is running."}`),z}catch(T){return h.modelStatus(T.message||"Unable to open this model. Try another GLB, OBJ, or STL.",!1,!0),null}finally{S=!1}},addModel(){let c=f.get(s.shape);if(!c)return;if(s.paused||s.speed===0){h.toast("Resume water to add a model");return}V();let v={x:o.target.x,y:0,z:o.target.z},T=l.add(c.id,v,c.size??1.5,c);if(!T){h.modelStatus("Scene is full for this model. Remove objects or clear the scene to make room.",!1,!0);return}T.rotation.setFromAxisAngle(new _(0,1,0),(c.angle??0)*Math.PI/180),x.dirty=!0,h.modelStatus("Model added at full detail. Use Interact to move it.")},modelLighting(c){let v=f.get(s.shape);!v||!["studio","original"].includes(c)||(v.lighting=c,x.dirty=!0,h.update())},modelTransform(c,v){let T=f.get(s.shape);if(!T||!Number.isFinite(v))return;if(s.paused||s.speed===0){h.toast("Resume water to adjust the model");return}V(),T[c]=c==="size"?ue.clamp(v,.35,3):ue.clamp(v,-180,180);let z=l.bodies.findLast(j=>j.kind===T.id);z&&(c==="size"?l.resizeModel(z.id,T.size):(z.poseAngles=null,z.rotation.setFromAxisAngle(new _(0,1,0),T.angle*Math.PI/180),z.angularVelocity.set(0,0,0),l.generation++),z.suspended&&l.constrain(z,s.floorDepth)),x.dirty=!0},removeModel(){let c=s.shape;f.get(c)&&(V(),l.removeModel(c),f.remove(c),s.shape="sphere",h.modelList(f.models),h.modelStatus("Model and its copies removed."),h.update(),x.dirty=!0)},clearShapes(){V(),l.clear(),x.dirty=!0,h.shapeStatus(0,null),h.toast("Shapes cleared")},profile(){if(s.paused||s.speed===0){h.toast("Resume water before profiling");return}D={start:performance.now(),frames:0,width:R.width,height:R.height,lights:r.lights.filter(c=>c.enabled).length},document.querySelector("#profile-result").textContent="Measuring\u2026"},visibility(){V(),te(),U(),X()}};h=new hi(s,r,se),d?(i.position.fromArray(d.frame.eye),o.target.fromArray(d.frame.target),o.update(),d.settings.tool==="move"&&se.selectObject(l.selectedId)):_e("surface"),U(),X(!0),K(s.mode),b.addEventListener("dragging-changed",c=>{y=c.value,o.enabled=!y}),b.addEventListener("objectChange",()=>{let c=r.selected;if(!c)return;let v=T=>Math.round(ue.clamp(T,-10,10)*100)/100;u==="position"?(c.x=v(A.position.x),c.z=v(A.position.z),c.y=ue.clamp(A.position.y,.6,12)):(c.targetX=v(H.position.x),c.targetZ=v(H.position.z)),x.dirty=!0,X(),h.syncValues()});function oe(c){i.updateMatrixWorld();let v=n.getBoundingClientRect();w.set((c.clientX-v.left)/v.width*2-1,-(c.clientY-v.top)/v.height*2+1),M.setFromCamera(w,i)}let pe=()=>!s.paused&&s.speed>0&&!h.hidden;function He(c,v){a.add(c.x,c.z,x.time,s.brushSize,s.brushStrength,v,{y:c.y})&&(v||l.impulse(c.x,c.z,s.brushStrength),x.dirty=!0)}function ye(c){if(!c.moved)return;let v=c.latest,T=c.last,z=2*Math.PI*o.rotateSpeed/n.clientHeight,j=o.dampingFactor;o.enableDamping&&(o.dampingFactor=0),o.rotateLeft((v.clientX-T.clientX)*z),o.dampingFactor=j,o.rotateUp((v.clientY-T.clientY)*z),c.last=v,n.style.cursor="grabbing"}async function xe(c,v,T){let z=g;oe(c);try{let j=await x.pick(M.ray.clone(),!T);j&&z===g&&pe()&&s.mode==="interact"&&(!T||m===v)&&He(j,T)}catch(j){console.warn("Water location unavailable",j)}}async function xt(c){Ae();let v={clientX:c.clientX,clientY:c.clientY},T={pointerId:c.pointerId,kind:"pending",released:!1,moved:!1,start:v,last:v,latest:v};if(m=T,n.setPointerCapture(c.pointerId),c.shiftKey&&pe()){T.kind="brush",xe(c,T,!1);return}let z=g;oe(c);let j=M.ray.clone(),re=i.getWorldDirection(new _);try{let ve=await x.pick(j,!0,!0);if(z!==g||h.hidden||s.mode!=="interact")return;if(ve?.bodyId!==void 0){if(T.released?m:m!==T)return;if(se.selectObject(ve.bodyId),!pe()){T.kind="orbit",T.moved&&ye(T);return}if(T.released&&!T.moved)return;let Ao=ve.clone().sub(j.origin).dot(re)/j.direction.dot(re),ko=j.at(Ao,new _);l.beginMove(ve.bodyId,ko,re)&&(T.kind="shape",n.style.cursor="grabbing",T.moved&&Tt(T.latest)&&(oe(T.latest),l.move(M.ray,s.floorDepth)),T.released&&(l.endMove(),n.style.cursor="grab"))}else T.kind="orbit",T.hit=ve,T.released?!T.moved&&ve&&pe()?He(ve,!1):T.moved&&!m&&ye(T):m===T&&ye(T)}catch(ve){m===T&&(T.kind="orbit"),console.warn("Interaction location unavailable",ve)}}let ui=0;async function Ro(c){if(!pe()||x.pickPending)return;let v=++ui,T=g;oe(c);try{let z=await x.pick(M.ray.clone(),!1,!0);if(v!==ui||T!==g||m||s.mode!=="interact")return;n.style.cursor=z?.bodyId!==void 0?"grab":"crosshair"}catch{}}function ki(c){!c||s.mode!=="shapes"||!pe()||(l.add(c.kind,c.hit,c.size,f.get(c.kind))||h.toast("Scene is full. Remove a model or clear shapes to make room."),x.dirty=!0,h.shapeStatus(l.bodies.length,null))}async function Ci(c){if(!c.picking){c.picking=!0;try{for(;p.pending.has(c);){let v=c.revision??0,T=c.ray,z=null;try{z=await x.pick(T,!0)}catch(j){console.warn("Drop location unavailable",j)}if(ki(p.resolve(c,z,v)),v===(c.revision??0))break}}finally{c.picking=!1}}}function Tt(c){let v=n.getBoundingClientRect();return c.clientX>=v.left&&c.clientX<=v.right&&c.clientY>=v.top&&c.clientY<=v.bottom}function Ii(c){let v=p.current;!v||v.pointerId!==c.pointerId||Tt(c)&&(v.screen.x===c.clientX&&v.screen.y===c.clientY||(v.screen={x:c.clientX,y:c.clientY},oe(c),v.ray=M.ray.clone(),p.relocate(v),Ci(v)))}function Po(c){if(f.get(s.shape))return;if(!pe()){h.toast("Resume the water to drop shapes");return}if(p.pending.size>=32)return;let v=p.begin(s.shape,performance.now()/1e3,c.pointerId);v&&(n.setPointerCapture(c.pointerId),oe(c),v.screen={x:c.clientX,y:c.clientY},v.ray=M.ray.clone(),Ci(v))}let Ye=new Set;n.addEventListener("pointerdown",c=>{if(c.pointerType==="touch"&&(Ye.add(c.pointerId),Ye.size>1)){V();return}if(c.button!==0){(m||p.current)&&V();return}if(!h.hidden){if(s.mode==="shapes")Po(c);else if(s.mode==="interact")m||xt(c);else if(s.mode==="lights"&&!b.axis&&!y){oe(c);let v=M.intersectObjects([...k.children,L],!1);v[0]?.object===L?(u="aim",X()):v.length&&se.select(v[0].object.userData.lightId)}}}),n.addEventListener("wheel",()=>{(m||p.current)&&V()},{capture:!0,passive:!0}),n.addEventListener("pointermove",c=>{if(!(Ye.size>1)){if(s.mode==="shapes"){Ii(c);return}if(!(s.mode!=="interact"||h.hidden)){if(!m){Ro(c);return}m.pointerId!==c.pointerId||c.buttons!==1||(m.latest={clientX:c.clientX,clientY:c.clientY},Math.hypot(c.clientX-m.start.clientX,c.clientY-m.start.clientY)>6&&(m.moved=!0),m.kind==="shape"&&Tt(c)?(oe(c),l.move(M.ray,s.floorDepth),x.dirty=!0):m.kind==="orbit"?ye(m):m.kind==="brush"&&xe(c,m,!0))}}}),n.addEventListener("pointerleave",()=>{ui++,m||(n.style.cursor=G()?"crosshair":"grab")}),n.addEventListener("pointerup",c=>{Ye.delete(c.pointerId),m?.pointerId===c.pointerId&&(m.latest={clientX:c.clientX,clientY:c.clientY},Math.hypot(c.clientX-m.start.clientX,c.clientY-m.start.clientY)>6&&(m.moved=!0),m.kind==="shape"?(m.moved&&Tt(c)&&(oe(c),l.move(M.ray,s.floorDepth)),l.endMove()):m.kind==="orbit"&&(m.moved?ye(m):m.hit&&pe()&&He(m.hit,!1)),m.released=!0,m=null,n.style.cursor=G()?"crosshair":"grab"),Ii(c),ki(p.release(c.pointerId,performance.now()/1e3)),h.shapeIndicator(null),n.hasPointerCapture(c.pointerId)&&n.releasePointerCapture(c.pointerId)}),n.addEventListener("pointercancel",c=>{Ye.delete(c.pointerId),(m?.pointerId===c.pointerId||p.current?.pointerId===c.pointerId)&&V()}),n.addEventListener("lostpointercapture",c=>{(m?.pointerId===c.pointerId||p.current?.pointerId===c.pointerId)&&V()}),addEventListener("blur",()=>{Ye.clear(),V()}),addEventListener("resize",U),addEventListener("keydown",c=>{if(!(c.target.closest?.("input,select,textarea")||c.metaKey||c.ctrlKey||c.altKey)){if(c.key==="Escape"){V();return}c.code==="Space"&&(c.preventDefault(),se.pause()),c.key.toLowerCase()==="h"&&h.toggle(),c.key==="1"&&K("navigate"),c.key==="2"&&K("lights"),c.key==="3"&&K("disturb"),c.key==="4"&&K("shapes")}}),n.addEventListener("webglcontextlost",c=>{c.preventDefault(),t.setAnimationLoop(null),pi("The graphics context was interrupted. Reload to rebuild the water simulation.")}),document.addEventListener("visibilitychange",()=>{q=performance.now(),document.hidden&&(Ye.clear(),V())}),t.setAnimationLoop(c=>{let v=Math.min((c-q)/1e3,.1);q=c,m?.kind!=="shape"&&o.update(),i.position.y=Math.max(-s.floorDepth+.1,i.position.y),x.preview=p.preview(c/1e3),h.shapeStatus(l.bodies.length,x.preview,Zt(l.bodies,f.get(s.shape)),f.get(s.shape)),h.syncObjects();let T=p.current;if(T?.screen&&(!T.resolved||T.hit)){let z=Kt(c/1e3-T.start),j=T.hit?-T.hit.clone().applyMatrix4(i.matrixWorldInverse).z:15,re=ue.clamp(z*n.clientHeight*i.projectionMatrix.elements[5]/(2*Math.max(.1,j)),18,240);h.shapeIndicator({...T.screen,kind:T.kind,size:z,pending:!T.resolved},re)}else h.shapeIndicator(null);try{x.render(v)}catch(z){t.setAnimationLoop(null),console.error(z),pi("Rendering was interrupted. Reload to rebuild the studio.");return}if(s.mode==="lights"&&!h.hidden&&(t.clearDepth(),t.render(E,i)),R.frames++,B++,D){D.frames++;let z=c-D.start;if(z>=1e4){let j=z/D.frames,re=`${D.lights} lights \xB7 ${D.width} \xD7 ${D.height} \xB7 ${(1e3/j).toFixed(1)} fps \xB7 ${j.toFixed(2)} ms/frame (10 s)`;R.lastProfile=re;let ve=document.querySelector("#profile-result");ve&&(ve.textContent=re),D=null}}c-N>1e3&&(R.frameMs=(c-N)/B,R.fps=1e3/R.frameMs,R.samples.push({time:c,ms:R.frameMs,lights:r.lights.filter(z=>z.enabled).length,width:R.width,height:R.height}),R.samples.length>120&&R.samples.shift(),h.stats(R.fps,R.frameMs,R.width,R.height),N=c,B=0)}),window.darkWater={settings:s,lights:r,ripples:a,shapes:l,drops:p,models:f,studio:x,camera:i,controls:o,metrics:R,actions:se,ui:h,renderer:t,snapshot:()=>({settings:{...s},lights:r.lights.map(c=>({...c})),time:x.time,ripples:a.events.length,shapes:l.bodies.map(c=>({id:c.id,kind:c.kind,size:c.size,position:c.position.toArray(),velocity:c.velocity.toArray(),entered:c.entered})),pendingDrops:p.pending.size,metrics:{...R,samples:R.samples.slice(-15)}})}}
