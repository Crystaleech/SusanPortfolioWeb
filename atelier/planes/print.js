// A dry pencil contour and gouache grain on each static plane. Compiled once.
// All samples are in paper coordinates, never screen coordinates or time.
(() => {
  'use strict';
  const vert = `
    attribute vec2 vertex;
    varying vec2 uv;
    void main(){uv=vertex*.5+.5;gl_Position=vec4(vertex,0.,1.);}
  `;
  const frag = `
    precision highp float;
    varying vec2 uv;
    uniform sampler2D art;
    uniform sampler2D grain;
    uniform vec2 size;
    uniform float depth;
    uniform vec3 ink;
    vec3 noiseAt(vec2 v){ return texture2D(grain,v/512.).rgb-.5; }
    float value(vec4 q){ return dot(q.rgb,vec3(.28,.58,.14)); }
    void main(){
      vec2 pixel=1./size;
      vec2 p=uv*size;
      float nearField=smoothstep(.06,.74,depth);
      vec3 tooth=noiseAt(p+floor(depth*411.));
      vec3 fine=noiseAt(p/3.1);
      vec3 fibre=noiseAt(p/10.);
      vec3 wash=noiseAt(p/43.);
      // Vary the pressure at several scales, including the length of a stroke.
      vec2 drag=(wash.rg*2.35+fibre.bg*1.67+fine.gr*.89+tooth.rb*.84);
      vec2 q=uv+pixel*drag*(.46+.46*nearField);
      vec4 col=texture2D(art,q);
      float reach=(.95+nearField*.67+wash.b*.9+fibre.r*.72);
      vec2 dx=vec2(reach*pixel.x,0.),dy=vec2(0.,reach*pixel.y);
      vec4 a=texture2D(art,q+dx), b=texture2D(art,q-dx);
      vec4 d=texture2D(art,q+dy), e=texture2D(art,q-dy);
      float outer=max(max(a.a,b.a),max(d.a,e.a))-col.a;
      // A dark print catches only the solid edges. Haze and wind stay translucent.
      float pen=clamp(.64+wash.g*.93+fibre.b*.6+tooth.b*.42,.09,1.);
      float strength=(.14+nearField*.62)*pen;
      float outside=max(0.,outer)*strength;
      if(col.a<.002 && outside<.002) {gl_FragColor=vec4(0.);return;}
      float lum=value(col);
      float vmin=min(min(value(a),value(b)),min(value(d),value(e)));
      float vmax=max(max(value(a),value(b)),max(value(d),value(e)));
      float boundary=smoothstep(.048,.35,vmax-vmin);
      float pressure=smoothstep(.02,.25,lum-vmin)*.37+boundary*.38;
      vec3 rgb=col.rgb/max(.001,col.a);
      rgb=mix(rgb,ink,pressure*strength);
      // Pale scuffs on the lit rims, grainy broken masses within the shadows.
      float angle=.25+.59*sin(depth*11.8);
      vec2 dir=vec2(cos(angle),sin(angle));
      vec2 stroke=vec2(dot(p,dir),dot(p,vec2(-dir.y,dir.x)));
      vec3 bristle=noiseAt(stroke*vec2(.034,.56)+fibre.rb*.44);
      vec3 broad=noiseAt(stroke*vec2(.011,.071)+wash.rg*.36);
      float skip=smoothstep(.19,.59,broad.r+wash.r*.51+fine.r*.19);
      float lift=(skip*.036+max(0.,bristle.r)*skip*.114);
      float scatter=clamp(.32+noiseAt(p*.004).g*1.6+nearField*.16,.08,.84);
      float glint=smoothstep(.17,.44,value(d)-lum)*smoothstep(.05,.4,fibre.g+wash.b*.77+tooth.b*.45);
      float chalk=(tooth.r+tooth.g-.18*tooth.b)*.058+fine.g*.037+fibre.r*.019
        +wash.r*.023+scatter*(bristle.b*.057+broad.g*.059+lift-.003)+glint*.14;
      rgb+=chalk*(.72+nearField*.38)*vec3(1.,.98,.95);
      float alpha=col.a+outside;
      gl_FragColor=vec4(clamp(rgb,0.,1.)*col.a+ink*outside,alpha);
    }
  `;
  function noise(){
    let n=89375521;
    const data=new Uint8Array(512*512*4);
    for(let i=0;i<data.length;i++){
      n=(Math.imul(n,1664525)+1013904223)>>>0;
      data[i]=n>>>24;
    }
    return data;
  }
  function brush(){
    const canvas=document.createElement('canvas');
    const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,failIfMajorPerformanceCaveat:true});
    if(!gl)return null;
    const program=gl.createProgram();
    for(const [type,source] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
      gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,'vertex');
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const loc=key=>gl.getUniformLocation(program,key);
    const size=loc('size'), z=loc('depth'), ink=loc('ink');
    const tex=gl.TEXTURE_2D;
    for(const idx of [1,0]){
      gl.activeTexture(gl.TEXTURE0+idx);
      gl.bindTexture(tex,gl.createTexture());
      gl.uniform1i(loc(idx?'grain':'art'),idx);
      gl.texParameteri(tex,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(tex,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(tex,w,idx?gl.REPEAT:gl.CLAMP_TO_EDGE);
      if(idx)gl.texImage2D(tex,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,noise());
    }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    const shades={court:[.142,.054,.11],sushi:[.119,.066,.167],
      wonder:[.045,.123,.19],five:[.06,.12,.166],vere:[.156,.084,.24]};
    return (ctx,d,id)=>{
      if(gl.isContextLost())return false;
      const {width:w,height:h}=ctx.canvas;
      if(canvas.width!==w||canvas.height!==h){
        canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);
        gl.uniform2f(size,w,h);
      }
      gl.uniform1f(z,d);gl.uniform3fv(ink,shades[id]||[.083,.115,.206]);
      gl.texImage2D(tex,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ctx.canvas);
      gl.drawArrays(gl.TRIANGLES,0,3);
      if(gl.isContextLost())return false;
      ctx.save();ctx.globalCompositeOperation='copy';
      ctx.drawImage(canvas,0,0);ctx.restore();return true;
    };
  }
  let render,tile;
  window.PocketPrint=(ctx,d,id)=>{
    if(render===undefined)render=brush();
    if(render && render(ctx,d,id))return;
    // In software-only browsers retain the paper tooth without GPU readbacks.
    if(!tile){
      tile=document.createElement('canvas');tile.width=tile.height=512;
      const data=noise();
      for(let i=0;i<data.length;i+=4){
        const v=data[i]>126?255:0;
        data[i+3]=Math.abs(data[i]-126)*.19;
        data[i]=data[i+1]=data[i+2]=v;
      }
      tile.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(data.buffer),512,512),0,0);
    }
    ctx.save();ctx.globalCompositeOperation='source-atop';
    ctx.fillStyle=ctx.createPattern(tile,'repeat');ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore();
  };
})();

