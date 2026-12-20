import {parse,compileTemplate,compileScript,compileStyle} from '@vue/compiler-sfc'; import fs from 'fs';
for (const f of process.argv.slice(2)){const src=fs.readFileSync(f,'utf8');const {descriptor,errors}=parse(src,{filename:f});if(errors.length)console.log(f,errors);
const s=compileScript(descriptor,{id:'x'}); const t=compileTemplate({source:descriptor.template.content,filename:f,id:'x',compilerOptions:{bindingMetadata:s.bindings}}); console.log(f,'template errors',t.errors.length);}
