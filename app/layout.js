export const metadata = {
  title: 'Pre-Market Gainers Analysis',
  description: 'Stock news and catalyst analysis for swing trading',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif', background: '#0a0e27' }}>
        {children}
      </body>
    </html>
  )
}
