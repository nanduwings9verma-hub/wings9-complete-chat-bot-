const Knowledge = require('../models/Knowledge');

async function getContext(prompt) {
  const matches = await Knowledge.find({
    question: { $regex: prompt, $options: 'i' }
  });

  if (matches.length === 0) return null;

  return matches.map(m => `Q: ${m.question}\nA: ${m.answer}`).join('\n');
}

module.exports = { getContext };
