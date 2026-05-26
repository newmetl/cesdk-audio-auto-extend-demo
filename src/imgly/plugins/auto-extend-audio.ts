/**
 * Auto-Extend Audio Plugin
 *
 * When a new clip is added to the timeline (or the page's total duration changes
 * for any other reason), this plugin stretches every audio block in the scene
 * to match the page's full duration. Looping is enabled so background music
 * shorter than the timeline repeats to fill it; longer music is trimmed.
 *
 * If you don't want this for voiceovers or sound effects, mark them with a
 * custom kind/metadata at insertion time and skip them in the loop below.
 */

import type CreativeEditorSDK from '@cesdk/cesdk-js';

const AUDIO_TYPE = '//ly.img.ubq/audio';
const GRAPHIC_TYPE = '//ly.img.ubq/graphic';
const PAGE_TYPE = '//ly.img.ubq/page';

export function setupAutoExtendAudio(cesdk: CreativeEditorSDK): () => void {
  const { engine } = cesdk;

  // Recursion guard: setDuration() on an audio block fires an 'Updated'
  // event for that block, which would re-trigger the subscription. We mute
  // the handler while we're writing.
  let writing = false;

  const matchAudioToPageDuration = () => {
    if (writing) return;
    const page = engine.scene.getCurrentPage();
    if (page == null || !engine.block.isValid(page)) return;

    const pageDuration = engine.block.getDuration(page);
    const audios = engine.block.findByType(AUDIO_TYPE);
    if (audios.length === 0) return;

    writing = true;
    try {
      audios.forEach((audio) => {
        if (!engine.block.isValid(audio)) return;
        // Loop so short tracks fill the timeline rather than going silent.
        if (!engine.block.isLooping(audio)) {
          engine.block.setLooping(audio, true);
        }
        if (engine.block.getDuration(audio) !== pageDuration) {
          engine.block.setDuration(audio, pageDuration);
        }
      });
    } finally {
      writing = false;
    }
  };

  const unsubscribe = engine.event.subscribe([], (events) => {
    // Only react to changes touching a graphic, audio, or page block
    // (clip add, clip trim, page-duration recompute).
    const touched = events.some((e) => {
      if (e.type !== 'Created' && e.type !== 'Updated') return false;
      if (!engine.block.isValid(e.block)) return false;
      const t = engine.block.getType(e.block);
      return t === GRAPHIC_TYPE || t === AUDIO_TYPE || t === PAGE_TYPE;
    });
    if (!touched) return;
    matchAudioToPageDuration();
  });

  return unsubscribe;
}
