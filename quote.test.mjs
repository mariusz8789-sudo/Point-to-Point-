import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
const exportText=readFileSync(new URL('./point2point-source-code (3).txt',import.meta.url),'utf8');
const start=exportText.indexOf('export function priceCents(');
const end=exportText.indexOf('export default function QuoteForm(',start);
assert(start>=0&&end>start);
const src=stripTypeScriptTypes(exportText.slice(start,end));
const {quoteCents}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
for (const [base,rate,miles,expected] of [
  ['25','2,50',10,5000],['25','2.50',10,5000],['25,25','0.05',1.5,2533],
  ['25','',10,null],['25','2x',10,null],['25','2.500',10,null],['-25','2',10,null],
  ['25','2',0,null],['25','2',Infinity,null],['25','2',NaN,null]
]) test([base,rate,miles].join(' / '),()=>assert.equal(quoteCents(base,rate,miles),expected));
