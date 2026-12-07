import type { APIRoute } from 'astro';
import { CALENDLY_TOKEN } from 'astro:env/server';

export const prerender = false;

// The "Strategy call" event
const eventPath = '/event_types/ab9b1882-1bab-44b5-886a-b31a8b0bbc5e';
const event_type = `https://api.calendly.com${eventPath}`;

async function calendly(path: string, body?: object) {
  const response = await fetch(`https://api.calendly.com${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${CALENDLY_TOKEN}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`Calendly ${response.status}: ${await response.text()}`);
  return response.json();
}

const failed = (error: unknown) => {
  // One line, so Cloudflare's logs keep Calendly's reason in a single entry
  console.error(error instanceof Error ? error.message : error);
  return new Response(null, { status: 502 });
};

/** The start times of all open calls */
export const GET: APIRoute = async () => {
  // Calendly returns at most 31 days per request, and the event can be booked 60 days ahead.
  const dates = [0, 31, 62].map((days) => new Date(Date.now() + 60_000 + days * 86_400_000).toISOString());
  try {
    const periods = await Promise.all(
      [0, 1].map((i) =>
        calendly(
          `/event_type_available_times?${new URLSearchParams({ event_type, start_time: dates[i], end_time: dates[i + 1] })}`,
        ),
      ),
    );
    const times = periods.flatMap(({ collection }) =>
      collection.map(({ start_time }: { start_time: string }) => start_time),
    );
    // Shared between visitors for a minute, to stay under Calendly's request limit
    return Response.json(times, { headers: { 'Netlify-CDN-Cache-Control': 'public, max-age=60' } });
  } catch (error) {
    return failed(error);
  }
};

export const POST: APIRoute = async ({ request }) => {
  const { time, timeZone, name, email, notes, botcheck } = await request.json();
  if (botcheck) return new Response(null, { status: 400 });

  try {
    // The question has to match Calendly's wording exactly, so read it from there.
    const { resource: event } = await calendly(eventPath);
    const question = event.custom_questions[0]?.name;
    await calendly('/invitees', {
      event_type,
      start_time: time,
      invitee: { name, email, timezone: timeZone },
      location: { kind: event.locations[0].kind },
      questions_and_answers: notes && question ? [{ question, answer: notes, position: 0 }] : [],
    });
    return new Response(null, { status: 201 });
  } catch (error) {
    return failed(error);
  }
};
