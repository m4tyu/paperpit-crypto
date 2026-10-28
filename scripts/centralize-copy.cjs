// One-time/source-maintenance refactor: move UI strings and template segments
// into app-copy.js without evaluating or rewriting interpolation expressions.
const fs=require('node:fs'),path=require('node:path'),acorn=require('acorn'),crypto=require('node:crypto');
const file='dist/app-copy.js',Copy=require('../'+file),entries=Copy.legacy||{};
function register(value){const key='t_'+crypto.createHash('sha1').update(JSON.stringify(value)).digest('hex').slice(0,12);entries[key]=value;return key}
const sources=['dist/analysis-engine.js','dist/education-engine.js','dist/training-engine.js','dist/academy.js','dist/arena.js','dist/chart-lab.js','dist/learning.js','dist/academy-upgrade.js','dist/beginner-ux.js','dist/welcome.js','src/cloud.js','lib/cloud-record.cjs','lib/neon-auth.cjs','api/auth.js','api/progress.js'];
for(const sourceFile of sources){const source=fs.readFileSync(sourceFile,'utf8'),ast=acorn.parse(source,{ecmaVersion:'latest',sourceType:sourceFile==='src/cloud.js'?'module':'script'});
 function transform(node,parent){
  const keyPosition=parent&&((parent.type==='Property'&&parent.key===node&&!parent.computed)||(parent.type==='MemberExpression'&&parent.property===node&&!parent.computed));
  const directive=parent?.type==='ExpressionStatement'&&parent.directive;
  if(node.type==='Literal'&&typeof node.value==='string'&&!keyPosition&&!directive&&/\s/.test(node.value)&&!node.value.startsWith('http')&&!/^[#.[/]/.test(node.value))return `globalThis.BantayCopy.raw('${register(node.value)}')`;
  if(node.type==='TemplateLiteral'&&parent?.type!=='TaggedTemplateExpression'&&node.quasis.some(q=>/[A-Za-z]{3}[ :]|<[a-z]/.test(q.value.cooked||''))&&!node.quasis[0].value.cooked?.startsWith('http'))return `globalThis.BantayCopy.format('${register(node.quasis.map(q=>q.value.cooked??q.value.raw))}'${node.expressions.length?',':''}${node.expressions.map(e=>transform(e,node)).join(',')})`;
  const children=[];for(const [key,value]of Object.entries(node)){if(['start','end','loc','range'].includes(key))continue;if(value&&typeof value==='object'&&typeof value.type==='string')children.push(value);else if(Array.isArray(value))for(const child of value)if(child&&typeof child.type==='string')children.push(child)}
  children.sort((a,b)=>a.start-b.start);let at=node.start,out='';for(const child of children){if(child.start<at)continue;out+=source.slice(at,child.start)+transform(child,node);at=child.end}return out+source.slice(at,node.end);
 }
 let result=transform(ast,null);if((sourceFile.startsWith('api/')||sourceFile.startsWith('lib/')||sourceFile.endsWith('-engine.js'))&&!result.includes('COPY_BOOTSTRAP'))result=`/* COPY_BOOTSTRAP */ if(typeof module!=='undefined'&&module.exports)require('${sourceFile.startsWith('dist/')?'./app-copy.js':'../dist/app-copy.js'}');\n`+result;
 fs.writeFileSync(sourceFile,result);
}
const htmlFile='dist/index.html';let html=fs.readFileSync(htmlFile,'utf8');let shell=Copy.shell;
if(!html.includes('src="shell.js"')){const body=html.match(/<body>([\s\S]*?)<\/body>/)[1],scripts=body.match(/<script\b[\s\S]*?<\/script>/g)||[];shell=body.replace(/<script\b[\s\S]*?<\/script>/g,'');const chain=scripts.join('').replace('<script src="app-copy.js"></script>','<script src="app-copy.js"></script><script src="shell.js"></script>');html=html.replace(/<body>[\s\S]*?<\/body>/,'<body>'+chain+'</body>');fs.writeFileSync(htmlFile,html)}
let content=fs.readFileSync(file,'utf8').replace(/\/\* CENTRALIZED_COPY_START \*\/[\s\S]*?\/\* CENTRALIZED_COPY_END \*\//,'');
const block=`/* CENTRALIZED_COPY_START */\ncopy.legacy=${JSON.stringify(entries,null,2)};\ncopy.shell=${JSON.stringify(shell)};\ncopy.raw=id=>copy.legacy[id];\ncopy.format=(id,...args)=>copy.legacy[id].reduce((text,part,i)=>text+(i?String(args[i-1]):'')+part,'');\n/* CENTRALIZED_COPY_END */\n`;
content=content.replace("if(typeof module!=='undefined'&&module.exports)module.exports=copy;",block+"if(typeof module!=='undefined'&&module.exports)module.exports=copy;");fs.writeFileSync(file,content);
console.log('Centralized',Object.keys(entries).length,'copy entries and the HTML shell.');
