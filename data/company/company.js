// Facts about the fictional company. This file holds data only, no behavior.
// The .example ending is reserved, so this domain can never be a real site.

export const company = {
  name: 'Tarrowick',
  domain: 'tarrowick.example',
  remoteUsers: 80,
  floors: [
    {
      number: 5,
      departments: [
        { name: 'Executive Leadership', users: 25 },
        { name: 'Strategy', users: 15 },
      ],
    },
    {
      number: 4,
      departments: [
        { name: 'Finance', users: 90 },
        { name: 'HR', users: 40 },
        { name: 'Legal', users: 40 },
        { name: 'Procurement', users: 50 },
      ],
    },
    {
      number: 3,
      departments: [
        { name: 'Engineering', users: 220 },
        { name: 'QA', users: 60 },
        { name: 'IT', users: 60 },
        { name: 'Product', users: 40 },
      ],
    },
    {
      number: 2,
      departments: [
        { name: 'Customer Support', users: 180 },
        { name: 'Sales', users: 180 },
        { name: 'Marketing', users: 60 },
      ],
    },
    {
      number: 1,
      departments: [
        { name: 'Reception', users: 10 },
        { name: 'Facilities', users: 30 },
        { name: 'Security', users: 20 },
      ],
    },
  ],
};

export function countUsers({ floors, remoteUsers }) {
  const onSite = floors
    .flatMap((floor) => floor.departments)
    .reduce((total, department) => total + department.users, 0);
  return onSite + remoteUsers;
}
