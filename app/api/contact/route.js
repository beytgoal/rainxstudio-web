export async function POST(request) {
  try {
    const { name, email, product, message } = await request.json();

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Name, email, and message are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Log to console (in production: send to email, Telegram, or CRM)
    console.log('[Contact Form]', { name, email, product, message });

    return new Response(JSON.stringify({
      success: true,
      message: `Terima kasih ${name}! Kami akan menghubungi Anda dalam 1x24 jam.`,
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
