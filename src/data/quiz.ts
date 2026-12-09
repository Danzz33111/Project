import type { QuizQuestion } from '../types'

export const quizData: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    question: 'What is the color that feels most like us?',
    options: ['Dusty rose', 'Deep blue', 'Soft gold', 'Forest green'],
    correctIndex: 0,
    explanation: 'The soft rose that lives in this little universe.',
  },
  {
    id: 'q2',
    type: 'true-false',
    question: 'Our story started with a loud, dramatic moment.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'It started quietly — and that made it even more special.',
  },
  {
    id: 'q3',
    type: 'multiple-choice',
    question: 'What do I love hearing the most?',
    options: ['Your plans for the future', 'Your laugh', 'Traffic noise', 'Alarm clocks'],
    correctIndex: 1,
    explanation: 'Your laugh still softens everything.',
  },
  {
    id: 'q4',
    type: 'multiple-choice',
    question: 'When we are apart, what helps the most?',
    options: ['Distraction only', 'Remembering small moments', 'Pretending not to care', 'Counting the hours angrily'],
    correctIndex: 1,
    explanation: 'The small moments keep the connection warm.',
  },
  {
    id: 'q5',
    type: 'true-false',
    question: 'This website is just a regular birthday card.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation: 'It is a little universe made only for you.',
  },
  {
    id: 'q6',
    type: 'multiple-choice',
    question: 'What should you open when you miss me?',
    options: ['The fridge', 'An "Open when" letter', 'A random app', 'Nothing'],
    correctIndex: 1,
    explanation: 'There is a letter waiting for that exact feeling.',
  },
]

export default quizData
