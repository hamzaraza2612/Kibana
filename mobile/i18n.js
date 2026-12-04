// StackLens translations. Each language is a list in the same order as KEYS.
// Languages not listed fall back to English.

export const KEYS = [
  'chooseEnv', 'emptyTitle', 'emptyBody', 'addEnv', 'editEnv', 'connect', 'edit', 'remove', 'removeQ', 'cancel',
  'save', 'name', 'url', 'username', 'password', 'show', 'hide', 'pwNote', 'required', 'envs',
  'reload', 'desktop', 'more', 'home', 'dashboards', 'discover', 'visualize', 'devtools', 'alerts', 'maps',
  'management', 'loadFailed', 'loadHint', 'retry', 'loginFailed', 'loginFailedBody', 'settings', 'language', 'system', 'appLock',
  'appLockHint', 'unlock', 'about', 'privacy', 'lastUsed', 'color',
];

const T = {
  en: ['Choose an environment', 'Add your first environment', 'Save your Kibana URL and login once. StackLens signs you in automatically every time.', 'Add environment', 'Edit environment', 'Connect', 'Edit', 'Remove', 'Remove this environment?', 'Cancel',
    'Save', 'Name', 'Kibana URL', 'Username', 'Password', 'Show', 'Hide', 'Your password is encrypted and stays on this device.', 'Enter a name and a URL.', 'Environments',
    'Reload page', 'Desktop layout', 'More', 'Home', 'Dashboards', 'Discover', 'Visualize', 'Dev Tools', 'Alerts and rules', 'Maps',
    'Stack Management', "Couldn't load the page", 'Check your internet or VPN, the URL, and that the certificate is valid.', 'Try again', "Sign-in didn't work", 'The saved username or password was rejected. Edit the environment to fix it.', 'Settings', 'Language', 'System default', 'App lock',
    'Ask for Face ID, fingerprint or passcode when opening the app.', 'Unlock', 'About', 'Privacy policy', 'Last used', 'Color'],
  ur: ['ماحول منتخب کریں', 'اپنا پہلا ماحول شامل کریں', 'اپنا Kibana یو آر ایل اور لاگ اِن ایک بار محفوظ کریں۔ StackLens ہر بار خود سائن اِن کر دے گا۔', 'ماحول شامل کریں', 'ماحول میں ترمیم', 'کنیکٹ', 'ترمیم', 'ہٹائیں', 'یہ ماحول ہٹا دیں؟', 'منسوخ',
    'محفوظ کریں', 'نام', 'Kibana یو آر ایل', 'یوزر نیم', 'پاس ورڈ', 'دکھائیں', 'چھپائیں', 'آپ کا پاس ورڈ خفیہ رکھا جاتا ہے اور صرف اسی فون پر رہتا ہے۔', 'نام اور یو آر ایل درج کریں۔', 'ماحول',
    'صفحہ دوبارہ لوڈ کریں', 'ڈیسک ٹاپ لے آؤٹ', 'مزید', 'ہوم', 'ڈیش بورڈز', 'ڈسکور', 'ویژولائز', 'ڈیو ٹولز', 'الرٹس اور رولز', 'نقشے',
    'اسٹیک مینجمنٹ', 'صفحہ لوڈ نہیں ہوا', 'انٹرنیٹ یا VPN، یو آر ایل اور سرٹیفکیٹ چیک کریں۔', 'دوبارہ کوشش کریں', 'سائن اِن نہیں ہوا', 'محفوظ یوزر نیم یا پاس ورڈ مسترد ہو گیا۔ ماحول میں ترمیم کر کے درست کریں۔', 'سیٹنگز', 'زبان', 'سسٹم کے مطابق', 'ایپ لاک',
    'ایپ کھولتے وقت Face ID، فنگر پرنٹ یا پاس کوڈ مانگیں۔', 'ان لاک', 'تعارف', 'پرائیویسی پالیسی', 'آخری استعمال', 'رنگ'],
  ar: ['اختر بيئة', 'أضف بيئتك الأولى', 'احفظ رابط Kibana وبيانات الدخول مرة واحدة، وسيسجّل StackLens دخولك تلقائيًا في كل مرة.', 'إضافة بيئة', 'تعديل البيئة', 'اتصال', 'تعديل', 'إزالة', 'إزالة هذه البيئة؟', 'إلغاء',
    'حفظ', 'الاسم', 'رابط Kibana', 'اسم المستخدم', 'كلمة المرور', 'إظهار', 'إخفاء', 'كلمة المرور مشفّرة وتبقى على هذا الجهاز فقط.', 'أدخل اسمًا ورابطًا.', 'البيئات',
    'إعادة تحميل الصفحة', 'تخطيط سطح المكتب', 'المزيد', 'الرئيسية', 'لوحات المعلومات', 'استكشاف', 'التصوّر', 'أدوات المطوّر', 'التنبيهات والقواعد', 'الخرائط',
    'إدارة الحزمة', 'تعذّر تحميل الصفحة', 'تحقّق من الإنترنت أو VPN والرابط وصلاحية الشهادة.', 'حاول مجددًا', 'فشل تسجيل الدخول', 'تم رفض اسم المستخدم أو كلمة المرور المحفوظة. عدّل البيئة لتصحيحها.', 'الإعدادات', 'اللغة', 'لغة النظام', 'قفل التطبيق',
    'اطلب Face ID أو البصمة أو رمز المرور عند فتح التطبيق.', 'فتح القفل', 'حول', 'سياسة الخصوصية', 'آخر استخدام', 'اللون'],
  fa: ['یک محیط انتخاب کنید', 'اولین محیط خود را اضافه کنید', 'آدرس Kibana و اطلاعات ورود را یک بار ذخیره کنید؛ StackLens هر بار خودکار وارد می‌شود.', 'افزودن محیط', 'ویرایش محیط', 'اتصال', 'ویرایش', 'حذف', 'این محیط حذف شود؟', 'لغو',
    'ذخیره', 'نام', 'آدرس Kibana', 'نام کاربری', 'رمز عبور', 'نمایش', 'پنهان', 'رمز عبور رمزگذاری شده و فقط روی همین دستگاه می‌ماند.', 'نام و آدرس را وارد کنید.', 'محیط‌ها',
    'بارگذاری مجدد صفحه', 'چیدمان دسکتاپ', 'بیشتر', 'خانه', 'داشبوردها', 'کاوش', 'مصورسازی', 'ابزار توسعه', 'هشدارها و قوانین', 'نقشه‌ها',
    'مدیریت Stack', 'صفحه بارگذاری نشد', 'اینترنت یا VPN، آدرس و اعتبار گواهی را بررسی کنید.', 'تلاش دوباره', 'ورود انجام نشد', 'نام کاربری یا رمز ذخیره‌شده رد شد. محیط را ویرایش کنید.', 'تنظیمات', 'زبان', 'پیش‌فرض سیستم', 'قفل برنامه',
    'هنگام باز کردن برنامه Face ID، اثر انگشت یا رمز بخواهد.', 'باز کردن قفل', 'درباره', 'سیاست حریم خصوصی', 'آخرین استفاده', 'رنگ'],
  hi: ['एक एनवायरनमेंट चुनें', 'अपना पहला एनवायरनमेंट जोड़ें', 'अपना Kibana URL और लॉगिन एक बार सेव करें। StackLens हर बार अपने आप साइन इन कर देगा।', 'एनवायरनमेंट जोड़ें', 'एनवायरनमेंट बदलें', 'कनेक्ट', 'बदलें', 'हटाएं', 'यह एनवायरनमेंट हटाएं?', 'रद्द करें',
    'सेव करें', 'नाम', 'Kibana URL', 'यूज़रनेम', 'पासवर्ड', 'दिखाएं', 'छिपाएं', 'आपका पासवर्ड एन्क्रिप्ट रहता है और सिर्फ इसी डिवाइस पर रहता है।', 'नाम और URL डालें।', 'एनवायरनमेंट',
    'पेज रीलोड करें', 'डेस्कटॉप लेआउट', 'और', 'होम', 'डैशबोर्ड', 'डिस्कवर', 'विज़ुअलाइज़', 'डेव टूल्स', 'अलर्ट और नियम', 'मैप्स',
    'स्टैक मैनेजमेंट', 'पेज लोड नहीं हुआ', 'इंटरनेट या VPN, URL और सर्टिफिकेट जांचें।', 'फिर कोशिश करें', 'साइन इन नहीं हुआ', 'सेव किया गया यूज़रनेम या पासवर्ड गलत है। एनवायरनमेंट बदलकर ठीक करें।', 'सेटिंग्स', 'भाषा', 'सिस्टम डिफ़ॉल्ट', 'ऐप लॉक',
    'ऐप खोलते समय Face ID, फिंगरप्रिंट या पासकोड मांगें।', 'अनलॉक', 'जानकारी', 'प्राइवेसी पॉलिसी', 'आखिरी इस्तेमाल', 'रंग'],
  bn: ['একটি এনভায়রনমেন্ট বেছে নিন', 'আপনার প্রথম এনভায়রনমেন্ট যোগ করুন', 'একবার Kibana URL ও লগইন সেভ করুন। StackLens প্রতিবার নিজে থেকেই সাইন ইন করবে।', 'এনভায়রনমেন্ট যোগ করুন', 'এনভায়রনমেন্ট সম্পাদনা', 'কানেক্ট', 'সম্পাদনা', 'সরান', 'এই এনভায়রনমেন্ট সরাবেন?', 'বাতিল',
    'সেভ করুন', 'নাম', 'Kibana URL', 'ইউজারনেম', 'পাসওয়ার্ড', 'দেখান', 'লুকান', 'আপনার পাসওয়ার্ড এনক্রিপ্টেড থাকে এবং শুধু এই ডিভাইসেই থাকে।', 'নাম ও URL লিখুন।', 'এনভায়রনমেন্ট',
    'পেজ রিলোড', 'ডেস্কটপ লেআউট', 'আরও', 'হোম', 'ড্যাশবোর্ড', 'ডিসকভার', 'ভিজুয়ালাইজ', 'ডেভ টুলস', 'অ্যালার্ট ও নিয়ম', 'ম্যাপ',
    'স্ট্যাক ম্যানেজমেন্ট', 'পেজ লোড হয়নি', 'ইন্টারনেট বা VPN, URL ও সার্টিফিকেট যাচাই করুন।', 'আবার চেষ্টা করুন', 'সাইন ইন হয়নি', 'সেভ করা ইউজারনেম বা পাসওয়ার্ড গ্রহণ হয়নি। এনভায়রনমেন্ট সম্পাদনা করে ঠিক করুন।', 'সেটিংস', 'ভাষা', 'সিস্টেম ডিফল্ট', 'অ্যাপ লক',
    'অ্যাপ খোলার সময় Face ID, ফিঙ্গারপ্রিন্ট বা পাসকোড চাইবে।', 'আনলক', 'সম্পর্কে', 'প্রাইভেসি পলিসি', 'শেষ ব্যবহার', 'রং'],
  zh: ['选择环境', '添加第一个环境', '只需保存一次 Kibana 地址和登录信息，StackLens 每次都会自动登录。', '添加环境', '编辑环境', '连接', '编辑', '删除', '删除此环境？', '取消',
    '保存', '名称', 'Kibana 地址', '用户名', '密码', '显示', '隐藏', '密码已加密，仅保存在此设备上。', '请输入名称和地址。', '环境',
    '重新加载页面', '桌面布局', '更多', '首页', '仪表板', 'Discover', '可视化', '开发工具', '告警和规则', '地图',
    'Stack 管理', '无法加载页面', '请检查网络或 VPN、地址以及证书是否有效。', '重试', '登录失败', '保存的用户名或密码被拒绝，请编辑环境进行修改。', '设置', '语言', '跟随系统', '应用锁',
    '打开应用时要求 Face ID、指纹或密码。', '解锁', '关于', '隐私政策', '上次使用', '颜色'],
  ja: ['環境を選択', '最初の環境を追加', 'Kibana の URL とログイン情報を一度保存すれば、StackLens が毎回自動でサインインします。', '環境を追加', '環境を編集', '接続', '編集', '削除', 'この環境を削除しますか？', 'キャンセル',
    '保存', '名前', 'Kibana URL', 'ユーザー名', 'パスワード', '表示', '非表示', 'パスワードは暗号化され、この端末にのみ保存されます。', '名前と URL を入力してください。', '環境',
    'ページを再読み込み', 'デスクトップ表示', 'その他', 'ホーム', 'ダッシュボード', 'Discover', 'ビジュアライズ', '開発ツール', 'アラートとルール', 'マップ',
    'スタック管理', 'ページを読み込めませんでした', 'インターネットや VPN、URL、証明書を確認してください。', '再試行', 'サインインできませんでした', '保存したユーザー名またはパスワードが拒否されました。環境を編集してください。', '設定', '言語', 'システム設定', 'アプリロック',
    'アプリを開くときに Face ID、指紋、パスコードを要求します。', 'ロック解除', 'アプリについて', 'プライバシーポリシー', '最終使用', '色'],
  ko: ['환경 선택', '첫 환경 추가', 'Kibana URL과 로그인 정보를 한 번만 저장하면 StackLens가 매번 자동으로 로그인합니다.', '환경 추가', '환경 편집', '연결', '편집', '삭제', '이 환경을 삭제할까요?', '취소',
    '저장', '이름', 'Kibana URL', '사용자 이름', '비밀번호', '표시', '숨기기', '비밀번호는 암호화되어 이 기기에만 저장됩니다.', '이름과 URL을 입력하세요.', '환경',
    '페이지 새로고침', '데스크톱 레이아웃', '더보기', '홈', '대시보드', 'Discover', '시각화', '개발 도구', '알림 및 규칙', '지도',
    '스택 관리', '페이지를 불러오지 못했습니다', '인터넷 또는 VPN, URL, 인증서를 확인하세요.', '다시 시도', '로그인 실패', '저장된 사용자 이름 또는 비밀번호가 거부되었습니다. 환경을 편집하세요.', '설정', '언어', '시스템 기본값', '앱 잠금',
    '앱을 열 때 Face ID, 지문 또는 암호를 요청합니다.', '잠금 해제', '정보', '개인정보 처리방침', '최근 사용', '색상'],
  es: ['Elige un entorno', 'Añade tu primer entorno', 'Guarda una vez tu URL de Kibana y tu acceso. StackLens iniciará sesión automáticamente cada vez.', 'Añadir entorno', 'Editar entorno', 'Conectar', 'Editar', 'Eliminar', '¿Eliminar este entorno?', 'Cancelar',
    'Guardar', 'Nombre', 'URL de Kibana', 'Usuario', 'Contraseña', 'Mostrar', 'Ocultar', 'Tu contraseña se cifra y solo se guarda en este dispositivo.', 'Escribe un nombre y una URL.', 'Entornos',
    'Recargar página', 'Vista de escritorio', 'Más', 'Inicio', 'Paneles', 'Discover', 'Visualizar', 'Herramientas de desarrollo', 'Alertas y reglas', 'Mapas',
    'Gestión del stack', 'No se pudo cargar la página', 'Revisa tu internet o VPN, la URL y que el certificado sea válido.', 'Reintentar', 'No se pudo iniciar sesión', 'Se rechazó el usuario o la contraseña guardados. Edita el entorno para corregirlo.', 'Ajustes', 'Idioma', 'Predeterminado del sistema', 'Bloqueo de la app',
    'Pide Face ID, huella o código al abrir la app.', 'Desbloquear', 'Acerca de', 'Política de privacidad', 'Último uso', 'Color'],
  pt: ['Escolha um ambiente', 'Adicione seu primeiro ambiente', 'Salve a URL do Kibana e o login uma vez. O StackLens entra automaticamente sempre.', 'Adicionar ambiente', 'Editar ambiente', 'Conectar', 'Editar', 'Remover', 'Remover este ambiente?', 'Cancelar',
    'Salvar', 'Nome', 'URL do Kibana', 'Usuário', 'Senha', 'Mostrar', 'Ocultar', 'Sua senha é criptografada e fica só neste aparelho.', 'Informe um nome e uma URL.', 'Ambientes',
    'Recarregar página', 'Layout de desktop', 'Mais', 'Início', 'Painéis', 'Discover', 'Visualizar', 'Ferramentas de dev', 'Alertas e regras', 'Mapas',
    'Gerenciamento do stack', 'Não foi possível carregar a página', 'Verifique a internet ou VPN, a URL e se o certificado é válido.', 'Tentar novamente', 'O login falhou', 'O usuário ou a senha salvos foram recusados. Edite o ambiente para corrigir.', 'Configurações', 'Idioma', 'Padrão do sistema', 'Bloqueio do app',
    'Pedir Face ID, digital ou senha ao abrir o app.', 'Desbloquear', 'Sobre', 'Política de privacidade', 'Último uso', 'Cor'],
  fr: ['Choisissez un environnement', 'Ajoutez votre premier environnement', 'Enregistrez une fois votre URL Kibana et vos identifiants. StackLens vous connecte automatiquement à chaque fois.', 'Ajouter un environnement', "Modifier l'environnement", 'Connecter', 'Modifier', 'Supprimer', 'Supprimer cet environnement ?', 'Annuler',
    'Enregistrer', 'Nom', 'URL Kibana', "Nom d'utilisateur", 'Mot de passe', 'Afficher', 'Masquer', 'Votre mot de passe est chiffré et reste sur cet appareil.', 'Saisissez un nom et une URL.', 'Environnements',
    'Recharger la page', 'Affichage bureau', 'Plus', 'Accueil', 'Tableaux de bord', 'Discover', 'Visualiser', 'Outils de dev', 'Alertes et règles', 'Cartes',
    'Gestion de la Stack', 'Impossible de charger la page', "Vérifiez internet ou le VPN, l'URL et la validité du certificat.", 'Réessayer', 'Connexion impossible', "L'identifiant ou le mot de passe enregistré a été refusé. Modifiez l'environnement.", 'Réglages', 'Langue', 'Langue du système', "Verrouillage de l'app",
    "Demander Face ID, l'empreinte ou le code à l'ouverture.", 'Déverrouiller', 'À propos', 'Politique de confidentialité', 'Dernière utilisation', 'Couleur'],
  de: ['Umgebung wählen', 'Erste Umgebung hinzufügen', 'Speichere deine Kibana-URL und Anmeldung einmal. StackLens meldet dich jedes Mal automatisch an.', 'Umgebung hinzufügen', 'Umgebung bearbeiten', 'Verbinden', 'Bearbeiten', 'Entfernen', 'Diese Umgebung entfernen?', 'Abbrechen',
    'Speichern', 'Name', 'Kibana-URL', 'Benutzername', 'Passwort', 'Anzeigen', 'Verbergen', 'Dein Passwort wird verschlüsselt und bleibt auf diesem Gerät.', 'Gib einen Namen und eine URL ein.', 'Umgebungen',
    'Seite neu laden', 'Desktop-Ansicht', 'Mehr', 'Start', 'Dashboards', 'Discover', 'Visualisieren', 'Dev Tools', 'Warnungen und Regeln', 'Karten',
    'Stack-Verwaltung', 'Seite konnte nicht geladen werden', 'Prüfe Internet oder VPN, die URL und ob das Zertifikat gültig ist.', 'Erneut versuchen', 'Anmeldung fehlgeschlagen', 'Gespeicherter Benutzername oder Passwort wurde abgelehnt. Bearbeite die Umgebung.', 'Einstellungen', 'Sprache', 'Systemstandard', 'App-Sperre',
    'Beim Öffnen Face ID, Fingerabdruck oder Code verlangen.', 'Entsperren', 'Über', 'Datenschutzerklärung', 'Zuletzt verwendet', 'Farbe'],
  it: ['Scegli un ambiente', 'Aggiungi il primo ambiente', "Salva una volta l'URL di Kibana e l'accesso. StackLens ti collega in automatico ogni volta.", 'Aggiungi ambiente', 'Modifica ambiente', 'Connetti', 'Modifica', 'Rimuovi', 'Rimuovere questo ambiente?', 'Annulla',
    'Salva', 'Nome', 'URL di Kibana', 'Nome utente', 'Password', 'Mostra', 'Nascondi', 'La password è cifrata e resta su questo dispositivo.', 'Inserisci un nome e un URL.', 'Ambienti',
    'Ricarica pagina', 'Layout desktop', 'Altro', 'Home', 'Dashboard', 'Discover', 'Visualizza', 'Strumenti dev', 'Avvisi e regole', 'Mappe',
    'Gestione Stack', 'Impossibile caricare la pagina', "Controlla internet o VPN, l'URL e la validità del certificato.", 'Riprova', 'Accesso non riuscito', "Nome utente o password salvati rifiutati. Modifica l'ambiente.", 'Impostazioni', 'Lingua', 'Predefinita di sistema', "Blocco dell'app",
    "Richiedi Face ID, impronta o codice all'apertura.", 'Sblocca', 'Info', 'Informativa sulla privacy', 'Ultimo uso', 'Colore'],
  ru: ['Выберите окружение', 'Добавьте первое окружение', 'Сохраните адрес Kibana и данные входа один раз — StackLens будет входить автоматически.', 'Добавить окружение', 'Изменить окружение', 'Подключить', 'Изменить', 'Удалить', 'Удалить это окружение?', 'Отмена',
    'Сохранить', 'Название', 'Адрес Kibana', 'Имя пользователя', 'Пароль', 'Показать', 'Скрыть', 'Пароль зашифрован и хранится только на этом устройстве.', 'Введите название и адрес.', 'Окружения',
    'Обновить страницу', 'Режим компьютера', 'Ещё', 'Главная', 'Дашборды', 'Discover', 'Визуализации', 'Инструменты разработчика', 'Оповещения и правила', 'Карты',
    'Управление стеком', 'Не удалось загрузить страницу', 'Проверьте интернет или VPN, адрес и сертификат.', 'Повторить', 'Не удалось войти', 'Сохранённые логин или пароль отклонены. Измените окружение.', 'Настройки', 'Язык', 'Как в системе', 'Блокировка приложения',
    'Запрашивать Face ID, отпечаток или код при открытии.', 'Разблокировать', 'О приложении', 'Политика конфиденциальности', 'Последнее использование', 'Цвет'],
  tr: ['Bir ortam seçin', 'İlk ortamınızı ekleyin', "Kibana URL'nizi ve girişinizi bir kez kaydedin. StackLens her seferinde otomatik giriş yapar.", 'Ortam ekle', 'Ortamı düzenle', 'Bağlan', 'Düzenle', 'Kaldır', 'Bu ortam kaldırılsın mı?', 'İptal',
    'Kaydet', 'Ad', 'Kibana URL', 'Kullanıcı adı', 'Şifre', 'Göster', 'Gizle', 'Şifreniz şifrelenir ve yalnızca bu cihazda kalır.', 'Bir ad ve URL girin.', 'Ortamlar',
    'Sayfayı yenile', 'Masaüstü görünümü', 'Daha fazla', 'Ana sayfa', 'Panolar', 'Discover', 'Görselleştir', 'Geliştirici araçları', 'Uyarılar ve kurallar', 'Haritalar',
    'Stack yönetimi', 'Sayfa yüklenemedi', "İnterneti veya VPN'i, URL'yi ve sertifikayı kontrol edin.", 'Tekrar dene', 'Giriş yapılamadı', 'Kayıtlı kullanıcı adı veya şifre reddedildi. Ortamı düzenleyin.', 'Ayarlar', 'Dil', 'Sistem varsayılanı', 'Uygulama kilidi',
    'Açılışta Face ID, parmak izi veya şifre iste.', 'Kilidi aç', 'Hakkında', 'Gizlilik politikası', 'Son kullanım', 'Renk'],
  id: ['Pilih lingkungan', 'Tambahkan lingkungan pertama', 'Simpan URL Kibana dan login sekali saja. StackLens akan masuk otomatis setiap kali.', 'Tambah lingkungan', 'Edit lingkungan', 'Hubungkan', 'Edit', 'Hapus', 'Hapus lingkungan ini?', 'Batal',
    'Simpan', 'Nama', 'URL Kibana', 'Nama pengguna', 'Kata sandi', 'Tampilkan', 'Sembunyikan', 'Kata sandi Anda dienkripsi dan hanya ada di perangkat ini.', 'Masukkan nama dan URL.', 'Lingkungan',
    'Muat ulang halaman', 'Tampilan desktop', 'Lainnya', 'Beranda', 'Dasbor', 'Discover', 'Visualisasi', 'Alat dev', 'Peringatan dan aturan', 'Peta',
    'Manajemen Stack', 'Halaman gagal dimuat', 'Periksa internet atau VPN, URL, dan sertifikat.', 'Coba lagi', 'Gagal masuk', 'Nama pengguna atau kata sandi yang disimpan ditolak. Edit lingkungan.', 'Pengaturan', 'Bahasa', 'Bawaan sistem', 'Kunci aplikasi',
    'Minta Face ID, sidik jari, atau kode saat membuka aplikasi.', 'Buka kunci', 'Tentang', 'Kebijakan privasi', 'Terakhir dipakai', 'Warna'],
  vi: ['Chọn môi trường', 'Thêm môi trường đầu tiên', 'Lưu URL Kibana và thông tin đăng nhập một lần. StackLens sẽ tự đăng nhập mỗi lần.', 'Thêm môi trường', 'Sửa môi trường', 'Kết nối', 'Sửa', 'Xóa', 'Xóa môi trường này?', 'Hủy',
    'Lưu', 'Tên', 'URL Kibana', 'Tên đăng nhập', 'Mật khẩu', 'Hiện', 'Ẩn', 'Mật khẩu được mã hóa và chỉ lưu trên thiết bị này.', 'Nhập tên và URL.', 'Môi trường',
    'Tải lại trang', 'Bố cục máy tính', 'Thêm', 'Trang chủ', 'Bảng điều khiển', 'Discover', 'Trực quan hóa', 'Công cụ dev', 'Cảnh báo và quy tắc', 'Bản đồ',
    'Quản lý Stack', 'Không tải được trang', 'Kiểm tra internet hoặc VPN, URL và chứng chỉ.', 'Thử lại', 'Đăng nhập thất bại', 'Tên đăng nhập hoặc mật khẩu đã lưu bị từ chối. Hãy sửa môi trường.', 'Cài đặt', 'Ngôn ngữ', 'Theo hệ thống', 'Khóa ứng dụng',
    'Yêu cầu Face ID, vân tay hoặc mã khi mở ứng dụng.', 'Mở khóa', 'Giới thiệu', 'Chính sách quyền riêng tư', 'Dùng lần cuối', 'Màu'],
  th: ['เลือกสภาพแวดล้อม', 'เพิ่มสภาพแวดล้อมแรก', 'บันทึก URL ของ Kibana และข้อมูลเข้าสู่ระบบครั้งเดียว StackLens จะลงชื่อเข้าใช้ให้อัตโนมัติทุกครั้ง', 'เพิ่มสภาพแวดล้อม', 'แก้ไขสภาพแวดล้อม', 'เชื่อมต่อ', 'แก้ไข', 'ลบ', 'ลบสภาพแวดล้อมนี้?', 'ยกเลิก',
    'บันทึก', 'ชื่อ', 'URL ของ Kibana', 'ชื่อผู้ใช้', 'รหัสผ่าน', 'แสดง', 'ซ่อน', 'รหัสผ่านถูกเข้ารหัสและเก็บไว้ในอุปกรณ์นี้เท่านั้น', 'กรอกชื่อและ URL', 'สภาพแวดล้อม',
    'โหลดหน้าใหม่', 'เลย์เอาต์เดสก์ท็อป', 'เพิ่มเติม', 'หน้าแรก', 'แดชบอร์ด', 'Discover', 'แสดงภาพ', 'เครื่องมือนักพัฒนา', 'การแจ้งเตือนและกฎ', 'แผนที่',
    'การจัดการ Stack', 'โหลดหน้าไม่ได้', 'ตรวจสอบอินเทอร์เน็ตหรือ VPN, URL และใบรับรอง', 'ลองอีกครั้ง', 'ลงชื่อเข้าใช้ไม่สำเร็จ', 'ชื่อผู้ใช้หรือรหัสผ่านที่บันทึกไว้ถูกปฏิเสธ โปรดแก้ไขสภาพแวดล้อม', 'การตั้งค่า', 'ภาษา', 'ตามระบบ', 'ล็อกแอป',
    'ขอ Face ID ลายนิ้วมือ หรือรหัสเมื่อเปิดแอป', 'ปลดล็อก', 'เกี่ยวกับ', 'นโยบายความเป็นส่วนตัว', 'ใช้ล่าสุด', 'สี'],
  pl: ['Wybierz środowisko', 'Dodaj pierwsze środowisko', 'Zapisz raz adres Kibana i dane logowania. StackLens zaloguje Cię automatycznie za każdym razem.', 'Dodaj środowisko', 'Edytuj środowisko', 'Połącz', 'Edytuj', 'Usuń', 'Usunąć to środowisko?', 'Anuluj',
    'Zapisz', 'Nazwa', 'Adres Kibana', 'Nazwa użytkownika', 'Hasło', 'Pokaż', 'Ukryj', 'Hasło jest szyfrowane i zostaje tylko na tym urządzeniu.', 'Podaj nazwę i adres.', 'Środowiska',
    'Odśwież stronę', 'Widok komputerowy', 'Więcej', 'Start', 'Pulpity', 'Discover', 'Wizualizacje', 'Narzędzia dev', 'Alerty i reguły', 'Mapy',
    'Zarządzanie Stack', 'Nie udało się wczytać strony', 'Sprawdź internet lub VPN, adres i certyfikat.', 'Spróbuj ponownie', 'Logowanie nieudane', 'Zapisany login lub hasło zostały odrzucone. Edytuj środowisko.', 'Ustawienia', 'Język', 'Domyślny systemu', 'Blokada aplikacji',
    'Wymagaj Face ID, odcisku palca lub kodu przy otwieraniu.', 'Odblokuj', 'O aplikacji', 'Polityka prywatności', 'Ostatnio używane', 'Kolor'],
  nl: ['Kies een omgeving', 'Voeg je eerste omgeving toe', 'Sla je Kibana-URL en login één keer op. StackLens logt je elke keer automatisch in.', 'Omgeving toevoegen', 'Omgeving bewerken', 'Verbinden', 'Bewerken', 'Verwijderen', 'Deze omgeving verwijderen?', 'Annuleren',
    'Opslaan', 'Naam', 'Kibana-URL', 'Gebruikersnaam', 'Wachtwoord', 'Tonen', 'Verbergen', 'Je wachtwoord is versleuteld en blijft op dit apparaat.', 'Vul een naam en URL in.', 'Omgevingen',
    'Pagina herladen', 'Desktopweergave', 'Meer', 'Start', 'Dashboards', 'Discover', 'Visualiseren', 'Dev Tools', 'Waarschuwingen en regels', 'Kaarten',
    'Stackbeheer', 'Pagina kon niet laden', 'Controleer internet of VPN, de URL en het certificaat.', 'Opnieuw proberen', 'Inloggen mislukt', 'Opgeslagen gebruikersnaam of wachtwoord geweigerd. Bewerk de omgeving.', 'Instellingen', 'Taal', 'Systeemstandaard', 'App-vergrendeling',
    'Vraag om Face ID, vingerafdruk of code bij openen.', 'Ontgrendelen', 'Over', 'Privacybeleid', 'Laatst gebruikt', 'Kleur'],
  uk: ['Виберіть середовище', 'Додайте перше середовище', 'Збережіть адресу Kibana і дані входу один раз — StackLens входитиме автоматично.', 'Додати середовище', 'Змінити середовище', 'Підключити', 'Змінити', 'Видалити', 'Видалити це середовище?', 'Скасувати',
    'Зберегти', 'Назва', 'Адреса Kibana', "Ім'я користувача", 'Пароль', 'Показати', 'Сховати', 'Пароль зашифровано, він зберігається лише на цьому пристрої.', 'Введіть назву та адресу.', 'Середовища',
    'Оновити сторінку', 'Режим комп’ютера', 'Ще', 'Головна', 'Дашборди', 'Discover', 'Візуалізації', 'Інструменти розробника', 'Сповіщення і правила', 'Карти',
    'Керування стеком', 'Не вдалося завантажити сторінку', 'Перевірте інтернет або VPN, адресу і сертифікат.', 'Повторити', 'Не вдалося увійти', 'Збережений логін або пароль відхилено. Змініть середовище.', 'Налаштування', 'Мова', 'Як у системі', 'Блокування застосунку',
    'Запитувати Face ID, відбиток або код під час відкриття.', 'Розблокувати', 'Про застосунок', 'Політика конфіденційності', 'Останнє використання', 'Колір'],
  ms: ['Pilih persekitaran', 'Tambah persekitaran pertama', 'Simpan URL Kibana dan log masuk sekali. StackLens akan log masuk secara automatik setiap kali.', 'Tambah persekitaran', 'Sunting persekitaran', 'Sambung', 'Sunting', 'Buang', 'Buang persekitaran ini?', 'Batal',
    'Simpan', 'Nama', 'URL Kibana', 'Nama pengguna', 'Kata laluan', 'Tunjuk', 'Sembunyi', 'Kata laluan anda disulitkan dan kekal pada peranti ini.', 'Masukkan nama dan URL.', 'Persekitaran',
    'Muat semula halaman', 'Paparan desktop', 'Lagi', 'Utama', 'Papan pemuka', 'Discover', 'Visualisasi', 'Alat pembangun', 'Amaran dan peraturan', 'Peta',
    'Pengurusan Stack', 'Halaman gagal dimuatkan', 'Semak internet atau VPN, URL dan sijil.', 'Cuba lagi', 'Log masuk gagal', 'Nama pengguna atau kata laluan yang disimpan ditolak. Sunting persekitaran.', 'Tetapan', 'Bahasa', 'Lalai sistem', 'Kunci aplikasi',
    'Minta Face ID, cap jari atau kod semasa membuka aplikasi.', 'Buka kunci', 'Perihal', 'Dasar privasi', 'Terakhir digunakan', 'Warna'],
};

export const LANGS = [
  ['en', 'English'], ['ur', 'اردو'], ['ar', 'العربية'], ['fa', 'فارسی'], ['hi', 'हिन्दी'], ['bn', 'বাংলা'],
  ['zh', '中文'], ['ja', '日本語'], ['ko', '한국어'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'],
  ['de', 'Deutsch'], ['it', 'Italiano'], ['ru', 'Русский'], ['uk', 'Українська'], ['tr', 'Türkçe'], ['pl', 'Polski'],
  ['nl', 'Nederlands'], ['id', 'Bahasa Indonesia'], ['ms', 'Bahasa Melayu'], ['vi', 'Tiếng Việt'], ['th', 'ไทย'],
];

export const RTL_LANGS = ['ar', 'fa', 'ur', 'he'];

export function pickLang(code) {
  const c = (code || 'en').toLowerCase().split(/[-_]/)[0];
  return T[c] ? c : 'en';
}

export function makeT(lang) {
  const list = T[lang] || T.en;
  const map = {};
  KEYS.forEach((k, i) => { map[k] = list[i] || T.en[i]; });
  return (k) => map[k] || k;
}

// Sanity check used in CI: every language has every key.
export function checkTranslations() {
  return Object.entries(T).filter(([, v]) => v.length !== KEYS.length).map(([k, v]) => `${k}:${v.length}/${KEYS.length}`);
}
