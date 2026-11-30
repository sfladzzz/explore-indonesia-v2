import { Link } from "react-router-dom"
import Hero from "../components/Hero/Hero"
import FeaturedDestinationCard from "../components/FeaturedDestinationCard/FeaturedDestinationCard"
import RegionExplore from "../components/RegionExplore/RegionExplore"
import Principles from "../components/Principles/Principles"
import PageTransition from "../components/PageTransition/PageTransition"

function Home() {
    return (
        <PageTransition>
            <main>
                <Hero />
                <RegionExplore />
                <FeaturedDestinationCard />
                <Principles />

                <section className="border-t border-line px-6 py-16 md:py-24">
                    <div className="mx-auto max-w-7xl">
                        <h2 className="max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">
                            Siap menentukan tujuan berikutnya?
                        </h2>

                        <Link
                            to="/explore"
                            className="mt-8 inline-block rounded-full bg-brand px-7 py-3.5 font-medium text-on-brand transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            Jelajahi destinasi
                        </Link>
                    </div>
                </section>
            </main>
        </PageTransition>
    )
}

export default Home
