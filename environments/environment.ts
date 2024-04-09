export const environment = {
  production: true,
  defaultLocation: [61.05871, 28.18871],
  countryCode: 'FI',
  radarApiKey: 'prj_live_pk_9d0ccb56941b0edaab1da1076c238b7798b959a1',
  serviceApiUrl: 'https://kartta.lappeenranta.fi/efeedback/api/georeport/6aika',
  serviceApiJurisdictionId: 'citizenapp',
  serviceApiApiKey: 'agnXukGsFvC49nEHZEIEH0XRVcnIvPdd',
  weatherApiUrl: 'https://api.streetai.net/open-api/v1/weather/data',
  termsOfUseUrl: 'https://epalvelu.lappeenranta.fi/eFeedback/fi/TermsOfUse',
  privacyPolicyUrl: 'https://epalvelu.lappeenranta.fi/eFeedback/fi/PrivacyPolicy',
  feedbackCategoryLevels: ['group', 'description', 'service_code'] as const,
  locale: 'en',
};
