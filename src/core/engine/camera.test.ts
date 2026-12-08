import { expect, it } from 'vitest';
import { cameraLayout } from './camera';

it('keeps the minimum Screen dimensions in a small viewport', () => {
  expect(cameraLayout('Screen', 560, 500)).toEqual({
    screenWidth: 1120,
    screenHeight: 1000,
    transform: 'translate(-400px, -200px) scale(1)',
    clip: 'inset(200px 640px 200px 400px)',
  });
});

it('fits and centers the Screen when the viewport height limits its scale', () => {
  expect(cameraLayout('Screen', 1500, 750)).toEqual({
    screenWidth: 1500,
    screenHeight: 1000,
    transform: 'translate(-412.5px, -300px) scale(1.5)',
    clip: 'inset(200px 450px 200px 400px)',
  });
});

it('fits and centers the Screen when the viewport width limits its scale', () => {
  expect(cameraLayout('Screen', 840, 1200)).toEqual({
    screenWidth: 1120,
    screenHeight: 1200,
    transform: 'translate(-600px, -150px) scale(1.5)',
    clip: 'inset(200px 640px 100px 400px)',
  });
});

it('fills the viewport and clips to the Screen when both dimensions can grow', () => {
  expect(cameraLayout('Screen', 1800, 1200)).toEqual({
    screenWidth: 1800,
    screenHeight: 1200,
    transform: 'translate(-800px, -400px) scale(2)',
    clip: 'inset(200px 300px 100px 400px)',
  });
});

it('fits the whole Room in a viewport limited by width', () => {
  expect(cameraLayout('Room', 800, 900)).toEqual({
    screenWidth: 1600,
    screenHeight: 1000,
    transform: 'translate(0px, 225px) scale(0.5)',
    clip: 'inset(0px)',
  });
});

it('fits the whole Room in a viewport limited by height', () => {
  expect(cameraLayout('Room', 2400, 1125)).toEqual({
    screenWidth: 1600,
    screenHeight: 1000,
    transform: 'translate(200px, 0px) scale(1.25)',
    clip: 'inset(0px)',
  });
});
