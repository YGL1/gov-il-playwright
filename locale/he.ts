/** Every Hebrew UI text the tests rely on. If gov.il renames something, fix it here. */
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
  },
  footer: {
    backToTop: 'חזרה לראש הדף',
  },
  search: {
    resultsSummary: /נמצאו .* בנושא/,
    knownTerm: 'דרכון', // our own search input
    nonsenseTerm: 'zzzxqwy123nonexistent',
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
    idTooShort: /המספר קצר מדי/,
    idInvalid: /מספר הזהות לא תקין/,
  },
  homeTitle: /gov|ממשלת|שירותים|ישראל/i,
};
