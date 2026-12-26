/* mp-prompt.js (25-dic-2026, Mauro: «en MasterProps hacele publicidad: ARMA TU PROPIO BILLETE LARGO CON IA»).
   Banner del constructor de prompts de gambeta.ai, debajo de los billetes. Trae sus 18 idiomas: no pasa por i18n/*.json.
   No nombra casas ni bonos (vale también en Argentina). Mide vista y clic con mpEv (mp-pv.js). */
(function () {
  'use strict';
  if (window.__mpPrompt) return; window.__mpPrompt = 1;
  var T = {
    es: ['Armá tu propio billete largo con IA', 'Elegí el deporte, el mercado y la cuota mínima. El constructor de Gambeta te da el prompt listo para pegar en ChatGPT: vos armás la combinada, con fuentes y la salida «no apostar».', 'Armar mi billete con IA', 'Gratis, sin registro'],
    en: ['Build your own long ticket with AI', 'Pick the sport, the market and the minimum odds. Gambeta’s builder gives you the prompt ready to paste into ChatGPT: you build the parlay, with sources and a “no bet” way out.', 'Build my ticket with AI', 'Free, no sign-up'],
    pt: ['Monte seu próprio bilhete longo com IA', 'Escolha o esporte, o mercado e a odd mínima. O construtor da Gambeta entrega o prompt pronto para colar no ChatGPT: você monta a múltipla, com fontes e a saída «não apostar».', 'Montar meu bilhete com IA', 'Grátis, sem cadastro'],
    fr: ['Créez votre propre ticket long avec l’IA', 'Choisissez le sport, le marché et la cote minimale. Le générateur de Gambeta vous donne le prompt prêt à coller dans ChatGPT : vous composez le combiné, avec sources et la sortie « ne pas parier ».', 'Créer mon ticket avec l’IA', 'Gratuit, sans inscription'],
    it: ['Crea la tua schedina lunga con l’IA', 'Scegli lo sport, il mercato e la quota minima. Il costruttore di Gambeta ti dà il prompt pronto da incollare in ChatGPT: la multipla la componi tu, con fonti e l’uscita «non scommettere».', 'Crea la mia schedina con l’IA', 'Gratis, senza registrazione'],
    de: ['Erstelle deinen eigenen langen Wettschein mit KI', 'Wähle Sportart, Markt und Mindestquote. Der Builder von Gambeta liefert den Prompt fertig zum Einfügen in ChatGPT: Du baust die Kombi, mit Quellen und dem Ausweg „nicht wetten“.', 'Meinen Wettschein mit KI erstellen', 'Kostenlos, ohne Anmeldung'],
    ru: ['Соберите свой длинный экспресс с ИИ', 'Выберите вид спорта, рынок и минимальный коэффициент. Конструктор Gambeta даёт готовый промпт для ChatGPT: экспресс собираете вы, с источниками и вариантом «не ставить».', 'Собрать мой экспресс с ИИ', 'Бесплатно, без регистрации'],
    ar: ['أنشئ قسيمتك الطويلة بالذكاء الاصطناعي', 'اختر الرياضة والسوق والحد الأدنى للأودز. منشئ Gambeta يعطيك البرومبت جاهزًا للّصق في ChatGPT: أنت تركّب القسيمة، مع المصادر وخيار «لا تراهن».', 'أنشئ قسيمتي بالذكاء الاصطناعي', 'مجانًا، بلا تسجيل'],
    zh: ['用 AI 生成你自己的长串投注单', '选择运动、盘口和最低赔率。Gambeta 的生成器给你可直接粘贴到 ChatGPT 的提示词：串关由你来组，附来源和“不投注”选项。', '用 AI 生成我的投注单', '免费，无需注册'],
    ja: ['AIで自分だけのロングチケットを作る', '競技、マーケット、最低オッズを選ぶだけ。GambetaのビルダーがChatGPTに貼り付けられるプロンプトを用意します。情報源と「賭けない」選択肢付きで、組み合わせるのはあなたです。', 'AIでチケットを作る', '無料・登録不要'],
    ko: ['AI로 나만의 롱 티켓 만들기', '종목, 마켓, 최소 배당을 고르세요. Gambeta 빌더가 ChatGPT에 바로 붙여 넣을 프롬프트를 드립니다. 출처와 “베팅하지 않기” 선택지가 포함되며, 조합은 직접 만듭니다.', 'AI로 내 티켓 만들기', '무료, 가입 불필요'],
    tr: ['Yapay zekâ ile kendi uzun kuponunu oluştur', 'Sporu, marketi ve minimum oranı seç. Gambeta’nın oluşturucusu ChatGPT’ye yapıştırmaya hazır promptu verir: kombineyi sen kurarsın, kaynaklarla ve «bahis yapma» seçeneğiyle.', 'Kuponumu yapay zekâ ile oluştur', 'Ücretsiz, kayıt yok'],
    id: ['Buat tiket panjangmu sendiri dengan AI', 'Pilih olahraga, pasaran, dan odds minimum. Pembuat prompt Gambeta memberi prompt siap tempel ke ChatGPT: kamu yang menyusun parlay, dengan sumber dan pilihan «jangan bertaruh».', 'Buat tiketku dengan AI', 'Gratis, tanpa daftar'],
    vi: ['Tự tạo vé xiên dài bằng AI', 'Chọn môn thể thao, kèo và tỷ lệ tối thiểu. Trình tạo của Gambeta đưa bạn prompt sẵn để dán vào ChatGPT: bạn tự ghép xiên, có nguồn và lựa chọn «không cược».', 'Tạo vé của tôi bằng AI', 'Miễn phí, không cần đăng ký'],
    th: ['สร้างบิลยาวของคุณเองด้วย AI', 'เลือกกีฬา ตลาด และราคาขั้นต่ำ ตัวสร้างของ Gambeta ให้พรอมต์พร้อมวางใน ChatGPT คุณจัดชุดเอง มีแหล่งข้อมูลและตัวเลือก «ไม่เดิมพัน»', 'สร้างบิลของฉันด้วย AI', 'ฟรี ไม่ต้องสมัคร'],
    pl: ['Stwórz własny długi kupon z AI', 'Wybierz sport, rynek i minimalny kurs. Kreator Gambeta daje prompt gotowy do wklejenia w ChatGPT: kupon składasz sam, ze źródłami i opcją „nie obstawiaj”.', 'Stwórz mój kupon z AI', 'Za darmo, bez rejestracji'],
    nl: ['Bouw je eigen lange wedbon met AI', 'Kies de sport, de markt en de minimale odds. De bouwer van Gambeta geeft je de prompt klaar om in ChatGPT te plakken: jij stelt de combi samen, met bronnen en de uitweg ‘niet wedden’.', 'Mijn wedbon bouwen met AI', 'Gratis, zonder registratie'],
    hi: ['AI से अपना लंबा टिकट खुद बनाएँ', 'खेल, मार्केट और न्यूनतम ऑड्स चुनें। Gambeta का बिल्डर ChatGPT में चिपकाने के लिए तैयार प्रॉम्प्ट देता है: पार्ले आप बनाते हैं, स्रोतों और «दांव न लगाएँ» विकल्प के साथ।', 'AI से मेरा टिकट बनाएँ', 'मुफ़्त, बिना रजिस्ट्रेशन']
  };
  var l = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase(); if (!T[l]) l = 'en';
  var t = T[l], url = 'https://gambeta.ai' + (l === 'es' ? '/herramientas/constructor-de-prompts' : '/' + l + '/tools/prompt-builder');
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function armar() {
    var ancla = document.getElementById('historial-cta'); if (!ancla || document.getElementById('mp-prompt')) return;
    var st = document.createElement('style');
    st.textContent = '#mp-prompt{box-sizing:border-box;max-width:1176px;margin:0 max(1.1rem,calc((100% - 1176px)/2)) 28px;padding:30px 32px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px 40px;align-items:center;background:#111118;border:1px solid rgba(212,165,32,.55);border-radius:20px}'
      + '#mp-prompt h2{margin:0;font-family:Orbitron,sans-serif;font-weight:900;font-size:clamp(1.35rem,2.6vw,2.1rem);line-height:1.12;letter-spacing:.5px;text-transform:uppercase;color:#f0c850}'
      + '#mp-prompt p{margin:12px 0 0;max-width:62ch;font-size:1rem;line-height:1.55;color:#d9d3c4}'
      + '#mp-prompt .mpp-side{text-align:center}'
      + '#mp-prompt a{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:#f0c850;color:#0a0a0f;font-weight:800;font-size:1rem;text-decoration:none;white-space:nowrap}'
      + '#mp-prompt a:hover{background:#ffe08a}#mp-prompt a:focus-visible{outline:3px solid #fff;outline-offset:3px}'
      + '#mp-prompt small{display:block;margin-top:10px;font-size:.82rem;color:#b8b2a2}'
      + '@media(max-width:760px){#mp-prompt{grid-template-columns:1fr;padding:22px 18px;margin-left:.8rem;margin-right:.8rem}#mp-prompt a{width:100%;box-sizing:border-box;white-space:normal;text-align:center;padding:12px 18px}}';
    document.head.appendChild(st);
    var s = document.createElement('section'); s.id = 'mp-prompt'; s.setAttribute('aria-labelledby', 'mp-prompt-t');
    s.innerHTML = '<div><h2 id="mp-prompt-t">' + esc(t[0]) + '</h2><p>' + esc(t[1]) + '</p></div><div class="mpp-side"><a href="' + url + '" target="_blank" rel="noopener">' + esc(t[2]) + '</a><small>' + esc(t[3]) + '</small></div>';
    ancla.parentNode.insertBefore(s, ancla);
    s.querySelector('a').addEventListener('click', function () { try { window.mpEv && window.mpEv('clic_prompt'); } catch (e) {} });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armar); else armar();
})();
