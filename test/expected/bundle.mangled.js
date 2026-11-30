var o=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 f;
varying vec3 g;
varying vec3 h;
uniform vec4 u_color;
uniform float u_shininess;
void main() {
vec3 u = normalize(f);
vec3 v = normalize(g);
float w = dot(u, v);
gl_FragColor = u_color;
gl_FragColor.rgb *= w;
#ifdef GL_FRAGMENT_PRECISION_HIGH
vec3 ad = normalize(h);
vec3 ae = normalize(v + ad);
float af = 0.0;
if (w > 0.0) {
af = pow(dot(u, ae), u_shininess);
}
gl_FragColor.rgb += af;
#endif
}
`;console.log(o);
