/**
 * iOS-streakwidget (1.5.5), gegenereerd door `@bacons/apple-targets` bij `expo prebuild` (EAS doet dat).
 * Alles in deze map is de WidgetKit-extensie; zie handboek/voortgang-profiel-streak.md, "Streak-widget iOS".
 *
 * - Bundle-id wordt `com.chronicles.historyapp.widget` (de app-id met `.widget` erachter).
 * - De App Group moet gelijk zijn aan `ios.entitlements` in app.json en `IOS_APP_GROUP` in
 *   `src/widget/ios-widget.ts`.
 * - De vossen komen rechtstreeks uit `assets/images/vos/widget/` (dezelfde plaatjes als Android);
 *   in Swift: `Image("fox_<fase>")`.
 *
 * @type {import('@bacons/apple-targets/app.plugin').Config}
 */
const vos = (bestand) => `../../assets/images/vos/widget/${bestand}`;

module.exports = {
  type: 'widget',
  name: 'widget',
  displayName: 'Histora',
  bundleIdentifier: '.widget',
  // iOS 17: `containerBackground` en een zachte tijdlijn. Lager mag, maar dan moet de Swift mee.
  deploymentTarget: '17.0',
  colors: {
    // Achtergrond voordat de widget geladen is (de opstartkleur van de app).
    $widgetBackground: '#4F5E8C',
    $accent: '#E4682B',
  },
  images: {
    fox_gevierd: vos('fase-1-gevierd.png'),
    fox_ochtend: vos('fase-2-ochtend.png'),
    fox_middag: vos('fase-3-middag.png'),
    fox_avond: vos('fase-4-avond.png'),
    fox_paniek: vos('fase-5-paniek.png'),
    fox_skelet: vos('fase-6-skelet.png'),
    fox_slaap: vos('fase-7-slaap.png'),
    fox_ijs: vos('fase-8-ijs.png'),
  },
  entitlements: {
    'com.apple.security.application-groups': ['group.com.chronicles.historyapp'],
  },
};
