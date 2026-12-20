export function css(tokens) {
  const out=new Map();
  function visit(v,path) {
    if(typeof v==='string'){
      const key=path.join('-');
      if(!key||out.has(key)||!/^#[0-9a-f]{6}$/i.test(v))throw Error('invalid or duplicate color');
      out.set(key,v);
    }else{
      if(!v||typeof v!=='object'||Array.isArray(v))throw Error('shape');
      for(const [k,value] of Object.entries(v)){
        if(!/^[a-z][a-z0-9-]*$/.test(k))throw Error('name');
        visit(value,[...path,k]);
      }
    }
  }
  visit(tokens,[]);
  return ':root{'+[...out].sort().map(([k,v])=>'--'+k+':'+v+';').join('')+'}';
}
