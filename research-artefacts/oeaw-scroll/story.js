const chapters = [...document.querySelectorAll('article section')];
const links = [...document.querySelectorAll('nav a')];
const stage = document.querySelector('.stage');
const planet = stage.querySelector('.planet');
const header = document.querySelector('header');
const line = stage.querySelector('.line');
const annotation = stage.querySelector('.annotation');

// Targets are fractions of the source image measured from its top-left corner.
const scenes = {
  vibe: { label: 'Dissertation prototypes', target: [.38,.50], zoom: .98, dx: 0, dy: -2, color: '#6b4b37' },
  knowledge: { label: 'Obsidian vault', target: [.36,.21], zoom: 1.10, dx: 1, dy: 4, color: '#634681' },
  agents: { label: 'Delegating a task', target: [.68,.74], zoom: 1.09, dx: -2, dy: -6, color: '#265879' },
  explorer: { label: 'Recorded dates', target: [.48,.49], zoom: 1.01, dx: 0, dy: -2, color: '#52653b' }
};

function setScene(id) {
  if (stage.dataset.chapter === id) return;
  const scene = scenes[id];
  stage.dataset.chapter = id;
  planet.style.setProperty('--zoom', scene.zoom);
  planet.style.setProperty('--dx', scene.dx + '%');
  planet.style.setProperty('--dy', scene.dy + '%');
  stage.style.setProperty('--signal', scene.color);
  annotation.textContent = scene.label;
  for (const link of links) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  const [x,y] = scene.target.map((v,i) => 50 + (v-.5)*82*scene.zoom + .82*(i ? scene.dy : scene.dx));
  line.setAttribute('d', `M 8 95 L 8 88 L ${x} ${y}`);
}

function sync() {
  const stickyFigure = getComputedStyle(stage).position === 'sticky' && matchMedia('(max-width:52rem)').matches;
  const top = header.getBoundingClientRect().bottom + (stickyFigure ? stage.offsetHeight : 0);
  const cursor = top + (innerHeight - top) * .48;
  const active = chapters.filter(section => section.getBoundingClientRect().top <= cursor).at(-1) || chapters[0];
  setScene(active.id);
}
let scheduled = false;
function schedule() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => { scheduled = false; sync(); });
}
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
addEventListener('hashchange', schedule);
sync();

const opening = document.querySelector('.thesis');
const world = opening.querySelector('.thesis-world');

function mapOpening() {
  const box = opening.getBoundingClientRect();
  const img = world.getBoundingClientRect();
  const size = Math.min(img.width,img.height);
  const left = img.left - box.left + (img.width-size)/2;
  const top = img.top - box.top + (img.height-size)/2;
  const routes = [
    ['knowledge', [[.26,.20],[.43,.20],[.63,.12]]],
    ['agents', [[.68,.60],[.55,.76]]]
  ];
  for (const [key, targets] of routes) {
    const label = document.querySelector('#'+key+'-link').getBoundingClientRect();
    const x = label.left-box.left-label.height*1.35;
    const y = label.top-box.top+label.height/2;
    const paths = opening.querySelectorAll('.'+(key==='agents'?'agent':key)+'-lines path');
    const [ax, ay] = targets[0];
    const jointX = left + (key==='knowledge'?.72:.82)*size;
    const jointY = top + (key==='knowledge'?.22:.66)*size;
    targets.forEach(([tx,ty],i)=>{
      const end = (left+tx*size)+' '+(top+ty*size);
      const trunk = i===0 ? 'M '+x+' '+y+' H '+(x-22)+' L '+jointX+' '+jointY : 'M '+jointX+' '+jointY;
      paths[i].setAttribute('d',trunk+' L '+end);
    });
  }
}
new ResizeObserver(mapOpening).observe(opening);
world.addEventListener('load',mapOpening);
document.fonts.ready.then(mapOpening);
mapOpening();