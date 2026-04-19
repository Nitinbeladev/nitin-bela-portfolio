export function Footer() {
  return (
    <footer className="w-full border-t border-border-default py-8 mt-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-text-muted">
        <p>© {new Date().getFullYear()} Nitin Bela. All rights reserved.</p>
        <p>Designed & built by Nitin Bela</p>
      </div>
    </footer>
  );
}
