'use client'

import { useState, useEffect } from 'react'

export default function StockAnalysis() {
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState({ current: 0, total: 30 })

  useEffect(() => {
    analyzeStocks()
  }, [])

  const analyzeStocks = async () => {
    try {
      const response = await fetch('/api/analyze')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        const lines = chunk.split('\n\n')

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = JSON.parse(line.slice(6))
            if (data.progress) {
              setProgress(data.progress)
            } else if (data.complete) {
              setAnalysis(data.analysis)
              setLoading(false)
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loadingCard}>
          <h1 style={styles.title}>🔍 Analyzing Pre-Market Gainers</h1>
          <div style={styles.progressBar}>
            <div style={{...styles.progressFill, width: `${(progress.current / progress.total) * 100}%`}} />
          </div>
          <p style={styles.progressText}>
            Analyzing {progress.current} of {progress.total} stocks...
          </p>
          <div style={styles.spinner} />
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div style={styles.container}>
        <div style={styles.errorCard}>
          <h2>Error loading analysis</h2>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>📈 Pre-Market Gainers Analysis</h1>
        <p style={styles.subtitle}>January 30, 2026 - Swing Trading Opportunities</p>
      </header>

      <div style={styles.summaryCard}>
        <h2 style={styles.sectionTitle}>📊 Summary Overview</h2>
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeaderRow}>
                <th style={styles.th}>Ticker</th>
                <th style={styles.th}>Catalyst</th>
                <th style={styles.th}>Quality</th>
                <th style={styles.th}>Sector</th>
                <th style={styles.th}>Market Relevance</th>
              </tr>
            </thead>
            <tbody>
              {analysis.summary.map((stock, idx) => (
                <tr key={idx} style={idx % 2 === 0 ? styles.tableRowEven : styles.tableRowOdd}>
                  <td style={styles.td}><strong>{stock.ticker}</strong></td>
                  <td style={styles.td}>{stock.catalyst}</td>
                  <td style={styles.td}>
                    <span style={getQualityBadge(stock.quality)}>{stock.quality}</span>
                  </td>
                  <td style={styles.td}>{stock.sector}</td>
                  <td style={styles.td}>{stock.relevance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={styles.categoriesSection}>
        {['HIGH', 'MEDIUM', 'LOW'].map(quality => {
          const stocks = analysis.details.filter(s => s.quality === quality)
          if (stocks.length === 0) return null

          return (
            <div key={quality} style={styles.categoryCard}>
              <h2 style={styles.categoryTitle}>
                {quality === 'HIGH' ? '🔥' : quality === 'MEDIUM' ? '⚡' : '💭'} {quality} QUALITY NEWS
              </h2>
              {stocks.map((stock, idx) => (
                <div key={idx} style={styles.stockCard}>
                  <div style={styles.stockHeader}>
                    <h3 style={styles.stockTicker}>{stock.ticker}</h3>
                    <span style={styles.stockSector}>{stock.sector}</span>
                  </div>

                  <div style={styles.stockContent}>
                    <div style={styles.infoRow}>
                      <strong>Catalyst:</strong> {stock.catalyst}
                    </div>

                    <div style={styles.newsSection}>
                      <strong>News & Analysis:</strong>
                      <p style={styles.newsText}>{stock.news}</p>
                    </div>

                    {stock.sources && stock.sources.length > 0 && (
                      <div style={styles.sourcesSection}>
                        <strong>Sources:</strong>
                        <ul style={styles.sourcesList}>
                          {stock.sources.map((source, i) => (
                            <li key={i} style={styles.sourceItem}>
                              <a href={source.url} target="_blank" rel="noopener noreferrer" style={styles.sourceLink}>
                                {source.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div style={styles.relevanceSection}>
                      <strong>Market Relevance:</strong>
                      <p style={styles.relevanceText}>{stock.marketRelevance}</p>
                    </div>

                    <div style={styles.swingSection}>
                      <strong>Swing Trading Outlook:</strong>
                      <p style={styles.swingText}>{stock.swingOutlook}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        })}
      </div>

      <footer style={styles.footer}>
        <p>Analysis generated on January 30, 2026</p>
        <p style={styles.disclaimer}>⚠️ This is for informational purposes only. Not financial advice.</p>
      </footer>
    </div>
  )
}

function getQualityBadge(quality) {
  const baseStyle = {
    padding: '4px 12px',
    borderRadius: '12px',
    fontWeight: 'bold',
    fontSize: '12px',
  }

  if (quality === 'HIGH') {
    return { ...baseStyle, background: '#10b981', color: 'white' }
  } else if (quality === 'MEDIUM') {
    return { ...baseStyle, background: '#f59e0b', color: 'white' }
  } else {
    return { ...baseStyle, background: '#6b7280', color: 'white' }
  }
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)',
    padding: '20px',
    color: '#e5e7eb',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    padding: '30px 20px',
    background: 'linear-gradient(135deg, #1e3a8a 0%, #7e22ce 100%)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  mainTitle: {
    margin: '0 0 10px 0',
    fontSize: '42px',
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    margin: 0,
    fontSize: '18px',
    color: '#d1d5db',
  },
  loadingCard: {
    maxWidth: '600px',
    margin: '100px auto',
    padding: '40px',
    background: 'rgba(30, 41, 59, 0.9)',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  title: {
    color: '#60a5fa',
    marginBottom: '30px',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#1e293b',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '20px',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    transition: 'width 0.3s ease',
  },
  progressText: {
    color: '#94a3b8',
    fontSize: '16px',
  },
  spinner: {
    margin: '30px auto 0',
    width: '50px',
    height: '50px',
    border: '4px solid #1e293b',
    borderTop: '4px solid #60a5fa',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  summaryCard: {
    background: 'rgba(30, 41, 59, 0.9)',
    borderRadius: '16px',
    padding: '30px',
    marginBottom: '30px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  sectionTitle: {
    margin: '0 0 20px 0',
    color: '#60a5fa',
    fontSize: '28px',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  tableHeaderRow: {
    background: '#1e293b',
  },
  th: {
    padding: '12px',
    textAlign: 'left',
    fontWeight: 'bold',
    color: '#60a5fa',
    borderBottom: '2px solid #334155',
  },
  tableRowEven: {
    background: 'rgba(15, 23, 42, 0.5)',
  },
  tableRowOdd: {
    background: 'rgba(30, 41, 59, 0.3)',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #334155',
  },
  categoriesSection: {
    marginBottom: '40px',
  },
  categoryCard: {
    marginBottom: '30px',
    background: 'rgba(30, 41, 59, 0.6)',
    borderRadius: '16px',
    padding: '20px',
  },
  categoryTitle: {
    margin: '0 0 20px 0',
    color: '#60a5fa',
    fontSize: '24px',
    borderBottom: '2px solid #334155',
    paddingBottom: '10px',
  },
  stockCard: {
    background: 'rgba(15, 23, 42, 0.8)',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
    border: '1px solid #334155',
  },
  stockHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    borderBottom: '1px solid #334155',
    paddingBottom: '10px',
  },
  stockTicker: {
    margin: 0,
    fontSize: '24px',
    color: '#60a5fa',
  },
  stockSector: {
    padding: '4px 12px',
    background: '#1e3a8a',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#93c5fd',
  },
  stockContent: {
    lineHeight: 1.6,
  },
  infoRow: {
    marginBottom: '15px',
    color: '#d1d5db',
  },
  newsSection: {
    marginBottom: '15px',
  },
  newsText: {
    margin: '8px 0',
    color: '#d1d5db',
    lineHeight: 1.8,
  },
  sourcesSection: {
    marginBottom: '15px',
  },
  sourcesList: {
    margin: '8px 0',
    paddingLeft: '20px',
  },
  sourceItem: {
    marginBottom: '5px',
  },
  sourceLink: {
    color: '#60a5fa',
    textDecoration: 'none',
  },
  relevanceSection: {
    marginBottom: '15px',
    padding: '12px',
    background: 'rgba(30, 58, 138, 0.3)',
    borderRadius: '8px',
    borderLeft: '3px solid #3b82f6',
  },
  relevanceText: {
    margin: '8px 0 0 0',
    color: '#d1d5db',
  },
  swingSection: {
    padding: '12px',
    background: 'rgba(126, 34, 206, 0.2)',
    borderRadius: '8px',
    borderLeft: '3px solid #a855f7',
  },
  swingText: {
    margin: '8px 0 0 0',
    color: '#d1d5db',
  },
  footer: {
    textAlign: 'center',
    padding: '30px',
    color: '#6b7280',
    fontSize: '14px',
  },
  disclaimer: {
    marginTop: '10px',
    color: '#ef4444',
    fontWeight: 'bold',
  },
  errorCard: {
    maxWidth: '600px',
    margin: '100px auto',
    padding: '40px',
    background: 'rgba(30, 41, 59, 0.9)',
    borderRadius: '16px',
    textAlign: 'center',
    color: '#ef4444',
  },
}
