'use strict';

const feed = 'https://status.hashicorp.com/api/v2/components.json';
const componentId = '01K7FBWXHZSMHNQWYKSQFKHVHN';
const pageId = '01K7FBWXHZPP52EWA3EGJ2SNVA';

function getAnswer(data) {
  if (!Array.isArray(data?.components)) return '';
  const matching = data.components.filter(component => component?.id === componentId);
  if (matching.length !== 1) return '';
  const component = matching[0];
  if (component.name !== 'HCP Terraform' || component.page_id !== pageId) return '';
  if (['full_outage', 'major_outage', 'partial_outage'].includes(component.status)) return 'Yes';
  if (component.status === 'operational') return 'No';
  return '';
}

async function refresh() {
  const output = document.getElementById('answer');
  const request = new AbortController();
  const timeout = setTimeout(() => request.abort(), 6000);
  try {
    const response = await fetch(feed, {
      cache: 'no-store', credentials: 'omit', redirect: 'error', signal: request.signal,
    });
    if (!response.ok || !/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) return;
    const answer = getAnswer(await response.json());
    output.dataset.state = answer.toLowerCase();
    output.textContent = answer;
  } catch {
    // If the feed is unreachable or malformed, the official status link remains available.
  } finally {
    clearTimeout(timeout);
  }
}

refresh();
