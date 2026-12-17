(function(){
if(!Object.entries)Object.entries=function(o){var r=[];for(var k in o)if(Object.prototype.hasOwnProperty.call(o,k))r.push([k,o[k]]);return r};
if(!Object.values)Object.values=function(o){var r=[];for(var k in o)if(Object.prototype.hasOwnProperty.call(o,k))r.push(o[k]);return r};
if(!String.prototype.padStart)String.prototype.padStart=function(n,c){var s=String(this);c=c||' ';while(s.length<n)s=c+s;return s.slice(-Math.max(n,String(this).length))};
if(!Array.prototype.includes)Array.prototype.includes=function(v){return this.indexOf(v)>=0};
if(!String.prototype.includes)String.prototype.includes=function(v){return this.indexOf(v)>=0};
if(!String.prototype.endsWith)String.prototype.endsWith=function(v){return this.slice(-v.length)===v};
if(!Array.prototype.find)Array.prototype.find=function(f){for(var i=0;i<this.length;i++)if(f(this[i],i))return this[i]};
var E=window.Element&&Element.prototype;
if(E&&!E.matches)E.matches=E.webkitMatchesSelector||E.msMatchesSelector;
if(E&&!E.closest)E.closest=function(s){var e=this;while(e&&e.nodeType===1){if(e.matches(s))return e;e=e.parentNode}return null};
if(!window.fetch)window.fetch=function(u,o){o=o||{};return new Promise(function(ok,no){var x=new XMLHttpRequest();x.open(o.method||'GET',u);var h=o.headers||{};for(var k in h)x.setRequestHeader(k,h[k]);
 x.onload=function(){ok({ok:x.status>=200&&x.status<300,status:x.status,json:function(){return Promise.resolve(JSON.parse(x.responseText||'null'))},text:function(){return Promise.resolve(x.responseText)}})};x.onerror=no;x.send(o.body||null)})};
})();
