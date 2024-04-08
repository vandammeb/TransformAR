export const environment = {
  production: false,
  defaultLocation: [61.05871, 28.18871],
  countryCode: 'FI',
  radarApiKey: 'prj_test_pk_0dcb22f5f028f7d378e12b779fec68868e86b7e3',
  serviceApiUrl: 'https://kartta.lappeenranta.fi/eFeedback/api/georeport/6aika',
  serviceApiJurisdictionId: 'citizenapp',
  serviceApiApiKey: 'agnXukGsFvC49nEHZEIEH0XRVcnIvPdd',
  weatherApiUrl: 'https://api.streetai.net/open-api/v1/weather/data',
  termsOfUseUrl: 'https://epalvelu.lappeenranta.fi/eFeedback/fi/TermsOfUse',
  privacyPolicyUrl: 'https://epalvelu.lappeenranta.fi/eFeedback/fi/PrivacyPolicy',
  feedbackCategoryLevels: ['group', 'description', 'service_code'] as const,
  locale: 'en',
};
