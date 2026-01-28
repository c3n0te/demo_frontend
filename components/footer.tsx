export default function Footer() {
  return (
    <footer className="dark p-4 text-center text-white">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Mercury</p>
      </div>
    </footer>
  );
}
