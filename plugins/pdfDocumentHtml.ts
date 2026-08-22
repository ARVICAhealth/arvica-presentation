/** Typed A4 document HTML for Chromium PDF export (real selectable text). */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function section(
  title: string,
  badge: string | null,
  lead: string | null,
  body: string,
  className = ''
): string {
  return `
    <section class="doc-section${className ? ` ${className}` : ''}">
      <header class="section-head">
        <h2>${escapeHtml(title)}</h2>
        ${badge ? `<span class="badge">${escapeHtml(badge)}</span>` : ''}
      </header>
      ${lead ? `<p class="lead">${escapeHtml(lead)}</p>` : ''}
      ${body}
    </section>
  `;
}

export function buildPresentationDocumentHtml(): string {
  const acrostic = [
    ['A', 'Advanced', 'پیشرفته'],
    ['R', 'Reliable', 'اطمینان'],
    ['V', 'Vital', 'حیات'],
    ['I', 'Intelligence', 'هوشمندی'],
    ['C', 'Clinical', 'بالینی'],
    ['A', 'Architecture', 'معماری'],
  ];

  const product1 = [
    ['پذیرش هوشمند خودکار', 'پذیرش اتوماتیک به کمک هوش مصنوعی'],
    ['تحویل هوشمند نتیجه', 'ارسال جواب اتوماتیک و اختصاصی توسط هوش مصنوعی'],
    ['تفسیر نتیجه بیمار', 'توضیح ساده با هوش مصنوعی؛ تبدیل بیومارکر خام به درک روشن.'],
    ['یکپارچگی شبکه شرکا', 'ارتباط سه جانبه آزمایشگاه + پزشک + مراکز همکار'],
    ['داشبورد CRM اختصاصی', 'مدیریت و مشاهده کامل فرایند اکوسیستم'],
    ['پنل مدیریت اختصاصی', 'مدیریت کامل محتوا و انجام تغییرات اکوسیستم توسط آزمایشگاه بدون دخالت دیگران'],
    ['هوش مصنوعی مدیریتی', 'سیستم هوش مصنوعی دستیار پذیرش، جواب‌دهی و مدیریت'],
    ['هوش مصنوعی بیمار', 'پرسش و پاسخ و انجام کلیه فرایندهای آزمایشگاهی با AI'],
  ];

  const legacy = [
    'اجرای کند',
    'فقط محلی',
    'بدون هوش مصنوعی',
    'رابط کاربری ضعیف',
    'بدون نوآوری',
    'بدون تعامل هدفمند با دستگاه‌ها',
    'تعریف هزینه برای هر ویژگی ساده',
    'بدون اتوماسیون',
    'سیستم جواب‌دهی ضعیف',
  ];

  const arvicaLis = [
    'بهینه‌سازی و افزایش سرعت',
    'به صورت محلی و وب‌محور',
    'هوشمند و تمام‌اتوماتیک',
    'حداقل دخالت دست',
    'همگام‌سازی با محصول اول',
    'استفاده بهینه از داده‌های دستگاه‌ها',
    'سیستم کمک تصمیم‌یار مسئول فنی',
    'سیستم کمک تصمیم‌یار پزشک',
    'سیستم کمک تصمیم‌یار پرسنل',
  ];

  const network = [
    {
      title: 'اتوماتیک کردن آزمایشگاه',
      points: [
        'اتوماسیون وظایف پرسنل پذیرش و جواب‌دهی',
        'کاهش دخالت دستی در فرایندهای تکراری',
        'دستیار AI برای مدیریت و نظارت عملیات',
      ],
    },
    {
      title: 'پزشک',
      points: [
        'تحویل ساختاریافته و سریع نتیجه',
        'تحلیل افتراقی هدایت‌شده با AI',
        'پیشنهاد مسیر پیگیری بالینی',
      ],
    },
    {
      title: 'بیمارستان',
      points: [
        'همگام‌سازی با HIS بیمارستان',
        'کمک تصمیم‌یار پرسنل بالینی',
        'یکپارچگی جریان داده آزمایشگاهی',
      ],
    },
    {
      title: 'بیمار',
      points: [
        'خلاصه سلامت به زبان ساده',
        'یادآور پیگیری و مراقبت پیشگیرانه',
        'دسترسی آسان به نتایج و راهنمایی',
      ],
    },
  ];

  const packs = [
    ['اکو', 'سیستم با ویژگی‌های پایه بدون هوش مصنوعی', 'اکو+', 'اضافه شدن سیستم هوش مصنوعی'],
    ['پرو', 'سیستم با ویژگی‌های بیشتر بدون هوش مصنوعی', 'پرو+', 'اضافه شدن سیستم هوش مصنوعی'],
    ['اولترا', 'تمام امکانات بدون هوش مصنوعی', 'اولترا+', 'اضافه شدن سیستم هوش مصنوعی'],
  ];

  const equity = [
    {
      name: 'حالت اول',
      tag: 'مدل پیشنهادی',
      investor:
        'سخت‌افزار + نرم‌افزار + بیمه + حداقل حقوق پایه + ارتباطات فروش + اجاره دفتر',
      founders: 'طراحی و توسعه + بدون حقوق + فروش',
      invEq: '۲۰٪',
      foundEq: '۸۰٪',
    },
    {
      name: 'حالت دوم',
      tag: '',
      investor:
        'سخت‌افزار + نرم‌افزار + بیمه + ارتباطات فروش + خرید دفتر + حقوق بیشتر',
      founders: 'طراحی و توسعه + فروش',
      invEq: '۳۰٪',
      foundEq: '۷۰٪',
    },
  ];

  const phases = [
    [
      'فاز ۱',
      'راه‌اندازی شرکت و اتمام ساخت محصول ۱',
      'تهیه ۲ عدد لپ‌تاپ، Cursor، Slack و Notion',
      'تهیه در اسرع وقت',
    ],
    [
      'فاز ۲',
      'فروش محصول ۱ و شروع ساخت محصول ۲',
      'تهیه کامل موارد باقی‌مانده OPEX و CAPEX و دفتر کار (در صورت وجود)',
      'تهیه در زمان توافقی',
    ],
    [
      'فاز ۳',
      'اتمام محصول ۱ و شروع ساخت محصولات ۳',
      'بزرگ‌تر کردن شرکت و افزایش دخل و خرج آن',
      'تهیه در صورت لزوم',
    ],
  ];

  const team = [
    ['روح‌الله حیدری', 'سرمایه گذار اصلی و رئیس هیئت مدیره'],
    ['عرشیا فراهانی', 'بنیان‌گذار و CTO'],
    ['پارسا خسروانی', 'هم‌بنیان‌گذار و CEO'],
  ];

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>ARVICA Presentation</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4; margin: 12mm 11mm; }
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #111827;
      font-family: 'Vazirmatn', Tahoma, sans-serif;
      font-size: 10.5pt;
      line-height: 1.55;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .cover {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      border: 1px solid #e5e7eb;
      border-radius: 8pt;
      padding: 12pt 12pt;
      margin: 0 0 10pt;
    }
    .cover .brand {
      font-size: 28pt;
      font-weight: 800;
      letter-spacing: 0.18em;
      color: #0f172a;
      margin: 0 0 4pt;
    }
    .cover .sub {
      color: #0891b2;
      font-weight: 700;
      font-size: 11pt;
      margin: 0 0 8pt;
    }
    .cover .title {
      font-size: 14pt;
      font-weight: 800;
      color: #7e22ce;
      margin: 0 0 6pt;
    }
    .cover .desc {
      max-width: 140mm;
      color: #4b5563;
      font-size: 10pt;
      margin: 0;
    }
    .doc-section {
      margin: 0 0 9pt;
      padding-bottom: 8pt;
      border-bottom: 1px solid #e5e7eb;
    }
    .doc-section:last-child { border-bottom: none; }
    .keep-together {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .keep-together table,
    .keep-together tr,
    .keep-together thead,
    .keep-together tbody,
    .keep-together .two-col,
    .keep-together .card {
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10pt;
      margin-bottom: 6pt;
      flex-wrap: wrap;
    }
    h2 {
      margin: 0;
      font-size: 15pt;
      font-weight: 800;
      color: #7e22ce;
    }
    .badge {
      display: inline-block;
      font-size: 9pt;
      font-weight: 700;
      color: #0891b2;
      border: 1px solid #67e8f9;
      background: #ecfeff;
      border-radius: 6pt;
      padding: 2pt 8pt;
    }
    .lead {
      margin: 0 0 10pt;
      color: #4b5563;
      font-size: 10.5pt;
    }
    h3 {
      margin: 12pt 0 6pt;
      font-size: 12pt;
      color: #0f172a;
      font-weight: 800;
    }
    ul { margin: 4pt 0 8pt; padding-right: 16pt; }
    li { margin: 2pt 0; }
    .cost-list {
      list-style: none;
      margin: 4pt 0 8pt;
      padding: 0;
    }
    .cost-list li {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: baseline;
      gap: 10pt;
      margin: 4pt 0;
      direction: rtl;
    }
    .cost-list .name {
      flex: 1 1 auto;
      text-align: right;
      unicode-bidi: isolate;
    }
    .cost-list .cost {
      flex: 0 0 auto;
      font-weight: 700;
      white-space: nowrap;
      text-align: left;
      direction: rtl;
      unicode-bidi: isolate;
    }
    .page-break-before {
      page-break-before: always;
      break-before: page;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12pt;
    }
    .card {
      border: 1px solid #e5e7eb;
      border-radius: 8pt;
      padding: 8pt 10pt;
      background: #fafafa;
    }
    .card.good { border-color: #a5f3fc; background: #f0fdfa; }
    .card.bad { border-color: #fecaca; background: #fff1f2; }
    .card h4 { margin: 0 0 4pt; font-size: 10.5pt; }
    .card ul { margin: 2pt 0 0; padding-right: 14pt; }
    .card li { margin: 1pt 0; font-size: 9.5pt; }
    th, td {
      border: 1px solid #e5e7eb;
      padding: 5pt 6pt;
      text-align: right;
      vertical-align: top;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 6pt 0;
      font-size: 9.5pt;
    }
    th { background: #f3f4f6; font-weight: 700; }
    .muted { color: #6b7280; }
    .quote {
      margin: 14pt 0 0;
      padding: 10pt 12pt;
      border-right: 3pt solid #7e22ce;
      background: #faf5ff;
      color: #6b21a8;
      font-weight: 600;
    }
    .toc { margin: 10pt 0 0; padding: 0; list-style: none; }
    .toc li {
      display: flex;
      justify-content: space-between;
      border-bottom: 1px dotted #d1d5db;
      padding: 4pt 0;
      color: #374151;
    }
  </style>
</head>
<body>
  <div class="cover">
    <p class="brand">ARVICA</p>
    <p class="sub">Biotech • Healthcare AI</p>
    <p class="title">ارائه سرمایه‌گذاری آرویکا</p>
    <p class="desc">زیرساخت هوش مصنوعی برای مدیریت آزمایشگاه، LIS نسل بعد و گسترش اکوسیستم بالینی</p>
  </div>

  ${section(
    'آرویکا یعنی چه؟',
    null,
    null,
    `<table>
      <thead><tr><th>حرف</th><th>English</th><th>فارسی</th></tr></thead>
      <tbody>
        ${acrostic
          .map(
            ([l, e, f]) =>
              `<tr><td><strong>${l}</strong></td><td>${escapeHtml(e)}</td><td>${escapeHtml(f)}</td></tr>`
          )
          .join('')}
      </tbody>
    </table>
    <p class="desc" style="margin-top:10px;text-align:center">
      معماری بالینی هوشمند پیشرفته و مطمئن حیات محور
    </p>
    <p class="desc" style="text-align:center;color:#0ea5a8">
      Advanced and Reliable Vital Clinical Intelligent Architecture
    </p>`
  )}

  ${section(
    'محصول اول: پلتفرم مدیریت هوشمند آزمایشگاه',
    'اولویت اول | هدف ۳ ماه آینده',
    'لایه عملیاتی اولیه که بیمار، پرسنل و شرکای بیرونی را به‌سادگی متصل می‌کند.',
    `<ol>
      ${product1
        .map(
          ([t, d]) =>
            `<li><strong>${escapeHtml(t)}</strong> — <span class="muted">${escapeHtml(d)}</span></li>`
        )
        .join('')}
    </ol>`
  )}

  ${section(
    'محصول دوم: سیستم اطلاعات آزمایشگاهی نسل بعد',
    'اولویت دوم | هدف ۱ سال آینده',
    'جایگزینی سیستم‌های قدیمی با سیستم‌های هوشمند و اتوماتیک جدید',
    `<div class="two-col">
      <div class="card bad">
        <h4>LIS فعلی (قدیمی)</h4>
        <ul>${legacy.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
      <div class="card good">
        <h4>LIS آرویکا (نسل بعد)</h4>
        <ul>${arvicaLis.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      </div>
    </div>`,
    'keep-together'
  )}

  ${section(
    'محصول سوم: فراتر از آزمایشگاه',
    'اولویت سوم | نامحدود',
    'گسترش زیرساخت هوش مصنوعی آرویکا به بیمارستان، کلینیک و گردش‌کار پزشک.',
    network
      .map(
        (n) =>
          `<h3>${escapeHtml(n.title)}</h3><ul>${n.points
            .map((p) => `<li>${escapeHtml(p)}</li>`)
            .join('')}</ul>`
      )
      .join('')
  )}

  ${section(
    'بازاری بزرگ و کم‌خدمت',
    null,
    'تعداد زیاد آزمایشگاه ها به همراه نبود رقیب مدرن = پتانسیل سود دهی',
    `<h3>چارچوب اندازه‌گیری بازار (ایران)</h3>
    <table>
      <thead><tr><th>سطح</th><th>اندازه</th><th>توضیح</th></tr></thead>
      <tbody>
        <tr><td>TAM</td><td>7,000+ Labs</td><td>همه آزمایشگاه‌های تشخیصی، مراکز پاتولوژی و بخش‌های آزمایشگاهی بیمارستانی در ایران.</td></tr>
        <tr><td>SAM</td><td>2,400+ Labs</td><td>آزمایشگاه‌های خصوصی، پرترافیک و آماده‌فناوری در کلان‌شهرهای اصلی.</td></tr>
        <tr><td>SOM</td><td>350+ Labs</td><td>هدف سال ۱ تا ۳ از طریق فروش مستقیم و یکپارچگی با آزمایشگاه‌های همکار.</td></tr>
      </tbody>
    </table>`
  )}

  ${section(
    'چگونه درآمد می‌سازیم',
    null,
    'فروش به صورت اشتراک | مجوز ویژگی',
    `<div class="two-col">
      <div class="card">
        <h4>اشتراک (SaaS)</h4>
        <p>به صورت سالیانه یا ماهانه اشتراک دریافت می‌شود (مثلاً هزینه اشتراک چت‌بات هوش مصنوعی سالیانه X تومان است).</p>
        <p class="muted">مدل صورتحساب: به ازای آزمایشگاه</p>
      </div>
      <div class="card">
        <h4>مجوز (License)</h4>
        <p>فروش به ازای هر ویژگی موجود در سیستم (مثلاً برای دسترسی به سیستم AI مخصوص پرسنل باید X تومان پرداخت شود).</p>
        <p class="muted">مدل صورتحساب: به ازای ویژگی</p>
      </div>
    </div>
    <h3>فروش به صورت پک</h3>
    <table>
      <thead><tr><th>پک پایه</th><th>نسخه +</th></tr></thead>
      <tbody>
        ${packs
          .map(
            ([n, d, pn, pd]) =>
              `<tr><td><strong>${escapeHtml(n)}</strong><br/><span class="muted">${escapeHtml(d)}</span></td><td><strong>${escapeHtml(pn)}</strong><br/><span class="muted">${escapeHtml(pd)}</span></td></tr>`
          )
          .join('')}
      </tbody>
    </table>`
  )}

  ${section(
    'چه چیزی می‌خواهیم',
    null,
    'پیش نیاز های اولیه برای پیشبرد اهداف',
    `<div class="two-col">
      <div class="card">
        <h4>CAPEX — سخت‌افزار (یک‌باره)</h4>
        <ul class="cost-list">
          <li><span class="name">دو عدد لپ‌تاپ</span><span class="cost">~۱٬۵۰۰ میلیون تومان</span></li>
          <li><span class="name">دو عدد مک مینی</span><span class="cost">~۱٬۱۰۰ میلیون تومان</span></li>
          <li><span class="name">تجهیزات جانبی</span><span class="cost">~۴۰۰ میلیون تومان</span></li>
          <li><span class="name"><strong>جمع کل</strong></span><span class="cost">~۳ میلیارد تومان</span></li>
        </ul>
      </div>
      <div class="card">
        <h4>OPEX — نرم‌افزار (ماهانه/سالانه)</h4>
        <ul class="cost-list">
          <li><span class="name" dir="ltr">OpenAI + Anthropic</span><span class="cost">~۷۲ میلیون تومان/ماه</span></li>
          <li><span class="name" dir="ltr">Cursor</span><span class="cost">~۳۶۵ میلیون تومان/سال</span></li>
          <li><span class="name" dir="ltr">Slack + Notion</span><span class="cost">~۱۴۸ میلیون تومان/سال</span></li>
          <li><span class="name"><strong>جمع کل</strong></span><span class="cost">~۱۱۵ میلیون تومان/ماه</span></li>
        </ul>
      </div>
    </div>
    <ul>
      <li>هزینه نهایی احتمالاً کمتر خواهد بود (مخصوصاً برای سخت‌افزار)</li>
      <li>ارقام بر اساس دلار ۱۹۰ هزار تومانی و سایت دیجی‌کالا محاسبه شده‌اند</li>
      <li>در صورتی که اشتراک‌های ماهانه برای Notion + Slack + Cursor تهیه شود، ۱۹٪ به رقم کل OPEX اضافه خواهد شد</li>
    </ul>`,
    'keep-together'
  )}

  ${section(
    'مدل‌های مشارکت',
    null,
    'روش‌های همکاری در شرکت و تخصیص سهام',
    `<table>
      <thead>
        <tr>
          <th>حالت</th>
          <th>آورده سرمایه‌گذار</th>
          <th>آورده بنیان‌گذاران</th>
          <th>سهم سرمایه‌گذار</th>
          <th>سهم بنیان‌گذاران</th>
        </tr>
      </thead>
      <tbody>
        ${equity
          .map(
            (e) => `<tr>
            <td><strong>${escapeHtml(e.name)}</strong>${e.tag ? `<br/><span class="muted">${escapeHtml(e.tag)}</span>` : ''}</td>
            <td>${escapeHtml(e.investor)}</td>
            <td>${escapeHtml(e.founders)}</td>
            <td>${escapeHtml(e.invEq)}</td>
            <td>${escapeHtml(e.foundEq)}</td>
          </tr>`
          )
          .join('')}
      </tbody>
    </table>`,
    'keep-together'
  )}

  ${section(
    'برنامه اجرا',
    null,
    'مسیر راهبردی شرکت تا رسیدن به تمام اهداف',
    `<table>
      <thead><tr><th>فاز</th><th>عنوان</th><th>شرح</th><th>وضعیت تأمین</th></tr></thead>
      <tbody>
        ${phases
          .map(
            ([a, b, c, d]) =>
              `<tr><td>${escapeHtml(a)}</td><td>${escapeHtml(b)}</td><td>${escapeHtml(c)}</td><td>${escapeHtml(d)}</td></tr>`
          )
          .join('')}
      </tbody>
    </table>
    <h3>سمت‌ها و مسئولیت‌ها</h3>
    <table>
      <thead><tr><th>نام</th><th>سمت</th></tr></thead>
      <tbody>
        ${team
          .map(([n, r]) => `<tr><td>${escapeHtml(n)}</td><td>${escapeHtml(r)}</td></tr>`)
          .join('')}
      </tbody>
    </table>
    <p class="quote">آرویکا نرم‌افزار نمی‌سازد. ما زیرساختی می‌سازیم که نظام سلامت بالینی ایران هرگز نداشته و به‌شدت به آن نیاز دارد.</p>`
  )}
</body>
</html>`;
}
