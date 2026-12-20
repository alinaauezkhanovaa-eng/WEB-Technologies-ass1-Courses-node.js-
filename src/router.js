const { BASE_PATH } = require('./config');
const handlers = require('./handlers');
const { HttpError } = require('./utils');

const ITEM_PATH = new RegExp(`^${BASE_PATH}/([^/]+)$`);

function matchPath(pathname) {
  if (pathname === '/') {
    return { methods: { GET: handlers.getInfo }, params: {} };
  }

  if (pathname === BASE_PATH) {
    return {
      methods: { GET: handlers.listCourses, POST: handlers.createCourse },
      params: {},
    };
  }

  const item = pathname.match(ITEM_PATH);
  if (item) {
    return {
      methods: {
        GET: handlers.getCourse,
        PUT: handlers.replaceCourse,
        PATCH: handlers.updateCourse,
        DELETE: handlers.deleteCourse,
      },
      params: { id: item[1] },
    };
  }

  return null;
}

async function route(req, res, url) {
  const match = matchPath(url.pathname);
  if (!match) throw new HttpError(404, 'Route not found');

  const handler = match.methods[req.method];
  if (!handler) {
    const allow = Object.keys(match.methods).join(', ');
    throw new HttpError(405, 'Method not allowed', undefined, { Allow: allow });
  }

  await handler(req, res, { params: match.params, url });
}

module.exports = { route };
