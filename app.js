/* eslint-disable no-alert */
(() => {
  const STORAGE_KEY = "tutor_report_demo_v1";

  const $ = (sel) => document.querySelector(sel);
  const el = (tag, attrs = {}, children = []) => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") n.className = v;
      else if (k === "dataset") Object.entries(v).forEach(([dk, dv]) => (n.dataset[dk] = dv));
      else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
      else if (v === true) n.setAttribute(k, "");
      else if (v !== false && v != null) n.setAttribute(k, String(v));
    });
    children.forEach((c) => n.append(c));
    return n;
  };

  const dict = {
    ar: {
      appTitle: "تقارير الدروس",
      appSubtitle: "نسخة تجريبية (بدون قاعدة بيانات)",
      exportJson: "تصدير البيانات (JSON)",
      importJson: "استيراد",
      students: "الطلاب",
      addStudent: "إضافة طالب",
      settings: "إعدادات",
      defaultCountryCode: "مفتاح البلد (واتساب)",
      teacherName: "اسمك (اختياري)",
      publicBaseUrl: "رابط الموقع العام (لإرسال تقرير كـ رابط)",
      settingsHint: "هذه نسخة تجريبية: الحفظ يتم داخل المتصفح فقط.",
      selectStudent: "اختر طالباً للبدء",
      selectStudentHint: "من القائمة اختر طالباً أو أضف طالباً جديداً.",
      editStudent: "تعديل بيانات الطالب",
      previewParentReport: "معاينة تقرير ولي الأمر",
      sendWhatsapp: "إرسال واتساب (اليوم)",
      month: "الشهر",
      year: "السنة",
      quickDay: "اليوم",
      autosaveHint: "يتم الحفظ تلقائياً عند الكتابة. اضغط على زر واتساب لإرسال ملخص اليوم.",
      colDay: "اليوم",
      colDate: "التاريخ",
      colWeekday: "اليوم",
      colNewLesson: "الدرس الجديد",
      colLessonScore: "درجة الدرس",
      colLast5Score: "درجة آخر 5",
      colReview: "المراجعة اليومية",
      colReviewScore: "درجة المراجعة",
      colBehaviorScore: "درجة السلوك/أخرى",
      colAbsent: "غياب",
      colListener: "اسم المستمع",
      colPages: "عدد الصفحات",
      colTotal: "المجموع (5)",
      endOfMonth: "ملخص نهاية الشهر",
      summaryNote: "يتم حساب هذه الأرقام تلقائياً من جدول الأيام (غياب، عدم حفظ، ...).",
      studentInfo: "بيانات الطالب",
      studentNameLabel: "اسم الطالب",
      studentIdLabel: "رقم الطالب (اختياري)",
      parentNameLabel: "اسم ولي الأمر",
      parentWhatsappLabel: "واتساب ولي الأمر",
      notesLabel: "ملاحظات (اختياري)",
      deleteStudent: "حذف",
      cancel: "إلغاء",
      save: "حفظ",
      searchPlaceholder: "بحث...",
      noStudents: "لا يوجد طلاب بعد.",
      parent: "ولي الأمر",
      whatsappMissing: "رقم واتساب غير موجود لهذا الطالب.",
      dayNotInMonth: "اليوم المحدد ليس ضمن الشهر المحدد.",
      sentOpen: "سيتم فتح واتساب مع رسالة جاهزة.",
      parentReportTitle: "نتيجة اليوم | Today's Report",
      parentReportToday: "نتيجة اليوم | Today's Report",
      parentReportTomorrow: "المطلوب غداً | Tomorrow's Requirements",
      parentReportNotes: "ملاحظات المعلم | Teacher Notes",
      parentReportStudent: "اسم الطالب",
      parentReportTeacher: "المعلم",
      parentReportDate: "التاريخ",
      parentReportLesson: "الدرس الجديد | New Lesson",
      parentReportLast5: "آخر 5 صفحات | Last 5 Pages",
      parentReportReview: "المراجعة اليومية | Daily Revision",
      parentReportBehavior: "السلوك / Other",
      parentReportTask: "المهمة",
      parentReportSurah: "السورة",
      parentReportFrom: "من",
      parentReportTo: "إلى",
      parentReportScore: "المجموع",
      parentReportDownloadPdf: "تحميل PDF",
      parentReportClose: "إغلاق",
      parentReportHint: "هذه الصفحة مخصصة لولي الأمر (بدون معلومات لوحة التحكم).",
      parentReportNoData: "لا توجد بيانات لهذا اليوم بعد.",
      flags: {
        notReciteNew: "غير حافظ درس جديد",
        notRecite5Pages: "غير حافظ آخر 5 صفحات",
        notReciteReview: "غير حافظ المراجعة",
        absentExcuse: "غياب بعذر",
        absentNoExcuse: "غياب بدون عذر",
      },
      absentStatus: {
        none: "—",
        excuse: "بعذر",
        noExcuse: "بدون عذر",
      },
      summary: {
        daysFilled: "أيام فيها بيانات",
        avgScore: "متوسط المجموع (من 5)",
        notReciteNew: "عدد مرات عدم حفظ درس جديد",
        notRecite5Pages: "عدد مرات عدم حفظ آخر 5 صفحات",
        notReciteReview: "عدد مرات عدم حفظ المراجعة",
        absentExcuse: "أيام غياب بعذر",
        absentNoExcuse: "أيام غياب بدون عذر",
      },
      months: [
        "يناير",
        "فبراير",
        "مارس",
        "أبريل",
        "مايو",
        "يونيو",
        "يوليو",
        "أغسطس",
        "سبتمبر",
        "أكتوبر",
        "نوفمبر",
        "ديسمبر",
      ],
      weekdaysShort: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
    },
    en: {
      appTitle: "Lesson Reports",
      appSubtitle: "Demo (no database)",
      exportJson: "Export data (JSON)",
      importJson: "Import",
      students: "Students",
      addStudent: "Add student",
      settings: "Settings",
      defaultCountryCode: "WhatsApp country code",
      teacherName: "Your name (optional)",
      publicBaseUrl: "Public base URL (to send report link)",
      settingsHint: "Demo only: saved in your browser (localStorage).",
      selectStudent: "Select a student to start",
      selectStudentHint: "Pick a student from the list or create a new one.",
      editStudent: "Edit student",
      previewParentReport: "Preview parent report",
      sendWhatsapp: "Send WhatsApp (today)",
      month: "Month",
      year: "Year",
      quickDay: "Day",
      autosaveHint: "Auto-saves on typing. Use WhatsApp button to send today's summary.",
      colDate: "Date",
      colWeekday: "Weekday",
      colNewLesson: "New lesson",
      colLessonScore: "Lesson score",
      colLast5Score: "Last 5 score",
      colReview: "Daily review",
      colReviewScore: "Review score",
      colBehaviorScore: "Behavior/other",
      colAbsent: "Absent",
      colListener: "Listener",
      colPages: "Pages",
      colTotal: "Total (5)",
      endOfMonth: "End of month summary",
      summaryNote: "These values are calculated automatically from the daily table.",
      studentInfo: "Student info",
      studentNameLabel: "Student name",
      studentIdLabel: "Student ID (optional)",
      parentNameLabel: "Parent name",
      parentWhatsappLabel: "Parent WhatsApp",
      notesLabel: "Notes (optional)",
      deleteStudent: "Delete",
      cancel: "Cancel",
      save: "Save",
      searchPlaceholder: "Search...",
      noStudents: "No students yet.",
      parent: "Parent",
      whatsappMissing: "This student has no WhatsApp number.",
      dayNotInMonth: "Selected day is not in the selected month.",
      sentOpen: "WhatsApp will open with a prepared message.",
      parentReportTitle: "Today's Report | نتيجة اليوم",
      parentReportToday: "Today's Report | نتيجة اليوم",
      parentReportTomorrow: "Tomorrow's Requirements | المطلوب غداً",
      parentReportNotes: "Teacher Notes | ملاحظات المعلم",
      parentReportStudent: "Student",
      parentReportTeacher: "Teacher",
      parentReportDate: "Date",
      parentReportLesson: "New Lesson | الدرس الجديد",
      parentReportLast5: "Last 5 Pages | آخر 5 صفحات",
      parentReportReview: "Daily Revision | المراجعة اليومية",
      parentReportBehavior: "Behavior / Other | السلوك",
      parentReportTask: "Task",
      parentReportSurah: "Surah",
      parentReportFrom: "From",
      parentReportTo: "To",
      parentReportScore: "Total",
      parentReportDownloadPdf: "Download PDF",
      parentReportClose: "Close",
      parentReportHint: "This page is for parents (no dashboard info).",
      parentReportNoData: "No data for this day yet.",
      flags: {
        notReciteNew: "Didn't recite new lesson",
        notRecite5Pages: "Didn't recite last 5 pages",
        notReciteReview: "Didn't recite review",
        absentExcuse: "Absent (excuse)",
        absentNoExcuse: "Absent (no excuse)",
      },
      absentStatus: {
        none: "—",
        excuse: "Excuse",
        noExcuse: "No excuse",
      },
      summary: {
        daysFilled: "Days with data",
        avgScore: "Average total (out of 5)",
        notReciteNew: "Times didn't recite new lesson",
        notRecite5Pages: "Times didn't recite last 5 pages",
        notReciteReview: "Times didn't recite review",
        absentExcuse: "Absent days (excuse)",
        absentNoExcuse: "Absent days (no excuse)",
      },
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    },
  };

  function uid() {
    return "s_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
  }

  function safeJsonParse(s, fallback) {
    try {
      return JSON.parse(s);
    } catch {
      return fallback;
    }
  }

  function loadState() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const base = {
      lang: "ar",
      settings: { defaultCountryCode: "+970", teacherName: "", publicBaseUrl: "" },
      students: [],
      activeStudentId: null,
      view: { year: new Date().getFullYear(), month: new Date().getMonth() },
      entries: {},
    };
    const parsed = raw ? safeJsonParse(raw, base) : base;
    if (!parsed || typeof parsed !== "object") return base;
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      students: Array.isArray(parsed.students) ? parsed.students : base.students,
      entries: parsed.entries && typeof parsed.entries === "object" ? parsed.entries : base.entries,
      view: { ...base.view, ...(parsed.view || {}) },
    };
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function fmtMonthKey(year, month) {
    const mm = String(month + 1).padStart(2, "0");
    return `${year}-${mm}`;
  }

  function daysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  function normalizeWhatsapp(raw, defaultCode) {
    if (!raw) return "";
    const cleaned = String(raw).replace(/[^\d+]/g, "");
    if (!cleaned) return "";
    if (cleaned.startsWith("+")) return cleaned.replace(/[^\d+]/g, "");
    if (cleaned.startsWith("00")) return "+" + cleaned.slice(2);
    const code = (defaultCode || "").trim();
    if (!code) return cleaned;
    const codeDigits = code.startsWith("+") ? code : "+" + code;
    const local = cleaned.replace(/^0+/, "");
    return codeDigits + local;
  }

  function waLink(numberPlus, text) {
    const digits = numberPlus.replace(/[^\d]/g, "");
    const q = encodeURIComponent(text);
    return `https://api.whatsapp.com/send?phone=${digits}&text=${q}`;
  }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function fmtDisplayDate(yyyy, monthZero, dd) {
    const lang = state.lang;
    const monthName = dict[lang].months[monthZero] || String(monthZero + 1);
    if (lang === "ar") return `${dd} ${monthName} ${yyyy}`;
    return `${monthName} ${dd}, ${yyyy}`;
  }

  function openParentReportWindow(student, dateStr) {
    const lang = state.lang;
    const [yyyy, mm, dd] = dateStr.split("-").map((x) => Number(x));
    const month = mm - 1;
    const entries = getMonthEntries(student.id, yyyy, month);
    const e = entries[String(dd)] || {};
    const total = calcDayTotal(e);
    const hasAny =
      (e.newLesson && String(e.newLesson).trim()) ||
      (e.review && String(e.review).trim()) ||
      (e.listener && String(e.listener).trim()) ||
      (e.pages && String(e.pages).trim()) ||
      (e.absent && e.absent !== "none");

    const teacher = (state.settings.teacherName || "").trim() || "—";
    const displayDate = fmtDisplayDate(yyyy, month, dd);

    const w = window.open("", "_blank", "noopener,noreferrer");
    if (!w) return;

    const scoreLine =
      lang === "ar"
        ? `الدرجات (من 5): درس ${e.lessonScore ?? "—"} + آخر 5 ${e.last5Score ?? "—"} + مراجعة ${e.reviewScore ?? "—"} + سلوك ${e.behaviorScore ?? "—"}`
        : `Scores (out of 5): lesson ${e.lessonScore ?? "—"} + last5 ${e.last5Score ?? "—"} + review ${e.reviewScore ?? "—"} + behavior ${e.behaviorScore ?? "—"}`;

    const absentTxt = dict[lang].absentStatus[e.absent || "none"] || "—";

    const tomorrowRows = [
      { task: lang === "ar" ? "الدرس الجديد" : "New lesson", surah: e.newLesson || "—", from: "—", to: "—" },
      { task: lang === "ar" ? "المراجعة اليومية" : "Daily revision", surah: e.review || "—", from: "—", to: "—" },
    ];

    const html = `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${dict[lang].parentReportTitle}</title>
  <style>
    :root{
      --bg:#f5f7fb;
      --card:#ffffff;
      --stroke:#e7ebf3;
      --text:#0b1220;
      --muted:#5b667a;
      --brand:#4f46e5;
      --shadow: 0 10px 26px rgba(16,24,40,.08);
      --radius: 18px;
      --radius2: 14px;
      --sans: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial;
    }
    *{ box-sizing: border-box; }
    body{ margin:0; font-family: var(--sans); background: var(--bg); color: var(--text); }
    .wrap{ max-width: 980px; margin: 22px auto; padding: 0 14px 28px; }
    .hero{ background: var(--card); border: 1px solid var(--stroke); border-radius: 28px; box-shadow: var(--shadow); overflow: hidden; }
    .heroHead{ padding: 18px 18px 12px; text-align:center; font-weight: 900; font-size: 20px; }
    .hint{ text-align:center; margin-top:-6px; padding-bottom: 10px; color: var(--muted); font-size: 12px; }
    .topGrid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px; padding: 0 18px 16px; }
    .pill{ border: 1px solid var(--stroke); border-radius: var(--radius2); padding: 12px 14px; background: #fff; }
    .pill .k{ color: var(--muted); font-size: 12px; }
    .pill .v{ margin-top: 6px; font-weight: 900; font-size: 18px; }
    .barHead{ margin: 0 18px 0; border-radius: 14px 14px 0 0; background: #0f172a; color: #fff; display:grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 12px 14px; font-weight: 900; font-size: 13px; text-align:center; }
    .barBody{ margin: 0 18px 16px; border: 1px solid var(--stroke); border-top: 0; border-radius: 0 0 18px 18px; background: #fff; padding: 16px 14px; display:grid; grid-template-columns: repeat(4, 1fr); gap: 10px; text-align:center; font-weight: 800; color: #1f2937; min-height: 64px; align-items: center; }
    .section{ margin-top: 14px; background: var(--card); border: 1px solid var(--stroke); border-radius: 24px; box-shadow: var(--shadow); padding: 16px; }
    .sectionTitle{ font-weight: 900; text-align:center; color: #1f2a44; font-size: 18px; margin-bottom: 10px; }
    table{ width: 100%; border-collapse: separate; border-spacing: 0; overflow: hidden; border-radius: 16px; border: 1px solid var(--stroke); }
    thead th{ background: var(--brand); color: #fff; padding: 12px 10px; font-size: 13px; text-align: center; }
    tbody td{ background: #fff; padding: 12px 10px; border-top: 1px solid var(--stroke); text-align: center; font-weight: 700; color: #111827; }
    .twoCols{ display:grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
    .noteCard{ border: 1px solid var(--stroke); border-radius: 20px; padding: 14px; background: #fff; min-height: 140px; }
    .noteBox{ border: 1px dashed #d6dbea; border-radius: 16px; padding: 12px; color: #111827; min-height: 90px; line-height: 1.6; }
    .scoreBadge{ display:inline-flex; gap: 8px; align-items:center; justify-content:center; border-radius: 999px; padding: 8px 14px; border: 1px solid var(--stroke); background: #fff; font-weight: 900; }
    .scoreBadge b{ font-size: 18px; color: ${total >= 5 ? "#047857" : total >= 4 ? "#92400e" : "#b91c1c"}; }
    .actions{ display:flex; gap:10px; justify-content:center; margin-top: 14px; }
    .btn{ border: 1px solid var(--stroke); background: #fff; padding: 10px 12px; border-radius: 12px; cursor:pointer; font-weight: 900; }
    .btn.primary{ background: var(--brand); border-color: rgba(79,70,229,.6); color:#fff; }
    .smallMuted{ color: var(--muted); font-size: 12px; text-align:center; margin-top: 10px; }
    @media (max-width: 820px){ .topGrid{ grid-template-columns: 1fr; } .barHead, .barBody{ grid-template-columns: 1fr; text-align:start; } .twoCols{ grid-template-columns: 1fr; } }
    @media print{ body{ background:#fff; } .wrap{ margin:0; max-width: 100%; } .actions, .smallMuted{ display:none !important; } .hero, .section{ box-shadow:none; } }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="hero">
      <div class="heroHead">${dict[lang].parentReportToday}</div>
      <div class="hint">${dict[lang].parentReportHint}</div>

      <div class="topGrid">
        <div class="pill"><div class="k">${dict[lang].parentReportStudent}</div><div class="v">${escapeHtml(student.name || "—")}</div></div>
        <div class="pill"><div class="k">${dict[lang].parentReportTeacher}</div><div class="v">${escapeHtml(teacher)}</div></div>
        <div class="pill"><div class="k">${dict[lang].parentReportDate}</div><div class="v">${escapeHtml(displayDate)}</div></div>
      </div>

      <div style="display:flex; justify-content:center; padding: 0 18px 14px;">
        <div class="scoreBadge"><span>${dict[lang].parentReportScore}</span> <b>${total}</b><span>/ 5</span></div>
      </div>

      <div class="barHead">
        <div>${dict[lang].parentReportLesson}</div>
        <div>${dict[lang].parentReportLast5}</div>
        <div>${dict[lang].parentReportReview}</div>
        <div>${dict[lang].parentReportBehavior}</div>
      </div>
      <div class="barBody">
        <div>${escapeHtml(e.newLesson || "—")}</div>
        <div>${escapeHtml(String(e.last5Score ?? "—"))} / 1</div>
        <div>${escapeHtml(e.review || "—")}</div>
        <div>${escapeHtml(String(e.behaviorScore ?? "—"))} / 1</div>
      </div>
    </div>

    <div class="section">
      <div class="sectionTitle">${dict[lang].parentReportTomorrow}</div>
      <table>
        <thead>
          <tr>
            <th>${dict[lang].parentReportTask}</th>
            <th>${dict[lang].parentReportSurah}</th>
            <th>${dict[lang].parentReportFrom}</th>
            <th>${dict[lang].parentReportTo}</th>
          </tr>
        </thead>
        <tbody>
          ${tomorrowRows
            .map(
              (r) => `<tr>
              <td>${escapeHtml(r.task)}</td>
              <td>${escapeHtml(r.surah)}</td>
              <td>${escapeHtml(r.from)}</td>
              <td>${escapeHtml(r.to)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="twoCols">
      <div class="section">
        <div class="sectionTitle">${dict[lang].parentReportNotes}</div>
        <div class="noteCard">
          <div class="noteBox">${escapeHtml(
            hasAny ? (lang === "ar" ? `الغياب: ${absentTxt}\n\n${scoreLine}` : `Absent: ${absentTxt}\n\n${scoreLine}`) : dict[lang].parentReportNoData
          ).replace(/\\n/g, "<br/>")}</div>
        </div>
      </div>
      <div class="section">
        <div class="sectionTitle">${lang === "ar" ? "إرسال مباشر" : "Quick Send"}</div>
        <div class="noteCard">
          <div class="noteBox">${lang === "ar" ? "اضغط (تحميل PDF) ثم أرسل الملف عبر واتساب." : "Click (Download PDF) then share it on WhatsApp."}</div>
        </div>
      </div>
    </div>

    <div class="actions">
      <button class="btn primary" id="downloadPdf">${dict[lang].parentReportDownloadPdf}</button>
      <button class="btn" id="closeBtn">${dict[lang].parentReportClose}</button>
    </div>
    <div class="smallMuted">${lang === "ar" ? "ملاحظة: يمكنك أيضاً حفظ الصفحة كصورة من أدوات المتصفح." : "Tip: you can also save as image using browser tools."}</div>
  </div>

  <script>
    document.getElementById("downloadPdf").addEventListener("click", () => window.print());
    document.getElementById("closeBtn").addEventListener("click", () => window.close());
  </script>
</body>
</html>`;

    w.document.open();
    w.document.write(html);
    w.document.close();
  }

  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin);
  }

  function buildParentReportPayload(student, dateStr) {
    const lang = state.lang;
    const [yyyy, mm, dd] = dateStr.split("-").map((x) => Number(x));
    const month = mm - 1;
    const entries = getMonthEntries(student.id, yyyy, month);
    const e = entries[String(dd)] || {};
    const total = calcDayTotal(e);
    const teacher = (state.settings.teacherName || "").trim() || "—";
    const displayDate = fmtDisplayDate(yyyy, month, dd);
    const absentTxt = dict[lang].absentStatus[e.absent || "none"] || "—";
    const notesText =
      lang === "ar"
        ? `الغياب: ${absentTxt}\n\nالدرجات (من 5): درس ${e.lessonScore ?? "—"} + آخر 5 ${e.last5Score ?? "—"} + مراجعة ${e.reviewScore ?? "—"} + سلوك ${e.behaviorScore ?? "—"}`
        : `Absent: ${absentTxt}\n\nScores (out of 5): lesson ${e.lessonScore ?? "—"} + last5 ${e.last5Score ?? "—"} + review ${e.reviewScore ?? "—"} + behavior ${e.behaviorScore ?? "—"}`;

    const tomorrowRows = [
      { task: lang === "ar" ? "الدرس الجديد" : "New lesson", surah: e.newLesson || "—", from: "—", to: "—" },
      { task: lang === "ar" ? "المراجعة اليومية" : "Daily revision", surah: e.review || "—", from: "—", to: "—" },
    ];

    return {
      v: 1,
      lang,
      studentName: student.name || "—",
      teacherName: teacher,
      displayDate,
      newLesson: e.newLesson || "",
      review: e.review || "",
      lessonScore: e.lessonScore ?? "1",
      last5Score: e.last5Score ?? "1",
      reviewScore: e.reviewScore ?? "2",
      behaviorScore: e.behaviorScore ?? "1",
      total,
      tomorrowRows,
      notesText,
    };
  }

  function buildParentReportLink(student, dateStr) {
    const base = (state.settings.publicBaseUrl || "").trim().replace(/\/+$/, "");
    if (!base) return null;
    const payload = buildParentReportPayload(student, dateStr);
    const b64 = utf8ToB64(JSON.stringify(payload));
    return `${base}/parent-report.html#d=${encodeURIComponent(b64)}`;
  }

  function setLang(lang) {
    state.lang = lang;
    const isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    $("#langToggle").textContent = isAr ? "EN" : "AR";

    $("#studentSearch").placeholder = dict[lang].searchPlaceholder;
    document.querySelectorAll("[data-i18n]").forEach((n) => {
      const k = n.dataset.i18n;
      const v = dict[lang][k];
      if (typeof v === "string") n.textContent = v;
    });

    renderMonthYearSelectors();
    renderStudentsList();
    renderStudentPage();
    saveState();
  }

  function ensureSeedStudents() {
    if (state.students.length > 0) return;
    state.students = [
      {
        id: uid(),
        name: "طالب تجريبي 1",
        studentId: "30922",
        parentName: "ولي الأمر",
        parentWhatsapp: "0599999999",
        notes: "",
      },
      {
        id: uid(),
        name: "طالب تجريبي 2",
        studentId: "",
        parentName: "",
        parentWhatsapp: "",
        notes: "",
      },
    ];
    state.activeStudentId = state.students[0].id;
    saveState();
  }

  function getActiveStudent() {
    return state.students.find((s) => s.id === state.activeStudentId) || null;
  }

  function entryKey(studentId, year, month) {
    return `${studentId}:${fmtMonthKey(year, month)}`;
  }

  function getMonthEntries(studentId, year, month) {
    const key = entryKey(studentId, year, month);
    if (!state.entries[key]) state.entries[key] = {};
    return state.entries[key];
  }

  function upsertDayEntry(studentId, year, month, day, patch) {
    const entries = getMonthEntries(studentId, year, month);
    const prev = entries[String(day)] || {
      newLesson: "",
      lessonScore: "1",
      last5Score: "1",
      review: "",
      reviewScore: "2",
      behaviorScore: "1",
      absent: "none",
      listener: "",
      pages: "",
      total: "",
      lesson: "",
      homework: "",
      flags: {
        notReciteNew: false,
        notRecite5Pages: false,
        notReciteReview: false,
        absentExcuse: false,
        absentNoExcuse: false,
      },
    };
    entries[String(day)] = {
      ...prev,
      ...patch,
      flags: { ...prev.flags, ...(patch.flags || {}) },
    };
    saveState();
  }

  function renderMonthYearSelectors() {
    const lang = state.lang;
    const months = dict[lang].months;
    const monthSel = $("#monthSelect");
    const yearSel = $("#yearSelect");
    monthSel.innerHTML = "";
    months.forEach((m, idx) => monthSel.append(el("option", { value: String(idx) }, [m])));

    const nowY = new Date().getFullYear();
    const years = [];
    for (let y = nowY - 2; y <= nowY + 2; y++) years.push(y);
    yearSel.innerHTML = "";
    years.forEach((y) => yearSel.append(el("option", { value: String(y) }, [String(y)])));

    monthSel.value = String(state.view.month);
    yearSel.value = String(state.view.year);
  }

  function renderStudentsList() {
    const list = $("#studentsList");
    const q = ($("#studentSearch").value || "").trim().toLowerCase();
    list.innerHTML = "";

    const filtered = state.students.filter((s) => {
      if (!q) return true;
      return (
        (s.name || "").toLowerCase().includes(q) ||
        (s.studentId || "").toLowerCase().includes(q) ||
        (s.parentName || "").toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      list.append(el("div", { class: "hint" }, [dict[state.lang].noStudents]));
      return;
    }

    filtered.forEach((s) => {
      const metaBits = [];
      if (s.studentId) metaBits.push(el("span", { class: "badge" }, [`ID: ${s.studentId}`]));
      if (s.parentName) metaBits.push(el("span", { class: "badge good" }, [`${dict[state.lang].parent}: ${s.parentName}`]));
      metaBits.push(
        el("span", { class: `badge ${s.parentWhatsapp ? "good" : "warn"}` }, [
          s.parentWhatsapp ? "WhatsApp ✓" : "WhatsApp —",
        ])
      );

      const item = el(
        "div",
        {
          class: `studentItem ${state.activeStudentId === s.id ? "active" : ""}`,
          onclick: () => {
            state.activeStudentId = s.id;
            saveState();
            renderStudentsList();
            renderStudentPage();
          },
        },
        [el("div", { class: "name" }, [s.name || "—"]), el("div", { class: "meta" }, metaBits)]
      );
      list.append(item);
    });
  }

  function weekdayLabel(dateObj) {
    const d = dateObj.getDay();
    return dict[state.lang].weekdaysShort[d];
  }

  function renderStudentPage() {
    const student = getActiveStudent();
    const empty = $("#emptyState");
    const page = $("#studentPage");
    if (!student) {
      empty.classList.remove("hidden");
      page.classList.add("hidden");
      return;
    }

    empty.classList.add("hidden");
    page.classList.remove("hidden");

    const lang = state.lang;
    const { year, month } = state.view;
    const monthName = dict[lang].months[month];
    const monthKey = fmtMonthKey(year, month);

    $("#studentName").textContent = student.name || "—";
    const meta = [];
    if (student.studentId) meta.push(`ID: ${student.studentId}`);
    if (student.parentName) meta.push(`${dict[lang].parent}: ${student.parentName}`);
    if (student.parentWhatsapp) meta.push(`WhatsApp: ${student.parentWhatsapp}`);
    meta.push(`${monthName} ${year}`);
    $("#studentMeta").textContent = meta.join(" · ");

    const today = new Date();
    const candidate = new Date(year, month, today.getDate());
    const within = candidate.getMonth() === month && candidate.getFullYear() === year;
    const day = within ? today.getDate() : 1;
    const minDate = `${year}-${String(month + 1).padStart(2, "0")}-01`;
    const maxDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(daysInMonth(year, month)).padStart(2, "0")}`;
    const qd = $("#quickDay");
    qd.min = minDate;
    qd.max = maxDate;
    qd.value = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    const tbody = $("#reportTbody");
    tbody.innerHTML = "";
    const entries = getMonthEntries(student.id, year, month);
    const count = daysInMonth(year, month);

    for (let d = 1; d <= count; d++) {
      const dateObj = new Date(year, month, d);
      const wd = weekdayLabel(dateObj);
      const isWeekend = dateObj.getDay() === 5 || dateObj.getDay() === 6;
      const eRaw = entries[String(d)] || {};
      const e = {
        newLesson: eRaw.newLesson ?? eRaw.lesson ?? "",
        lessonScore: eRaw.lessonScore ?? "1",
        last5Score: eRaw.last5Score ?? "1",
        review: eRaw.review ?? "",
        reviewScore: eRaw.reviewScore ?? "2",
        behaviorScore: eRaw.behaviorScore ?? "1",
        absent: eRaw.absent ?? "none",
        listener: eRaw.listener ?? "",
        pages: eRaw.pages ?? "",
        total: eRaw.total ?? "",
        flags: eRaw.flags ?? {},
      };

      const newLesson = el("textarea", {
        class: "miniInput oneLine",
        rows: "1",
        placeholder: lang === "ar" ? "مثال: التقوى لابن..." : "e.g. New lesson",
        oninput: (ev) => upsertDayEntry(student.id, year, month, d, { newLesson: ev.target.value }),
      });
      newLesson.value = e.newLesson || "";

      const lessonScoreSel = el(
        "select",
        {
          class: "miniSelect compact",
          oninput: (ev) => {
            upsertDayEntry(student.id, year, month, d, { lessonScore: ev.target.value });
            renderSummary();
            renderStudentPageTotalsOnly();
          },
        },
        []
      );
      ["1", "0"].forEach((v) => lessonScoreSel.append(el("option", { value: v }, [v])));
      lessonScoreSel.value = String(e.lessonScore ?? "1");

      const last5ScoreSel = el(
        "select",
        {
          class: "miniSelect compact",
          oninput: (ev) => {
            upsertDayEntry(student.id, year, month, d, { last5Score: ev.target.value });
            renderSummary();
            renderStudentPageTotalsOnly();
          },
        },
        []
      );
      ["1", "0"].forEach((v) => last5ScoreSel.append(el("option", { value: v }, [v])));
      last5ScoreSel.value = String(e.last5Score ?? "1");

      const review = el("textarea", {
        class: "miniInput oneLine",
        rows: "1",
        placeholder: lang === "ar" ? "مثال: 1-4" : "e.g. Review",
        oninput: (ev) => upsertDayEntry(student.id, year, month, d, { review: ev.target.value }),
      });
      review.value = e.review || "";

      const reviewScoreSel = el(
        "select",
        {
          class: "miniSelect compact",
          oninput: (ev) => {
            upsertDayEntry(student.id, year, month, d, { reviewScore: ev.target.value });
            renderSummary();
            renderStudentPageTotalsOnly();
          },
        },
        []
      );
      ["2", "1", "0"].forEach((v) => reviewScoreSel.append(el("option", { value: v }, [v])));
      reviewScoreSel.value = String(e.reviewScore ?? "2");

      const behaviorScoreSel = el(
        "select",
        {
          class: "miniSelect compact",
          oninput: (ev) => {
            upsertDayEntry(student.id, year, month, d, { behaviorScore: ev.target.value });
            renderSummary();
            renderStudentPageTotalsOnly();
          },
        },
        []
      );
      ["1", "0"].forEach((v) => behaviorScoreSel.append(el("option", { value: v }, [v])));
      behaviorScoreSel.value = String(e.behaviorScore ?? "1");

      const absentSel = el(
        "select",
        {
          class: "miniSelect compact",
          oninput: (ev) => {
            const v = ev.target.value;
            upsertDayEntry(student.id, year, month, d, { absent: v });
            renderSummary();
          },
        },
        []
      );
      Object.keys(dict[lang].absentStatus).forEach((k) => absentSel.append(el("option", { value: k }, [dict[lang].absentStatus[k]])));
      absentSel.value = e.absent || "none";

      const listener = el("input", {
        class: "miniInput oneLine",
        placeholder: lang === "ar" ? "مثال: أمين" : "e.g. Listener",
        oninput: (ev) => upsertDayEntry(student.id, year, month, d, { listener: ev.target.value }),
      });
      listener.value = e.listener || "";

      const pages = el("input", {
        class: "miniInput oneLine num",
        inputmode: "numeric",
        placeholder: "—",
        oninput: (ev) => upsertDayEntry(student.id, year, month, d, { pages: ev.target.value }),
      });
      pages.value = e.pages || "";

      const totalOut = el("div", { class: "chip", dataset: { totalForDay: String(d) } }, ["—"]);

      const tr = el(
        "tr",
        {
          id: `dayRow_${d}`,
          class: `${isWeekend ? "isWeekend" : ""} ${e.absent && e.absent !== "none" ? "isAbsent" : ""}`.trim(),
          onclick: (ev) => {
            const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : "";
            if (["textarea", "select", "input", "label", "option"].includes(tag)) return;
            qd.value = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            highlightSelectedDay();
          },
        },
        [
        el("td", { class: "centerCell stickyCol1 wDate" }, [`${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`]),
        el("td", { class: "centerCell stickyCol2 wWeek" }, [wd]),
        el("td", { class: "wLesson" }, [newLesson]),
        el("td", { class: "centerCell wSmall" }, [lessonScoreSel]),
        el("td", { class: "centerCell wSmall" }, [last5ScoreSel]),
        el("td", { class: "wReview" }, [review]),
        el("td", { class: "centerCell wSmall" }, [reviewScoreSel]),
        el("td", { class: "centerCell wSmall" }, [behaviorScoreSel]),
        el("td", { class: "centerCell wSmall" }, [absentSel]),
        el("td", { class: "wMed" }, [listener]),
        el("td", { class: "centerCell wSmall" }, [pages]),
        el("td", { class: "centerCell wSmall" }, [totalOut]),
        ]
      );
      tbody.append(tr);
    }

    $("#summaryChip").textContent = `${student.id.slice(0, 8)} · ${monthName} ${year}`;
    renderSummary();
    highlightSelectedDay();
    renderStudentPageTotalsOnly();
  }

  function calcDayTotal(e) {
    const lesson = Number(e.lessonScore ?? 0);
    const last5 = Number(e.last5Score ?? 0);
    const review = Number(e.reviewScore ?? 0);
    const behavior = Number(e.behaviorScore ?? 0);
    const total = lesson + last5 + review + behavior;
    return Number.isFinite(total) ? total : 0;
  }

  function renderStudentPageTotalsOnly() {
    const student = getActiveStudent();
    if (!student) return;
    const { year, month } = state.view;
    const entries = getMonthEntries(student.id, year, month);
    document.querySelectorAll("[data-total-for-day]").forEach((node) => {
      const d = Number(node.dataset.totalForDay);
      const e = entries[String(d)] || {};
      const total = calcDayTotal(e);
      const cls = total >= 5 ? "good" : total >= 4 ? "mid" : "low";
      node.textContent = String(total);
      node.classList.remove("chip");
      node.classList.add("scoreChip", cls);
      const row = $(`#dayRow_${d}`);
      if (row) row.classList.toggle("isAbsent", !!(e.absent && e.absent !== "none"));
    });
  }

  function highlightSelectedDay() {
    const dateStr = $("#quickDay")?.value;
    if (!dateStr) return;
    const [yyyy, mm, dd] = dateStr.split("-").map((x) => Number(x));
    const month = mm - 1;
    if (yyyy !== state.view.year || month !== state.view.month) return;
    const d = dd;
    document.querySelectorAll("#reportTbody tr").forEach((tr) => tr.classList.remove("isSelected"));
    const row = $(`#dayRow_${d}`);
    if (!row) return;
    row.classList.add("isSelected");
    row.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function computeSummary(studentId, year, month) {
    const entries = getMonthEntries(studentId, year, month);
    const count = daysInMonth(year, month);
    let daysFilled = 0;
    let scoreSum = 0;
    let scoreCount = 0;
    const counters = { notReciteNew: 0, notRecite5Pages: 0, notReciteReview: 0, absentExcuse: 0, absentNoExcuse: 0 };

    for (let d = 1; d <= count; d++) {
      const e = entries[String(d)];
      if (!e) continue;
      const hasAny =
        (e.newLesson && String(e.newLesson).trim()) ||
        (e.review && String(e.review).trim()) ||
        (e.listener && String(e.listener).trim()) ||
        (e.pages !== "" && e.pages != null) ||
        (e.lessonScore != null) ||
        (e.last5Score != null) ||
        (e.reviewScore != null) ||
        (e.behaviorScore != null) ||
        (e.absent && e.absent !== "none") ||
        (e.flags && Object.values(e.flags).some(Boolean));
      if (hasAny) daysFilled += 1;

      const total = calcDayTotal(e);
      scoreSum += total;
      scoreCount += 1;
      if (Number(e.lessonScore ?? 1) === 0) counters.notReciteNew += 1;
      if (Number(e.last5Score ?? 1) === 0) counters.notRecite5Pages += 1;
      if (Number(e.reviewScore ?? 2) < 2) counters.notReciteReview += 1;
      if (e.absent === "excuse") counters.absentExcuse += 1;
      if (e.absent === "noExcuse") counters.absentNoExcuse += 1;
    }

    const avg = scoreCount ? scoreSum / scoreCount : null;
    return { daysFilled, avgScore: avg, ...counters };
  }

  function renderSummary() {
    const student = getActiveStudent();
    if (!student) return;
    const { year, month } = state.view;
    const sum = computeSummary(student.id, year, month);
    const lang = state.lang;
    const grid = $("#summaryGrid");
    grid.innerHTML = "";

    const items = [
      ["daysFilled", sum.daysFilled],
      ["avgScore", sum.avgScore == null ? "—" : sum.avgScore.toFixed(2)],
      ["notReciteNew", sum.notReciteNew],
      ["notRecite5Pages", sum.notRecite5Pages],
      ["notReciteReview", sum.notReciteReview],
      ["absentExcuse", sum.absentExcuse],
      ["absentNoExcuse", sum.absentNoExcuse],
    ];

    items.forEach(([k, v]) => {
      const card = el("div", { class: "summaryItem" }, [
        el("div", { class: "k" }, [dict[lang].summary[k]]),
        el("div", { class: "v" }, [String(v)]),
      ]);
      grid.append(card);
    });
  }

  function buildWhatsappMessage(student, dateStr) {
    const lang = state.lang;
    const [yyyy, mm, dd] = dateStr.split("-").map((x) => Number(x));
    const month = mm - 1;
    const year = yyyy;
    if (year !== state.view.year || month !== state.view.month) {
    }
    const entries = getMonthEntries(student.id, yyyy, month);
    const e = entries[String(dd)] || null;

    const dateObj = new Date(yyyy, month, dd);
    const weekday = weekdayLabel(dateObj);
    const monthName = dict[lang].months[month] || String(mm);

    const teacher = (state.settings.teacherName || "").trim();

    const lines = [];
    if (lang === "ar") {
      lines.push(`تقرير الحصة - ${student.name}`);
      lines.push(`${weekday} · ${dd} ${monthName} ${yyyy}`);
      if (teacher) lines.push(`المدرّس: ${teacher}`);
      lines.push("");
      lines.push(`الدرس الجديد: ${e && e.newLesson ? String(e.newLesson).trim() : "—"}`);
      lines.push(`المراجعة اليومية: ${e && e.review ? String(e.review).trim() : "—"}`);
      lines.push(`الغياب: ${e && e.absent ? dict[lang].absentStatus[e.absent] || "—" : "—"}`);
      lines.push(`اسم المستمع: ${e && e.listener ? e.listener : "—"}`);
      lines.push(`عدد الصفحات: ${e && e.pages ? e.pages : "—"}`);
      const total = e ? calcDayTotal(e) : "—";
      lines.push(`الدرجات (من 5): درس ${e?.lessonScore ?? "—"} + آخر 5 ${e?.last5Score ?? "—"} + مراجعة ${e?.reviewScore ?? "—"} + سلوك ${e?.behaviorScore ?? "—"}`);
      lines.push(`المجموع: ${total} / 5`);
      lines.push("");
      lines.push("شكراً لكم.");
    } else {
      lines.push(`Lesson Report - ${student.name}`);
      lines.push(`${weekday} · ${monthName} ${dd}, ${yyyy}`);
      if (teacher) lines.push(`Teacher: ${teacher}`);
      lines.push("");
      lines.push(`New lesson: ${e && e.newLesson ? String(e.newLesson).trim() : "—"}`);
      lines.push(`Daily review: ${e && e.review ? String(e.review).trim() : "—"}`);
      lines.push(`Absent: ${e && e.absent ? dict[lang].absentStatus[e.absent] || "—" : "—"}`);
      lines.push(`Listener: ${e && e.listener ? e.listener : "—"}`);
      lines.push(`Pages: ${e && e.pages ? e.pages : "—"}`);
      const total = e ? calcDayTotal(e) : "—";
      lines.push(`Scores (out of 5): lesson ${e?.lessonScore ?? "—"} + last5 ${e?.last5Score ?? "—"} + review ${e?.reviewScore ?? "—"} + behavior ${e?.behaviorScore ?? "—"}`);
      lines.push(`Total: ${total} / 5`);
      lines.push("");
      lines.push("Thank you.");
    }
    return lines.join("\n");
  }

  function openStudentDialog(mode) {
    const dlg = $("#studentDialog");
    const student = getActiveStudent();
    const isEdit = mode === "edit";

    $("#dialogTitle").textContent = dict[state.lang].studentInfo;
    $("#deleteStudentBtn").classList.toggle("hidden", !isEdit);

    $("#fStudentName").value = isEdit && student ? student.name || "" : "";
    $("#fStudentId").value = isEdit && student ? student.studentId || "" : "";
    $("#fParentName").value = isEdit && student ? student.parentName || "" : "";
    $("#fParentWhatsapp").value = isEdit && student ? student.parentWhatsapp || "" : "";
    $("#fNotes").value = isEdit && student ? student.notes || "" : "";

    dlg.dataset.mode = mode;
    dlg.showModal();
  }

  function bindEvents() {
    $("#langToggle").addEventListener("click", () => {
      setLang(state.lang === "ar" ? "en" : "ar");
    });

    $("#studentSearch").addEventListener("input", () => renderStudentsList());

    $("#defaultCountryCode").addEventListener("input", (ev) => {
      state.settings.defaultCountryCode = ev.target.value;
      saveState();
    });
    $("#teacherName").addEventListener("input", (ev) => {
      state.settings.teacherName = ev.target.value;
      saveState();
    });
    $("#publicBaseUrl").addEventListener("input", (ev) => {
      state.settings.publicBaseUrl = ev.target.value;
      saveState();
    });

    $("#addStudentBtn").addEventListener("click", () => openStudentDialog("add"));
    $("#studentEditBtn").addEventListener("click", () => openStudentDialog("edit"));

    $("#monthSelect").addEventListener("change", (ev) => {
      state.view.month = Number(ev.target.value);
      saveState();
      renderStudentPage();
    });
    $("#yearSelect").addEventListener("change", (ev) => {
      state.view.year = Number(ev.target.value);
      saveState();
      renderStudentPage();
    });

    $("#quickDay").addEventListener("change", () => {
      highlightSelectedDay();
    });

    $("#reportTable").addEventListener("keydown", (ev) => {
      if (ev.key !== "Enter") return;
      const t = ev.target;
      const tag = t?.tagName?.toLowerCase();
      if (!["input", "textarea", "select"].includes(tag)) return;
      ev.preventDefault();
      const focusables = Array.from($("#reportTable").querySelectorAll("tbody input, tbody textarea, tbody select")).filter(
        (n) => !n.disabled && n.tabIndex !== -1
      );
      const idx = focusables.indexOf(t);
      if (idx >= 0 && idx + 1 < focusables.length) focusables[idx + 1].focus();
    });

    $("#sendWhatsappBtn").addEventListener("click", () => {
      const student = getActiveStudent();
      if (!student) return;
      const wa = normalizeWhatsapp(student.parentWhatsapp, state.settings.defaultCountryCode);
      if (!wa) {
        alert(dict[state.lang].whatsappMissing);
        return;
      }
      const dateStr = $("#quickDay").value;
      if (!dateStr) return;

      const [yyyy, mm, dd] = dateStr.split("-").map((x) => Number(x));
      const month = mm - 1;
      const maxD = daysInMonth(yyyy, month);
      if (dd < 1 || dd > maxD) {
        alert(dict[state.lang].dayNotInMonth);
        return;
      }
      const reportLink = buildParentReportLink(student, dateStr);
      if (!reportLink) {
        openParentReportWindow(student, dateStr);
        alert(
          state.lang === "ar"
            ? "لإرسال التقرير كرابط مباشر: ضع رابط موقعك العام في الإعدادات (Public Base URL)."
            : "To send a direct link: set your Public Base URL in settings."
        );
        return;
      }

      const msg =
        state.lang === "ar"
          ? `تقرير اليوم للطالب ${student.name}:\n${reportLink}`
          : `Today's report for ${student.name}:\n${reportLink}`;
      const link = waLink(wa, msg);
      window.location.href = link;
    });

    $("#previewParentReportBtn").addEventListener("click", () => {
      const student = getActiveStudent();
      if (!student) return;
      const dateStr = $("#quickDay").value;
      if (!dateStr) return;
      openParentReportWindow(student, dateStr);
    });

    $("#studentForm").addEventListener("submit", () => {
      const dlg = $("#studentDialog");
      if (dlg.returnValue !== "ok") return;

      const mode = dlg.dataset.mode;
      const data = {
        name: $("#fStudentName").value.trim(),
        studentId: $("#fStudentId").value.trim(),
        parentName: $("#fParentName").value.trim(),
        parentWhatsapp: $("#fParentWhatsapp").value.trim(),
        notes: $("#fNotes").value.trim(),
      };
      if (!data.name) return;

      if (mode === "add") {
        const s = { id: uid(), ...data };
        state.students.unshift(s);
        state.activeStudentId = s.id;
      } else {
        const student = getActiveStudent();
        if (!student) return;
        Object.assign(student, data);
      }
      saveState();
      renderStudentsList();
      renderStudentPage();
    });

    $("#deleteStudentBtn").addEventListener("click", () => {
      const student = getActiveStudent();
      if (!student) return;
      const ok = confirm(state.lang === "ar" ? "هل تريد حذف الطالب نهائياً؟" : "Delete this student?");
      if (!ok) return;
      state.students = state.students.filter((s) => s.id !== student.id);
      if (state.activeStudentId === student.id) state.activeStudentId = state.students[0]?.id || null;
      saveState();
      $("#studentDialog").close();
      renderStudentsList();
      renderStudentPage();
    });

    $("#exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = el("a", { href: url, download: "tutor-report-demo-data.json" });
      document.body.append(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    $("#importFile").addEventListener("change", async (ev) => {
      const file = ev.target.files?.[0];
      ev.target.value = "";
      if (!file) return;
      const text = await file.text();
      const next = safeJsonParse(text, null);
      if (!next || typeof next !== "object") {
        alert(state.lang === "ar" ? "ملف غير صالح." : "Invalid file.");
        return;
      }
      state = {
        ...loadState(),
        ...next,
        settings: { ...loadState().settings, ...(next.settings || {}) },
      };
      saveState();
      setLang(state.lang || "ar");
    });
  }

  let state = loadState();
  ensureSeedStudents();

  $("#defaultCountryCode").value = state.settings.defaultCountryCode || "+970";
  $("#teacherName").value = state.settings.teacherName || "";
  $("#publicBaseUrl").value = state.settings.publicBaseUrl || "";

  renderMonthYearSelectors();
  bindEvents();
  setLang(state.lang || "ar");
})();