const arc = require('@architect/functions');

exports.handler = async function http (req) {
  const payload = arc.http.helpers.bodyParser(req);
  const email = payload && payload.email;
  try {
    const { accounts } = await arc.tables()
    await accounts.put({ email, created: Date.now() })
    console.log(JSON.stringify({ event: 'email_signup', outcome: 'success', email: email ? 'present' : 'missing' }))
    return {
      statusCode: 302,
      headers: {
        location: `/success?email=${email}`
      }
    }
  } catch (err) {
    console.error(JSON.stringify({ event: 'email_signup', outcome: 'error', email: email ? 'present' : 'missing', error: err.message, stack: err.stack }))
    return {
      statusCode: 500,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ error: 'Failed to save email' })
    }
  }
}
