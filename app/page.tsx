import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Agenda } from "./components/Agenda";
import { Details } from "./components/Details";
import { RsvpForm } from "./components/RsvpForm";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Agenda />
        <Details />
        <section id="rsvp" className="border-b border-zinc-200 bg-zinc-50">
          <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              RSVP
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Request your seat
            </h2>
            <p className="mt-4 max-w-xl text-base text-zinc-600">
              Seats are limited. Tell us a bit about you and we&rsquo;ll send
              the calendar invite if you&rsquo;re a fit for the room.
            </p>
            <div className="mt-10">
              <RsvpForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
