import styles from "./styles.module.css";

import { Link } from "react-router";
import { SocialLinks } from "../../../shared/components/social-links/SocialLinks";

export function HomeHero() {
  return (
    <section className={`${styles.hero} page-hero`}>
      <h1>
        I build web software <br /> that stays simple to run.
      </h1>
      <p>
        Three years of agency web development taught me to favor clean
        architecture. I'm currently diving into C# and .NET in Sweden and
        looking for an internship for April–July 2027.
      </p>

      <Link to="#contact" className="btn">
        <span>Get in touch</span>
      </Link>
      <SocialLinks placement="hero" />
    </section>
  );
}
