import React from 'react';
import {Audio, Composition, staticFile} from 'remotion';
import {BuffettScene} from './BuffettScene';
const Video: React.FC = () => <><BuffettScene /><Audio src={staticFile('audio/narration.mp3')} volume={1} /></>;
export const RemotionRoot: React.FC = () => <Composition id="BuffettIntro" component={Video} durationInFrames={540} fps={30} width={1920} height={1080} />;
