import { Config } from '@remotion/cli/config';

// alleen voor audio-only renders (wav): geen crf/jpeg
Config.setOverwriteOutput(true);
Config.setPublicDir('public');
