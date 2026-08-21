import Link from "next/link";

export default function CheckoutSuccessPage() {
  return <main className="status-page"><section className="status-card"><p className="eyebrow">Interview Vault</p><h1>Thank you for stepping in.</h1><p>Your checkout platform will confirm the purchase and delivery details here once it is connected.</p><Link className="button" href="/">Return to Interview Vault <span aria-hidden="true">→</span></Link></section></main>;
}
