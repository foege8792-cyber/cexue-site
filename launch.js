const { spawn } = require('node:child_process');
const net = require('node:net');
const path = require('node:path');
const PORT = Number(process.env.PORT || 4179);
const HOST = '127.0.0.1';
const URL = `http://${HOST}:${PORT}`;
const ROOT = __dirname;
function isPortOpen(){return new Promise(resolve=>{const socket=net.createConnection({host:HOST,port:PORT});socket.setTimeout(700);socket.once('connect',()=>{socket.destroy();resolve(true)});socket.once('timeout',()=>{socket.destroy();resolve(false)});socket.once('error',()=>resolve(false))})}
function wait(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
function openBrowser(){let command,args;if(process.platform==='win32'){command='cmd.exe';args=['/c','start','',URL]}else if(process.platform==='darwin'){command='open';args=[URL]}else{command='xdg-open';args=[URL]}const child=spawn(command,args,{detached:true,stdio:'ignore',windowsHide:true});child.unref()}
async function main(){const major=Number(process.versions.node.split('.')[0]);if(major<18){console.error('需要 Node.js 18 或更高版本');process.exitCode=1;return}if(!await isPortOpen()){const server=spawn(process.execPath,['server.js'],{cwd:ROOT,detached:true,stdio:'ignore',windowsHide:true,env:{...process.env,PORT:String(PORT)}});server.unref();for(let i=0;i<30;i++){await wait(300);if(await isPortOpen())break}}if(!await isPortOpen()){console.error(`本地服务没有启动，请检查端口 ${PORT}`);process.exitCode=1;return}console.log(`测学已就绪：${URL}`);openBrowser()}
main().catch(error=>{console.error('启动失败：',error.message);process.exitCode=1});
