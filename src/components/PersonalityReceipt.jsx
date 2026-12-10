export default function PersonalityReceipt({ personality }) {
  const { name, code, friendGroup, hiddenTalent, toxicTrait } = personality;
  return (
    <article className="personality-receipt" aria-label={`${name} Mama Shop receipt`}>
      <header className="receipt-header">
        <p>Got $2?</p>
        <h2>Mama Shop Receipt</h2>
      </header>

      <dl className="receipt-lines">
        <div><dt>Item</dt><dd>{name}</dd></div>
        <div><dt>Type</dt><dd>{code}</dd></div>
        <div><dt>Price</dt><dd>$2.00</dd></div>
      </dl>

      <section className="receipt-section"><h3>You in a friend group</h3><p>{friendGroup}</p></section>
      <section className="receipt-section"><h3>Hidden talent</h3><p>{hiddenTalent}</p></section>
      <section className="receipt-section"><h3>Your toxic trait</h3><p>{toxicTrait}</p></section>

      <dl className="receipt-lines receipt-payment">
        <div><dt>Total</dt><dd>$2.00</dd></div>
        <div><dt>Cash</dt><dd>$2.00</dd></div>
        <div><dt>Change</dt><dd>$0.00</dd></div>
      </dl>

      <div className="receipt-barcode" aria-hidden="true" />
      <p className="receipt-id">GOT2-{code}</p>
      <footer className="receipt-footer">
        <p>Thank you for shopping!</p>
        <p>No refunds on personalities.</p>
      </footer>
    </article>
  );
}
