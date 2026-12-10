export declare const printVertex = "\n attribute float printSheet,printPlanar;\n attribute vec3 printNormal;\n varying vec3 printPoint,siteNormal;\n varying float sheet,planar;\n void main(){\n   printPoint=position; siteNormal=printNormal; sheet=printSheet; planar=printPlanar;\n   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n }";
export declare const printFragment: string;
export declare const printPickVertex = "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
export declare const printPickFragment: string;
