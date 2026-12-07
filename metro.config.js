// eslint-disable-next-line @typescript-eslint/no-var-requires
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const { transformer, resolver } = config;

config.transformer = {
  ...transformer,
  babelTransformerPath: require.resolve('react-native-svg-transformer'),
};
config.resolver = {
  ...resolver,
  assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
  sourceExts: [...resolver.sourceExts, 'svg'],
};

// Web-voorbeeld (2026-12-07): de native AdMob-SDK laat de webbundel falen ("Importing native-only module").
// `lib/advertenties.ts` roept hem op web toch nooit aan (Platform-controle), dus hier een lege module.
// Raakt Android en iOS niet.
const standaardResolve = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === 'web' && moduleName === 'react-native-google-mobile-ads') return { type: 'empty' };
  return (standaardResolve ?? context.resolveRequest)(context, moduleName, platform);
};

module.exports = config;
