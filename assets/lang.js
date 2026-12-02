(function () {
  function setLang(lang) {
    var zh = document.getElementById('doc-zh');
    var en = document.getElementById('doc-en');
    var btnZh = document.getElementById('btn-zh');
    var btnEn = document.getElementById('btn-en');
    if (!zh || !en) return;

    var isZh = lang !== 'en';
    zh.hidden = !isZh;
    en.hidden = isZh;
    if (btnZh) btnZh.className = isZh ? 'on' : '';
    if (btnEn) btnEn.className = isZh ? '' : 'on';
    document.documentElement.lang = isZh ? 'zh-CN' : 'en';
    document.title = isZh
      ? 'FocusCamp · 隐私政策与服务条款'
      : 'FocusCamp · Privacy Policy & Terms';
    try {
      localStorage.setItem('legal_lang', isZh ? 'zh' : 'en');
    } catch (e) {}
  }

  window.setLang = setLang;

  // 首次进入：优先用上次选择，其次跟随系统语言
  var saved = null;
  try {
    saved = localStorage.getItem('legal_lang');
  } catch (e) {}
  var prefersEn = (navigator.language || '').toLowerCase().indexOf('zh') !== 0;
  setLang(saved || (prefersEn ? 'en' : 'zh'));
})();
