/** 404 усередині сайту, наприклад для чернетки чи невідомого кейсу. */
export default function NotFound() {
  return (
    <div className="flex flex-col gap-4 py-8">
      <h1 className="font-display text-heading">404</h1>
      <p className="text-body text-ink-muted">Сторінку не знайдено.</p>
    </div>
  );
}
