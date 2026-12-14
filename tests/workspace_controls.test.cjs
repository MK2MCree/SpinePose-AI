const test = require('node:test');
const assert = require('node:assert/strict');
const { createViewport } = require('../web/workspace-controls.js');

test('zoom keeps the content under the cursor stationary, including scale limits', () => {
    const viewport = createViewport();
    viewport.pan(30, -20);
    const anchor = { x: 80, y: 40 };
    const imagePoint = { x: 50, y: 60 };
    for (const factor of [2, 100, 1e-8, 2]) {
        const state = viewport.zoom(factor, anchor);
        assert.ok(Math.abs(state.x + imagePoint.x * state.scale - anchor.x) < 1e-8);
        assert.ok(Math.abs(state.y + imagePoint.y * state.scale - anchor.y) < 1e-8);
        assert.ok(state.scale >= 0.1 && state.scale <= 10);
    }
});

test('drag to pinch to one-finger drag retains continuous coordinates', () => {
    const viewport = createViewport();
    viewport.start(1, { x: -50, y: 0 });
    viewport.move(1, { x: -40, y: 10 });
    assert.deepEqual(viewport.snapshot(), { x: 10, y: 10, scale: 1 });
    viewport.start(2, { x: 60, y: 10 });
    viewport.move(2, { x: 160, y: 10 });
    assert.deepEqual(viewport.snapshot(), { x: 60, y: 10, scale: 2 });
    viewport.end(2);
    viewport.move(1, { x: -35, y: 20 });
    assert.deepEqual(viewport.snapshot(), { x: 65, y: 20, scale: 2 });
});

test('cancelled and ignored third pointers cannot move the image', () => {
    const viewport = createViewport();
    viewport.start(1, { x: 0, y: 0 });
    viewport.start(2, { x: 20, y: 0 });
    assert.equal(viewport.start(3, { x: 300, y: 0 }), false);
    viewport.move(3, { x: 800, y: 800 });
    assert.deepEqual(viewport.snapshot(), { x: 0, y: 0, scale: 1 });
    viewport.cancel();
    viewport.move(1, { x: 100, y: 100 });
    assert.deepEqual(viewport.snapshot(), { x: 0, y: 0, scale: 1 });
});

test('coincident touch points stay finite and a new gesture can begin after reset', () => {
    const viewport = createViewport();
    viewport.start(1, { x: 0, y: 0 });
    viewport.start(2, { x: 0, y: 0 });
    assert.ok(Object.values(viewport.move(2, { x: 10, y: 0 })).every(Number.isFinite));
    assert.deepEqual(viewport.reset(), { x: 0, y: 0, scale: 1 });
    assert.equal(viewport.start(1, { x: 10, y: 10 }), true);
    viewport.move(1, { x: 15, y: 10 });
    assert.equal(viewport.snapshot().x, 5);
    for (const factor of [0, -1, NaN, Infinity]) assert.deepEqual(viewport.zoom(factor), viewport.snapshot());
});
