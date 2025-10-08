import "./styles/global.css";

export const metadata = {
  title: "Depósito de Ideias",
  description: "Criado por Allan Richard"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
