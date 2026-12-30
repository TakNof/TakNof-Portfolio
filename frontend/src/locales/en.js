export default {
  meta: {
    description: 'Alejandro Fonseca Téllez, Multimedia Engineer. Games, web and immersive experiences, optimized and automated down to the last detail.'
  },
  nav: {
    label: 'Main', home: 'Alejandro Fonseca Téllez, home', skip: 'Skip to content',
    projects: 'Projects', about: 'About me', skills: 'Skills', stack: 'Stack', contact: 'Contact',
    openMenu: 'Open menu', closeMenu: 'Close menu'
  },
  language: { label: 'Language', change: 'Change language' },
  hero: {
    role: 'Multimedia Engineer',
    intro: 'I engineer games, web and immersive experiences that run like clockwork: optimized, automated and precise down to the last detail.',
    traits: { perfectionist: 'Perfectionist', calculated: 'Calculated', architecture: 'Architecture-focused', detail: 'Detail-obsessed' },
    seeProjects: 'See projects',
    watch: 'A watch showing your local time', watchCaption: 'Set to your local time.',
    play: 'Play animations', stop: 'Stop animations'
  },
  carousel: {
    type: 'carousel', label: 'Selected projects', project: 'Project',
    previous: 'Previous project', next: 'Next project',
    pause: 'Pause slideshow', play: 'Play slideshow', count: '{n} of {total}'
  },
  filters: { all: 'All', category: 'Project category', branch: 'Tech branch' },
  projects: { title: 'Featured projects', techs: 'Built with', skills: 'Skills used' },
  about: {
    title: 'About me',
    first: 'I am a Multimedia Engineer, a developer driven by creativity and technical precision. My work is positioned at the intersection of game development, web development, and software engineering. I love turning complex concepts into interactive, highly polished experiences, whether that means scripting immersive gameplay mechanics, building fluid websites, or architecting robust backend systems.',
    second: "Beyond lines of code, I value the balance between technology and art. I thrive in collaborative environments, constantly exploring emerging technologies to stay at the cutting edge of digital product development. Whether it's designing a responsive front-end interface, prototyping VR mechanics, or training neural networks, I approach each project with rigorous curiosity and a high standard of quality."
  },
  skills: {
    title: 'My skills',
    optimization: { title: 'Optimization', desc: 'Improving performance and efficiency in code, games, and applications.' },
    automation: { title: 'Automation', desc: 'Turning repetitive work into tools and pipelines that run by themselves, the same way every time.' },
    detail: { title: 'Attention to detail', desc: 'Obsessive polish: I keep refining until every interaction, frame, and edge case feels right.' },
    architecture: { title: 'Software architecture', desc: 'Planning modular, maintainable structures with clear separation of concerns before the first line of code.' },
    decisions: { title: 'Calculated decisions', desc: 'Weighing trade-offs deliberately and measuring before committing to an approach.' },
    logic: { title: 'High logic capacity', desc: 'Solving complex problems with strong analytical and logical thinking skills.' },
    ownership: { title: 'End-to-end ownership', desc: 'Carrying a project from data model and backend through to a polished, deployed interface.' },
    craft: { title: 'Cross-disciplinary craft', desc: 'Bridging engineering with 3D, audio, and design to ship complete, cohesive experiences.' },
    leadership: { title: 'Team leadership', desc: 'Coordinating small development teams, scoping work, and keeping delivery on track.' },
    learning: { title: 'Fast learning', desc: 'Quickly adapting to new technologies, tools, and programming languages.' }
  },
  techs: {
    title: 'Tech stack', hint: 'Scores are out of 10. Select a tech to see where I use it.',
    empty: 'No techs registered for this branch yet.', unused: 'No project shown here uses it yet.',
    madeWith: 'Projects made with {tech}', score: '{n} out of 10', projects: '{n} project | {n} projects'
  },
  contact: {
    title: "Let's work together",
    intro: "Do you have a project in mind? I'd love to collaborate with you to create extraordinary digital experiences that make a difference.",
    emailMe: 'Email me', quick: 'Quick contact', close: 'Close',
    notReadyTitle: 'The message form is being set up', notReady: 'Until it is ready, use one of the profile links to get in touch.',
    sent: 'Message sent', thanks: "Thanks, {name}. I'll reply to {email}.", another: 'Write another message',
    name: 'Name', email: 'Your email', project: 'Kind of project', optional: '(optional)',
    projectHint: 'Videogame, web page, app, AR/VR, audiovisual…', message: 'Message',
    send: 'Send message', sending: 'Sending…',
    errors: {
      notConnected: 'The contact form is not connected yet.',
      network: 'The message could not be sent. Check your connection and try again.',
      tooMany: 'Too many messages were sent just now. Wait a minute and try again.',
      rejected: 'The message was not accepted by the mail service. Try again in a moment.'
    }
  },
  load: {
    retry: 'Try again',
    projects: { loading: 'Loading projects…', error: 'The projects could not be loaded.' },
    featured: { loading: 'Loading featured projects…', error: 'The featured projects could not be loaded.' },
    techs: { loading: 'Loading tech stack…', error: 'The tech stack could not be loaded.' },
    project: { loading: 'Loading project…', error: 'The project could not be loaded.' }
  },
  detail: {
    missing: 'Project not found', seeAll: 'See all projects', back: 'Back to projects',
    visit: 'Visit project', newTab: '(opens in a new tab)', status: 'Status: {status}',
    // Keys are the values of the `status` column in the database.
    statuses: { Paused: 'Paused', Finished: 'Finished', Stopped: 'Stopped' },
    overview: 'Project overview', contentsLabel: 'Project details', contents: 'Contents',
    expand: 'Expand {title}', media: 'project media', expandedMedia: 'Expanded project media', closeMedia: 'Close media',
    empty: 'No detailed information available for this project yet.', cue: 'See how it was built'
  },
  footer: 'Personal portfolio.'
}
