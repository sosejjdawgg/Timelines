// Prints the timeline events as JSON for the cutout pipeline.
import { EVENTS } from '../../src/data/timeline.js';
process.stdout.write(JSON.stringify(EVENTS.map((e) => ({ id: e.id, lane: e.lane, title: e.title, painting: e.painting })), null, 2));
