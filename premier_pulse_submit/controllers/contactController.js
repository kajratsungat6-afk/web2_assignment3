const fs = require('fs/promises');
const path = require('path');
const renderView = require('../utils/renderView');

const MESSAGES_FILE = path.join(__dirname, '..', 'data', 'messages.json');

async function readMessages() {
  try {
    const text = await fs.readFile(MESSAGES_FILE, 'utf8');
    const messages = JSON.parse(text);
    return Array.isArray(messages) ? messages : [];
  } catch (err) {
    return [];
  }
}

exports.getContact = (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
};

exports.postContact = async (req, res) => {
  const { name, email, message } = req.body || {};

  const clean = (value) => (typeof value === 'string' ? value.trim() : '');
  const data = { name: clean(name), email: clean(email), message: clean(message) };

  if (!data.name || !data.email || !data.message) {
    return renderView(res, 'message.html', {
      title: 'Error 400',
      text: 'All fields are required: name, email and message.',
    }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return renderView(res, 'message.html', {
      title: 'Error 400',
      text: 'Please enter a valid email address.',
    }, 400);
  }

  const messages = await readMessages();
  messages.push({
    id: messages.length ? messages[messages.length - 1].id + 1 : 1,
    ...data,
    createdAt: new Date().toISOString(),
  });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));

  renderView(res, 'message.html', {
    title: 'Thank you!',
    text: `Thanks, ${data.name}. Your message has been saved.`,
  }, 201);
};
