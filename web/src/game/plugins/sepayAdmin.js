// Thiên Kiếp Lục — src/game/plugins/sepayAdmin.js
export function editWebhookSecret(authMode='hmac'){
 return new Promise(resolve=>{
  const dialog=document.createElement('dialog');dialog.style.cssText='width:min(420px,90vw);box-sizing:border-box;border:1px solid #304a77;border-radius:10px;padding:22px;background:#fff;color:#25334b;font:15px sans-serif;z-index:2147483647';
  const form=document.createElement('form');form.method='dialog';
  const label=authMode==='api_key'?'Khóa webhook API Key':'Khóa webhook HMAC-SHA256';
  const title=document.createElement('h3');title.textContent=label;
  const input=document.createElement('input');input.type='password';input.autocomplete='new-password';input.maxLength=512;input.setAttribute('aria-label',label);input.style.cssText='width:100%;box-sizing:border-box;padding:12px;font-size:16px';
  const hint=document.createElement('p');hint.textContent='Để trống để giữ khóa đã lưu. Khóa mới chỉ được áp dụng khi bấm Lưu cấu hình SePay.';hint.style.cssText='font-size:13px;line-height:1.5';
  const confirm=document.createElement('button');confirm.textContent='Xác nhận';confirm.type='submit';confirm.style.padding='10px 15px';
  const cancel=document.createElement('button');cancel.textContent='Hủy';cancel.type='button';cancel.style.cssText='padding:10px 15px;margin-left:10px';cancel.onclick=()=>dialog.close();
  let result=null;form.onsubmit=event=>{event.preventDefault();result=input.value;dialog.close();};
  dialog.onclose=()=>{input.value='';dialog.remove();resolve(result);};
  form.append(title,input,hint,confirm,cancel);dialog.append(form);document.body.append(dialog);dialog.showModal();input.focus();
 });
}
