(function () {
  var LANGS = ['zh', 'en', 'ja', 'ko'];
  var TITLES = {
    zh: 'FocusCamp · 隐私政策与服务条款',
    en: 'FocusCamp · Privacy Policy & Terms',
    ja: 'FocusCamp · プライバシーポリシーと利用規約',
    ko: 'FocusCamp · 개인정보 처리방침 및 이용약관'
  };

  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'zh';
    LANGS.forEach(function (code) {
      var doc = document.getElementById('doc-' + code);
      var btn = document.getElementById('btn-' + code);
      if (doc) doc.hidden = code !== lang;
      if (btn) btn.className = code === lang ? 'on' : '';
    });
    var langAttr = { zh: 'zh-CN', en: 'en', ja: 'ja', ko: 'ko' }[lang];
    document.documentElement.lang = langAttr;
    document.title = TITLES[lang];
    try {
      localStorage.setItem('legal_lang', lang);
    } catch (e) {}
  }

  window.setLang = setLang;

  // 首次进入：优先用上次选择，其次跟随系统语言
  var saved = null;
  try {
    saved = localStorage.getItem('legal_lang');
  } catch (e) {}

  var nav = (navigator.language || '').toLowerCase();
  var detected = 'en';
  if (nav.indexOf('zh') === 0) detected = 'zh';
  else if (nav.indexOf('ja') === 0) detected = 'ja';
  else if (nav.indexOf('ko') === 0) detected = 'ko';

  setLang(saved || detected);
})();
