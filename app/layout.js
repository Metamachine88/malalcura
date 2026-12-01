import "./globals.css";

export const metadata = {
  title: "Malalcura | Constructora en Valparaíso",
  description: "Especialistas en ventanas y termopaneles. Construcción de casas, remodelaciones, terminaciones y mueblería a medida en Valparaíso.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
