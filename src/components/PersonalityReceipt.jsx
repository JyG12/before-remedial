export default function PersonalityReceipt({ personality }) {
  const { name, code, friendGroup, hiddenTalent, toxicTrait } = personality;
  return (
    <article className="personality-receipt" aria-label={`${name} Mama Shop receipt`}>
      <header className="receipt-header">
        <p>Before Remedial</p>
        <h2>Your Mama Shop Receipt</h2>
      </header>

      <dl className="receipt-lines">
        <div><dt>Your match</dt><dd>{name}</dd></div>
        <div><dt>Type</dt><dd>{code}</dd></div>
      </dl>

      <section className="receipt-section"><h3>You in a friend group</h3><p>{friendGroup}</p></section>
      <section className="receipt-section"><h3>Hidden talent</h3><p>{hiddenTalent}</p></section>
      <section className="receipt-section"><h3>Your toxic trait</h3><p>{toxicTrait}</p></section>

      <div className="receipt-barcode" aria-hidden="true" />
      <p className="receipt-id">{code}</p>
      <footer className="receipt-footer">
        <p>Come back anytime!</p>
      </footer>
    </article>
  );
}
