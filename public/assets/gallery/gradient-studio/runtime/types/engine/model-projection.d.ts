import { Vector3, type BufferGeometry } from "three";
export type ModelMapping = "uv" | "smooth";
export declare enum ModelProjection {
    Primitive = 0,
    Authored = 1,
    AroundY = 2,
    XY = 3,
    XZ = 4,
    ZY = 5
}
export declare function describeModelSpace(geometry: BufferGeometry): {
    center: Vector3;
    inverseHalfSize: Vector3;
    projection: ModelProjection.AroundY | ModelProjection.XY | ModelProjection.XZ | ModelProjection.ZY;
};
export declare function modelTextureUV(p: Vector3, uv: {
    x: number;
    y: number;
}, projection: ModelProjection): {
    x: number;
    y: number;
};
export declare const modelProjectionShader = "\nfloat authoredCoordinate(float v) {\n  return (v < 0.0 || v > 1.0) ? fract(v) : v;\n}\nvec2 modelUV(vec3 p, vec2 uv, int projection) {\n  if (projection == 1) {\n    return vec2(authoredCoordinate(uv.x), authoredCoordinate(uv.y));\n  }\n  vec3 unit = clamp(0.5 + 0.5 * p, 0.0, 1.0);\n  if (projection == 3) return unit.xy;\n  if (projection == 4) return unit.xz;\n  if (projection == 5) return unit.zy;\n  float radius = length(p.xz);\n  float x = 0.5;\n  if (radius >= 0.000001) {\n    float turn = acos(clamp(-p.x / radius, -1.0, 1.0)) / 6.283185307179586;\n    x += (wrapObjectCoordinate(turn) - 0.5) * smoothstep(0.0, 1.0, radius);\n  }\n  return vec2(x, unit.y);\n}\n";
