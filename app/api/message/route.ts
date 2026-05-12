const headers = {
  "Access-Control-Allow-Origin": "http://localhost:3000",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};


export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers,
  });
}

export async function POST(request: Request) {
  const body = await request.json();

  console.log("Message:", body.message);


  await new Promise((resolve) =>
    setTimeout(resolve, 5000)
  );

  return new Response(
    JSON.stringify({
      success: true,
      reply: "Hello from 3001 after 5 seconds",
    }),
    {
      status: 200,
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
    }
  );
}