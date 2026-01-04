document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('signup-form');
  const fullname = document.getElementById('fullname');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const password = document.getElementById('password');
  const confirm = document.getElementById('confirm');
  const terms = document.getElementById('terms');
  const successBox = document.getElementById('success');
  const togglePw = document.getElementById('togglePw');

  function showError(elId, msg){
    const el = document.getElementById(elId);
    el.textContent = msg || '';
  }

  function validateEmail(v){
    // simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  function validatePassword(v){
    // at least 8 chars, contain a number and a letter
    return /(?=.{8,})(?=.*[0-9])(?=.*[A-Za-z])/.test(v);
  }

  togglePw.addEventListener('click', function(){
    const shown = password.type === 'text';
    password.type = shown ? 'password' : 'text';
    confirm.type = shown ? 'password' : 'text';
    togglePw.setAttribute('aria-pressed', (!shown).toString());
  });

  function validateAll(){
    let ok = true;
    // fullname
    if(!fullname.value.trim()){
      showError('err-fullname','الرجاء إدخال الاسم الكامل'); ok=false;
    } else showError('err-fullname','');

    // email
    if(!email.value.trim()){
      showError('err-email','الرجاء إدخال البريد الإلكتروني'); ok=false;
    } else if(!validateEmail(email.value.trim())){
      showError('err-email','بريد إلكتروني غير صالح'); ok=false;
    } else showError('err-email','');

    // phone optional but basic check if present
    if(phone.value.trim() && phone.value.trim().length < 6){
      showError('err-phone','رقم هاتف قصير جدًا'); ok=false;
    } else showError('err-phone','');

    // password
    if(!password.value){
      showError('err-password','الرجاء إدخال كلمة المرور'); ok=false;
    } else if(!validatePassword(password.value)){
      showError('err-password','يجب أن تكون 8 محارف على الأقل وتحتوي على حروف وأرقام'); ok=false;
    } else showError('err-password','');

    // confirm
    if(confirm.value !== password.value){
      showError('err-confirm','كلمتا المرور غير متطابقتين'); ok=false;
    } else showError('err-confirm','');

    // terms
    if(!terms.checked){
      showError('err-terms','عليك الموافقة على الشروط'); ok=false;
    } else showError('err-terms','');

    return ok;
  }

  // Inline validation on blur
  [fullname,email,phone,password,confirm].forEach(input=>{
    input.addEventListener('blur', validateAll);
    input.addEventListener('input', function(){
      // live quick-check while typing
      validateAll();
    });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    successBox.hidden = true;
    if(validateAll()){
      // simulate success (in real app submit to server)
      successBox.hidden = false;
      form.reset();
      // clear error messages
      ['err-fullname','err-email','err-phone','err-password','err-confirm','err-terms'].forEach(id=>showError(id,''));
    } else {
      // focus first errored field
      const firstError = document.querySelector('.error:not(:empty)');
      if(firstError){
        const field = firstError.previousElementSibling || firstError.parentElement.querySelector('input,textarea,select');
        if(field) field.focus();
      }
    }
  });
});
