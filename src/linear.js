// The board and the sky are drawn with colours picked by eye on screen. When the frame goes
// through the cinematic finish it is drawn first into a linear buffer, so those colours are
// turned linear there to look the same.
export const uLin = { value: 0 };
export const LIN_DECL = 'uniform float uLin;';
export const LIN_OUT = 'if (uLin > 0.5) gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2));';
