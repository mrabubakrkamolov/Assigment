import Hero from "../components/Hero";
import { stats } from "../data";

function Home() {
  return (
    <>
      <Hero />

      <section className="home-stats-section">
        <div className="section-container">
          <div className="home-stats-heading">
            <p>AT A GLANCE</p>
            <span>BY THE NUMBERS</span>
          </div>

          <div className="home-stats">
            {stats.map((stat, index) => (
              <article className="home-stat" key={stat.label}>
                <span className="home-stat-index">
                  0{index + 1}
                </span>

                <strong>{stat.value}</strong>
                <h3>{stat.label}</h3>
                <p>{stat.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
