import Link from "next/link";

export default function CheckoutCanceledPage() {
  return <main className="status-page"><section className="status-card"><p className="eyebrow">Interview Vault</p><h1>No rush. Your experience is still there.</h1><p>Your checkout was not completed. When the platform checkout is available, you can return whenever you are ready.</p><Link className="button" href="/#offer">Return to the offer <span aria-hidden="true">→</span></Link></section></main>;
}
