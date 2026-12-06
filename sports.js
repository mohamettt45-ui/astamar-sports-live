// Netlify Function: securely proxies API-Football requests.
// Set APISPORTS_KEY in Netlify environment variables; never put it in index.html.
exports.handler = async function(event) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=30',
    'Access-Control-Allow-Origin': '*'
  };
  const send = (statusCode, payload) => ({
    statusCode,
    headers,
    body: JSON.stringify(payload)
  });

  try {
    const key = process.env.APISPORTS_KEY;
    if (!key) {
      return send(500, { error: 'APISPORTS_KEY lama dejin Netlify Environment Variables.' });
    }

    const params = event.queryStringParameters || {};
    const action = params.action || 'live';
    const base = 'https://v3.football.api-sports.io';
    let path;

    if (action === 'live') {
      path = '/fixtures?live=all';
    } else if (action === 'fixtures') {
      path = '/fixtures?next=20';
    } else if (action === 'standings') {
      const season = new Date().getUTCFullYear();
      path = `/standings?league=39&season=${season}`;
    } else {
      return send(400, { error: 'Action aan la aqoon. Isticmaal live, fixtures ama standings.' });
    }

    const response = await fetch(base + path, {
      method: 'GET',
      headers: { 'x-apisports-key': key, 'Accept': 'application/json' }
    });

    let data;
    try { data = await response.json(); }
    catch (_) { return send(502, { error: 'API-Football jawaab JSON ah ma soo celin.' }); }

    if (!response.ok) {
      return send(502, {
        error: `API-Football HTTP ${response.status}`,
        details: data && data.errors ? data.errors : null
      });
    }

    if (data.errors && Object.keys(data.errors).length) {
      return send(502, { error: 'API-Football error', details: data.errors });
    }

    return send(200, {
      action,
      results: data.results || 0,
      response: data.response || [],
      paging: data.paging || {}
    });
  } catch (error) {
    return send(500, { error: 'Netlify Function error: ' + (error.message || 'Unknown error') });
  }
};
