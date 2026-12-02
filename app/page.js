const frutas = ["Maçã", "Banana", "Laranja", "Uva", "Manga", "Abacaxi"];

export default function Home() {
  return (
    <main>
      <h1>Frutas</h1>
      <ul>
        {frutas.map((fruta) => (
          <li key={fruta}>{fruta}</li>
        ))}
      </ul>
    </main>
  );
}
