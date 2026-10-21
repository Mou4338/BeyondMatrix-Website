// Netlify Function wrapper: reuses the existing form handler in api/inquiry.js
// Set RESEND_API_KEY, NOTIFY_EMAIL, FROM_EMAIL (and optionally SEND_ACKNOWLEDGEMENT)
// in Netlify -> Site configuration -> Environment variables.
const handler = require('../../api/inquiry.js');

exports.handler = (event) => new Promise((resolve) => {
  let body = event.body || '';
  if (event.isBase64Encoded) body = Buffer.from(body, 'base64').toString('utf8');
  const headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) headers[k.toLowerCase()] = v;
  const req = { method: event.httpMethod, headers, body };
  const outHeaders = { 'Content-Type': 'application/json' };
  let statusCode = 200;
  const res = {
    setHeader(k, v) { outHeaders[k] = v; return res; },
    status(c) { statusCode = c; return res; },
    json(obj) { resolve({ statusCode, headers: outHeaders, body: JSON.stringify(obj) }); return res; },
  };
  Promise.resolve(handler(req, res)).catch((e) => {
    console.error('Inquiry handler crashed', e);
    resolve({ statusCode: 500, headers: outHeaders, body: JSON.stringify({ success: false, message: 'Server error.' }) });
  });
});
