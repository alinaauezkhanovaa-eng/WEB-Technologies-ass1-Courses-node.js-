const path = require('path');

const STUDENT = {
  fullName: 'Auyezkhan Alina',
  group: 'SE-2535',
  variant: 6,
};

module.exports = {
  PORT: Number(process.env.PORT) || 3000,
  RESOURCE: 'courses',
  BASE_PATH: '/api/courses',
  DATA_FILE: path.join(__dirname, '..', 'data', 'courses.json'),
  STUDENT,
};
