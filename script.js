(function(){
  const form = document.getElementById('loginForm');
  const email = document.getElementById('email');
  const pass = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passError = document.getElementById('passwordError');
  const showPass = document.getElementById('showPassword');

  showPass.addEventListener('change', e => {
    pass.type = e.target.checked ? 'text' : 'password';
  });

  function showError(el, msg){
    el.textContent = msg;
    el.style.display = 'block';
  }
  function clearError(el){
    el.textContent = '';
    el.style.display = 'none';
  }

  form.
addEventListener('submit', function(ev){
    ev.preventDefault();
    let ok = true;
    clearError(emailError); clearError(passError);

    if(!email.value.trim()){
      showError(emailError, 'Email киргизишиңиз керек.');
      email.focus();
      ok = false;
    } else if(!/^\S+@\S+\.\S+$/.test(email.value)){
      showError(emailError, 'Туура email форматын киргизиңиз.');
      email.focus();
      ok = false;
    }

    if(!pass.value.trim()){
      showError(passError, 'Сырсөз киргизилиши керек.');
      if(ok) pass.focus();
      ok = false;
    } else if(pass.value.length < 8){
      showError(passError, 'Сырсөз аз дегенде 8 белгиден болушу керек.');
      if(ok) pass.focus();
      ok = false;
    }

    if(!ok) return;

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Жүктөлүүдө...';

    // TODO: replace with real API fetch to backend
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Кирүү';
      alert('Демо: серверге туташууну ишке ашырыңыз (fetch POST).');
    }, 800);
  });
})();