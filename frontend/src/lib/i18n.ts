import type { Locale } from './types';

const dict = {
  az: {
    nav_about: 'Haqqımızda', nav_brands: 'Brendlər', nav_team: 'Komanda', nav_events: 'Tədbirlər',
    nav_certificates: 'Sertifikatlar', nav_contact: 'Əlaqə', catalog_btn: 'Kataloq (PDF)', home: 'Ana səhifə',
    hero_eyebrow: '{year} ildən stomatologiya bazarında', hero_cta: 'Şirkət kataloqunu yüklə', hero_cta2: 'Bizimlə əlaqə',
    chip1: 'Beynəlxalq tərəfdaşlıqlar', chip2: 'Geniş məhsul portfeli', chip3: 'Peşəkar xidmət',
    stats_label: 'Rəqəmlərlə StomFarm',
    about_eyebrow: 'Haqqımızda', about_title: 'Dentalshop-dan StomFarm-a: {years} illik təcrübə',
    values_title: 'Korporativ gücümüz',
    timeline_eyebrow: 'İnkişaf yolumuz', timeline_title: 'Addım-addım böyüyən, dəyərlərimizlə güclənən bir yol',
    brands_eyebrow: 'Rəsmi nümayəndəliklər', brands_title: 'Rəsmi nümayəndəsi olduğumuz brendlər',
    brands_text: 'Dünyanın aparıcı brendləri ilə güclü və davamlı tərəfdaşlıqlar. Hər brendin nümayəndəlik sənədi brend səhifəsində açıqdır.',
    brands_all: 'Bütün brendlər və sənədlər',
    former_title: 'Əvvəl əməkdaşlıq etdiyimiz brendlər', former_text: 'Keçmiş nümayəndəliklər — tarixçə üçün, solğun göstərilir.',
    local_title: 'Daxili tərəfdaşlarımız', local_text: 'Azərbaycanda birgə işlədiyimiz şirkətlər — referans üçün.',
    services_eyebrow: 'Fəaliyyət istiqamətlərimiz', services_title: 'Məhsul və xidmət istiqamətlərimiz',
    services_text: 'Stomatologiya sahəsi üçün geniş məhsul portfeli və peşəkar xidmət həlləri.',
    team_eyebrow: 'Komandamız', team_title: 'Şirkəti tanıyan simalar',
    team_text: 'Peşəkar yanaşma, güclü koordinasiya və ortaq inkişaf prinsipi ilə fəaliyyət göstərən komandamız.',
    team_all: 'Bütün komanda və struktur',
    events_eyebrow: 'Konfrans və sərgilər', events_title: 'İştirak etdiyimiz tədbirlər', events_all: 'Bütün tədbirlər',
    certs_eyebrow: 'Sertifikatlar', certs_title: 'Səhiyyədə qeydiyyatdan keçmiş sertifikatlarımız',
    certs_text: 'Səhiyyə Nazirliyində qeydiyyat şəhadətnamələri və digər rəsmi sənədlər. Hər birini açıb tam ölçüdə baxmaq olur.',
    certs_all: 'Bütün sertifikatlar',
    network_eyebrow: 'Distribusiya və satış şəbəkəmiz', network_title: 'Güclü şəbəkə, etibarlı təchizat',
    catalog_eyebrow: 'Şirkət kataloqu', catalog_title: 'StomFarm kataloqunu yükləyin',
    catalog_text: 'Şirkət haqqında, brendlər, komanda və distribusiya şəbəkəsi — bir PDF-də.',
    contact_eyebrow: 'Bizimlə əlaqə', contact_title: 'Ofisimizə gəlin və ya yazın',
    phone: 'Telefon', address: 'Faktiki ünvan', email: 'E-poçt', hours: 'İş saatları', socials: 'Sosial şəbəkələrimiz',
    open_map: 'Google Maps-də aç',
    form_title: 'Sorğu göndərin', form_name: 'Ad, soyad', form_company: 'Şirkət / klinika', form_contact: 'Telefon və ya e-poçt',
    form_message: 'Mesaj', form_send: 'Göndər', form_sending: 'Göndərilir…', form_ok: 'Təşəkkürlər! Mesajınız çatdı, tezliklə əlaqə saxlayacağıq.',
    form_err: 'Göndərmək alınmadı. Zəhmət olmasa telefonla əlaqə saxlayın.',
    footer_company: 'Şirkət', footer_partnership: 'Tərəfdaşlıq', footer_rights: 'Bütün hüquqlar qorunur.',
    team_page_title: 'Komandamız və iş strukturumuz',
    team_page_text: 'Peşəkar yanaşma, güclü koordinasiya və ortaq inkişaf prinsipi ilə fəaliyyət göstərən komandamız. Kimin hansı sahəyə cavabdeh olduğunu sxemdə görə bilərsiniz.',
    team_structure: 'Təşkilati struktur', team_reports_to: '{name} — tabeliyində', team_everyone: 'Bütün əməkdaşlar',
    filter_all: 'Hamısı', filter_lead: 'Rəhbərlik', filter_staff: 'Komanda',
    brands_page_title: 'Nümayəndəliklər və tərəfdaşlar',
    brands_page_text: 'StomFarm Azərbaycanda aşağıdakı brendlərin rəsmi nümayəndəsidir. Brendi seçin — nümayəndəlik sənədini və məlumatı görəcəksiniz.',
    brands_current: 'Hazırda rəsmi nümayəndəsi olduğumuz brendlər', brand_official: 'Rəsmi nümayəndəlik',
    brand_since: '{year} ildən', brand_country: 'Ölkə', brand_site: 'Sayt', brand_docs: 'Nümayəndəlik sənədləri',
    brand_no_docs: 'Sənəd hələ əlavə olunmayıb.', open_doc: 'Sənədi aç',
    former_page_title: 'Əvvəl nümayəndəsi olduğumuz brendlər',
    former_page_text: 'Vaxtilə əməkdaşlıq etdiyimiz şirkətlər. Hazırkı nümayəndəliklərlə qarışmasın deyə solğun göstərilir.',
    local_page_text: 'Yerli bazarda birgə işlədiyimiz şirkətlər. Xarici tərəfdaşlar bizim haqqımızda onlardan da soruşa bilərlər.',
    certs_page_text: 'Hər sertifikatı açıb tam ölçüdə baxmaq və yükləmək olur.', view_download: 'Bax / yüklə',
    events_page_title: 'Konfrans və sərgilər',
    events_page_text: 'StomFarm-ın illər ərzində iştirak etdiyi beynəlxalq və yerli stomatoloji tədbirlər, şəkillərlə.',
    latest_event: 'Son tədbir', all_events: 'Bütün tədbirlər', type_exhibition: 'Sərgi', type_conference: 'Konfrans',
    type_seminar: 'Seminar', type_other: 'Tədbir', gallery: 'Şəkillər', back_events: 'Bütün tədbirlərə qayıt',
    empty_events: 'Tədbirlər tezliklə əlavə olunacaq.', empty_certs: 'Sertifikatlar tezliklə əlavə olunacaq.',
    empty_partners: 'Tərəfdaşlar tezliklə əlavə olunacaq.', close: 'Bağla', prev: 'Əvvəlki', next: 'Növbəti',
    eb_history: 'Tarixçə', eb_local: 'Azərbaycanda',
    lang: 'Dil', menu: 'Menyu', not_found: 'Səhifə tapılmadı', back_home: 'Ana səhifəyə qayıt',
    meta_description: 'StomFarm MMC — 2012-ci ildən Azərbaycanda stomatoloji məhsulların rəsmi distribyutoru. Brendlər, komanda, sertifikatlar və əlaqə.',
  },
  en: {
    nav_about: 'About', nav_brands: 'Brands', nav_team: 'Team', nav_events: 'Events',
    nav_certificates: 'Certificates', nav_contact: 'Contact', catalog_btn: 'Catalogue (PDF)', home: 'Home',
    hero_eyebrow: 'In the dental market since {year}', hero_cta: 'Download company catalogue', hero_cta2: 'Contact us',
    chip1: 'International partnerships', chip2: 'Wide product portfolio', chip3: 'Professional service',
    stats_label: 'StomFarm in numbers',
    about_eyebrow: 'About us', about_title: 'From Dentalshop to StomFarm: {years} years of experience',
    values_title: 'Our corporate strength',
    timeline_eyebrow: 'Our development path', timeline_title: 'A path that grows step by step, strengthened by our values',
    brands_eyebrow: 'Official representation', brands_title: 'Brands we officially represent',
    brands_text: "Strong and lasting partnerships with the world's leading brands. Each brand's representation document is open on the brands page.",
    brands_all: 'All brands and documents',
    former_title: 'Brands we worked with before', former_text: 'Past representations — shown faded, for history.',
    local_title: 'Our local partners', local_text: 'Companies we work with in Azerbaijan — for reference.',
    services_eyebrow: 'What we do', services_title: 'Our products and service areas',
    services_text: 'A wide product portfolio and professional services for dentistry.',
    team_eyebrow: 'Our team', team_title: 'The people behind the company',
    team_text: 'A team that works with a professional approach, strong coordination and shared growth.',
    team_all: 'Whole team and structure',
    events_eyebrow: 'Conferences and exhibitions', events_title: 'Events we took part in', events_all: 'All events',
    certs_eyebrow: 'Certificates', certs_title: 'Our certificates registered with health authorities',
    certs_text: 'Ministry of Health registration certificates and other official documents. Each one opens at full size.',
    certs_all: 'All certificates',
    network_eyebrow: 'Distribution and sales network', network_title: 'Strong network, reliable supply',
    catalog_eyebrow: 'Company catalogue', catalog_title: 'Download the StomFarm catalogue',
    catalog_text: 'The company, its brands, team and distribution network — in one PDF.',
    contact_eyebrow: 'Contact us', contact_title: 'Visit our office or write to us',
    phone: 'Phone', address: 'Address', email: 'Email', hours: 'Working hours', socials: 'Follow us',
    open_map: 'Open in Google Maps',
    form_title: 'Send an enquiry', form_name: 'Full name', form_company: 'Company / clinic', form_contact: 'Phone or email',
    form_message: 'Message', form_send: 'Send', form_sending: 'Sending…', form_ok: 'Thank you! We received your message and will get back to you soon.',
    form_err: 'Could not send. Please call us instead.',
    footer_company: 'Company', footer_partnership: 'Partnership', footer_rights: 'All rights reserved.',
    team_page_title: 'Our team and structure',
    team_page_text: 'A team that works with a professional approach, strong coordination and shared growth. The chart shows who is responsible for what.',
    team_structure: 'Organisation chart', team_reports_to: 'Reporting to {name}', team_everyone: 'Everyone',
    filter_all: 'All', filter_lead: 'Management', filter_staff: 'Team',
    brands_page_title: 'Representation and partners',
    brands_page_text: 'StomFarm is the official representative of these brands in Azerbaijan. Choose a brand to see its representation document.',
    brands_current: 'Brands we officially represent today', brand_official: 'Official representative',
    brand_since: 'since {year}', brand_country: 'Country', brand_site: 'Website', brand_docs: 'Representation documents',
    brand_no_docs: 'No document added yet.', open_doc: 'Open document',
    former_page_title: 'Brands we represented before',
    former_page_text: 'Companies we worked with in the past, shown faded so they are not mistaken for current representations.',
    local_page_text: 'Companies we work with on the local market. International partners can ask them about us too.',
    certs_page_text: 'Each certificate opens at full size and can be downloaded.', view_download: 'View / download',
    events_page_title: 'Conferences and exhibitions',
    events_page_text: 'International and local dental events StomFarm has taken part in over the years, with photos.',
    latest_event: 'Latest event', all_events: 'All events', type_exhibition: 'Exhibition', type_conference: 'Conference',
    type_seminar: 'Seminar', type_other: 'Event', gallery: 'Photos', back_events: 'Back to all events',
    empty_events: 'Events will be added soon.', empty_certs: 'Certificates will be added soon.',
    empty_partners: 'Partners will be added soon.', close: 'Close', prev: 'Previous', next: 'Next',
    eb_history: 'History', eb_local: 'In Azerbaijan',
    lang: 'Language', menu: 'Menu', not_found: 'Page not found', back_home: 'Back to home',
    meta_description: 'StomFarm LLC — official distributor of dental products in Azerbaijan since 2012. Brands, team, certificates and contacts.',
  },
  ru: {
    nav_about: 'О нас', nav_brands: 'Бренды', nav_team: 'Команда', nav_events: 'События',
    nav_certificates: 'Сертификаты', nav_contact: 'Контакты', catalog_btn: 'Каталог (PDF)', home: 'Главная',
    hero_eyebrow: 'На стоматологическом рынке с {year} года', hero_cta: 'Скачать каталог компании', hero_cta2: 'Связаться с нами',
    chip1: 'Международные партнерства', chip2: 'Широкий ассортимент', chip3: 'Профессиональный сервис',
    stats_label: 'StomFarm в цифрах',
    about_eyebrow: 'О нас', about_title: 'От Dentalshop к StomFarm: {years} лет опыта',
    values_title: 'Наша корпоративная сила',
    timeline_eyebrow: 'Наш путь развития', timeline_title: 'Шаг за шагом к большему, сильнее с нашими ценностями',
    brands_eyebrow: 'Официальные представительства', brands_title: 'Бренды, которые мы официально представляем',
    brands_text: 'Прочные партнерства с ведущими мировыми брендами. Документ о представительстве каждого бренда открыт на странице брендов.',
    brands_all: 'Все бренды и документы',
    former_title: 'Бренды, с которыми мы работали ранее', former_text: 'Прошлые представительства — для истории, показаны бледно.',
    local_title: 'Наши местные партнеры', local_text: 'Компании, с которыми мы работаем в Азербайджане, — для рекомендаций.',
    services_eyebrow: 'Направления деятельности', services_title: 'Наши продукты и услуги',
    services_text: 'Широкий ассортимент продукции и профессиональные услуги для стоматологической сферы.',
    team_eyebrow: 'Наша команда', team_title: 'Лица компании',
    team_text: 'Команда, работающая на принципах профессионализма, четкой координации и общего развития.',
    team_all: 'Вся команда и структура',
    events_eyebrow: 'Конференции и выставки', events_title: 'Мероприятия, в которых мы участвовали', events_all: 'Все события',
    certs_eyebrow: 'Сертификаты', certs_title: 'Наши сертификаты, зарегистрированные в здравоохранении',
    certs_text: 'Регистрационные удостоверения Министерства здравоохранения и другие официальные документы.',
    certs_all: 'Все сертификаты',
    network_eyebrow: 'Дистрибуция и сеть продаж', network_title: 'Сильная сеть, надежные поставки',
    catalog_eyebrow: 'Каталог компании', catalog_title: 'Скачайте каталог StomFarm',
    catalog_text: 'О компании, брендах, команде и сети дистрибуции — в одном PDF.',
    contact_eyebrow: 'Контакты', contact_title: 'Приходите в офис или напишите нам',
    phone: 'Телефон', address: 'Адрес', email: 'Эл. почта', hours: 'Часы работы', socials: 'Мы в соцсетях',
    open_map: 'Открыть в Google Maps',
    form_title: 'Отправить запрос', form_name: 'Имя, фамилия', form_company: 'Компания / клиника', form_contact: 'Телефон или эл. почта',
    form_message: 'Сообщение', form_send: 'Отправить', form_sending: 'Отправка…', form_ok: 'Спасибо! Сообщение получено, мы скоро свяжемся с вами.',
    form_err: 'Не удалось отправить. Пожалуйста, позвоните нам.',
    footer_company: 'Компания', footer_partnership: 'Партнерство', footer_rights: 'Все права защищены.',
    team_page_title: 'Наша команда и структура',
    team_page_text: 'Команда, работающая на принципах профессионализма и общего развития. На схеме видно, кто за что отвечает.',
    team_structure: 'Организационная структура', team_reports_to: 'В подчинении: {name}', team_everyone: 'Все сотрудники',
    filter_all: 'Все', filter_lead: 'Руководство', filter_staff: 'Команда',
    brands_page_title: 'Представительства и партнеры',
    brands_page_text: 'StomFarm — официальный представитель этих брендов в Азербайджане. Выберите бренд, чтобы увидеть документ.',
    brands_current: 'Бренды, которые мы представляем сегодня', brand_official: 'Официальное представительство',
    brand_since: 'с {year} года', brand_country: 'Страна', brand_site: 'Сайт', brand_docs: 'Документы о представительстве',
    brand_no_docs: 'Документ еще не добавлен.', open_doc: 'Открыть документ',
    former_page_title: 'Бренды, которые мы представляли ранее',
    former_page_text: 'Компании, с которыми мы работали в прошлом. Показаны бледно, чтобы не путать с текущими.',
    local_page_text: 'Компании, с которыми мы работаем на местном рынке. Иностранные партнеры могут спросить о нас и у них.',
    certs_page_text: 'Каждый сертификат можно открыть в полном размере и скачать.', view_download: 'Открыть / скачать',
    events_page_title: 'Конференции и выставки',
    events_page_text: 'Международные и местные стоматологические мероприятия, в которых участвовал StomFarm, с фотографиями.',
    latest_event: 'Последнее событие', all_events: 'Все события', type_exhibition: 'Выставка', type_conference: 'Конференция',
    type_seminar: 'Семинар', type_other: 'Событие', gallery: 'Фотографии', back_events: 'Ко всем событиям',
    empty_events: 'События скоро будут добавлены.', empty_certs: 'Сертификаты скоро будут добавлены.',
    empty_partners: 'Партнеры скоро будут добавлены.', close: 'Закрыть', prev: 'Назад', next: 'Вперед',
    eb_history: 'История', eb_local: 'В Азербайджане',
    lang: 'Язык', menu: 'Меню', not_found: 'Страница не найдена', back_home: 'На главную',
    meta_description: 'StomFarm — официальный дистрибьютор стоматологической продукции в Азербайджане с 2012 года. Бренды, команда, сертификаты и контакты.',
  },
} as const;

export type DictKey = keyof (typeof dict)['az'];

export function t(locale: Locale, key: DictKey, vars: Record<string, string | number> = {}): string {
  let s: string = dict[locale]?.[key] ?? dict.az[key];
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

export const LOCALE_NAMES: Record<Locale, string> = { az: 'Azərbaycan', en: 'English', ru: 'Русский' };
export const HTML_LANG: Record<Locale, string> = { az: 'az', en: 'en', ru: 'ru' };

export function formatDate(iso: string | null, locale: Locale): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  const tag = locale === 'az' ? 'az-Latn-AZ' : locale === 'ru' ? 'ru-RU' : 'en-GB';
  try {
    return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  } catch {
    return iso;
  }
}

export function eventDates(start: string | null, end: string | null, locale: Locale): string {
  if (!start) return '';
  if (!end || end === start) return formatDate(start, locale);
  return `${formatDate(start, locale)} – ${formatDate(end, locale)}`;
}

/** "2012" → "2012-ci" in Azerbaijani (ordinal suffix follows vowel harmony); other languages unchanged. */
export function yearLabel(year: string | number, locale: Locale): string {
  const y = String(year).trim();
  if (locale !== 'az' || !/^\d+$/.test(y)) return y;
  const n = parseInt(y, 10);
  const byDigit: Record<number, string> = { 1: 'ci', 2: 'ci', 3: 'cü', 4: 'cü', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cu' };
  const byTens: Record<number, string> = { 1: 'cu', 2: 'ci', 3: 'cu', 4: 'cı', 5: 'ci', 6: 'cı', 7: 'ci', 8: 'ci', 9: 'cı' };
  let suffix: string;
  if (n % 10) suffix = byDigit[n % 10];
  else if (n % 100) suffix = byTens[(n % 100) / 10];
  else if (n % 1000) suffix = 'cü';
  else suffix = 'ci';
  return `${y}-${suffix}`;
}

export function typeLabels(l: Locale): Record<string, string> {
  return {
    exhibition: t(l, 'type_exhibition'),
    conference: t(l, 'type_conference'),
    seminar: t(l, 'type_seminar'),
    other: t(l, 'type_other'),
  };
}
