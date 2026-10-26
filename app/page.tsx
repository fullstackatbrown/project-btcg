import Landing from "./components/Landing";
import MailingList from "./components/MailingList";
import MeetOurTeam from "./components/MeetOurTeam";
import WhereWeGo from "./components/WhereWeGo";
import OurClients from "./ourClients";

export default function Home() {
  return (
    <main className="flex-1">
      <Landing />
      <MeetOurTeam />
      <OurClients />
      <WhereWeGo />
      <MailingList />
    </main>
  );
}