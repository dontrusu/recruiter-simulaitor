// Keep these as files so <use> can reference their SVG fragments.
import bingo from './sprites/bingo.svg?no-inline';
import calm from './sprites/calm.svg?no-inline';
import cannon from './sprites/cannon.svg?no-inline';
import certificate from './sprites/certificate.svg?no-inline';
import chart from './sprites/chart.svg?no-inline';
import compassion from './sprites/compassion.svg?no-inline';
import cup from './sprites/cup.svg?no-inline';
import desk from './sprites/desk.svg?no-inline';
import duck from './sprites/duck.svg?no-inline';
import eye from './sprites/eye.svg?no-inline';
import funnel from './sprites/funnel.svg?no-inline';
import gift from './sprites/gift.svg?no-inline';
import headcount from './sprites/headcount.svg?no-inline';
import headphones from './sprites/headphones.svg?no-inline';
import optimizer from './sprites/optimizer.svg?no-inline';
import orb from './sprites/orb.svg?no-inline';
import plant from './sprites/plant.svg?no-inline';
import pool from './sprites/pool.svg?no-inline';
import reply from './sprites/reply.svg?no-inline';
import robot from './sprites/robot.svg?no-inline';
import social from './sprites/social.svg?no-inline';
import stamp from './sprites/stamp.svg?no-inline';
import swimmer from './sprites/swimmer.svg?no-inline';
import trophy from './sprites/trophy.svg?no-inline';
import vacancy from './sprites/vacancy.svg?no-inline';

const sprites = {
  bingo: { url: bingo, viewBox: '0 0 16 16' },
  calm: { url: calm, viewBox: '0 0 12 12' },
  cannon: { url: cannon, viewBox: '0 0 12 12' },
  certificate: { url: certificate, viewBox: '0 0 16 16' },
  chart: { url: chart, viewBox: '0 0 12 12' },
  compassion: { url: compassion, viewBox: '0 0 16 16' },
  cup: { url: cup, viewBox: '0 0 17 14' },
  desk: { url: desk, viewBox: '0 0 16 16' },
  duck: { url: duck, viewBox: '0 0 17 10' },
  eye: { url: eye, viewBox: '0 0 16 16' },
  funnel: { url: funnel, viewBox: '0 0 12 12' },
  gift: { url: gift, viewBox: '0 0 12 12' },
  headcount: { url: headcount, viewBox: '0 0 16 16' },
  headphones: { url: headphones, viewBox: '0 0 16 16' },
  optimizer: { url: optimizer, viewBox: '0 0 16 16' },
  orb: { url: orb, viewBox: '0 0 17 14' },
  plant: { url: plant, viewBox: '0 0 17 17' },
  pool: { url: pool, viewBox: '0 0 16 16' },
  reply: { url: reply, viewBox: '0 0 16 16' },
  robot: { url: robot, viewBox: '0 0 16 16' },
  social: { url: social, viewBox: '0 0 16 16' },
  stamp: { url: stamp, viewBox: '0 0 16 16' },
  swimmer: { url: swimmer, viewBox: '0 0 13 11' },
  trophy: { url: trophy, viewBox: '0 0 12 12' },
  vacancy: { url: vacancy, viewBox: '0 0 16 16' },
};

export type SpriteKind = keyof typeof sprites;

export function Sprite({ kind }: { kind: SpriteKind }) {
  const { url, viewBox } = sprites[kind];
  return (
    <svg className={`sprite sprite-${kind}`} viewBox={viewBox} aria-hidden="true">
      <use href={`${url}#sprite`} />
    </svg>
  );
}
