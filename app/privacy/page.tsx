export default function Privacy() {
  return (
    <div className="ticket mx-auto max-w-xl space-y-3 text-sm">
      <h1 className="font-display text-2xl font-bold">Privacy</h1>
      <p>When you post a review we store your rating, your comment, any dish and tags you add, the time, and your name if you type one. Everyone can see these.</p>
      <p>When you report a review we store the reason and the time.</p>
      <p>To limit spam we also store a scrambled fingerprint of your network address with each review and report. We do not store the address itself.</p>
      <p>A review reported by three different people is hidden.</p>
      <p>Dish photos load from Wikimedia Commons, so your browser contacts Wikimedia to show them.</p>
      <p>There are no accounts, and the app sets no tracking cookies. Our hosting and database providers (Vercel and Neon) process requests to run the site.</p>
    </div>
  );
}
