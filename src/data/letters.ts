import type { LetterItem } from '../types'

export const letterCategories = [
  { id: 'sad', label: "Open when you're sad", emoji: '🌧️' },
  { id: 'miss', label: 'Open when you miss me', emoji: '💭' },
  { id: 'happy', label: "Open when you're happy", emoji: '☀️' },
  { id: 'motivation', label: 'Open when you need motivation', emoji: '✨' },
  { id: 'tired', label: 'Open when you feel tired', emoji: '🌙' },
  { id: 'smile', label: 'Open when you need a smile', emoji: '😊' },
  { id: 'remember', label: 'Open when you want to remember us', emoji: '🤍' },
  { id: 'birthday', label: 'Open on your birthday', emoji: '🎂' },
] as const

export const lettersData: LetterItem[] = [
  {
    id: 'l-sad-1',
    title: 'For the heavy days',
    category: 'sad',
    subtitle: 'You are not alone in this',
    message:
      'If today feels heavy, I want you to know that you do not have to carry it perfectly. Rest. Breathe. I am proud of you for still being here. When you are ready, I will be right here — no rush, no pressure, just presence.',
  },
  {
    id: 'l-miss-1',
    title: 'Distance is temporary',
    category: 'miss',
    subtitle: 'I miss you too',
    message:
      'I miss the way ordinary moments become softer when you are around. Until we meet again, keep this letter close. You are thought of, more often than you know.',
  },
  {
    id: 'l-happy-1',
    title: 'Keep this feeling',
    category: 'happy',
    subtitle: 'Celebrate it fully',
    message:
      'I love seeing you happy. Hold on to this light a little longer. You deserve every good thing that finds its way to you — including this smile.',
  },
  {
    id: 'l-motivation-1',
    title: 'You are capable',
    category: 'motivation',
    subtitle: 'One step is enough',
    message:
      'You do not need to have everything figured out today. Just one honest step. I believe in the quiet strength you sometimes forget you have. Keep going — I am rooting for you.',
  },
  {
    id: 'l-tired-1',
    title: 'Permission to rest',
    category: 'tired',
    subtitle: 'You have done enough for now',
    message:
      'It is okay to pause. The world can wait while you recharge. Soft light, warm drink, slow breath. You are allowed to be tired and still be loved.',
  },
  {
    id: 'l-smile-1',
    title: 'A tiny reminder',
    category: 'smile',
    subtitle: 'Just because',
    message:
      'Somewhere out there, someone is smiling because of you. That someone is me. Hope this little note made your face soften for a second.',
  },
  {
    id: 'l-remember-1',
    title: 'Our little universe',
    category: 'remember',
    subtitle: 'All the quiet chapters',
    message:
      'Remember the late talks, the shared glances, the ordinary days that somehow felt extraordinary. Those moments live here, in this small digital sky, whenever you need them.',
  },
  {
    id: 'l-birthday-1',
    title: 'Happy Birthday',
    category: 'birthday',
    subtitle: 'For your special day',
    message:
      'Today the whole universe gets a little brighter because it is your day. Thank you for existing, for laughing, for being you. I hope this year brings you softness, courage, and every kind of joy you deserve. Happy birthday.',
  },
]

export default lettersData
