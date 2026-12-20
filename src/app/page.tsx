import Image from "next/image";
import { Header } from "@/components/organisms/Header";
import { ProductGrid } from "@/components/organisms/ProductGrid";
import { Footer } from "@/components/organisms/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* Hero Split Section */}
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Haute Parfumerie · Édition 2026</p>
            <h1 className={styles.heroTitle} id="hero-title">
              L’art du sillage singulier.
            </h1>
            <p className={styles.heroLead}>
              Six eaux et extraits de parfum façonnés à partir de matières premières naturelles, macérés lentement pour une tenue lumineuse et intemporelle.
            </p>
            <div className={styles.heroActions}>
              <a href="#catalog-title" className={styles.heroPrimaryBtn}>
                Explorer la collection
              </a>
              <a href="#la-maison" className={styles.heroSecondaryLink}>
                Découvrir la maison
              </a>
            </div>
          </div>

          <div className={styles.heroMedia}>
            <div className={styles.heroImagePrimary}>
              <Image
                src="/images/ambre-solaire.jpg"
                alt="Flacon Matelor Ambre Solaire sur pierre de travertin"
                fill
                priority
                sizes="(max-width: 900px) 60vw, 380px"
                className={styles.coverImage}
              />
            </div>
            <div className={styles.heroImageSecondary}>
              <Image
                src="/images/neroli-blanc.jpg"
                alt="Flacon Matelor Néroli Blanc et fleur d'oranger"
                fill
                priority
                sizes="(max-width: 900px) 40vw, 240px"
                className={styles.coverImage}
              />
            </div>
          </div>
        </section>

        {/* Quiet Typographic Trust Strip */}
        <div className={styles.trustStrip}>
          <div className={styles.trustInner}>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>Essences naturelles</span>
              <span className={styles.trustText}>Matières nobles sélectionnées</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>Livraison offerte</span>
              <span className={styles.trustText}>Dès le premier flacon</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustTitle}>Deux échantillons offerts</span>
              <span className={styles.trustText}>Glissés dans chaque coffret</span>
            </div>
          </div>
        </div>

        {/* Featured Collection Grid (Max 2 per row, horizontal scroll on mobile) */}
        <section className={styles.catalog} aria-labelledby="catalog-title">
          <div className={styles.catalogHeader}>
            <div>
              <p className={styles.eyebrow}>Sélection</p>
              <h2 className={styles.sectionTitle} id="catalog-title">
                La Collection
              </h2>
            </div>
            <p className={styles.catalogLead}>
              Survolez pour zoomer, ou cliquez sur un flacon pour explorer sa pyramide olfactive.
            </p>
          </div>
          <ProductGrid />
        </section>

        {/* Story & Savoir-Faire Band */}
        <section
          className={styles.storyBand}
          id="la-maison"
          aria-labelledby="story-title"
        >
          <div className={styles.storyInner}>
            <div className={styles.storyMedia}>
              <Image
                src="/images/bois-ecorce.jpg"
                alt="Flacon Matelor Bois d'Écorce et santal brut"
                fill
                sizes="(max-width: 900px) 100vw, 520px"
                className={styles.coverImage}
              />
            </div>

            <div className={styles.storyCopy}>
              <p className={styles.eyebrow}>La Maison Matelor</p>
              <h2 className={styles.storyTitle} id="story-title">
                Des matières nobles, macérées lentement.
              </h2>
              <p className={styles.storyText}>
                Entre rigueur botanique et poésie minérale, Matelor compose des parfums sans artifice. Chaque création privilégie l’équilibre juste entre intensité du fond et clarté des premières notes.
              </p>

              <div className={styles.pillars} id="savoir-faire">
                <div className={styles.pillarRow}>
                  <span className={styles.pillarNum}>01</span>
                  <div>
                    <h3 className={styles.pillarTitle}>Matières d’exception</h3>
                    <p className={styles.pillarText}>
                      Benjoin de Siam, rose de Damas, bois de cèdre et néroli récoltés à maturité.
                    </p>
                  </div>
                </div>
                <div className={styles.pillarRow}>
                  <span className={styles.pillarNum}>02</span>
                  <div>
                    <h3 className={styles.pillarTitle}>Macération patiente</h3>
                    <p className={styles.pillarText}>
                      Six semaines de repos en petite série pour un sillage rond et harmonieux.
                    </p>
                  </div>
                </div>
                <div className={styles.pillarRow}>
                  <span className={styles.pillarNum}>03</span>
                  <div>
                    <h3 className={styles.pillarTitle}>Flacons durables</h3>
                    <p className={styles.pillarText}>
                      Verre épais sérigraphié et capots lourds conçus pour durer et se recharger.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
