export interface Photo {
  id: string
  filename: string
  caption: string
  order: number
}

export const photoManifest: Photo[] = [
  { id: 'p01', filename: 'photo-01.jpg', caption: 'A moment worth keeping 💜', order: 1 },
  { id: 'p02', filename: 'photo-02.jpg', caption: 'Pure joy 🌟', order: 2 },
  { id: 'p03', filename: 'photo-03.jpg', caption: 'Unstoppable ✨', order: 3 },
  { id: 'p04', filename: 'photo-04.jpg', caption: 'This smile though 💫', order: 4 },
  { id: 'p05', filename: 'photo-05.jpg', caption: 'Radiant as always 🌸', order: 5 },
  { id: 'p06', filename: 'photo-06.jpg', caption: 'Main character moment 👑', order: 6 },
  { id: 'p07', filename: 'photo-07.jpg', caption: 'The glow is real 💜', order: 7 },
  { id: 'p08', filename: 'photo-08.jpg', caption: 'She just knows 🌙', order: 8 },
  { id: 'p09', filename: 'photo-09.jpg', caption: 'Born different 🦋', order: 9 },
  { id: 'p10', filename: 'photo-10.jpg', caption: 'Soft but mighty 💪', order: 10 },
  { id: 'p11', filename: 'photo-11.jpg', caption: 'Look at her go 🚀', order: 11 },
  { id: 'p12', filename: 'photo-12.jpg', caption: 'The world was not ready 🌍', order: 12 },
  { id: 'p13', filename: 'photo-13.jpg', caption: 'Effortlessly iconic 🎯', order: 13 },
  { id: 'p14', filename: 'photo-14.jpg', caption: 'Sunshine personified ☀️', order: 14 },
  { id: 'p15', filename: 'photo-15.jpg', caption: 'She carries the room 💜', order: 15 },
  { id: 'p16', filename: 'photo-16.jpg', caption: 'Memories made golden ✨', order: 16 },
  { id: 'p17', filename: 'photo-17.jpg', caption: 'Forever favourite frame 📸', order: 17 },
  { id: 'p18', filename: 'photo-18.jpg', caption: 'Joy looks good on her 💫', order: 18 },
  { id: 'p19', filename: 'photo-19.jpg', caption: 'Quietly powerful 🌿', order: 19 },
  { id: 'p20', filename: 'photo-20.jpg', caption: 'The vibe is immaculate 🎶', order: 20 },
  { id: 'p21', filename: 'photo-21.jpg', caption: 'Catching flights and dreams ✈️', order: 21 },
  { id: 'p22', filename: 'photo-22.jpg', caption: 'Laughter is her signature 😂', order: 22 },
  { id: 'p23', filename: 'photo-23.jpg', caption: 'Still waters, deep soul 🌊', order: 23 },
  { id: 'p24', filename: 'photo-24.jpg', caption: 'Here and completely alive 🌺', order: 24 },
  { id: 'p25', filename: 'photo-25.jpg', caption: 'The story was always hers 📖', order: 25 },
  { id: 'p26', filename: 'photo-26.jpg', caption: 'Grace in every moment 🕊️', order: 26 },
  { id: 'p27', filename: 'photo-27.jpg', caption: 'She arrived and changed things 🌟', order: 27 },
  { id: 'p28', filename: 'photo-28.jpg', caption: 'Beauty that goes deeper 💜', order: 28 },
  { id: 'p29', filename: 'photo-29.jpg', caption: 'Wild free and wonderful 🌻', order: 29 },
  { id: 'p30', filename: 'photo-30.jpg', caption: 'Chaos with a beautiful soul 🦋', order: 30 },
  { id: 'p31', filename: 'photo-31.jpg', caption: 'The quiet strength 🌙', order: 31 },
  { id: 'p32', filename: 'photo-32.jpg', caption: 'She makes it look easy 💫', order: 32 },
  { id: 'p33', filename: 'photo-33.jpg', caption: 'Every version is a good version 💜', order: 33 },
  { id: 'p34', filename: 'photo-34.jpg', caption: 'Where warmth lives 🌸', order: 34 },
  { id: 'p35', filename: 'photo-35.jpg', caption: 'Absolutely meant to be here ✨', order: 35 },
  { id: 'p36', filename: 'photo-36.jpg', caption: 'The light follows her 🌟', order: 36 },
  { id: 'p37', filename: 'photo-37.jpg', caption: 'She never gave up 💪', order: 37 },
  { id: 'p38', filename: 'photo-38.jpg', caption: 'Worth every word written 📝', order: 38 },
  { id: 'p39', filename: 'photo-39.jpg', caption: 'The beginning of everything 🎓', order: 39 },
  { id: 'p40', filename: 'photo-40.jpg', caption: 'And this is only the start 🚀', order: 40 },
]

export function getPhotoUrl(filename: string): string {
  return `${import.meta.env.BASE_URL}images/${filename}`
}

export function getOrderedPhotos(): Photo[] {
  return [...photoManifest].sort((a, b) => a.order - b.order)
}
