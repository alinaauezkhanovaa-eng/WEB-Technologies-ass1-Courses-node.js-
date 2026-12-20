const crypto = require('crypto');
const { BASE_PATH, RESOURCE, STUDENT } = require('./config');
const { readAll, writeAll } = require('./storage');
const { HttpError, sendJson, parseBody } = require('./utils');
const { validateCourse } = require('./validate');

function findIndexOrThrow(courses, id) {
  const index = courses.findIndex((course) => course.id === id);
  if (index === -1) throw new HttpError(404, 'Course not found');
  return index;
}

async function readValidBody(req, options) {
  const { errors, data } = validateCourse(await parseBody(req), options);
  if (errors.length > 0) throw new HttpError(400, 'Validation failed', errors);
  return data;
}

async function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: STUDENT.fullName,
      group: STUDENT.group,
      variant: STUDENT.variant,
      resource: RESOURCE,
      endpoints: [
        'GET /',
        `GET ${BASE_PATH}`,
        `GET ${BASE_PATH}/:id`,
        `POST ${BASE_PATH}`,
        `PUT ${BASE_PATH}/:id`,
        `PATCH ${BASE_PATH}/:id`,
        `DELETE ${BASE_PATH}/:id`,
      ],
    },
  });
}

async function listCourses(req, res, { url }) {
  let courses = await readAll();

  const level = url.searchParams.get('level');
  if (level !== null) {
    courses = courses.filter((course) => course.level.toLowerCase() === level.toLowerCase());
  }

  sendJson(res, 200, { count: courses.length, data: courses });
}

async function getCourse(req, res, { params }) {
  const courses = await readAll();
  const course = courses[findIndexOrThrow(courses, params.id)];
  sendJson(res, 200, { data: course });
}

async function createCourse(req, res) {
  const data = await readValidBody(req);
  const now = new Date().toISOString();
  const course = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };

  const courses = await readAll();
  courses.push(course);
  await writeAll(courses);

  sendJson(res, 201, { data: course }, { Location: `${BASE_PATH}/${course.id}` });
}

async function replaceCourse(req, res, { params }) {
  const courses = await readAll();
  const index = findIndexOrThrow(courses, params.id);
  const data = await readValidBody(req);

  const existing = courses[index];
  const course = {
    id: existing.id,
    ...data,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  courses[index] = course;
  await writeAll(courses);
  sendJson(res, 200, { data: course });
}

async function updateCourse(req, res, { params }) {
  const courses = await readAll();
  const index = findIndexOrThrow(courses, params.id);
  const data = await readValidBody(req, { partial: true });

  if (Object.keys(data).length === 0) {
    throw new HttpError(400, 'Validation failed', ['at least one course field must be sent']);
  }

  const course = { ...courses[index], ...data, updatedAt: new Date().toISOString() };

  courses[index] = course;
  await writeAll(courses);
  sendJson(res, 200, { data: course });
}

async function deleteCourse(req, res, { params }) {
  const courses = await readAll();
  const index = findIndexOrThrow(courses, params.id);

  courses.splice(index, 1);
  await writeAll(courses);
  sendJson(res, 204);
}

module.exports = {
  getInfo,
  listCourses,
  getCourse,
  createCourse,
  replaceCourse,
  updateCourse,
  deleteCourse,
};
