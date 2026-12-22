function clean(raw){
let s=String(raw).trim(),m=s.match(/^https:\/\/([a-z0-9.-]+)(\/[^\s\\#?]+)(?:\?([^#\s]*))?(?:#\S*)?$/i);
if(!m||s.length>500||encodeURI(s).length>2000)return '';
let h=m[1].toLowerCase(),p=m[2].replace(/\/+$/,''),q=m[3]||'';
if(!p||p.includes('..')||/%2e/i.test(p))return '';
if(/^(www\.|mobile\.)?(twitter|x)\.com$/.test(h)){let a=p.match(/^\/(?:\w+|i\/web)\/status\/(\d+)/);return a?'https://x.com/i/web/status/'+a[1]:''}
if(/^(www\.|m\.)?youtube\.com$/.test(h)||h==='youtu.be'){let v=h==='youtu.be'?p.slice(1):p==='/watch'?(q.match(/(?:^|&)v=([\w-]+)/)||[])[1]:p.split('/shorts/')[1];return /^[\w-]{11}$/.test(v||'')?'https://www.youtube.com/watch?v='+v:''}
if(!/^(?:[a-z0-9-]+\.)*(?:postype\.com|pixiv\.net|tistory\.com|blog\.naver\.com)$/.test(h))return '';
return 'https://'+h+p
}
