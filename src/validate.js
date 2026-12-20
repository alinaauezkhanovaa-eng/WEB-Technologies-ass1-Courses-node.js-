const LEVELS = ['beginner', 'intermediate', 'advanced'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

const rules = {
  title: {
    required: true,
    check: (v) => (isNonEmptyString(v) ? null : 'title must be a non-empty string'),
  },
  instructor: {
    required: false,
    check: (v) => (isNonEmptyString(v) ? null : 'instructor must be a non-empty string'),
  },
  level: {
    required: true,
    check: (v) => (LEVELS.includes(v) ? null : `level must be one of: ${LEVELS.join(', ')}`),
  },
  credits: {
    required: false,
    check: (v) =>
      Number.isInteger(v) && v >= 1 && v <= 10 ? null : 'credits must be an integer from 1 to 10',
  },
};

function validateCourse(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = body[field];

    if (value === undefined) {
      if (!partial && rule.required) errors.push(`${field} is required`);
      continue;
    }

    const error = rule.check(value);
    if (error) {
      errors.push(error);
    } else {
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  return { errors, data };
}

module.exports = { validateCourse };
