var aiBtn=document.createElement('button');
aiBtn.innerHTML='<span>✦</span>AI Tools';
aiBtn.onclick=function(){openAI()};
var toolsBar=document.querySelector('.tools');
toolsBar.insertBefore(aiBtn,toolsBar.children[1]);
function openAI(){
openTool('AI Tools ✦','<div class="presetGrid"><button onclick="aiEnhance()">✨ Enhance</button><button onclick="aiZoom()">🔍 Auto Zoom</button><button onclick="aiTTS()">🗣 Speech</button><button onclick="aiTitle()">✍ Title</button><button onclick="aiBeat()">🥁 Beat</button><button onclick="aiColor()">🎨 Color Match</button></div>');
}
function aiEl(){return selected||media}
function aiEnhance(){var i=aiEl().querySelector('img,video');if(i)i.style.filter='brightness(1.12) contrast(1.18) saturate(1.35)';alert('Enhance lag gaya ✨')}
function aiColor(){document.querySelectorAll('.drag img,.drag video').forEach(function(i){i.style.filter='contrast(1.22) saturate(1.25) sepia(.18)'});alert('Color Match lag gaya 🎨')}
function aiZoom(){var e=aiEl();e._keys=e._keys||[];e._keys.push({t:playTime,x:e._x||0,y:e._y||0,sx:+(e.dataset.sx||1),sy:+(e.dataset.sy||1),r:0,o:1});e._keys.push({t:playTime+3,x:e._x||0,y:e._y||0,sx:(+(e.dataset.sx||1))*1.35,sy:(+(e.dataset.sy||1))*1.35,r:0,o:1});alert('Auto Zoom lag gaya, Play dabao')}
function aiTTS(){var txt=prompt('Jo bolwana hai wo likho','Namaste doston');if(!txt)return;var u=new SpeechSynthesisUtterance(txt);u.lang='hi-IN';speechSynthesis.cancel();speechSynthesis.speak(u);addClip('laneA2','🗣 '+txt.slice(0,25),null,'#0b5c46')}
function aiTitle(){var topic=prompt('Video kis bare me hai?','meri video');if(!topic)return;var list=['🔥 '+topic+' | Dekho Kya Hua!',topic+' Ka Sabse Best Video 😍','Ye '+topic+' Pehle Nahi Dekha Hoga!',topic+' | Full Video HD','#'+topic.replace(/\s+/g,'')+' #viral #trending'];openTool('AI Title ✍',list.map(function(s){return '<button class="darkBtn" onclick="aiUseTitle(this.textContent)">'+s+'</button>'}).join(''))}
function aiUseTitle(s){var d=document.createElement('div');d.className='drag txt';d.textContent=s;preview.appendChild(d);makeDrag(d);var c=addClip('laneT','T '+s.slice(0,25),null,'#ff9800');linkClip(d,c);select(d);closeTool()}
async function aiBeat(){var a=document.getElementById('audio');if(!a||!a.src){alert('Pehle Audio me music add karo');return}alert('Beat dhoondh raha hai...');try{var buf=await (await fetch(a.src)).arrayBuffer();var ctx=new AudioContext();var audio=await ctx.decodeAudioData(buf);var data=audio.getChannelData(0),sr=audio.sampleRate,marks=[];for(var t=0;t<audio.duration;t+=.25){var s=Math.floor(t*sr),max=0;for(var i=s;i<s+sr*.25&&i<data.length;i+=50)max=Math.max(max,Math.abs(data[i]));if(max>.75&&(!marks.length||t-marks[marks.length-1]>1))marks.push(t)}marks.slice(0,60).forEach(function(t){var m=document.createElement('div');m.style.cssText='position:absolute;top:24px;bottom:0;width:2px;background:#00e5ff;z-index:65;left:'+(90+t*28)+'px';document.getElementById('inner').appendChild(m)});alert(marks.length+' beat par nishan lag gaye 🥁')}catch(e){alert('Beat nahi mila')}}
