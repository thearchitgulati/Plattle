export default function Privacy() {
  return (
    <div className="ticket mx-auto max-w-xl space-y-3 text-sm">
      <h1 className="font-display text-2xl font-bold">Privacy</h1>
      <p>When you post a review we store your rating, your comment, any dish and tags you add, the time, and your name if you type one. Everyone can see these.</p>
      <p>When you report a review we store the reason and the time.</p>
      <p>To limit spam we also store a scrambled fingerprint of your network address with each review and report. We do not store the address itself.</p>
      <p>A review reported by three different people is hidden.</p>
      <p>Dish photos load from Unsplash, so your browser contacts Unsplash to show them.</p>
      <p>To show you the right city, our host guesses it from your network address, and we remember your choice in one cookie on your device. If you tap “Use my location”, your position stays in your browser and is not sent to us.</p>
      <p>There are no accounts, and the app sets no tracking cookies. Our hosting and database providers (Vercel and Neon) process requests to run the site.</p>
    </div>
  );
}
