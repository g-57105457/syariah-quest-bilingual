(() => {
  "use strict";
  const content = window.SQ_CONTENT;
  const STORAGE_KEY = "syariahQuestBilingualV1";
  const defaultState = { points:0, completed:[], badges:[] };
  let state = loadState();
  let language = "ms";
  let activeModule = null;
  let quizAnswered = false;

  const $ = (selector) => document.querySelector(selector);
  const tr = (key) => (translations[language] && translations[language][key]) || translations.ms[key] || key;
  const translations = {
    ms:{
      skip:"Langkau ke kandungan",brandSub:"Portal Pembelajaran Interaktif",navHome:"Utama",navModules:"Modul",navProgress:"Kemajuan",navAbout:"Tentang",
      heroEyebrow:"Belajar • Teroka • Kuasai",heroTitle:"Terokai ilmu Syariah dengan cara yang lebih menarik.",heroText:"Platform pembelajaran kendiri yang menggabungkan nota ringkas, aktiviti, kuiz dan cabaran dalam Bahasa Melayu serta Bahasa Arab.",
      startLearning:"Mula belajar",learnMore:"Kenali portal",completedModules:"Modul selesai",points:"Mata terkumpul",badges:"Lencana",
      learnByTopic:"Belajar mengikut topik",learnByTopicSub:"Nota tersusun dan mudah difahami",testKnowledge:"Uji pengetahuan",testKnowledgeSub:"Kuiz dan cabaran kendiri",trackProgress:"Jejak kemajuan",trackProgressSub:"Kumpul mata dan lencana",
      learningPath:"Laluan pembelajaran",modulesTitle:"Pilih modul Syariah",modulesIntro:"Teroka setiap bidang mengikut urutan atau pilih topik yang ingin dipelajari.",
      yourJourney:"Perjalanan anda",progressTitle:"Kemajuan pembelajaran",reset:"Tetapkan semula",overallProgress:"Kemajuan keseluruhan",progressEmpty:"Mulakan modul pertama untuk merekod kemajuan anda.",
      totalPoints:"Jumlah mata",moduleCompletion:"Penyelesaian modul",earnedBadges:"Lencana diperoleh",aboutEyebrow:"Tentang projek",aboutTitle:"Pembelajaran Syariah dalam satu ruang.",
      aboutText:"Syariah Quest ialah prototaip pendidikan digital. Kandungannya merangkumi asas ibadah dan fiqh untuk membantu ulang kaji secara kendiri. Guru boleh menyesuaikan bahan mengikut tahap murid, kurikulum dan rujukan yang ditetapkan.",
      disclaimer:"Peringatan: Kandungan ini ialah bahan pengenalan dan ulang kaji, bukan fatwa. Sila rujuk guru serta sumber fiqh yang diiktiraf, khususnya bagi perincian hukum dan perbezaan pandangan mazhab.",
      footerText:"Dibina untuk pembelajaran dan penerokaan ilmu.",openModule:"Buka modul",notStarted:"Belum bermula",completed:"Selesai",review:"Ulang kaji",
      lesson:"Nota pembelajaran",keyPoints:"Isi penting",knowledgeCheck:"Uji kefahaman",question:"Soalan",submit:"Semak jawapan",next:"Selesai dan kembali",correct:"Tahniah! Jawapan anda tepat.",incorrect:"Belum tepat. Cuba lagi selepas membaca nota.",explanation:"Penerangan",moduleComplete:"Modul selesai!",pointsEarned:"Mata diperoleh",alreadyCompleted:"Modul ini telah diselesaikan sebelum ini.",close:"Tutup",
      confirmReset:"Adakah anda pasti mahu memadam semua kemajuan dan mata pada peranti ini?",resetDone:"Kemajuan telah ditetapkan semula.",progressSome:"Anda telah menyelesaikan {done} daripada {total} modul. Teruskan usaha!",badgeLocked:"Belum diperoleh",badgeEarned:"Diperoleh",
      category:"Kategori",lessonIntro:"Pengenalan",selectAnswer:"Pilih satu jawapan.",tryAgain:"Cuba semula",noAnswer:"Sila pilih satu jawapan dahulu."
    },
    ar:{
      skip:"انتقل إلى المحتوى",brandSub:"منصة التعليم التفاعلي",navHome:"الرئيسية",navModules:"الوحدات",navProgress:"التقدم",navAbout:"عن المنصة",
      heroEyebrow:"تعلّم • استكشف • أتقن",heroTitle:"اكتشف علوم الشريعة بطريقة أكثر تشويقاً.",heroText:"منصة للتعلم الذاتي تجمع بين الملخصات والأنشطة والاختبارات والتحديات باللغتين الملايوية والعربية.",
      startLearning:"ابدأ التعلّم",learnMore:"تعرّف على المنصة",completedModules:"الوحدات المكتملة",points:"النقاط المكتسبة",badges:"الشارات",
      learnByTopic:"التعلم حسب الموضوع",learnByTopicSub:"ملخصات منظمة وسهلة الفهم",testKnowledge:"اختبر معرفتك",testKnowledgeSub:"اختبارات وتحديات ذاتية",trackProgress:"تابع تقدمك",trackProgressSub:"اجمع النقاط والشارات",
      learningPath:"مسار التعلم",modulesTitle:"اختر وحدة شرعية",modulesIntro:"استكشف المجالات بالترتيب أو اختر الموضوع الذي ترغب في دراسته.",
      yourJourney:"رحلتك التعليمية",progressTitle:"التقدم في التعلم",reset:"إعادة ضبط",overallProgress:"التقدم العام",progressEmpty:"ابدأ بالوحدة الأولى لتسجيل تقدمك.",
      totalPoints:"مجموع النقاط",moduleCompletion:"الوحدات المكتملة",earnedBadges:"الشارات المكتسبة",aboutEyebrow:"عن المشروع",aboutTitle:"تعلم الشريعة في مساحة واحدة.",
      aboutText:"رحلة الشريعة نموذج أولي تعليمي رقمي. يتضمن المحتوى أساسيات العبادات والفقه للمراجعة الذاتية. ويمكن للمعلم تكييف المواد حسب مستوى الطلاب والمنهج والمراجع المعتمدة.",
      disclaimer:"تنبيه: هذا المحتوى مادة تمهيدية للمراجعة وليس فتوى. يُرجى الرجوع إلى المعلم والمراجع الفقهية المعتمدة، خاصة في تفاصيل الأحكام واختلاف المذاهب.",
      footerText:"صُممت للتعلم واستكشاف المعرفة.",openModule:"افتح الوحدة",notStarted:"لم تبدأ",completed:"مكتملة",review:"مراجعة",
      lesson:"الدرس",keyPoints:"النقاط الأساسية",knowledgeCheck:"اختبر فهمك",question:"السؤال",submit:"تحقق من الإجابة",next:"إنهاء والعودة",correct:"أحسنت! إجابتك صحيحة.",incorrect:"ليست الإجابة الصحيحة. اقرأ الدرس ثم حاول مرة أخرى.",explanation:"التوضيح",moduleComplete:"اكتملت الوحدة!",pointsEarned:"النقاط المكتسبة",alreadyCompleted:"لقد أكملت هذه الوحدة من قبل.",close:"إغلاق",
      confirmReset:"هل أنت متأكد من حذف جميع التقدم والنقاط من هذا الجهاز؟",resetDone:"تمت إعادة ضبط التقدم.",progressSome:"أكملت {done} من أصل {total} وحدات. واصل التقدم!",badgeLocked:"لم تُكتسب بعد",badgeEarned:"مكتسبة",
      category:"التصنيف",lessonIntro:"مقدمة",selectAnswer:"اختر إجابة واحدة.",tryAgain:"حاول مرة أخرى",noAnswer:"يرجى اختيار إجابة أولاً."
    }
  };

  function loadState(){
    try{
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if(!saved || typeof saved !== "object") return {...defaultState};
      return {
        points:Number(saved.points)||0,
        completed:Array.isArray(saved.completed)?saved.completed:[],
        badges:Array.isArray(saved.badges)?saved.badges:[]
      };
    }catch(e){ return {...defaultState}; }
  }
  function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function esc(value){
    return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function localized(value){ return value && (value[language] || value.ms || value.ar) || ""; }
  function renderText(){
    document.documentElement.lang = language === "ms" ? "ms" : "ar";
    document.documentElement.dir = language === "ms" ? "ltr" : "rtl";
    document.body.dir = language === "ms" ? "ltr" : "rtl";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key=el.dataset.i18n;
      if(translations[language][key]) el.textContent=translations[language][key];
      else if(translations.ms[key]) el.textContent=translations.ms[key];
    });
    $("#languageToggle").textContent = language === "ms" ? "العربية" : "Bahasa Melayu";
    renderModules();
    updateProgress();
  }
  function renderModules(){
    const grid=$("#moduleGrid");
    grid.innerHTML=content.modules.map((m,index)=>{
      const done=state.completed.includes(m.id);
      const title=localized(m.title), desc=localized(m.description);
      return `<article class="module-card">
        <div class="module-icon" aria-hidden="true">${m.icon}</div>
        <h3>${esc(title)}</h3><p>${esc(desc)}</p>
        <div class="card-bottom">
          <span class="mini-progress">${done ? "✓ "+tr("completed") : tr("notStarted")}</span>
          <button class="card-link" type="button" data-open="${esc(m.id)}">${tr(done?"review":"openModule")} →</button>
        </div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>openModule(btn.dataset.open)));
  }
  function updateProgress(){
    const total=content.modules.length, done=state.completed.length;
    const pct=Math.round(done/total*100);
    $("#heroCompleted").textContent=done;
    $("#heroPoints").textContent=state.points;
    $("#heroBadges").textContent=state.badges.length;
    $("#overallPercent").textContent=pct+"%";
    $("#overallBar").style.width=pct+"%";
    $("#progressPoints").textContent=state.points;
    $("#progressDone").textContent=done+"/"+total;
    $("#progressBadges").textContent=state.badges.length+"/"+total;
    $("#progressMessage").textContent=done===0?tr("progressEmpty"):tr("progressSome").replace("{done}",done).replace("{total}",total);
    $("#badgeShelf").innerHTML=content.modules.map(m=>{
      const earned=state.badges.includes(m.id);
      return `<div class="badge-item ${earned?"earned":""}" title="${esc(localized(m.title))}">
        <span>${m.icon}</span><small>${esc(localized(m.title))}</small>
        <small>${earned?tr("badgeEarned"):tr("badgeLocked")}</small>
      </div>`;
    }).join("");
  }
  function openModule(id){
    activeModule=content.modules.find(m=>m.id===id);
    if(!activeModule) return;
    quizAnswered=false;
    $("#dialogCategory").textContent=localized(activeModule.category);
    renderDialog();
    const dialog=$("#moduleDialog");
    if(typeof dialog.showModal==="function") dialog.showModal();
    else dialog.setAttribute("open","");
  }
  function renderDialog(){
    const m=activeModule;
    const done=state.completed.includes(m.id);
    const title=localized(m.title);
    const points= m.points.map(p=>`<li>${esc(localized(p))}</li>`).join("");
    $("#dialogContent").innerHTML=`
      <div class="dialog-content">
        <h2>${m.icon} ${esc(title)}</h2>
        <p class="dialog-intro">${esc(localized(m.description))}</p>
        <div class="lesson-block">
          <h3>${tr("lessonIntro")}</h3>
          <p class="${language==="ar"?"arabic-text":""}">${esc(localized(m.intro))}</p>
        </div>
        <div class="lesson-block">
          <h3>${tr("keyPoints")}</h3>
          <ul>${points}</ul>
        </div>
        <section class="quiz-box" aria-live="polite">
          <span class="eyebrow">${tr("knowledgeCheck")}</span>
          <p class="quiz-question">${esc(localized(m.quiz.q))}</p>
          <p class="dialog-intro">${tr("selectAnswer")}</p>
          <div id="quizOptions">${m.quiz.options.map((o,i)=>`<button class="quiz-option ${language==="ar"?"arabic-text":""}" type="button" data-answer="${i}">${String.fromCharCode(65+i)}. ${esc(localized(o))}</button>`).join("")}</div>
          <div id="quizFeedback"></div>
        </section>
        <div class="dialog-actions">
          <button class="button button-light" type="button" id="dialogClose">${tr("close")}</button>
          <span class="mini-progress">${done?tr("alreadyCompleted"):""}</span>
        </div>
      </div>`;
    $("#quizOptions").querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>answerQuiz(Number(btn.dataset.answer))));
    $("#dialogClose").addEventListener("click",closeDialog);
  }
  function answerQuiz(index){
    if(quizAnswered) return;
    const m=activeModule, correct=index===m.quiz.answer;
    const buttons=[...$("#quizOptions").querySelectorAll("button")];
    buttons.forEach((btn,i)=>{
      btn.disabled=true;
      if(i===m.quiz.answer) btn.classList.add("correct");
      if(i===index && !correct) btn.classList.add("wrong");
    });
    const wasDone=state.completed.includes(m.id);
    if(correct && !wasDone){
      state.completed.push(m.id);
      state.badges.push(m.id);
      state.points+=100;
      saveState();
      updateProgress();
      renderModules();
    }
    quizAnswered=true;
    $("#quizFeedback").innerHTML=`<div class="quiz-feedback ${correct?"":"bad"}">
      <strong>${correct?tr("correct"):tr("incorrect")}</strong>
      <p><b>${tr("explanation")}:</b> ${esc(localized(m.quiz.explain))}</p>
      ${correct?`<p><b>+${wasDone?0:100} ${tr("pointsEarned")}</b></p>`:""}
      ${correct?`<p>${tr("moduleComplete")}</p>`:`<button class="button button-light" type="button" id="retryQuiz">${tr("tryAgain")}</button>`}
    </div>`;
    const retry=$("#retryQuiz");
    if(retry) retry.addEventListener("click",()=>{quizAnswered=false;renderDialog();});
  }
  function closeDialog(){
    const dialog=$("#moduleDialog");
    if(typeof dialog.close==="function") dialog.close();
    else dialog.removeAttribute("open");
    activeModule=null;
  }
  function toggleLanguage(){language=language==="ms"?"ar":"ms";renderText();}
  function resetProgress(){
    if(!confirm(tr("confirmReset"))) return;
    state={...defaultState,completed:[],badges:[]};
    saveState();renderModules();updateProgress();
    alert(tr("resetDone"));
  }
  $("#languageToggle").addEventListener("click",toggleLanguage);
  $("#resetProgress").addEventListener("click",resetProgress);
  $("#closeDialog").addEventListener("click",closeDialog);
  $("#moduleDialog").addEventListener("click",e=>{if(e.target===$("#moduleDialog")) closeDialog();});
  $("#menuToggle").addEventListener("click",()=>{
    const nav=$(".top-nav"),open=nav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded",String(open));
  });
  document.querySelectorAll(".top-nav a").forEach(a=>a.addEventListener("click",()=>$(".top-nav").classList.remove("open")));
  renderText();
})();
