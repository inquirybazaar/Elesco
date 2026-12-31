'use client';

import { useEffect, useRef, useState } from 'react';
import { Archivo } from 'next/font/google';

// Theme: black, with the green gradient #A5FA00, #62E824, #0AC652 used across the home page.
const archivo = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], display: 'swap' });

const CHAPTERS = [
  { name: 'G Classic' },
  {
    name: 'Performance',
    title: 'Performance and range',
    text: 'Eco for long days, Sports for quick ones. Reverse helps you out of a tight parking spot.',
    specs: [
      ['Top speed', '80', 'km/h'],
      ['Range in Eco mode', '140', 'km'],
      ['Ride modes', '5', ''],
    ],
  },
  {
    name: 'Build',
    title: 'Every part does a job',
    text: 'Choose a graphene or lead-acid battery and charge it at home.',
    note: 'Battery drawn for illustration.',
    specs: [
      ['Charging', '70 to 80%', 'in 4 hours'],
      ['Suspension', 'Hydraulic', 'airbag assisted'],
      ['Front brake', 'Disc', ''],
    ],
  },
  {
    name: 'Features',
    title: 'Ready when you are',
    text: 'No key to find, and a port to charge your phone.',
    features: ['Keyless entry', 'Anti-theft', 'Side-stand sensor', 'USB port'],
  },
];

// How the scooter looks in each chapter. `turn` is in degrees, `x` moves the view along the scooter.
const LOOKS = [
  { turn: 15, zoom: 1, x: 0, apart: 0, ride: 0, lights: 0 },
  { turn: -9, zoom: 1, x: 0, apart: 0, ride: 1, lights: 0 },
  { turn: 7, zoom: 0.76, x: 10, apart: 1, ride: 0, lights: 0 },
  { turn: 17, zoom: 1.13, x: -70, apart: 0, ride: 0, lights: 1 },
];

// What the scroll does, in order. `length` is in screens of scrolling.
const TIMELINE = [
  { length: 0.4, view: [0, 0] },
  { length: 0.8, view: [0, 1] },
  { length: 0.7, view: [1, 1] },
  { length: 0.9, view: [1, 2] },
  { length: 0.7, view: [2, 2] },
  { length: 0.9, view: [2, 3] },
  { length: 1, view: [3, 3], features: true },
];
const SCREENS = TIMELINE.reduce((sum, part) => sum + part.length, 0);
// The scroll position at which each chapter is fully in place.
const STOPS = [0, 1.5, 3.1, 4.6];

// Every part is cut from one photo of the G Classic, and they are drawn in this order.
// Only the battery is drawn by hand, because the photo does not show it.
// at: [x, y] in the parts picture, then [left, top, right, bottom] in the photo.
// move: how far the part travels when the scooter comes apart.
// wheel: how far forward the wheel sits.
const PHOTO = '/story/g-classic.webp';
const PARTS_PICTURE = { src: '/story/g-classic-parts.webp', width: 1300, height: 1306 };
const PARTS = [
  { name: 'rear wheel', at: [0, 777, 733, 447, 980, 695], move: [70, 0], wheel: 48 },
  { name: 'rear wheel, turning', at: [431, 777, 772, 485, 948, 669], move: [70, 0], wheel: 48, spin: true, hidden: true },
  { name: 'frame', at: [451, 1029, 233, 507, 759, 652], move: [0, 0] },
  { name: 'battery', at: [981, 1029, 331, 469, 643, 608], move: [0, -34], appears: true },
  { name: 'front wheel', at: [848, 505, 0, 501, 248, 752], move: [-80, 0], wheel: 26 },
  { name: 'front wheel, turning', at: [251, 777, 53, 523, 229, 711], move: [-80, 0], wheel: 26, spin: true },
  { name: 'front fork', at: [0, 1184, 144, 502, 209, 620], move: [-80, 0], wheel: 26 },
  { name: 'motor cover', at: [160, 1184, 683, 519, 940, 606], move: [120, 52] },
  { name: 'rear mudguard', at: [69, 1184, 938, 440, 1025, 529], move: [95, -120] },
  { name: 'body', at: [0, 0, 115, 116, 1005, 617], move: [0, -190] },
  { name: 'seat', at: [0, 1029, 496, 197, 943, 348], move: [20, -280] },
  { name: 'handlebar', at: [877, 777, 180, 0, 466, 157], move: [-15, -272] },
  { name: 'front mudguard', at: [611, 777, 19, 389, 281, 554], move: [-85, -120] },
  { name: 'joints', at: [0, 505, 122, 378, 966, 646], move: [0, 0], joint: true },
];
// How far forward each spot of the photo sits: x, y, depth. This is what makes the turn look solid.
const DEPTH = [
  [240, 85, 30], [190, 103, -60], [450, 98, 110], [290, 20, 0], [170, 250, 20], [125, 330, -30], [300, 330, 70],
  [430, 530, 60], [700, 400, 90], [980, 430, 20], [700, 260, 40], [920, 220, 0], [10, 630, -20], [150, 620, 50],
  [860, 580, 40], [800, 560, 95], [450, 640, 30], [25, 505, 0], [170, 440, 50],
];
// Lamps: centre and size in the photo, colour, and the part each one travels with.
const LAMPS = [
  { at: [240, 85, 46], colour: [1, 0.97, 0.85], part: 'handlebar' },
  { at: [977, 476, 22], colour: [1, 0.62, 0.08], part: 'rear mudguard' },
];

const CENTRE = 508; // middle of the scooter in the photo
const GROUND = 745; // where the wheels touch the ground in the photo
const STAGE = { width: 1100, height: 940, ground: 900 }; // the space it stands in, in photo pixels

const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
const smooth = (t) => t * t * (3 - 2 * t);

function sceneAt(screens) {
  let start = 0;
  let part = TIMELINE[0];
  for (part of TIMELINE) {
    if (screens < start + part.length) break;
    start += part.length;
  }
  const t = clamp((screens - start) / part.length);
  return {
    view: part.view[0] + (part.view[1] - part.view[0]) * t,
    feature: part.features ? Math.min(3, Math.floor(t * 4)) : 0,
  };
}

function lookAt(view) {
  const from = LOOKS[Math.floor(view)];
  const to = LOOKS[Math.min(LOOKS.length - 1, Math.floor(view) + 1)];
  const t = smooth(view % 1);
  return Object.fromEntries(Object.keys(from).map((key) => [key, from[key] + (to[key] - from[key]) * t]));
}

const VERTEX = `#version 300 es
precision highp float;
in vec3 spot; in vec2 uv;
uniform vec2 move; uniform vec2 turn; uniform vec3 camera; uniform vec4 place; uniform vec4 wheel;
out vec2 at;
void main() {
  vec3 p = spot + vec3(move, 0.0);
  p = vec3(p.x * turn.x + p.z * turn.y, p.y, p.z * turn.x - p.x * turn.y);
  float near = 2600.0 / (2600.0 - p.z);
  vec2 s = vec2(p.x * near, (p.y + 380.0) * near - 380.0);
  s = (s - vec2(camera.x, 0.0)) * camera.z + vec2(0.0, camera.y);
  gl_Position = vec4((place.xy + s * place.zw) * vec2(1.0, -1.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  // Wheels turn by turning the picture inside them. wheel = angle, on or off, width, height.
  vec2 c = (uv - 0.5) * wheel.zw;
  c = mat2(cos(wheel.x), -sin(wheel.x), sin(wheel.x), cos(wheel.x)) * c;
  at = mix(uv, c / wheel.zw + 0.5, wheel.y);
}`;
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 at;
uniform sampler2D picture; uniform vec4 crop; uniform float alpha; uniform vec3 glow;
out vec4 colour;
void main() {
  if (glow.r > 0.0) {
    float d = length(at - 0.5) * 2.0;
    colour = vec4(glow * alpha * pow(max(0.0, 1.0 - d), 1.6), 0.0);
  } else {
    colour = texture(picture, crop.xy + clamp(at, 0.0, 1.0) * crop.zw) * alpha;
  }
}`;

function depthAt(x, y) {
  let total = 0;
  let weight = 0;
  DEPTH.forEach(([px, py, depth]) => {
    const w = 1 / ((x - px) ** 2 + (y - py) ** 2 + 9000);
    total += depth * w;
    weight += w;
  });
  return total / weight;
}

/** Draws the scooter from its parts. Returns null when WebGL is not available. */
function createPainter(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.BLEND);

  // Each part is a fine grid, so it can bend with the depth of the scooter. Wheels stay flat.
  const grid = ([left, top, right, bottom], depth) => {
    const columns = Math.ceil((right - left) / 24);
    const rows = Math.ceil((bottom - top) / 24);
    const corner = (c, r) => {
      const x = left + ((right - left) * c) / columns;
      const y = top + ((bottom - top) * r) / rows;
      return [x - CENTRE, y - GROUND, depth ?? depthAt(x, y), c / columns, r / rows];
    };
    const data = [];
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < columns; c += 1) {
        const [a, b, d, e] = [corner(c, r), corner(c + 1, r), corner(c, r + 1), corner(c + 1, r + 1)];
        data.push(...a, ...b, ...d, ...d, ...b, ...e);
      }
    }
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    [['spot', 3, 0], ['uv', 2, 3]].forEach(([name, size, offset]) => {
      const at = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, 20, offset * 4);
    });
    return { vao, count: data.length / 5 };
  };
  const around = ([x, y, size]) => [x - size, y - size, x + size, y + size];
  const shapes = PARTS.map((part) => grid(part.at.slice(2), part.wheel));
  const lamps = LAMPS.map((lamp) => grid(around(lamp.at)));

  const at = Object.fromEntries(['move', 'turn', 'camera', 'place', 'wheel', 'crop', 'alpha', 'glow'].map((name) => [name, gl.getUniformLocation(program, name)]));
  let ready = false;

  return {
    load(image) {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
    },
    /** `box` is where the scooter stands: centre x, ground y and scale, in CSS pixels. */
    paint(look, { box, bounce, wheelAngle, blink }) {
      if (!ready) return;
      const { clientWidth, clientHeight } = canvas;
      const angle = (look.turn * Math.PI) / 180;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(at.turn, Math.cos(angle), Math.sin(angle));
      gl.uniform4f(at.place, (box.x / clientWidth) * 2, (box.y / clientHeight) * 2, (box.scale / clientWidth) * 2, (box.scale / clientHeight) * 2);

      const draw = (shape, alpha, move, wheel, sway) => {
        gl.uniform1f(at.alpha, alpha);
        gl.uniform2f(at.move, move[0] * look.apart, move[1] * look.apart);
        gl.uniform4f(at.wheel, ...wheel);
        gl.uniform3f(at.camera, look.x, sway, look.zoom);
        gl.bindVertexArray(shape.vao);
        gl.drawArrays(gl.TRIANGLES, 0, shape.count);
      };

      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform3f(at.glow, 0, 0, 0);
      PARTS.forEach((part, i) => {
        const [x, y, left, top, right, bottom] = part.at;
        let alpha = 1;
        if (part.spin) alpha = Math.max(look.ride, part.hidden ? look.apart : 0);
        if (part.appears) alpha = clamp(look.apart * 8);
        if (part.joint) alpha = clamp(1 - look.apart * 12);
        if (alpha <= 0) return;
        gl.uniform4f(at.crop, x / PARTS_PICTURE.width, y / PARTS_PICTURE.height, (right - left) / PARTS_PICTURE.width, (bottom - top) / PARTS_PICTURE.height);
        draw(shapes[i], alpha, part.move, part.spin ? [wheelAngle, 1, right - left, bottom - top] : [0, 0, 1, 1], part.wheel ? 0 : bounce);
      });

      gl.blendFunc(gl.ONE, gl.ONE);
      [look.lights, look.lights * blink].forEach((strength, i) => {
        if (strength <= 0.01) return;
        gl.uniform3f(at.glow, ...LAMPS[i].colour);
        draw(lamps[i], strength, PARTS.find((part) => part.name === LAMPS[i].part).move, [0, 0, 1, 1], bounce);
      });
    },
  };
}

const percent = (n, of) => `${((n / of) * 100).toFixed(3)}%`;
// The plain photo, standing exactly where the drawing starts. Shown until the drawing is ready.
const PHOTO_PLACE = {
  left: percent(STAGE.width / 2 - CENTRE, STAGE.width),
  top: percent(STAGE.ground - GROUND, STAGE.height),
  width: percent(1025, STAGE.width),
};

const FOCUS = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-white';

// Lines that rush past while it rides: height on the ground, length, speed and starting point.
const STREAKS = [[4, 26, 1.5, 0], [9, 14, 1.15, 0.45], [1.5, 34, 1.9, 0.7], [11.5, 9, 0.95, 0.2], [6.5, 18, 1.3, 0.85]];

/**
 * Pinned section: scrolling turns the G Classic, rides it, takes it apart and brings in each chapter.
 *
 * @param {string} whatsappNumber  country code and number, digits only
 * @param {number} headerHeight    height in px of your sticky header, 0 if none
 */
export default function ScooterStory({ whatsappNumber = '919910426104', headerHeight = 0 }) {
  const [chapter, setChapter] = useState(0);
  const [feature, setFeature] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const section = useRef(null);
  const stage = useRef(null);
  const stand = useRef(null);
  const canvas = useRef(null);
  const shadow = useRef(null);
  const thumb = useRef(null);
  const clouds = useRef(null);
  const streaks = useRef(null);
  const panels = useRef([]);

  // Written straight to the DOM: one React render per frame would make scrolling stutter.
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const painter = createPainter(canvas.current);
    let frame = 0;
    let position = null;
    let stopped = false;
    let box = { x: 0, y: 0, scale: 1 };
    let clock = 0;
    let last = 0;

    const target = () => {
      const room = section.current.offsetHeight - stage.current.offsetHeight;
      return clamp((headerHeight - section.current.getBoundingClientRect().top) / room) * SCREENS;
    };

    const render = () => {
      const scene = sceneAt(position);
      const view = calm.matches ? Math.round(scene.view) : scene.view;
      const look = lookAt(view);
      if (calm.matches) look.ride = 0;

      painter?.paint(look, {
        box,
        bounce: Math.sin(clock * 17) * 1.6 * look.ride,
        wheelAngle: clock * -11,
        blink: scene.feature === 1 ? (calm.matches ? 1 : 0.5 + 0.5 * Math.sin(clock * 9)) : 0,
      });

      panels.current.forEach((panel, i) => {
        const away = i - smooth(view % 1) - Math.floor(view);
        panel.style.opacity = clamp(1 - Math.abs(away) * 2.4);
        panel.style.transform = calm.matches ? 'none' : `translate3d(${(away * 30).toFixed(2)}%,0,0)`;
      });
      shadow.current.style.transform = `translate3d(${((-look.x * look.zoom) / STAGE.width) * 100}%,0,0) scale(${(look.zoom * (1 + look.apart * 0.16)).toFixed(3)}, ${look.zoom.toFixed(3)})`;
      thumb.current.style.transform = `translate3d(${(view * 100).toFixed(2)}%,0,0)`;
      clouds.current.style.transform = calm.matches ? 'none' : `translate3d(${(view * 7).toFixed(2)}%,0,0)`;
      streaks.current.style.opacity = look.ride;
      if (look.ride > 0) {
        STREAKS.forEach(([, length, speed, start], i) => {
          const along = (clock * speed + start) % 1;
          streaks.current.children[i].style.transform = `translate3d(${(along * (100 + length) - length).toFixed(2)}cqw,0,0)`;
        });
      }
      setChapter(Math.round(view));
      setFeature(scene.feature);
      return !calm.matches && (look.ride > 0 || (view > 2.5 && scene.feature === 1));
    };

    const tick = (now) => {
      frame = 0;
      const passed = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      clock += passed;
      const goal = target();
      position = position === null || calm.matches ? goal : position + (goal - position) * 0.16;
      if (Math.abs(goal - position) < 0.0008) position = goal;
      const moving = render();
      const { top, bottom } = stage.current.getBoundingClientRect();
      const onScreen = bottom > 0 && top < window.innerHeight;
      if (position !== goal || (moving && onScreen)) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.current.width = Math.round(canvas.current.clientWidth * ratio);
      canvas.current.height = Math.round(canvas.current.clientHeight * ratio);
      const outer = stage.current.getBoundingClientRect();
      const inner = stand.current.getBoundingClientRect();
      box = {
        x: inner.left - outer.left + inner.width / 2,
        y: inner.top - outer.top + (inner.height * STAGE.ground) / STAGE.height,
        scale: inner.width / STAGE.width,
      };
      queue();
    };

    // The picture is only fetched when the section is about to come into view.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      const image = new Image();
      image.onload = () => {
        if (stopped) return;
        painter.load(image);
        render();
        setDrawn(true);
      };
      image.src = PARTS_PICTURE.src;
    }, { rootMargin: '150% 0px' });
    if (painter) near.observe(section.current);

    position = target();
    resize();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', resize);
    calm.addEventListener('change', queue);
    return () => {
      stopped = true;
      near.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', resize);
      calm.removeEventListener('change', queue);
    };
  }, [headerHeight]);

  const goTo = (i) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const room = section.current.offsetHeight - stage.current.offsetHeight;
    const top = section.current.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: top + (STOPS[i] / SCREENS) * room, behavior: calm ? 'auto' : 'smooth' });
  };

  const message = 'Hello Elesco, please send me the price of the G Classic in white and orange.';

  return (
    <section ref={section} aria-labelledby="story-title" style={{ height: `${SCREENS * 100 + 100}svh` }} className={`${archivo.className} relative bg-[#090B09] leading-normal text-white`}>
      <div ref={stage} style={{ top: headerHeight, height: `calc(100svh - ${headerHeight}px)` }} className="sticky overflow-hidden bg-[linear-gradient(180deg,#090B09_0%,#0b120a_38%,#132510_71%,#0c160a_72%,#070907_100%)] [container-type:size]">
        <div ref={clouds} aria-hidden="true" className="absolute inset-y-0 -left-[35%] w-[150%] bg-[radial-gradient(22%_30%_at_24%_34%,rgba(10,198,82,.13),transparent),radial-gradient(22%_30%_at_78%_30%,rgba(165,250,0,.09),transparent)]" />

        {/* The scooter */}
        <div ref={stand} className="absolute bottom-[calc(86px+1cqh)] left-1/2 aspect-[1100/940] h-[min(74cqh,86cqw)] -translate-x-1/2 max-lg:h-[min(42cqh,82cqw)]">
          <div aria-hidden="true" className="absolute -inset-x-[22%] -inset-y-[12%] bg-[radial-gradient(closest-side,rgba(98,232,36,.36),rgba(10,198,82,.14)_55%,transparent)]" />
          <div ref={shadow} aria-hidden="true" className="absolute bottom-[1.5%] left-[3%] h-[7%] w-[94%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(0,0,0,.85),rgba(0,0,0,.45)_55%,transparent)] shadow-[0_0_70px_12px_rgba(98,232,36,.28)]" />
          {!drawn && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={PHOTO} alt="" loading="lazy" style={PHOTO_PLACE} className="absolute h-auto max-w-none" />
          )}
        </div>
        <div ref={streaks} aria-hidden="true" className="absolute inset-x-0 bottom-[calc(80px+1cqh)] h-[14cqh] opacity-0">
          {STREAKS.map(([height, length]) => (
            <span key={height} style={{ bottom: `${height}cqh`, width: `${length}cqw` }} className="absolute left-0 h-[3px] rounded-full bg-[linear-gradient(90deg,transparent,#62E824)]" />
          ))}
        </div>
        <canvas ref={canvas} role="img" aria-label="Elesco G Classic in white and orange" className="absolute inset-0 size-full" />

        {/* The words */}
        {CHAPTERS.map((item, i) => (
          <div key={item.name} ref={(el) => { panels.current[i] = el; }} style={{ opacity: i ? 0 : 1 }} className="pointer-events-none absolute inset-x-0 top-0 px-5 pt-[clamp(20px,5cqh,56px)] sm:px-8 lg:px-12">
            {item.note && <p className="absolute inset-x-5 top-[calc(100cqh-94px)] m-0 text-center text-sm text-neutral-300">{item.note}</p>}
            {i === 0 ? (
              <div className="text-center">
                {/* <h2 id="story-title" className="m-0 text-[clamp(52px,min(14cqh,15cqw),150px)] font-extrabold leading-[0.92] tracking-[-0.04em] [font-stretch:114%]">G Classic</h2> */}
                {/* <p className="m-0 mt-2 text-[clamp(17px,2.6cqh,24px)] font-medium">Built for everyday commuting</p> */}
              </div>
            ) : (
              <div className="flex flex-col gap-[clamp(12px,2.4cqh,24px)] lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                <div className="lg:max-w-[min(29cqw,420px)]">
                  <p className="m-0 mt-16 w-fit lg:mt-40 bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] bg-clip-text text-transparent text-[clamp(20px,3.4cqh,30px)] font-bold leading-none">.0{i}</p>
                  <h3 className="m-0 mt-2 text-balance text-[clamp(28px,min(6.4cqh,4.4cqw),58px)] font-extrabold leading-[0.98] tracking-[-0.03em] [font-stretch:110%] max-lg:text-[clamp(26px,4.6cqh,44px)]">{item.title}</h3>
                  <p className="m-0 mt-3 max-w-[37ch] text-[clamp(16px,2.1cqh,19px)] leading-snug text-neutral-300 max-lg:max-w-[44ch] [@media(max-height:620px)]:hidden">{item.text}</p>
                </div>
                {item.specs && (
                  <dl className="m-0 lg:mt-50 lg:w-[min(28cqw,380px)]">
                    {item.specs.map(([term, value, unit]) => (
                      <div key={term} className="flex items-baseline justify-between gap-4 border-0 border-b border-solid border-white/20 py-[clamp(5px,1.1cqh,12px)]">
                        <dt className="text-base text-neutral-300">{term}</dt>
                        <dd className="m-0 text-right text-[clamp(19px,3cqh,28px)] font-bold leading-tight tracking-[-0.02em]">
                          {value} {unit && <span className="whitespace-nowrap text-base font-medium tracking-normal text-[#62E824]">{unit}</span>}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                {item.features && (
                  <ul className="m-0 lg:mt-50 list-none p-0 max-lg:grid max-lg:grid-cols-2 max-lg:gap-x-4 lg:w-fit">
                    {item.features.map((name, n) => (
                      <li key={name} className={`border-0 border-l-4 border-solid py-[clamp(5px,1.1cqh,12px)] pl-4 text-[clamp(17px,2.8cqh,25px)] font-bold leading-tight transition-colors duration-300 ${n === feature ? 'border-[#62E824] text-[#62E824]' : 'border-white/20 text-white/60'}`}>{name}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}

        {/* The bar */}
        <div className="absolute inset-x-0 bottom-0 grid grid-cols-[1fr_auto] items-center gap-x-5 px-5 pb-4 sm:px-8 lg:grid-cols-[1fr_minmax(320px,560px)_1fr] lg:px-12 lg:pb-6">
          <div className="relative lg:col-start-2">
            <div className="flex">
              {CHAPTERS.map((item, i) => (
                <button key={item.name} type="button" aria-label={`Show ${item.name}`} aria-current={i === chapter ? 'step' : undefined} onClick={() => goTo(i)} className={`flex h-12 flex-1 cursor-pointer items-end justify-center rounded border-0 bg-transparent p-0 pb-5 text-[15px] font-semibold leading-none transition-colors ${i === chapter ? 'text-[#62E824]' : 'text-white/70 hover:text-white'} ${FOCUS}`}>
                  <span className="max-sm:hidden">{item.name}</span>
                </button>
              ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-2 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div ref={thumb} className="h-full w-1/4 rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)]" />
            </div>
          </div>
          <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`flex min-h-12 items-center justify-center justify-self-end whitespace-nowrap rounded-full bg-[linear-gradient(105deg,#A5FA00_0%,#62E824_45%,#0AC652_100%)] px-7 text-base font-bold text-black no-underline transition-[filter] hover:brightness-110 ${FOCUS}`}>
            Get price
          </a>
        </div>
      </div>
    </section>
  );
}
