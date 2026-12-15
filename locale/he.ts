/**
 * Every Hebrew UI text the tests rely on, in ONE place.
 * If gov.il renames a button or heading, fix it here and nothing else.
 * (Only UI labels live here: editorial content such as news titles or stat numbers is never asserted.)
 */
export const he = {
  header: {
    skipLink: 'דלג לתוכן האתר',
    logo: 'לדף הבית של Gov.il',
    servicesMenu: 'שירותים',
    infoMenu: 'מידע',
    offices: 'משרדים וגופי ממשל',
    branches: 'קבלת קהל',
    languageButton: 'בחירת שפה',
    phone: /מוקד מענה ממשלתי מרכזי/,
    login: 'כניסה לאזור האישי הממשלתי',
    english: 'English',
  },
  home: {
    searchBox: 'שדה חיפוש',
    updatesHeading: 'עדכונים חשובים',
    newsHeading: 'חדשות ממשרדי הממשלה',
    lifeEventsHeading: /אירועים בחיים/,
    lifeEventsToggle: /הצג (עוד|פחות)/,
    lifeEventsShowLess: 'הצג פחות',
    newsNext: 'הבא',
    newsPrev: 'הקודם',
    chatOpen: 'עוזר ה-AI הממשלתי',
    chatClose: /סגירת צ.אט/,
  },
  footer: {
    backToTop: 'חזרה לראש הדף',
  },
  search: {
    resultsSummary: /נמצאו .* בנושא/,
    knownTerm: 'דרכון', // our own input: a term that always has results
  },
  login: {
    landingHeading: 'אזור אישי ממשלתי',
    identifyButton: 'להזדהות וכניסה',
    identificationTitle: /הזדהות/,
  },
  identification: {
    heading: 'הזדהות וכניסה לשירות מבוקש',
    idField: /מספר זהות/,
    passwordField: 'סיסמה',
    submit: 'כניסה',
    forgotPassword: 'שכחתי סיסמה',
    register: 'להרשמה',
  },
  homeTitle: /gov|ממשלת|שירותים|ישראל/i,
};
