const installButton = document.getElementById('installApp');
const installInfo = document.getElementById('installInfo');
let installEvent;
installButton.hidden = matchMedia('(display-mode: standalone)').matches;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installEvent = event;
});
installButton.onclick = async () => {
  if (!installEvent) {
    installInfo.textContent = 'در منوی سه‌نقطهٔ کروم، «افزودن به صفحهٔ اصلی» و سپس «نصب» را انتخاب کنید.';
    return;
  }
  const event = installEvent;
  installEvent = null;
  try {
    await event.prompt();
    await event.userChoice;
  } catch {
    installInfo.textContent = 'گزینهٔ نصب را در منوی کروم بررسی کنید.';
  }
};
window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
  installInfo.textContent = 'برنامه نصب شد.';
});
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    installInfo.textContent = 'ذخیرهٔ آفلاین فعال نشد. اتصال را بررسی کنید و صفحه را دوباره باز کنید.';
  });
}
