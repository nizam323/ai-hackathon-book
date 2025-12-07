import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="Learn Physical AI, Robotics, and Humanoid AI Systems">
      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <h1 className="hero__title">Physical AI & Humanoid Robotics</h1>
          <p className="hero__subtitle">Learn the next-generation AI systems for the physical world</p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/introduction">
              📖 Read the Book
            </Link>
          </div>
        </div>
      </header>
    </Layout>
  );
}
