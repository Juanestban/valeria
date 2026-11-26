import { defaultEdl } from '@valeria/core/edl';
import { Composition } from 'remotion';
import { durationInFrames, Edit, type EditProps } from './Edit.tsx';
import { VIDEO } from './index.ts';

const sample: EditProps = {
  edl: defaultEdl({ file: 'x.mp4', durationMs: 5000, width: 1080, height: 1920, fps: 30 }, 'shorts', [{ startMs: 0, endMs: 5000 }]),
  words: [],
  src: 'https://remotion.media/video.mp4',
};

export const Root = () => (
  <Composition
    id="Edit"
    component={Edit}
    width={VIDEO.width}
    height={VIDEO.height}
    fps={VIDEO.fps}
    durationInFrames={150}
    defaultProps={sample}
    calculateMetadata={({ props }) => ({ durationInFrames: durationInFrames(props.edl, VIDEO.fps) })}
  />
);
