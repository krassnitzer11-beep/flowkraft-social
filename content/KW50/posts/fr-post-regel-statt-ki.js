// Fr 11.12. · Post (Standbild, clean) · Säule 3 Haltung · Mist mit dunkler Schrift und abgesetzten Kacheln (contrast)
// waage abgewandelt (Erweiterung KW 50): eigene Icons in den Schalen (Wenn-dann-Regel, KI-Funken) statt Münzen und Uhren, still = steht am Ende waagrecht, keine Seite gewinnt.
window.POST = {
  name: 'kw50-fr-regel-statt-ki', theme: 'mist', contrast: true, label: 'HALTUNG', clean: true,
  slides: [
    { layout: 'center', size: 140, title: 'Braucht das KI? Oder eine', script: 'Regel?',
      scene: 'waage', props: { left: 'Regel', right: 'KI', still: true,
        leftIcon: '<rect x="2.5" y="8" width="7" height="8" rx="1.5"/><path d="M9.5 12h4.5"/><path d="m12 9.6 2.4 2.4-2.4 2.4"/><rect x="15" y="8" width="6.5" height="8" rx="1.5"/><path d="m16.6 12 1.2 1.2 2.1-2.3"/>',
        rightIcon: '<path d="M11 3.5c.6 3.8 2 5.2 5.8 5.8-3.8.6-5.2 2-5.8 5.8-.6-3.8-2-5.2-5.8-5.8 3.8-.6 5.2-2 5.8-5.8Z"/><path d="M18 14.5c.3 1.7.9 2.3 2.6 2.6-1.7.3-2.3.9-2.6 2.6-.3-1.7-.9-2.3-2.6-2.6 1.7-.3 2.3-.9 2.6-2.6Z"/>' }, dy: -40 },
  ],
};
