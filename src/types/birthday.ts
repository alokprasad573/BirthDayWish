export type SceneId =
  | "intro"
  | "reveal"
  | "message"
  | "bond"
  | "cake"
  | "surprise"
  | "final";

export interface SceneMeta {
  id: SceneId;
  index: number;
  label: string;
  eyebrow: string;
}

export interface BondCardItem {
  id: "memories" | "fights" | "family" | "wishes";
  title: string;
  description: string;
  emblem: "sparkles" | "flame" | "shield" | "stars";
}

export interface OptionalVisualAsset {
  id: string;
  label: string;
  localPath: string | null;
  alt: string;
  fallbackMode: "css-atmosphere" | "svg-illustration" | "monogram-crest" | "web-audio-synth";
  higgsfieldPrompt?: string;
}

export interface BirthdayExperienceData {
  recipient: {
    fullName: string;
    addressedAs: string;
    birthdayDate: string;
    senderLabel: string;
  };
  scenes: SceneMeta[];
  intro: {
    eyebrow: string;
    firstLine: string;
    secondLine: string;
    ctaLabel: string;
  };
  reveal: {
    dateLabel: string;
    greetingLabel: string;
    nameLabel: string;
    dedicationLine: string;
    ctaLabel: string;
    suppliedPhotoPath: string | null;
    suppliedPhotoAlt: string;
  };
  message: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    ctaLabel: string;
  };
  bond: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: BondCardItem[];
    ctaLabel: string;
  };
  cake: {
    eyebrow: string;
    title: string;
    promptBeforeBlow: string;
    blowButtonLabel: string;
    micButtonLabel: string;
    micListeningLabel: string;
    micUnavailableLabel: string;
    relightButtonLabel: string;
    wishRevealTitle: string;
    wishRevealBody: string;
    ctaLabel: string;
  };
  surprise: {
    eyebrow: string;
    lockedTitle: string;
    lockedDescription: string;
    unlockButtonLabel: string;
    unlockedEyebrow: string;
    paragraphs: string[];
    ctaLabel: string;
  };
  final: {
    eyebrow: string;
    headline: string;
    closingWish: string;
    signature: string;
    replayLabel: string;
  };
  audio: {
    trackTitle: string;
    localAudioPath: string | null;
  };
  assetManifest: OptionalVisualAsset[];
}
