/**
 * Shared motion kit for the /work demo sites. Every device here honours
 * useDemoStill() (reduced motion or the Pause switch): it renders its final,
 * motionless state, with every word fully opaque. Transform, opacity and
 * clip-path only. See each file's header for the contract.
 */
export { RevealImage } from "./RevealImage";
export { SmoothScroll } from "./SmoothScroll";
export { waveDelay } from "./hooks";
export { useStage } from "./useStage";
