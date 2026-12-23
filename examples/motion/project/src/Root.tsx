// ---
// name: omniailab-motion-template-root
// description: Final cut project template — project/src/Root.tsx.
// version: 2.2.1
// author: OmniAiLab
// developer: Mochiball
// agent_created: true
// open_source_repository: https://github.com/tomatoparkdao/omniailab-ai-director
// operation_manual: https://zcn03zgas1zl.feishu.cn/wiki/P2fhwADXvil24UkNkDCcw1x2nbA
// ---

import { Composition } from 'remotion';
import { AiflMain, AIFL_TOTAL } from './demo/Main';

export const Root: React.FC = () => {
  return (
    <Composition
      id="DemoPromo"
      component={AiflMain}
      durationInFrames={AIFL_TOTAL}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
// ---
// © OmniAiLab | Developer: Mochiball | OmniAiLab AI Director Full Edition (omniailabx.com) — Unauthorized copying, broadcasting, or secondary distribution is prohibited.
