import type { PlaylistTrack } from '../types'

/**
 * Add real audio files under public/music/playlist/ and update audioSrc.
 * Sample tracks use empty audioSrc until you add files — player will handle missing sources gracefully.
 */
export const playlistData: PlaylistTrack[] = [
  {
    id: 'track-1',
    title: 'Soft Morning',
    artist: 'Our Atmosphere',
    audioSrc: '/music/playlist/soft-morning.mp3',
    duration: 180,
    category: 'calm',
    description: 'For slow starts and quiet coffee.',
  },
  {
    id: 'track-2',
    title: 'Late Drive',
    artist: 'Our Atmosphere',
    audioSrc: '/music/playlist/late-drive.mp3',
    duration: 210,
    category: 'night',
    description: 'Windows slightly open, city lights passing by.',
  },
  {
    id: 'track-3',
    title: 'Remember Us',
    artist: 'Our Atmosphere',
    audioSrc: '/music/playlist/remember-us.mp3',
    duration: 195,
    category: 'memory',
    description: 'A gentle track for looking back.',
  },
]

export default playlistData
