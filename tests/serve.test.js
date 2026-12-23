import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { server } from '../tools/serve.js';

let address;

before(async () => {
  // Port 0 asks the computer for any free port.
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  address = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.closeAllConnections();
  server.close();
});

test('the server sends the home page', async () => {
  const response = await fetch(address);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<title>net-work<\/title>/);
});

test('the server refuses paths outside the project', async () => {
  const response = await fetch(`${address}/..%2f..%2fsecret.js`);
  assert.equal(response.status, 404);
});
