import test from 'node:test';
import assert from 'node:assert/strict';
import { company, countUsers } from '../data/company/company.js';

const departments = company.floors.flatMap((floor) => floor.departments);

test('the company has 1,200 users', () => {
  assert.equal(countUsers(company), 1200);
});

test('there are 16 departments, each with a unique name', () => {
  const names = new Set(departments.map((department) => department.name));
  assert.equal(departments.length, 16);
  assert.equal(names.size, 16);
});

test('each of the five floors has 2 to 4 departments', () => {
  assert.equal(company.floors.length, 5);
  for (const floor of company.floors) {
    const count = floor.departments.length;
    assert.ok(count >= 2 && count <= 4, `Floor ${floor.number} has ${count}`);
  }
});

test('the domain uses the reserved .example ending', () => {
  assert.match(company.domain, /\.example$/);
});
