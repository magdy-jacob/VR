export interface ViewerHotspot {
  id: string;
  index: number;
  label: string;
  metric: string;
  detail: string;
  /** Anchor in the GLB's local space (metres). */
  anchor: [number, number, number];
  /** Outward direction used to hide the hotspot when it faces away. */
  normal: [number, number, number];
}

export const VIEWER_HOTSPOTS: ViewerHotspot[] = [
  { id: 'visor', index: 1, label: 'Visor optics', metric: '3840 × 3552 per eye @ 120Hz', detail: 'Custom pancake glass optics paired with twin 4K micro-OLED panels and a 110° diagonal field of view.', anchor: [0, 0.055, 0.131], normal: [0, 0, 1] },
  { id: 'cameras', index: 2, label: 'Passthrough cameras', metric: '12ms passthrough', detail: 'Low-latency RGB depth cameras give full-color stereo passthrough of the room.', anchor: [-0.079, 0.095, 0.131], normal: [0, 0, 1] },
  { id: 'status', index: 3, label: 'Status light', metric: 'Solar status filament', detail: 'A glowing status filament shows the headset state at a glance.', anchor: [0.072, 0.0215, 0.131], normal: [0, 0, 1] },
  { id: 'strap', index: 4, label: 'Halo strap', metric: '380g balanced', detail: 'A counter-weighted rear tension dial spreads the visor mass across the crown for multi-hour sessions.', anchor: [0.099, 0.055, -0.06], normal: [1, 0, 0] },
  { id: 'cushion', index: 5, label: 'Face cushion', metric: 'Memory-knit comfort', detail: 'A breathable memory-knit cushion. Prism Pro Studio adds a spare magnetic face cushion.', anchor: [0, 0.055, -0.131], normal: [0, 0, -1] },
];
