/**
 * Personal configuration — replace placeholders with real content.
 * This is the single source for identity, birthday, and high-level copy.
 */

export interface PersonalConfig {
  websiteTitle: string
  partnerName: string
  nickname: string
  birthday: string // ISO date YYYY-MM-DD
  birthdayTimezone: string
  relationshipStartDate: string
  welcomeMessage: string
  mainHeadline: string
  personalQuote: string
  signature: string
  openingSentence: string
}

export const personalConfig: PersonalConfig = {
  websiteTitle: 'A Little Universe For You',
  partnerName: 'My Love',
  nickname: 'Sayang',
  birthday: '2027-01-15', // placeholder — change to real date
  birthdayTimezone: 'Asia/Jakarta',
  relationshipStartDate: '2024-06-01', // placeholder
  welcomeMessage: 'A little place in this digital universe, made entirely for you.',
  mainHeadline: 'Welcome to our little universe',
  personalQuote: 'Every star in this sky holds a memory of us.',
  signature: 'With all my heart',
  openingSentence: 'I built this small universe so you can wander through our memories whenever you want.',
}

export default personalConfig
