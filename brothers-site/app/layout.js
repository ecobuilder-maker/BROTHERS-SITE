export const metadata = {
  title: 'BROTHERS CORRETORA DE CEREAIS LTDA',
  description:
    'Site institucional da BROTHERS CORRETORA DE CEREAIS LTDA, com foco em credibilidade, intermediação comercial e contato direto.',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
