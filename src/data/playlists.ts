export interface Phase {
  label: string
  videoId: string
  durationMin: number
}

export interface Playlist {
  id: string
  name: string
  durations: number[] // available session lengths in minutes
  phases: Record<number, Phase[]> // duration -> phases
}

export const PLAYLISTS: Playlist[] = [
  {
    id: 'lofi-hiphop',
    name: 'lofi hip hop',
    durations: [25, 50, 90],
    phases: {
      25: [
        { label: 'prepare', videoId: 'jfKfPfyJRdk', durationMin: 3 },
        { label: 'deep work', videoId: 'jfKfPfyJRdk', durationMin: 19 },
        { label: 'relax', videoId: 'jfKfPfyJRdk', durationMin: 3 },
      ],
      50: [
        { label: 'prepare', videoId: 'jfKfPfyJRdk', durationMin: 5 },
        { label: 'deep work', videoId: 'jfKfPfyJRdk', durationMin: 40 },
        { label: 'relax', videoId: 'jfKfPfyJRdk', durationMin: 5 },
      ],
      90: [
        { label: 'prepare', videoId: 'jfKfPfyJRdk', durationMin: 5 },
        { label: 'deep work', videoId: 'jfKfPfyJRdk', durationMin: 80 },
        { label: 'relax', videoId: 'jfKfPfyJRdk', durationMin: 5 },
      ],
    },
  },
  {
    id: 'classical-focus',
    name: 'classical focus',
    durations: [25, 50, 90],
    phases: {
      25: [
        { label: 'prepare', videoId: '4oStw0r33so', durationMin: 3 },
        { label: 'deep work', videoId: '4oStw0r33so', durationMin: 19 },
        { label: 'relax', videoId: '4oStw0r33so', durationMin: 3 },
      ],
      50: [
        { label: 'prepare', videoId: '4oStw0r33so', durationMin: 5 },
        { label: 'deep work', videoId: '4oStw0r33so', durationMin: 40 },
        { label: 'relax', videoId: '4oStw0r33so', durationMin: 5 },
      ],
      90: [
        { label: 'prepare', videoId: '4oStw0r33so', durationMin: 5 },
        { label: 'deep work', videoId: '4oStw0r33so', durationMin: 80 },
        { label: 'relax', videoId: '4oStw0r33so', durationMin: 5 },
      ],
    },
  },
  {
    id: 'ambient-jazz',
    name: 'ambient jazz',
    durations: [25, 50, 90],
    phases: {
      25: [
        { label: 'prepare', videoId: 'HuFYqnbVbzY', durationMin: 3 },
        { label: 'deep work', videoId: 'HuFYqnbVbzY', durationMin: 19 },
        { label: 'relax', videoId: 'HuFYqnbVbzY', durationMin: 3 },
      ],
      50: [
        { label: 'prepare', videoId: 'HuFYqnbVbzY', durationMin: 5 },
        { label: 'deep work', videoId: 'HuFYqnbVbzY', durationMin: 40 },
        { label: 'relax', videoId: 'HuFYqnbVbzY', durationMin: 5 },
      ],
      90: [
        { label: 'prepare', videoId: 'HuFYqnbVbzY', durationMin: 5 },
        { label: 'deep work', videoId: 'HuFYqnbVbzY', durationMin: 80 },
        { label: 'relax', videoId: 'HuFYqnbVbzY', durationMin: 5 },
      ],
    },
  },
]

export const AMBIENT_SOUNDS = [
  { id: 'rain', label: 'rain' },
  { id: 'cafe', label: 'café' },
  { id: 'forest', label: 'forest' },
  { id: 'wind', label: 'wind' },
] as const

export type AmbientSoundId = typeof AMBIENT_SOUNDS[number]['id']
