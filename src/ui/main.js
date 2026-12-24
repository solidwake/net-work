// Fills the page with the company directory.

import { company, countUsers } from '../../data/company/company.js';

function cell(tag, text, className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function floorRows(label, departments) {
  return departments.map((department, index) => {
    const row = document.createElement('tr');
    if (index === 0) {
      const heading = cell('th', label);
      heading.scope = 'rowgroup';
      heading.rowSpan = departments.length;
      row.className = 'floor-start';
      row.append(heading);
    }
    row.append(
      cell('td', department.name),
      cell('td', department.users, 'number'),
    );
    return row;
  });
}

const total = countUsers(company).toLocaleString('en-US');

document.querySelector('#company-name').textContent = company.name;
document.querySelector('#summary').textContent =
  `${total} users across ${company.floors.length} floors and remote access.`;
document
  .querySelector('#directory')
  .append(
    ...company.floors.flatMap((floor) =>
      floorRows(floor.number, floor.departments),
    ),
    ...floorRows('Remote', [
      { name: 'Staff and contractors', users: company.remoteUsers },
    ]),
  );
