import styles from "./styles.module.css";

export function About() {
  return (
    <section id="about" className="content-section">
      <h2>About</h2>
      <div className={styles.content}>
        <img
          className={styles.portrait}
          src="/images/johannes-hernehult.webp"
          alt="Johannes Hernehult"
          width={300}
          height={300}
        />
        <div className={styles.bio}>
          <p>
            After three years of building and looking after 20+ sites at an
            agency, I wanted to move beyond the frontend and own the whole
            stack. These days I’m studying full-stack development in Sweden,
            building on that hands-on experience ahead of my internship in
            April–July 2027.
          </p>
          <p>
            Whether I’m organizing a React app or setting up a Linux VPS, I
            stick to the same rule: keep it simple. I like feature-based
            folders, few dependencies, and vanilla CSS. That mindset shaped
            Count Your Bites, a lightweight calorie tracker I built to solve a
            daily annoyance for my wife and me. A couple of friends use it too,
            and it’s next on my list for a cleaner rewrite.
          </p>
          <p>
            Away from the screen, I’m usually spending time with my family, out
            for a run, or at the outdoor gym. I also love baking. Regular
            cooking, on the other hand, I’ll happily skip.
          </p>
        </div>
      </div>
    </section>
  );
}
