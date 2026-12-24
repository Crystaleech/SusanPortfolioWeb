const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const entry=new vm.Script(fs.readFileSync(require.resolve('../atelier/entry.js'),'utf8'));
const base='https://crystaleech.github.io/SusanPortfolioWeb/';

function redirect(path,saved,page='home'){
  let target;
  entry.runInNewContext({
    URL,
    document:{currentScript:{dataset:{page}}},
    location:{href:base+path,replace:url=>{target=url}},
    localStorage:{getItem:()=>saved}
  });
  return target;
}

test('old application homepage links open in English even after a Chinese visit',()=>{
  for(const path of ['','index.html']){
    for(const saved of [null,'zh','en']){
      assert.equal(redirect(path,saved),base+'atelier/index.html?lang=en#home');
    }
  }
});

test('explicit language, other parameters and destination survive the redirect',()=>{
  assert.equal(redirect('index.html?lang=zh&v=0229e63#home','en'),
    base+'atelier/index.html?lang=zh&v=0229e63#home');
  assert.equal(redirect('index.html?lang=en#projects','zh'),
    base+'atelier/index.html?lang=en#projects');
  assert.equal(redirect('projects.html','zh','projects'),
    base+'atelier/index.html?lang=zh#projects');
  assert.equal(redirect('index.html?legacy=1','en'),undefined);
});
