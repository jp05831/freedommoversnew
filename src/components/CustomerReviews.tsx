import VerticalMarqueeDemo from "@/components/ui/marquee-03";
import { socials } from "@/data/socials";
import styles from "./CustomerReviews.module.css";

const yelpProfile = socials.find(profile => profile.name === "Yelp");

export default function CustomerReviews() {
  return (
    <section id="customer-testimonials" className={styles.section} aria-labelledby="customer-testimonials-heading">
      <div className={styles.inner}>
        <h2 id="customer-testimonials-heading" className={styles.title}>Customer Reviews</h2>
        <p className={styles.description}>Five-star Yelp reviews from our Pennsylvania moves</p>
        <VerticalMarqueeDemo />
        {yelpProfile && <a className={`reference-button reference-button-outline ${styles.link}`} href={yelpProfile.href}>Read the full reviews on Yelp <span aria-hidden="true">↗</span></a>}
      </div>
    </section>
  );
}
