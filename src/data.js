// ✏️ APNI SAARI DETAILS SIRF ISI FILE MEIN BADLO.
// Images / videos "public/work/" folder mein daalo, phir yahan likho: 'work/poster1.jpg'

export const profile = {
  name: 'Qasim Mirza',
  firstName: 'Qasim',
  lastName: 'Mirza',
  role: 'Graphic designer and video editor',
  intro: 'I design posters, brand visuals and thumbnails, and I cut videos that people watch till the end.',
  photo: '', // e.g. 'work/me.jpg'
  resume: '', // e.g. 'work/resume.pdf'
  location: 'Your city, India',
  availability: 'Open for freelance projects',
}

export const contact = {
  email: 'hello@example.com',
  phone: '+91 00000 00000',
  whatsapp: '910000000000', // country code + number, bina + ya space ke
  whatsappMessage: 'Hi Qasim, I saw your portfolio and want to discuss a project.',
}

export const socials = [
  { label: 'Instagram', url: 'https://instagram.com/' },
  { label: 'YouTube', url: 'https://youtube.com/' },
  { label: 'Behance', url: 'https://behance.net/' },
  { label: 'LinkedIn', url: 'https://linkedin.com/' },
]

// Hero timeline ke 4 clips
export const clips = [
  { label: 'Video editing', word: 'Cut', colors: ['#ff5c8a', '#5b2bd9'] },
  { label: 'Motion graphics', word: 'Move', colors: ['#4fe0d0', '#2346c7'] },
  { label: 'Graphic design', word: 'Shape', colors: ['#ffc857', '#e8467c'] },
  { label: 'Colour grading', word: 'Grade', colors: ['#8b7bff', '#12b3a6'] },
]

// type: 'Video' ya 'Design'
// image: cover photo | video: mp4 path ya YouTube embed link (https://www.youtube.com/embed/ID)
// shape: 'wide' | 'tall' | 'square'
export const projects = [
  { title: 'Travel film edit', type: 'Video', tag: 'Cinematic reel', shape: 'wide', colors: ['#ff8a5c', '#6a2c91'], image: '', video: '', about: 'Project ki short description yahan likho.' },
  { title: 'Music festival poster', type: 'Design', tag: 'Poster', shape: 'tall', colors: ['#ffc857', '#e8467c'], image: '', video: '', about: 'Project ki short description yahan likho.' },
  { title: 'Food brand identity', type: 'Design', tag: 'Branding', shape: 'square', colors: ['#12b3a6', '#123a6b'], image: '', video: '', about: 'Project ki short description yahan likho.' },
  { title: 'Fitness short', type: 'Video', tag: 'Vertical 9:16', shape: 'tall', colors: ['#8b7bff', '#1c1650'], image: '', video: '', about: 'Project ki short description yahan likho.' },
  { title: 'YouTube thumbnails', type: 'Design', tag: 'Thumbnail pack', shape: 'wide', colors: ['#ff5c8a', '#ff9f43'], image: '', video: '', about: 'Project ki short description yahan likho.' },
  { title: 'Product launch ad', type: 'Video', tag: 'Motion ad', shape: 'square', colors: ['#4fe0d0', '#5b2bd9'], image: '', video: '', about: 'Project ki short description yahan likho.' },
]

// Before / after slider. Khaali chhodo to sample artwork dikhega.
export const grade = { before: '', after: '' }

export const about = {
  heading: 'Design gives it a look. Editing gives it a pulse.',
  text: [
    'I am Qasim, a graphic designer and video editor. I work with creators and small brands who want their content to look sharp and feel alive.',
    'Yahan apni kahani likho: kab shuru kiya, kis tarah ka kaam pasand hai, aur kin logon ke liye kaam kiya hai.',
  ],
  tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop', 'Illustrator', 'Figma', 'CapCut', 'Lightroom'],
}

export const services = [
  { title: 'Video editing', text: 'Reels, YouTube videos, ads and event films with clean pacing and sound.', items: ['Story cut', 'Captions', 'Sound design'] },
  { title: 'Graphic design', text: 'Posters, social media posts and thumbnails that stop the scroll.', items: ['Posters', 'Social kits', 'Thumbnails'] },
  { title: 'Motion graphics', text: 'Animated titles, logo stings and explainers that add energy.', items: ['Titles', 'Logo animation', 'Explainers'] },
  { title: 'Brand identity', text: 'Logo, colours and type that stay consistent everywhere.', items: ['Logo', 'Colour system', 'Guidelines'] },
]

export const process = [
  { title: 'Brief', text: 'We talk about your goal, audience, references and deadline.' },
  { title: 'Concept', text: 'You get a moodboard or a rough cut to approve the direction.' },
  { title: 'Create', text: 'I design or edit, and share progress for your feedback.' },
  { title: 'Deliver', text: 'Final files in every size and format you need.' },
]
