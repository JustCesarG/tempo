(() => {
  const dateInput = document.getElementById('dateInput');
  const picker = document.getElementById('picker');
  const countdown = document.getElementById('countdown');
  const acceptBtn = document.getElementById('acceptBtn');
  const modifyBtn = document.getElementById('modifyBtn');
  const secondsRemainingEl = document.getElementById('secondsRemaining');
  const leadTop = document.getElementById('leadTop');
  const leadBottom = document.getElementById('leadBottom');

  let timerId = null;

  function getStartOfDay(date){
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return d;
  }

  function formatNumber(num){
    return new Intl.NumberFormat('es-ES').format(num);
  }

  function startCountdownTo(date){
    stopCountdown();

    const targetStartOfDay = getStartOfDay(date);

    function tick(){
      const now = new Date();
      const diffMs = targetStartOfDay.getTime() - now.getTime();

      if (diffMs <= 0){
        secondsRemainingEl.textContent = '0';
        leadTop.textContent = '¡Llegó el día!';
        leadBottom.textContent = '';
        stopCountdown();
        return;
      }

      const diffSeconds = Math.floor(diffMs / 1000);
      leadTop.textContent = 'faltan';
      secondsRemainingEl.textContent = formatNumber(diffSeconds);
      leadBottom.textContent = 'segundos para llegar al dia que quieres.';
    }

    tick();
    timerId = setInterval(tick, 250);
  }

  function stopCountdown(){
    if (timerId !== null){
      clearInterval(timerId);
      timerId = null;
    }
  }

  function setMinDateToday(){
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function handleDateChange(){
    const value = dateInput.value; // format: YYYY-MM-DD
    if (!value){
      secondsRemainingEl.textContent = '—';
      leadTop.textContent = '';
      leadBottom.textContent = '';
      countdown.classList.add('hidden');
      picker.classList.remove('hidden');
      acceptBtn.disabled = true;
      stopCountdown();
      return;
    }

    const parts = value.split('-').map(Number);
    const selected = new Date(parts[0], parts[1]-1, parts[2]);

    const now = new Date();
    const startOfSelected = getStartOfDay(selected);
    if (startOfSelected.getTime() <= now.getTime()){
      secondsRemainingEl.textContent = '0';
      leadTop.textContent = 'La fecha es hoy o ya pasó.';
      leadBottom.textContent = '';
      countdown.classList.remove('hidden');
      picker.classList.add('hidden');
      stopCountdown();
      return;
    }

    // Only enable accept; do not start yet
    acceptBtn.disabled = false;
    acceptBtn.onclick = () => {
      acceptBtn.disabled = true;
      countdown.classList.remove('hidden');
      picker.classList.add('hidden');
      startCountdownTo(selected);
    };
  }

  // Allow modifying the date when countdown is visible
  if (modifyBtn){
    modifyBtn.addEventListener('click', () => {
      stopCountdown();
      countdown.classList.add('hidden');
      picker.classList.remove('hidden');
      acceptBtn.disabled = !dateInput.value;
      leadTop.textContent = '';
      secondsRemainingEl.textContent = '—';
      leadBottom.textContent = '';
    });
  }

  // Initialize
  setMinDateToday();
  dateInput.addEventListener('change', handleDateChange);
})();


