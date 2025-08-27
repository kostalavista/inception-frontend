import SuisseIntlBold from 'assets/fonts/SuisseIntl-Bold.woff2';
import SuisseIntlMedium from 'assets/fonts/SuisseIntl-Medium.woff2';
import SuisseIntlRegular from 'assets/fonts/SuisseIntl-Regular.woff2';
import SuisseIntlSemiBold from 'assets/fonts/SuisseIntl-SemiBold.woff2';

export const FONT_SUISSE_INTL = 'Suisse Intl';

export const FONTS = `
@font-face {
  font-family: ${FONT_SUISSE_INTL};
  font-style: normal;
  font-display: swap;
  font-weight: 400;
  src: local('SuisseIntl Regular'), local('SuisseIntl-Regular'), url(${SuisseIntlRegular}) format('woff2');
}
@font-face {
  font-family: ${FONT_SUISSE_INTL};
  font-style: normal;
  font-display: swap;
  font-weight: 500;
  src: local('SuisseIntl Medium'), local('SuisseIntl-Medium'), url(${SuisseIntlMedium}) format('woff2');
}
@font-face {
  font-family: ${FONT_SUISSE_INTL};
  font-style: normal;
  font-display: swap;
  font-weight: 600;
  src: local('SuisseIntl SemiBold'), local('SuisseIntl-SemiBold'), url(${SuisseIntlSemiBold}) format('woff2');
}
  @font-face {
  font-family: ${FONT_SUISSE_INTL};
  font-style: normal;
  font-display: swap;
  font-weight: 700;
  src: local('SuisseIntl Bold'), local('SuisseIntl-Bold'), url(${SuisseIntlBold}) format('woff2');
}
`;
