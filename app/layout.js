import './globals.css'

export const metadata = {
  title: 'EvalCards',
  description: 'AI Evaluation Results from the EvalEval Coalition',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
