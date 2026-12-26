// types/scrolly.ts
export interface ScrollyStep {
  text: string;
  content: {
    type: 'image' | 'iframe';
    src: string;
    // Optional wider image for desktop (ScrollyTelling overlay, width="full").
    srcDesktop?: string;
    // Optional transparent image drawn over the active image and reloaded on every
    // activation, so its CSS animation (e.g. clock hands) replays each time the step shows.
    overlay?: string;
    overlayDesktop?: string;
    alt?: string;
    width?: string;
    height?: string;
    allowFullScreen?: boolean;
  };
  bgColor?: string;
}

export interface ScrollyContent {
  textAlignment?: string;
  defaultContent?: {
    type: 'image' | 'iframe';
    src: string;
    // Optional wider image for desktop (ScrollyTelling overlay, width="full").
    srcDesktop?: string;
    // Optional transparent image drawn over the active image and reloaded on every
    // activation, so its CSS animation (e.g. clock hands) replays each time the step shows.
    overlay?: string;
    overlayDesktop?: string;
    alt?: string;
    width?: string;
    height?: string;
    allowFullScreen?: boolean;
    bgColor?: string;
  };
  steps: ScrollyStep[];
}
