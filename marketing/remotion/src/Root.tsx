import { Composition, Still } from 'remotion';
import { StoryAankondiging, StoryAndroid, StoryIphone } from './watals/StoriesLive';
import { CoverApp, CoverLegends, CoverVolgende, CoverVoorbeeld } from './watals/HighlightCovers';
import { SCHEPEN_DUUR, SchepenProef } from './toon/SchepenProef';
import { ToonBanner } from './toon/Banner';
import { LEGE_PLAN, ToonMachine, ToonOmslag } from './toon/machine/Machine';
import { SCHEPEN_V2_DUUR, SchepenV2 } from './toon/SchepenV2';
import { PHOXY_DUUR, PhoxyStijl } from './toon/PhoxyStijl';
import { PhoxyVergelijk } from './toon/PhoxyVergelijk';
import { LOOPGRAAF_B_DUUR, LoopgraafB } from './toon/inkt/LoopgraafB';
import { Loopgraaf, LOOPGRAAF_DUUR } from './toon/Loopgraaf';
import { Postduif, POSTDUIF_DUUR } from './toon/Postduif';
import { SCHEPEN_VOL_DUUR, SchepenOmslag, SchepenVol } from './toon/SchepenVol';
import { Cover } from './sjabloon/Cover';
import { ThirtySeconds } from './sjabloon/ThirtySeconds';
import { FPS, H, W } from './sjabloon/theme';
import { VIDEOS } from './videos';
import { CAESAR_DUUR, WatAlsCaesar } from './watals/WatAlsCaesar';
import { NAPOLEON_DUUR, WatAlsNapoleon } from './watals/WatAlsNapoleon';
import { KHALID_DUUR, WatAlsKhalid } from './watals/WatAlsKhalid';
import { MEHMED_DUUR, WatAlsMehmed } from './watals/WatAlsMehmed';
import { SALADIN_KORT_DUUR, WatAlsSaladin } from './watals/WatAlsSaladin';
import { OmslagAttilaA, OmslagAttilaB, OmslagAttilaC, OmslagDianaA, OmslagDianaB, OmslagDianaC, OmslagCastroA, OmslagCastroB, OmslagCastroC, OmslagBaldwin, OmslagAtaturk, OmslagLeonidas, OmslagBaibars, OmslagBarsbek, OmslagWillem, OmslagStalin, OmslagCaesar, OmslagKhalid, OmslagMehmed, OmslagNapoleon, OmslagSaladin } from './watals/Omslagen';
import { BAIBARS_SHORT_DUUR, WatAlsBaibars } from './watals/WatAlsBaibars';
import { BARSBEK_DUUR, WatAlsBarsbek } from './watals/WatAlsBarsbek';
import { WILLEM_DUUR, WatAlsWillem } from './watals/WatAlsWillem';
import { LEONIDAS_SHORT_DUUR, WatAlsLeonidas } from './watals/WatAlsLeonidas';
import { ATATURK_SHORT_DUUR, WatAlsAtaturk } from './watals/WatAlsAtaturk';
import { ATATURK_REMAKE_DUUR, OmslagAtaturkRemake, WatAlsAtaturkRemake } from './watals/WatAlsAtaturkRemake';
import { BALDWIN_DUUR, WatAlsBaldwin } from './watals/WatAlsBaldwin';
import { STALIN_DUUR, WatAlsStalin } from './watals/WatAlsStalin';
import { CASTRO_DUUR, WatAlsCastro } from './watals/WatAlsCastro';
import { DIANA_DUUR, WatAlsDiana } from './watals/WatAlsDiana';
import { GENGHIS_DUUR, genghisDuur, WatAlsGenghis } from './watals/WatAlsGenghis';
import { VARIANT_B } from './watals/Variant';
import { OmslagGenghisA, OmslagGenghisB, OmslagHenryA, OmslagHenryB, OmslagHenryS } from './watals/Omslagen';
import { HENRY_DUUR, HENRY_STEM_DUUR, WatAlsHenry, WatAlsHenryStem } from './watals/WatAlsHenry';
import { ATTILA_DUUR, attilaStemDuur, WatAlsAttila } from './watals/WatAlsAttila';
import { NAPOLEON_LANG_DUUR, NapoleonLang } from './lang/NapoleonLang';
import { NapoleonThumb } from './lang/Thumbnail';
import { SALADIN_LANG_DUUR, SaladinLang } from './lang/SaladinLang';
import { SaladinThumb } from './lang/SaladinThumb';
import { CAESAR_LANG_DUUR, CaesarLang } from './lang/CaesarLang';
import { LEONIDAS_LANG_DUUR, LeonidasLang } from './lang/LeonidasLang';
import { BAIBARS_LANG_DUUR, BaibarsLang } from './lang/BaibarsLang';
import { WILLEM_LANG_DUUR, WillemLang } from './lang/WillemLang';
import { STALIN_LANG_DUUR, StalinLang } from './lang/StalinLang';
import { BALDWIN_LANG_DUUR, BaldwinLang } from './lang/BaldwinLang';
import { BaldwinThumbPro } from './lang/BaldwinThumb';
import { StalinThumbPro } from './lang/StalinThumbPro';
import { ATATURK_LANG_DUUR, AtaturkLang } from './lang/AtaturkLang';
import { BaldwinThumb, BaldwinThumbB, AtaturkThumb, StalinStory, StalinThumb, WillemThumb, BaibarsThumb, CaesarThumb, LeonidasThumb, LeonidasThumbB, LeonidasThumbC, NapoleonThumbBreed, SaladinThumbBreed } from './lang/CaesarThumb';
import { BaibarsOmslag, BaibarsReel, CaesarOmslag, CaesarOmslagSmal, CaesarReel, KhalidOmslag, KhalidReel, LeonidasOmslag, LeonidasReel, NapoleonReel, SaladinReel, NapoleonOmslag, NapoleonOmslagSmal, SaladinOmslag, SaladinOmslagSmal } from './lang/CaesarOmslag';
import { CAESAR_TRAILER_DUUR, WatAlsCaesarTrailer } from './watals/WatAlsCaesarTrailer';
import { CAESAR_SHORT_DUUR, WatAlsCaesarShort } from './watals/WatAlsCaesarShort';
import { NapoleonThumbStaand } from './lang/ThumbnailStaand';
import { KanaalBanner } from './lang/Banner';
import { QaBaard, QaPaard } from './watals/KwaliteitProef';
import { BALDWIN_STEM_A_DUUR, BALDWIN_STEM_B_DUUR, WatAlsBaldwinStem } from './watals/WatAlsBaldwinStem';
import { ATATURK_STEM_A_DUUR, ATATURK_STEM_B_DUUR, WatAlsAtaturkStem } from './watals/WatAlsAtaturkStem';
import { CHURCHILL_STEM_A_DUUR, CHURCHILL_STEM_B_DUUR, CHURCHILL_STEM_C_DUUR, CHURCHILL_STEM_D_DUUR, WatAlsChurchillStem } from './watals/WatAlsChurchillStem';
import { CHURCHILL_MUZIEK_DUUR, WatAlsChurchillMuziek } from './watals/WatAlsChurchillMuziek';
import { LINCOLN_MUZIEK_DUUR, WatAlsLincolnMuziek } from './watals/WatAlsLincolnMuziek';
import { ALEX_CONTACT_DUUR, ALEX_STRIP_DUUR, AlexanderContact, AlexanderStrip, OmslagAlexander, WatAlsAlexander, alexDuur } from './watals/WatAlsAlexander';
import { OmslagChurchillStemA, OmslagChurchillStemB, OmslagChurchillStemC, OmslagChurchillStemD } from './watals/OmslagenStem';
import { LINCOLN_STEM_A_DUUR, LINCOLN_STEM_B_DUUR, LINCOLN_STEM_C_DUUR, LINCOLN_STEM_D_DUUR, LINCOLN_STEM_C85_DUUR, WatAlsLincolnStem } from './watals/WatAlsLincolnStem';
import { OmslagLincolnStemA, OmslagLincolnStemB, OmslagLincolnStemC, OmslagLincolnStemD } from './watals/OmslagenStem';
import { OmslagAtaturkStemA, OmslagAtaturkStemB, OmslagBaldwinStemA, OmslagBaldwinStemB, OmslagBaldwinStemB2 } from './watals/OmslagenStem';

export const Root = () => (
  <>
    {VIDEOS.map(({ config, timing }) => (
      <Composition
        key={config.id}
        id={config.id}
        component={ThirtySeconds}
        durationInFrames={Math.ceil(timing.total * FPS)}
        fps={FPS}
        width={W}
        height={H}
        defaultProps={{ config, timing }}
      />
    ))}
    {VIDEOS.map(({ config }) => (
      <Still key={`${config.id}-cover`} id={`${config.id}-cover`} component={Cover} width={W} height={H} defaultProps={{ config }} />
    ))}
    <Composition id="watals-caesar" component={WatAlsCaesar} durationInFrames={CAESAR_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-napoleon" component={WatAlsNapoleon} durationInFrames={NAPOLEON_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-napoleon-stil" component={WatAlsNapoleon} durationInFrames={NAPOLEON_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Composition id="watals-khalid" component={WatAlsKhalid} durationInFrames={KHALID_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-khalid-stil" component={WatAlsKhalid} durationInFrames={KHALID_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Composition id="watals-saladin" component={WatAlsSaladin} durationInFrames={SALADIN_KORT_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-saladin-amour" component={WatAlsSaladin} durationInFrames={SALADIN_KORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ amour: true }} />
    <Composition id="watals-saladin-muziek"component={WatAlsSaladin} durationInFrames={SALADIN_KORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true }} />
    <Composition id="toon-omslag" component={ToonOmslag as any} durationInFrames={30} fps={FPS} width={W} height={H} defaultProps={{ spec: LEGE_PLAN.shots[0].spec, n: 30, regel1: 'LINE ONE', regel2: 'LINE TWO' }} calculateMetadata={({ props }: any) => ({ durationInFrames: Math.max(1, props.n) })} />
    {(["A", "B", "C", "D"] as const).map((l) => <Composition key={`phoxy-stijl-${l}`} id={`phoxy-stijl-${l}`} component={PhoxyStijl} durationInFrames={PHOXY_DUUR} fps={FPS} width={W} height={H} defaultProps={{ stijl: l }} />)}
    <Composition id="inkt-loopgraaf-B" component={LoopgraafB} durationInFrames={LOOPGRAAF_B_DUUR} fps={FPS} width={W} height={H} />
    <Still id="phoxy-vergelijk" component={PhoxyVergelijk} width={2200} height={1060} />
    <Composition id="toon-machine" component={ToonMachine} durationInFrames={LEGE_PLAN.duur} fps={FPS} width={W} height={H} defaultProps={{ plan: LEGE_PLAN }} calculateMetadata={({ props }) => ({ durationInFrames: props.plan.duur })} />
    <Still id="highlight-app" component={CoverApp} width={W} height={H} />
    <Still id="highlight-legends" component={CoverLegends} width={W} height={H} />
    <Still id="highlight-volgende" component={CoverVolgende} width={W} height={H} />
    <Still id="highlight-voorbeeld" component={CoverVoorbeeld} width={1100} height={500} />
    <Still id="story-live-aankondiging"component={StoryAankondiging} width={W} height={H} />
    <Still id="story-live-iphone" component={StoryIphone} width={W} height={H} />
    <Still id="story-live-android" component={StoryAndroid} width={W} height={H} />
    <Still id="watals-omslag-khalid" component={OmslagKhalid} width={W} height={H} />
    <Still id="watals-omslag-willem" component={OmslagWillem} width={W} height={H} />
    <Still id="watals-omslag-leonidas" component={OmslagLeonidas} width={W} height={H} />
    <Still id="watals-omslag-baldwin" component={OmslagBaldwin} width={W} height={H} />
    <Composition id="watals-baldwin" component={WatAlsBaldwin} durationInFrames={BALDWIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-baldwin-stil" component={WatAlsBaldwin} durationInFrames={BALDWIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`baldwin-${h}`} id={`watals-baldwin-stil-${h}`} component={WatAlsBaldwin} durationInFrames={BALDWIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Still id="watals-omslag-ataturk" component={OmslagAtaturk} width={W} height={H} />
    <Still id="watals-omslag-ataturk-remake" component={OmslagAtaturkRemake} width={W} height={H} />
    <Composition id="watals-ataturk-remake-stil" component={WatAlsAtaturkRemake} durationInFrames={ATATURK_REMAKE_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 40 }} />
    <Composition id="watals-ataturk" component={WatAlsAtaturk} durationInFrames={ATATURK_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-ataturk-stil" component={WatAlsAtaturk} durationInFrames={ATATURK_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`ataturk-${h}`} id={`watals-ataturk-stil-${h}`} component={WatAlsAtaturk} durationInFrames={ATATURK_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Composition id="watals-leonidas" component={WatAlsLeonidas} durationInFrames={LEONIDAS_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-leonidas-stil" component={WatAlsLeonidas} durationInFrames={LEONIDAS_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Composition id="watals-willem" component={WatAlsWillem} durationInFrames={WILLEM_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-willem-stil" component={WatAlsWillem} durationInFrames={WILLEM_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Still id="watals-omslag-genghis-A" component={OmslagGenghisA} width={W} height={H} />
    <Still id="watals-omslag-genghis-B" component={OmslagGenghisB} width={W} height={H} />
    {(["A", "B"] as const).map((h) => <Composition key={`genghis-${h}`} id={`watals-genghis-stil-${h}`} component={WatAlsGenghis} durationInFrames={GENGHIS_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, hook: h }} />)}
    <Composition id="watals-genghis-stil-B-v2" component={WatAlsGenghis} durationInFrames={genghisDuur(VARIANT_B)} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, hook: 'B' as const, variant: VARIANT_B }} />
    <Still id="watals-omslag-henry-A" component={OmslagHenryA} width={W} height={H} />
    <Still id="watals-omslag-henry-B" component={OmslagHenryB} width={W} height={H} />
    <Still id="watals-omslag-henry-S" component={OmslagHenryS} width={W} height={H} />
    <Composition id="watals-henry-stem-A" component={WatAlsHenryStem} durationInFrames={HENRY_STEM_DUUR} fps={FPS} width={W} height={H} />
    {(["A", "B"] as const).map((h) => <Composition key={`henry-dm-${h}`} id={`watals-henry-dm-${h}`} component={WatAlsHenry} durationInFrames={HENRY_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, hook: h, cta: 'dm' as const }} />)}
    {(["A", "B"] as const).map((h) => <Composition key={`henry-${h}`} id={`watals-henry-stil-${h}`} component={WatAlsHenry} durationInFrames={HENRY_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, hook: h }} />)}
    <Still id="watals-omslag-attila" component={OmslagAttilaA} width={W} height={H} />
    <Still id="watals-omslag-attila-B" component={OmslagAttilaB} width={W} height={H} />
    <Still id="watals-omslag-attila-C" component={OmslagAttilaC} width={W} height={H} />
    <Composition id="watals-attila" component={WatAlsAttila} durationInFrames={ATTILA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-attila-stil" component={WatAlsAttila} durationInFrames={ATTILA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`attila-${h}`} id={`watals-attila-stil-${h}`} component={WatAlsAttila} durationInFrames={ATTILA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Composition id="watals-attila-stem-B" component={WatAlsAttila} durationInFrames={attilaStemDuur('B')} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: 'B' as const, stem: true }} />
    <Composition id="watals-attila-stem-B-bed1" component={WatAlsAttila} durationInFrames={attilaStemDuur('B')} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: 'B' as const, stem: true, bed: 'lokaal/caesar-muziek/m7.mp3' }} />
    <Composition id="watals-attila-stem-B-bed2" component={WatAlsAttila} durationInFrames={attilaStemDuur('B')} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: 'B' as const, stem: true, bed: 'lokaal/saladin-muziek/h4.mp3' }} />
    <Still id="watals-omslag-diana" component={OmslagDianaA} width={W} height={H} />
    <Still id="watals-omslag-diana-B" component={OmslagDianaB} width={W} height={H} />
    <Still id="watals-omslag-diana-C" component={OmslagDianaC} width={W} height={H} />
    <Composition id="watals-diana" component={WatAlsDiana} durationInFrames={DIANA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-diana-stil" component={WatAlsDiana} durationInFrames={DIANA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`diana-${h}`} id={`watals-diana-stil-${h}`} component={WatAlsDiana} durationInFrames={DIANA_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Still id="watals-omslag-castro" component={OmslagCastroA} width={W} height={H} />
    <Still id="watals-omslag-castro-B" component={OmslagCastroB} width={W} height={H} />
    <Still id="watals-omslag-castro-C" component={OmslagCastroC} width={W} height={H} />
    <Composition id="watals-castro" component={WatAlsCastro} durationInFrames={CASTRO_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-castro-stil" component={WatAlsCastro} durationInFrames={CASTRO_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`castro-${h}`} id={`watals-castro-stil-${h}`} component={WatAlsCastro} durationInFrames={CASTRO_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Still id="watals-omslag-stalin" component={OmslagStalin} width={W} height={H} />
    <Composition id="watals-stalin" component={WatAlsStalin} durationInFrames={STALIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-stalin-stil" component={WatAlsStalin} durationInFrames={STALIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    {(["B", "C"] as const).map((h) => <Composition key={`stalin-${h}`} id={`watals-stalin-stil-${h}`} component={WatAlsStalin} durationInFrames={STALIN_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14, hook: h }} />)}
    <Still id="watals-omslag-barsbek" component={OmslagBarsbek} width={W} height={H} />
    <Composition id="watals-barsbek" component={WatAlsBarsbek} durationInFrames={BARSBEK_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-barsbek-stil" component={WatAlsBarsbek} durationInFrames={BARSBEK_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Still id="watals-omslag-mehmed" component={OmslagMehmed} width={W} height={H} />
    <Composition id="watals-mehmed" component={WatAlsMehmed} durationInFrames={MEHMED_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: true, muziekVanaf: 14 }} />
    <Composition id="watals-mehmed-stil" component={WatAlsMehmed} durationInFrames={MEHMED_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Still id="watals-omslag-napoleon" component={OmslagNapoleon} width={W} height={H} />
    <Still id="watals-omslag-saladin" component={OmslagSaladin} width={W} height={H} />
    <Still id="watals-omslag-baibars" component={OmslagBaibars} width={W} height={H} />
    <Still id="watals-omslag-caesar" component={OmslagCaesar} width={W} height={H} />
    <Composition id="lang-napoleon" component={NapoleonLang} durationInFrames={NAPOLEON_LANG_DUUR} fps={FPS} width={1920} height={1080} />
    <Still id="lang-napoleon-thumb" component={NapoleonThumb} width={1920} height={1080} />
    <Composition id="lang-saladin" component={SaladinLang} durationInFrames={SALADIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true }} />
    <Composition id="lang-saladin-stil" component={SaladinLang} durationInFrames={SALADIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: false }} />
    <Still id="lang-saladin-thumb" component={SaladinThumb} width={1920} height={1080} />
    <Composition id="lang-caesar" component={CaesarLang} durationInFrames={CAESAR_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true }} />
    <Composition id="watals-caesar-trailer" component={WatAlsCaesarTrailer} durationInFrames={CAESAR_TRAILER_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-caesar-short" component={WatAlsCaesarShort} durationInFrames={CAESAR_SHORT_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-baibars" component={WatAlsBaibars} durationInFrames={BAIBARS_SHORT_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-baibars-stil" component={WatAlsBaibars} durationInFrames={BAIBARS_SHORT_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false }} />
    <Still id="lang-caesar-thumb" component={CaesarThumb} width={1920} height={1080} />
    <Composition id="lang-leonidas" component={LeonidasLang} durationInFrames={LEONIDAS_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Composition id="lang-leonidas-stem" component={LeonidasLang} durationInFrames={LEONIDAS_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Still id="lang-leonidas-thumb" component={LeonidasThumb} width={1920} height={1080} />
    <Still id="lang-willem-thumb" component={WillemThumb} width={1920} height={1080} />
    <Composition id="lang-willem" component={WillemLang} durationInFrames={WILLEM_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Composition id="lang-willem-stem" component={WillemLang} durationInFrames={WILLEM_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Still id="lang-stalin-story" component={StalinStory} width={1080} height={1920} />
    <Still id="lang-stalin-thumb" component={StalinThumb} width={1920} height={1080} />
    <Still id="lang-stalin-thumb-pro" component={StalinThumbPro} width={1920} height={1080} />
    <Still id="lang-baldwin-thumb" component={BaldwinThumb} width={1920} height={1080} />
    <Still id="lang-baldwin-thumb-b" component={BaldwinThumbB} width={1920} height={1080} />
    <Still id="lang-baldwin-thumb-pro" component={BaldwinThumbPro} width={1920} height={1080} />
    <Composition id="lang-stalin" component={StalinLang} durationInFrames={STALIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Composition id="lang-stalin-stem" component={StalinLang} durationInFrames={STALIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Composition id="lang-baldwin" component={BaldwinLang} durationInFrames={BALDWIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Composition id="lang-baldwin-stem" component={BaldwinLang} durationInFrames={BALDWIN_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Still id="lang-ataturk-thumb" component={AtaturkThumb} width={1920} height={1080} />
    <Composition id="lang-ataturk" component={AtaturkLang} durationInFrames={ATATURK_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Composition id="lang-ataturk-stem" component={AtaturkLang} durationInFrames={ATATURK_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Still id="lang-leonidas-thumb-b" component={LeonidasThumbB} width={1920} height={1080} />
    <Still id="lang-leonidas-thumb-c" component={LeonidasThumbC} width={1920} height={1080} />
    <Still id="lang-leonidas-omslag" component={LeonidasOmslag} width={1920} height={1080} />
    <Still id="lang-leonidas-reel" component={LeonidasReel} width={1080} height={1920} />
    <Composition id="lang-baibars" component={BaibarsLang} durationInFrames={BAIBARS_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: false }} />
    <Still id="lang-baibars-thumb" component={BaibarsThumb} width={1920} height={1080} />
    <Still id="lang-baibars-omslag" component={BaibarsOmslag} width={1920} height={1080} />
    <Still id="lang-baibars-reel" component={BaibarsReel} width={1080} height={1920} />
    <Composition id="lang-baibars-stem" component={BaibarsLang} durationInFrames={BAIBARS_LANG_DUUR} fps={FPS} width={1920} height={1080} defaultProps={{ muziek: true, stem: true }} />
    <Still id="lang-saladin-thumb-breed" component={SaladinThumbBreed} width={1920} height={1080} />
    <Still id="lang-napoleon-thumb-breed" component={NapoleonThumbBreed} width={1920} height={1080} />
    <Still id="lang-caesar-omslag" component={CaesarOmslag} width={1920} height={1080} />
    <Still id="lang-saladin-omslag" component={SaladinOmslag} width={1920} height={1080} />
    <Still id="lang-napoleon-omslag" component={NapoleonOmslag} width={1920} height={1080} />
    <Still id="lang-khalid-omslag" component={KhalidOmslag} width={1920} height={1080} />
    <Still id="lang-caesar-reel" component={CaesarReel} width={1080} height={1920} />
    <Still id="lang-saladin-reel" component={SaladinReel} width={1080} height={1920} />
    <Still id="lang-napoleon-reel" component={NapoleonReel} width={1080} height={1920} />
    <Still id="lang-khalid-reel" component={KhalidReel} width={1080} height={1920} />
    <Still id="lang-caesar-omslag-916" component={CaesarOmslagSmal} width={1920} height={1080} />
    <Still id="lang-saladin-omslag-916" component={SaladinOmslagSmal} width={1920} height={1080} />
    <Still id="lang-napoleon-omslag-916" component={NapoleonOmslagSmal} width={1920} height={1080} />
    <Still id="kanaal-banner" component={KanaalBanner} width={2560} height={1440} />
    <Still id="lang-napoleon-thumb-staand" component={NapoleonThumbStaand} width={1080} height={1920} />
    {(["A", "B"] as const).map((h) => <Composition key={`baldwin-stem-${h}`} id={`watals-baldwin-stem-${h}`} component={WatAlsBaldwinStem} durationInFrames={h === 'A' ? BALDWIN_STEM_A_DUUR : BALDWIN_STEM_B_DUUR} fps={FPS} width={W} height={H} defaultProps={{ hook: h }} />)}
    {(["A", "B"] as const).map((h) => <Composition key={`ataturk-stem-${h}`} id={`watals-ataturk-stem-${h}`} component={WatAlsAtaturkStem} durationInFrames={h === 'A' ? ATATURK_STEM_A_DUUR : ATATURK_STEM_B_DUUR} fps={FPS} width={W} height={H} defaultProps={{ hook: h }} />)}
    <Still id="watals-omslag-baldwin-stem-A" component={OmslagBaldwinStemA} width={W} height={H} />
    <Still id="watals-omslag-baldwin-stem-B" component={OmslagBaldwinStemB} width={W} height={H} />
    <Still id="watals-omslag-baldwin-stem-B2" component={OmslagBaldwinStemB2} width={W} height={H} />
    <Composition id="watals-baldwin-stem-B2" component={WatAlsBaldwinStem} durationInFrames={BALDWIN_STEM_B_DUUR} fps={FPS} width={W} height={H} defaultProps={{ hook: 'B2' as const }} />
    <Still id="watals-omslag-ataturk-stem-A" component={OmslagAtaturkStemA} width={W} height={H} />
    <Still id="watals-omslag-ataturk-stem-B" component={OmslagAtaturkStemB} width={W} height={H} />
    {(["A", "B", "C", "D"] as const).map((h) => <Composition key={`churchill-stem-${h}`} id={`watals-churchill-stem-${h}`} component={WatAlsChurchillStem} durationInFrames={{ A: CHURCHILL_STEM_A_DUUR, B: CHURCHILL_STEM_B_DUUR, C: CHURCHILL_STEM_C_DUUR, D: CHURCHILL_STEM_D_DUUR }[h]} fps={FPS} width={W} height={H} defaultProps={{ hook: h }} />)}
    <Composition id="watals-churchill-muziek-B" component={WatAlsChurchillMuziek} durationInFrames={CHURCHILL_MUZIEK_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-lincoln-muziek-C" component={WatAlsLincolnMuziek} durationInFrames={LINCOLN_MUZIEK_DUUR} fps={FPS} width={W} height={H} />
    {(["A", "B", "C", "D", "E", "F"] as const).map((h) => <Composition key={`alexander-${h}`} id={`watals-alexander-${h}`} component={WatAlsAlexander} durationInFrames={alexDuur(h)} fps={FPS} width={W} height={H} defaultProps={{ hook: h }} />)}
    {(["A", "B", "C", "D", "E", "F"] as const).map((h) => <Still key={`omslag-alexander-${h}`} id={`watals-omslag-alexander-${h}`} component={OmslagAlexander} width={W} height={H} defaultProps={{ hook: h }} />)}
    <Composition id="watals-alexander-strip" component={AlexanderStrip} durationInFrames={ALEX_STRIP_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="watals-alexander-contact" component={AlexanderContact} durationInFrames={ALEX_CONTACT_DUUR} fps={FPS} width={W} height={H} />
    <Still id="watals-omslag-churchill-stem-A" component={OmslagChurchillStemA} width={W} height={H} />
    <Still id="watals-omslag-churchill-stem-B" component={OmslagChurchillStemB} width={W} height={H} />
    <Still id="watals-omslag-churchill-stem-C" component={OmslagChurchillStemC} width={W} height={H} />
    <Still id="watals-omslag-churchill-stem-D" component={OmslagChurchillStemD} width={W} height={H} />
    {(["A", "B", "C", "D"] as const).map((h) => <Composition key={`lincoln-stem-${h}`} id={`watals-lincoln-stem-${h}`} component={WatAlsLincolnStem} durationInFrames={{ A: LINCOLN_STEM_A_DUUR, B: LINCOLN_STEM_B_DUUR, C: LINCOLN_STEM_C_DUUR, D: LINCOLN_STEM_D_DUUR }[h]} fps={FPS} width={W} height={H} defaultProps={{ hook: h }} />)}
    <Composition id="watals-lincoln-stem-C85" component={WatAlsLincolnStem} durationInFrames={LINCOLN_STEM_C85_DUUR} fps={FPS} width={W} height={H} defaultProps={{ hook: "C85" as const }} />
    <Still id="watals-omslag-lincoln-stem-A" component={OmslagLincolnStemA} width={W} height={H} />
    <Still id="watals-omslag-lincoln-stem-B" component={OmslagLincolnStemB} width={W} height={H} />
    <Still id="watals-omslag-lincoln-stem-C" component={OmslagLincolnStemC} width={W} height={H} />
    <Still id="watals-omslag-lincoln-stem-D" component={OmslagLincolnStemD} width={W} height={H} />
    <Still id="qa-paard" component={QaPaard} width={W} height={H} />
    <Still id="qa-paard-3k" component={QaPaard} width={W} height={H} defaultProps={{ hoek: 0.9 }} />
    <Still id="qa-baard" component={QaBaard} width={W} height={H} />
    <Still id="qa-baard-zij" component={QaBaard} width={W} height={H} defaultProps={{ kant: 0.9 }} />
    <Still id="qa-baard-kin" component={QaBaard} width={W} height={H} defaultProps={{ kin: 0.4 }} />
    <Still id="qa-baard-zij2" component={QaBaard} width={W} height={H} defaultProps={{ kant: 1.5 }} />
    <Composition id="watals-caesar-stil" component={WatAlsCaesar} durationInFrames={CAESAR_DUUR} fps={FPS} width={W} height={H} defaultProps={{ muziek: false, muziekVanaf: 14 }} />
    <Composition id="toon-schepen-proef" component={SchepenProef} durationInFrames={SCHEPEN_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="toon-schepen" component={SchepenVol} durationInFrames={SCHEPEN_VOL_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="toon-schepen-v2" component={SchepenV2} durationInFrames={SCHEPEN_V2_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="toon-loopgraaf" component={Loopgraaf} durationInFrames={LOOPGRAAF_DUUR} fps={FPS} width={W} height={H} />
    <Composition id="toon-postduif" component={Postduif} durationInFrames={POSTDUIF_DUUR} fps={FPS} width={W} height={H} />
    <Still id="toon-banner" component={ToonBanner} width={2560} height={1440} />
    <Still id="toon-schepen-omslag" component={SchepenOmslag} width={W} height={H} />
  </>
);
