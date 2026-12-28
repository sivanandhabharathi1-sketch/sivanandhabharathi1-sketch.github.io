export const projects = [

  { id:'case-study', title:'Case Study', category:'UI/UX Design', type:'UI/UX · Case study', image:'/images/case-study.jpg', thumbnail:'/images/stages/case-study.webp', coverGenerated:false, url:'https://chilly-shape-307538.framer.app/', year:'2025–2026', description:'A UI/UX case study exploring a digital product experience.' },

  { id:'ui-kit', title:'UI Kit & Design System', category:'UI/UX Design', type:'UI design · Design system', image:'/images/ui-kit.jpg', thumbnail:'/images/stages/ui-kit.webp', coverGenerated:false, url:'https://important-acknowledge-501692.framer.app/', year:'2025–2026', description:'A UI kit and design system focused on consistent interface elements.' },

  { id:'fruity', title:'Fruity', category:'UI/UX Design', type:'Website design', image:'/images/fruity.jpg', thumbnail:'/images/fruity.jpg', coverGenerated:false, url:'https://www.behance.net/gallery/238159415/Fruity', year:'2025', description:'A website design project for Fruity, presented on Behance.' },

  { id:'ui-screen', title:'UI Screen', category:'UI/UX Design', type:'Interface design', image:'/images/ui-screen.jpg', thumbnail:'/images/stages/ui-screen.webp', coverGenerated:false, url:'https://wonderful-tasks-299489.framer.app/', year:'2025–2026', description:'A collection of interface design screens.' },

  { id:'logo', title:'Logo Breakdown', category:'Graphic Design', type:'Visual identity · Logo design', image:'/images/logo.jpg', thumbnail:'/images/stages/logo.webp', coverGenerated:false, url:'https://fun-ones-970214.framer.app/', year:'2025–2026', description:'A visual identity project presenting the structure and details of a logo.' },

  {
    id: 'poster-design',
    title: 'Poster Design',
    category: 'Graphic Design',
    type: 'Poster collection',
    description: 'Six poster designs spanning Isofiniti campaigns, experimental typography, and 3D product imagery.',
    posters: [
      { slug: 'into-revenue', title: 'Into Revenue?', alt: 'Black, white, and red website campaign with a helmeted figure holding a phone.' },
      { slug: 'new-year-new-future', title: 'A New Year, A New Future', alt: 'An Isofiniti character works at a desk on a hill beneath oversized red 2027 lettering.' },
      { slug: '27-typographic', title: '27', alt: 'Oversized white numerals layered over red and black architectural textures.' },
      { slug: '3d-design', title: '3D Design', alt: 'A game controller with blue lighting beneath bold red typography on a silver background.', height: 2844 },
      { slug: 'website-live', title: 'Our Website Is Live', alt: 'An Isofiniti website launch poster with red lettering and a helmeted figure in the corner.' },
      { slug: 'into-reality', title: 'Your Ideas Into Reality', alt: 'A helmeted figure sits with a laptop on a flower-covered hill beneath red lettering.' },
    ].map(poster => ({
      width: 1600,
      height: 2000,
      ...poster,
      src: `/images/posters/${poster.slug}.webp`,
    })),
  },

];

