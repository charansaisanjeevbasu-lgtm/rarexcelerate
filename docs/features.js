export function mountFeatures(c, api) {
 const section = document.createElement('section');
 section.className = 'panel feature';
 document.querySelector('#metrics').after(section);
 const isBuild = c.id === 'build', [field,stages] = c.advance;
 section.innerHTML = `<div class="section-label">${isBuild?'Studio':'Research planning'}</div>
 <h2>${isBuild?'Add an idea':'Add a milestone'}</h2>
 <p>Choose the current stage. Move records forward from the board below.</p>
 <form><label>${isBuild?'Idea name':'Milestone'}<input name="name" required maxlength="80"></label>
 <label>${isBuild?'Team':'Area'}${isBuild?'<input name="owner" required maxlength="80">':'<select name="area"><option>Research</option><option>Regulatory</option><option>Navigation</option><option>Evidence</option></select>'}</label>
 <fieldset class="stage-options"><legend>Current stage</legend>${stages.map((s,i)=>`<label><input type="radio" name="stageChoice" value="${s}" ${i===0?'checked':''}><span>${s}</span></label>`).join('')}</fieldset>
 <button>${isBuild?'Add idea':'Add milestone'}</button></form><output class="notice" aria-live="polite"></output>`;
 section.querySelector('form').onsubmit = e => {
  e.preventDefault(); const data = Object.fromEntries(new FormData(e.target));
  data[field] = data.stageChoice; delete data.stageChoice;
  api.add(data); e.target.reset(); section.querySelector('output').textContent = isBuild?'Idea added to the board.':'Milestone added to the board.';
 };
}
