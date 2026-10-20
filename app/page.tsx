import Landing from "./components/Landing";
import OurClients from "./ourClients";

export default function Home() {
  return (
    <main className="flex-1">
      <Landing />
      <OurClients />
    </main>
  );
}