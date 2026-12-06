export declare function mapObjectUV(u: number, v: number, mode: number): {
    x: number;
    y: number;
};
/** Matching fragment mapping. Uses a single texture lookup at the returned UV. */
export declare const objectUVShader = "\nfloat roundObjectFold(float d) {\n  float t = d / 0.08;\n  return d * t * (2.0 - t);\n}\nfloat wrapObjectCoordinate(float value) {\n  float triangle = 1.0 - abs(2.0 * fract(value) - 1.0);\n  if (triangle < 0.08) return roundObjectFold(triangle);\n  if (triangle > 1.0 - 0.08) return 1.0 - roundObjectFold(1.0 - triangle);\n  return triangle;\n}\nvec2 mapObjectUV(vec2 uv, float mode) {\n  vec2 nativeUV = clamp(uv, 0.0, 1.0);\n  if (mode < 0.5) return nativeUV;\n  float x = wrapObjectCoordinate(uv.x);\n  float y = nativeUV.y;\n  if (mode < 1.5) return vec2(x, y);\n  if (mode < 2.5) return vec2(x, wrapObjectCoordinate(uv.y));\n  float radius;\n  if (mode < 3.5) radius = sin(3.141592653589793 * y);\n  else if (mode < 4.5) radius = 1.0 - y;\n  else if (mode < 5.5) radius = sin(1.570796326794897 * y);\n  else return nativeUV;\n  float width = smoothstep(0.0, 0.55, radius);\n  return vec2(0.5 + (x - 0.5) * width, y);\n}\n";
