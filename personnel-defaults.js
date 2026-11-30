/* Shared identification defaults. Existing records keep their saved authorship. */
window.DPPersonnelDefaults=(()=>{
 function mount(target){
  if(!DPAccess.isAdmin()||!window.DPCloud?.personnelDefaults)return;
  const values=DPCloud.personnelDefaults(),section=document.createElement('section');section.className='panel';
  section.innerHTML='<h2>Identificação técnica padrão</h2><p class="muted">Preenche automaticamente as novas ocorrências de todos os usuários. Ocorrências já salvas mantêm os dados originais.</p><form id="personnel-defaults-form"><div class="grid two"><label>Apoio técnico<input name="elaboratedBy" maxlength="160" autocomplete="off"></label><label>Cargo do apoio técnico<input name="elaboratorRole" maxlength="160" autocomplete="off"></label><label>Responsável técnico<input name="technician" maxlength="160" autocomplete="off"></label><label>Cargo do responsável técnico<input name="technicianRole" maxlength="160" autocomplete="off"></label></div><button class="primary" type="submit">Salvar padrão</button><p class="muted" role="status" id="personnel-defaults-status"></p></form>';
  target.append(section);const form=section.querySelector('form'),status=section.querySelector('[role="status"]');
  for(const key of Object.keys(values))form.elements[key].value=values[key];
  form.onsubmit=async event=>{
   event.preventDefault();if(!form.reportValidity())return;
   const button=form.querySelector('button'),snapshot=Object.fromEntries(Object.keys(values).map(key=>[key,form.elements[key].value]));button.disabled=true;status.textContent='Salvando padrão compartilhado…';
   try{const saved=await DPCloud.savePersonnelDefaults(snapshot);if(typeof applyPersonnelDefaultsToDraft==='function')applyPersonnelDefaultsToDraft(saved);if(form.isConnected)status.textContent='Padrão salvo. Será preenchido automaticamente nas novas ocorrências.'}
   catch(error){if(form.isConnected)status.textContent='Não foi possível salvar: '+error.message}
   finally{if(form.isConnected)button.disabled=false}
  };
 }
 return {mount};
})();
