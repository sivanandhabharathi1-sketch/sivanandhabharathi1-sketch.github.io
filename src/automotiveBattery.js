const imageDir = '/images/automotive-battery';

export const automotiveBattery = {
  id: 'automotive-battery',
  title: 'Automotive Battery – 3D Product Animation',
  category: '3D Product Visualization',
  type: 'Product Animation',
  software: 'Blender',
  projectType: 'Personal Project',
  role: '3D Artist & Motion Designer',
  image: `${imageDir}/product-reveal.webp`,
  imageAlt: 'Three-quarter view of a dark automotive battery with orange terminals and rim lighting',
  description: 'I built this automotive battery animation from scratch in Blender. Cinematic product reveals and camera moves introduce the exterior before a cutaway exposes the internal plates and shows the electrolyte rising around them.',
  contributions: [
    ['3D modelling', 'Modelled the battery casing and detailed internal components from scratch.'],
    ['Materials and texturing', 'Created the product materials, textures, and surface finishes.'],
    ['Lighting', 'Lit a dark industrial environment with controlled highlights and orange accents.'],
    ['Animation', 'Animated the product reveals, camera moves, and internal components.'],
    ['Visual effects', 'Animated the electrolyte rising around the plates in the cutaway.'],
    ['Rendering and composition', 'Rendered and composed the final product presentation.'],
  ],
  direction: 'A dark environment, controlled highlights, and orange accents give the animation a premium industrial look and draw attention to the battery’s form and technical details.',
  objective: 'I wanted to demonstrate a complete 3D product workflow, from technical modelling to visual storytelling and motion design. I worked independently in Blender from the initial scene setup through the final render.',
  shots: [
    { file: 'internal-plates', title: 'Internal structure reveal', alt: 'Battery casing opening to reveal rows of plates lit by an orange rim' },
    { file: 'robotic-handling', title: 'Robotic handling', alt: 'Orange robotic arm lifting the battery above a wooden crate' },
    { file: 'electrolyte-fill', title: 'Electrolyte fill', alt: 'Green electrolyte rising around the internal plates inside the cutaway' },
    { file: 'exploded-view', title: 'Exploded assembly', alt: 'Exploded view of the terminals, lid, plate assembly, and casing' },
  ].map(({ file, ...shot }) => ({ ...shot, src: `${imageDir}/${file}.webp` })),
};
