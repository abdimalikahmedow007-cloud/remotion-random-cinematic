import React from 'react';
import {Composition} from 'remotion';
import {Cosmos} from './SpaceFlight';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Cosmos"
      component={Cosmos}
      durationInFrames={1050}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};