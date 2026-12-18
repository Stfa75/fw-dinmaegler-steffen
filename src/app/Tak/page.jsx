export default async function TakPage({ searchParams }) {
  const { email } = await searchParams;

  return (
    <main>
      <h1>Tak for din tilmelding!</h1>
      <p>Vi har sendt en takkemail til {email || "din indbakke"}.</p>
    </main>
  );
}