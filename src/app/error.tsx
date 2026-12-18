'use client';
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="section internal-hero"><div className="wrap"><h1>Something interrupted<br /><em>this page.</em></h1><p>Please try loading it again.</p><button className="button" onClick={reset}>Try again</button></div></section>; }
