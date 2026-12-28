const projects={
  punch:{title:'クラフトパンチ',description:'紙を差し込み、足でペダルを踏んで穴を開けるクラフトパンチです。',file:'craft-punch.html',note:'クリックすると、紙を差し込み、足でペダルを踏んで穴を開ける動きが再生されます。'},
  scissors:{title:'ハサミ',description:'粘土のような取手に、握った跡が残ります。使うたびに自分だけの形に変わっていくハサミです。',file:'scissors.html',note:'取手をクリックして形を変化させ、刃をクリックすると開閉できます。'},
  kote:{title:'こて',description:'ヘラの先端が蝶番で曲がるこて。食材を返す動作を、自分の操作で楽しむ道具です。',file:'kote.html',note:'ヘラの先端をドラッグして角度を変えます。その他の場所をドラッグすると視点が回転します。'}
};
const buttons=[...document.querySelectorAll('[data-project]')];
const panel=document.querySelector('#project-panel'),viewer=document.querySelector('#viewer');
function select(key,focus=false){
 const project=projects[key];if(!project)return;
 for(const button of buttons){const selected=button.dataset.project===key;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus();}
 const selected=buttons.find(b=>b.dataset.project===key);panel.setAttribute('aria-labelledby',selected.id);
 document.querySelector('#project-title').textContent=project.title;
 document.querySelector('#project-description').textContent=project.description;
 const note=document.querySelector('#project-note');note.replaceChildren(Object.assign(document.createElement('span'),{className:'dot'}),document.createTextNode(project.note));
 const link=document.querySelector('#full-view');link.href='./'+project.file;
 viewer.title=project.title+'の3D操作ビューア';
 const url='./'+project.file+'?embed=1'+(key==='punch'?'&v=foot':'');
 if(viewer.getAttribute('src')!==url)viewer.setAttribute('src',url);
}
buttons.forEach((button,index)=>{
 button.addEventListener('click',()=>select(button.dataset.project));
 button.addEventListener('keydown',event=>{
  let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%buttons.length;else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+buttons.length-1)%buttons.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;
  if(next!==undefined){event.preventDefault();select(buttons[next].dataset.project,true);}
 });
});
