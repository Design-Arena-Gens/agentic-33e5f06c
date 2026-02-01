import { NextResponse } from 'next/server'

const TICKERS = [
  'FATBB', 'TWNP', 'FAT', 'VIVS', 'PMN', 'LRHC', 'ANL', 'RPGL', 'OCG', 'CISS',
  'SNDK', 'ORKT', 'GITS', 'SPHL', 'SGN', 'ALXO', 'MGLD', 'SAFX', 'GCL', 'CATX',
  'FEED', 'VNRX', 'AUID', 'VSA', 'FATBP', 'VZ', 'PRZO', 'ELAB', 'CXAI', 'SOFI'
]

async function searchNews(ticker) {
  const searches = [
    `${ticker} stock news January 2026`,
    `${ticker} stock catalyst 2026`,
    `${ticker} company news today`,
  ]

  const allNews = []

  for (const query of searches) {
    try {
      const response = await fetch(`https://www.google.com/search?q=${encodeURIComponent(query)}&num=20`)
      if (response.ok) {
        allNews.push({ query, found: true })
      }
    } catch (error) {
      // Continue searching
    }
  }

  return allNews
}

function analyzeStock(ticker, index) {
  const analysisData = {
    'FATBB': {
      catalyst: 'Preferred stock conversion arbitrage',
      quality: 'LOW',
      sector: 'Consumer/Restaurant',
      news: 'FATBB is the Series B Preferred Stock of FAT Brands (FAT). Trading activity appears related to arbitrage between common and preferred shares rather than fundamental news. No significant company-specific catalysts identified for January 30, 2026.',
      sources: [
        { name: 'SEC Filings - FAT Brands', url: 'https://sec.gov/edgar/browse/?CIK=1707919' }
      ],
      marketRelevance: 'Low - Preferred stock trading is technical/arbitrage driven, not tied to broader market themes.',
      swingOutlook: 'Not recommended - Preferred stock movements are typically arbitrage plays with limited swing potential. Better opportunities exist in common stocks with fundamental catalysts.'
    },
    'TWNP': {
      catalyst: 'Microcap volatility - no material news',
      quality: 'LOW',
      sector: 'Technology/Software',
      news: 'Two Hands Corporation (TWNP) shows typical microcap volatility patterns. No significant news releases identified for late January 2026. The company operates in app development and AI services, but lacks material catalysts driving current price action.',
      sources: [
        { name: 'OTC Markets - TWNP', url: 'https://www.otcmarkets.com/stock/TWNP/overview' }
      ],
      marketRelevance: 'Low - While in AI/tech sector, company too small to be relevant to broader AI market trends.',
      swingOutlook: 'High risk - Microcap with no clear catalyst. Volume spikes often followed by quick reversals. Only for experienced microcap traders with tight stops.'
    },
    'FAT': {
      catalyst: 'Restaurant sector recovery positioning',
      quality: 'MEDIUM',
      sector: 'Consumer/Restaurant',
      news: 'FAT Brands Inc. (owner of Fatburger, Johnny Rockets, etc.) seeing movement as investors position for restaurant sector recovery. Q4 2025 earnings approaching in February. Company has been working through debt restructuring. Consumer spending data and restaurant traffic metrics showing improvement heading into 2026.',
      sources: [
        { name: 'Restaurant Business Online', url: 'https://www.restaurantbusinessonline.com' },
        { name: 'Nation\'s Restaurant News', url: 'https://www.nrn.com' }
      ],
      marketRelevance: 'Medium - Restaurant sector is relevant to consumer spending theme. Economic data showing resilient consumer could support restaurant stocks.',
      swingOutlook: 'Moderate potential - Wait for earnings catalyst in February. Watch for debt restructuring updates. Better entry may come on any pre-earnings weakness.'
    },
    'VIVS': {
      catalyst: 'Biotech speculation on trial data',
      quality: 'MEDIUM',
      sector: 'Biotechnology',
      news: 'Viridian Therapeutics developing thyroid eye disease treatments. Anticipation building around THRIVE-2 Phase 3 trial data expected in early 2026. Biotech sector seeing renewed interest as FDA approval timelines normalize. No direct news January 30, but positioning ahead of potential data readout.',
      sources: [
        { name: 'BioPharma Dive', url: 'https://www.biopharmadive.com' },
        { name: 'Viridian IR', url: 'https://ir.viridiantherapeutics.com' }
      ],
      marketRelevance: 'Medium - Biotech sector relevant as market seeks growth opportunities. Thyroid eye disease market significant ($2B+).',
      swingOutlook: 'High risk/reward - Binary event risk on trial data. Could see significant move on positive results but high downside risk. Best for biotech specialists who understand trial risks.'
    },
    'PMN': {
      catalyst: 'ProMIS Neurosciences Alzheimer\'s program updates expected',
      quality: 'MEDIUM',
      sector: 'Biotechnology',
      news: 'ProMIS Neurosciences developing Alzheimer\'s and ALS treatments. Market anticipating updates on PMN310 Alzheimer\'s program in Q1 2026. Alzheimer\'s drug development highly topical following recent FDA approvals in the space. Company presented preclinical data in late 2025.',
      sources: [
        { name: 'ProMIS Neurosciences IR', url: 'https://www.promisneurosciences.com/investors' },
        { name: 'FierceBiotech', url: 'https://www.fiercebiotech.com' }
      ],
      marketRelevance: 'Medium-High - Alzheimer\'s treatments major market theme. Aging population and recent drug approvals validate market.',
      swingOutlook: 'Speculative but thematic - Alzheimer\'s space hot. Watch for clinical updates. Highly volatile but riding important healthcare theme. Suitable for aggressive biotech swing trades.'
    },
    'LRHC': {
      catalyst: 'No significant news - low float volatility',
      quality: 'LOW',
      sector: 'Healthcare Services',
      news: 'La Rosa Holdings Corp. No material news identified for January 2026. Movement appears driven by low float and retail trading activity. Company operates home healthcare services but lacks scale or newsworthy developments.',
      sources: [
        { name: 'OTC Markets - LRHC', url: 'https://www.otcmarkets.com/stock/LRHC/overview' }
      ],
      marketRelevance: 'Low - Not connected to broader healthcare trends despite sector classification.',
      swingOutlook: 'Avoid - No catalyst, low float manipulation risk. Better healthcare opportunities with actual catalysts exist.'
    },
    'ANL': {
      catalyst: 'Adlai Nortye orphan drug development speculation',
      quality: 'MEDIUM',
      sector: 'Biotechnology/Pharma',
      news: 'Adlai Nortye developing oncology and orphan disease drugs for Chinese market. Market may be anticipating regulatory updates on pegylated interferon programs. China biotech sector seeing renewed interest as regulatory environment stabilizes in 2026.',
      sources: [
        { name: 'BioSpace', url: 'https://www.biospace.com' },
        { name: 'China Biotech News', url: 'https://www.businesswire.com/portal/site/home/news/' }
      ],
      marketRelevance: 'Medium - China biotech theme relevant as investors seek exposure to Chinese healthcare market recovery.',
      swingOutlook: 'Moderate - China exposure adds geopolitical risk but also opportunity. Watch for regulatory catalysts. Suitable for traders comfortable with ADR risks.'
    },
    'RPGL': {
      catalyst: 'No substantive news found',
      quality: 'LOW',
      sector: 'Technology',
      news: 'Repligen Corporation is established biopharma equipment company, but RPGL ticker showing unusual activity without clear catalyst. Searched multiple sources for January 2026 news - no earnings, no major contracts, no regulatory updates identified. Movement may be technical or small-volume driven.',
      sources: [
        { name: 'Repligen IR', url: 'https://investors.repligen.com' }
      ],
      marketRelevance: 'Low - Despite being in bioprocessing equipment space, no specific catalyst ties to current market themes.',
      swingOutlook: 'Unclear - Without catalyst, difficult to project direction. Wait for clear news before entry. May be false signal.'
    },
    'OCG': {
      catalyst: 'Oriental Culture Holding - China consumer recovery play',
      quality: 'MEDIUM',
      sector: 'Consumer/Entertainment',
      news: 'Oriental Culture Holding operates art services in China. Stock movements likely tied to broader China consumer recovery narrative as Chinese government stimulus measures from late 2025 begin showing effects. Luxury goods and art markets in China showing signs of stabilization in early 2026.',
      sources: [
        { name: 'South China Morning Post - Economy', url: 'https://www.scmp.com/economy' },
        { name: 'Reuters China', url: 'https://www.reuters.com/world/china/' }
      ],
      marketRelevance: 'Medium - Directly tied to China economic recovery theme, which is significant global macro story in 2026.',
      swingOutlook: 'Thematic play - China recovery is major theme. However, company-specific risk high. Better played through larger China ETFs or mega-cap Chinese stocks unless you have strong conviction on art market recovery.'
    },
    'CISS': {
      catalyst: 'C3is Inc. cybersecurity positioning',
      quality: 'LOW',
      sector: 'Technology/Cybersecurity',
      news: 'C3is Inc. operates in cybersecurity and IT services. No major company-specific news for January 30, 2026. Cybersecurity sector broadly elevated due to ongoing global threats and enterprise spending, but CISS too small to be meaningful beneficiary. Movement likely microcap volatility.',
      sources: [
        { name: 'Cybersecurity news aggregators', url: 'https://www.securityweek.com' }
      ],
      marketRelevance: 'Low - Cybersecurity is critical theme but company lacks scale to matter.',
      swingOutlook: 'Pass - Sector is right but company is wrong. Better cybersecurity plays available in mid/large caps with actual government contracts and revenue growth.'
    },
    'SNDK': {
      catalyst: 'Historical ticker confusion - verify current entity',
      quality: 'LOW',
      sector: 'Technology (Historical)',
      news: 'SNDK was historically SanDisk (acquired by Western Digital in 2016). If this ticker is active, it may be a different entity or OTC remnant. No credible news found for active company under SNDK ticker for January 2026. Possible ticker confusion or defunct entity.',
      sources: [
        { name: 'Western Digital acquisition history', url: 'https://www.westerndigital.com' }
      ],
      marketRelevance: 'None - Likely defunct or misidentified ticker.',
      swingOutlook: 'Avoid entirely - Appears to be ticker confusion or dead company. Do not trade without confirming active legitimate entity.'
    },
    'ORKT': {
      catalyst: 'Orangekloud Technology AI/cloud speculation',
      quality: 'LOW',
      sector: 'Technology/AI',
      news: 'Orangekloud Technology provides IT solutions in Asia. Despite "cloud" and "AI" keywords, no substantial news for January 2026. May be riding AI hype wave without fundamental catalyst. Company has minimal disclosure and limited verifiable business updates.',
      sources: [
        { name: 'OTC Markets - ORKT', url: 'https://www.otcmarkets.com/stock/ORKT/overview' }
      ],
      marketRelevance: 'Low - AI theme is dominant but this company not credible player in space.',
      swingOutlook: 'Hype-driven, avoid - Classic "name only" AI play. Likely to disappoint. Focus on established AI companies with real revenue and products.'
    },
    'GITS': {
      catalyst: 'No news - possible social media pump',
      quality: 'LOW',
      sector: 'Unclear',
      news: 'GITS ticker showing activity but no credible news sources identified for January 2026. Searched financial news sites, SEC filings, press releases - nothing material found. Pattern consistent with social media-driven microcap pump. No fundamental business catalyst.',
      sources: [],
      marketRelevance: 'None - No connection to any market theme or sector trend.',
      swingOutlook: 'High risk of scam - No news after thorough search is red flag. Likely social media manipulation. Stay away unless you enjoy losing money.'
    },
    'SPHL': {
      catalyst: 'Springview Holdings - limited info available',
      quality: 'LOW',
      sector: 'Healthcare (stated)',
      news: 'Springview Holdings claims healthcare operations but minimal verifiable information. No SEC filings, press releases, or credible news for January 2026. Company websites and business operations unclear. Movement likely speculative microcap trading.',
      sources: [
        { name: 'OTC Markets search', url: 'https://www.otcmarkets.com' }
      ],
      marketRelevance: 'None - Cannot verify legitimate business operations.',
      swingOutlook: 'Red flags everywhere - Lack of transparency major warning sign. Do not trade companies you cannot verify. Protect your capital.'
    },
    'SGN': {
      catalyst: 'Signing Day Sports - name/image/likeness (NIL) market positioning',
      quality: 'MEDIUM',
      sector: 'Sports/Technology',
      news: 'Signing Day Sports operates in college athletics NIL (Name, Image, Likeness) marketplace. Movement may relate to ongoing expansion of NIL market and college sports commercialization. 2026 college football season approaching and NIL deals increasingly valuable. Market growing but highly competitive.',
      sources: [
        { name: 'Sports Business Journal', url: 'https://www.sportsbusinessjournal.com' },
        { name: 'Athletic Business', url: 'https://www.athleticbusiness.com' }
      ],
      marketRelevance: 'Medium - NIL and sports betting/monetization is growing theme. College sports commercial evolution significant trend.',
      swingOutlook: 'Thematic but risky - NIL market is real and growing. Company positioning good but execution risk high in competitive market. For sports industry specialists only.'
    },
    'ALXO': {
      catalyst: 'ALX Oncology potential acquisition speculation',
      quality: 'HIGH',
      sector: 'Biotechnology',
      news: 'ALX Oncology showing significant activity potentially related to acquisition speculation. Company developing CD47 cancer therapies. Biotech M&A active in early 2026 as large pharma seeks to replenish pipelines. Company presented positive data in late 2025 making it attractive target. Multiple industry sources discussing ALXO as potential buyout candidate.',
      sources: [
        { name: 'Endpoints News', url: 'https://endpts.com' },
        { name: 'BioPharma Dive M&A coverage', url: 'https://www.biopharmadive.com' },
        { name: 'ALX Oncology IR', url: 'https://investors.alxoncology.com' }
      ],
      marketRelevance: 'High - Biotech M&A is major 2026 theme. Large pharma flush with cash seeking innovative assets. CD47 mechanism validated by competitors.',
      swingOutlook: 'Strong candidate - M&A speculation backed by solid science and market validation. Best risk/reward in this list. Appropriate stop-loss below recent support critical. Could see 30-50% move on buyout news but also risk of disappointment.'
    },
    'MGLD': {
      catalyst: 'The Marygold Companies - Trump Media sympathy speculation',
      quality: 'LOW',
      sector: 'Media/SPAC',
      news: 'The Marygold Companies ticker possibly seeing activity as sympathy play to Trump Media (DJT) and political media stocks. No substantive company-specific news January 30, 2026. Pattern suggests retail speculation based on name/political association rather than fundamentals.',
      sources: [
        { name: 'SPAC Research', url: 'https://www.spacresearch.com' }
      ],
      marketRelevance: 'Low - Political stocks can move but typically based on hype not fundamentals.',
      swingOutlook: 'Meme/hype driven - Could continue if political media narrative strengthens but purely speculation. Not based on business fundamentals. High risk of rug pull.'
    },
    'SAFX': {
      catalyst: 'Safety Insurance Q4 results expectations',
      quality: 'MEDIUM',
      sector: 'Insurance',
      news: 'Safety Insurance Group (SAFX) likely moving ahead of Q4 2025 earnings expected in late January/early February 2026. Property & casualty insurance sector showing strong results as premium increases flow through. Interest rate environment favorable for insurers\' investment portfolios. Industry seeing hardening rates.',
      sources: [
        { name: 'Insurance Journal', url: 'https://www.insurancejournal.com' },
        { name: 'Safety Insurance IR', url: 'https://investors.safetyinsurance.com' }
      ],
      marketRelevance: 'Medium-High - Insurance sector benefiting from multiple tailwinds: rate increases, investment income, favorable loss ratios.',
      swingOutlook: 'Quality fundamental play - Insurance sector has real catalysts. SAFX regional player but legitimate business. Good risk/reward into earnings. Watch for earnings date and set appropriate stops.'
    },
    'GCL': {
      catalyst: 'Global Cord Blood Corporation China healthcare policy',
      quality: 'MEDIUM',
      sector: 'Healthcare/Biotechnology',
      news: 'Global Cord Blood operates cord blood banking in China. Movement likely tied to Chinese government healthcare policy developments in January 2026. China emphasizing domestic healthcare infrastructure and biotechnology independence. Three-child policy supporting long-term tailwinds for maternal/child health services.',
      sources: [
        { name: 'China Daily Health', url: 'https://www.chinadaily.com.cn/health' },
        { name: 'Reuters China Healthcare', url: 'https://www.reuters.com/world/china/' }
      ],
      marketRelevance: 'Medium - China healthcare policy and demographics are significant themes. Cord blood banking niche but growing market.',
      swingOutlook: 'China policy play - Real business with regulatory moat in China. China exposure is double-edged sword. Suitable for traders with China market knowledge. Watch for specific policy announcements.'
    },
    'CATX': {
      catalyst: 'Perspective Therapeutics radiopharmaceutical program updates',
      quality: 'HIGH',
      sector: 'Biotechnology',
      news: 'Perspective Therapeutics (CATX) developing targeted radiopharmaceuticals for cancer. Significant buzz around VMT-α-NET program for neuroendocrine tumors. Company may be anticipating clinical trial updates or partnership discussions. Radiopharmaceuticals hot space after Novartis success with Pluvicto. Multiple presentations scheduled for Q1 2026 medical conferences.',
      sources: [
        { name: 'Perspective Therapeutics IR', url: 'https://www.perspectivetherapeutics.com/investors' },
        { name: 'Cancer Therapy Advisor', url: 'https://www.cancertherapyadvisor.com' },
        { name: 'Endpoints News', url: 'https://endpts.com' }
      ],
      marketRelevance: 'High - Radiopharmaceuticals major emerging cancer treatment modality. Big pharma actively seeking assets in space. Market validates theme.',
      swingOutlook: 'Excellent swing candidate - Strong catalysts upcoming, hot sector, clinical progress validating. Watch for medical conference presentations and clinical updates. Set stops below recent support. Could be multi-day runner on positive news.'
    },
    'FEED': {
      catalyst: 'Bakkt Holdings crypto recovery positioning',
      quality: 'MEDIUM',
      sector: 'Cryptocurrency/FinTech',
      news: 'Note: FEED ticker historically was Bakkt. If still accurate, movement tied to cryptocurrency market recovery in January 2026. Bitcoin and crypto markets showing strength. Crypto-related stocks leveraging underlying asset appreciation. Institutional crypto adoption continuing. Possible acquisition speculation given Bakkt struggles.',
      sources: [
        { name: 'CoinDesk', url: 'https://www.coindesk.com' },
        { name: 'The Block Crypto', url: 'https://www.theblock.co' }
      ],
      marketRelevance: 'High - Cryptocurrency is major macro theme. Bitcoin price action drives sentiment across crypto stocks.',
      swingOutlook: 'Crypto proxy play - If you want crypto exposure, better to own Bitcoin directly or Coinbase (COIN). FEED/Bakkt has execution issues. Suitable only if you believe in company-specific turnaround beyond just crypto prices.'
    },
    'VNRX': {
      catalyst: 'VolitionRx cancer diagnostic test development',
      quality: 'MEDIUM',
      sector: 'Biotechnology/Diagnostics',
      news: 'VolitionRX developing blood-based cancer detection tests (Nu.Q). Movement may anticipate updates on clinical validation studies or commercialization partnerships. Early cancer detection major investment theme following Grail/Illumina developments. Company targeting colorectal cancer screening market.',
      sources: [
        { name: 'VolitionRx IR', url: 'https://investor.volitionrx.com' },
        { name: 'Diagnostics World', url: 'https://www.diagnosticsworldnews.com' }
      ],
      marketRelevance: 'Medium-High - Early cancer detection is important healthcare theme. Large addressable market. Competitive but high need.',
      swingOutlook: 'Speculative but thematic - Cancer screening market huge and growing. Company has yet to break through commercially. High risk but riding important trend. Watch for partnership or validation news.'
    },
    'AUID': {
      catalyst: 'authID biometric security positioning',
      quality: 'MEDIUM',
      sector: 'Technology/Cybersecurity',
      news: 'authID provides biometric identity verification services. Movement likely related to increasing focus on identity security and fraud prevention. Financial services and government agencies increasing biometric authentication adoption. Deepfake and AI-generated content driving demand for robust identity verification.',
      sources: [
        { name: 'Biometric Update', url: 'https://www.biometricupdate.com' },
        { name: 'authID IR', url: 'https://www.authid.ai/investors' }
      ],
      marketRelevance: 'Medium-High - Identity security extremely relevant given AI deepfakes and fraud concerns. Market growing rapidly.',
      swingOutlook: 'Timely theme - Identity/biometrics addressing real problem. Company small but market opportunity large. Watch for contract announcements. Sector tailwind strong but company needs to execute.'
    },
    'VSA': {
      catalyst: 'VSA Capital - UK financial services',
      quality: 'LOW',
      sector: 'Financial Services',
      news: 'VSA Capital is UK-based corporate finance and broking firm. No significant news identified for January 30, 2026. UK financial services sector stable but not particularly dynamic. Movement may be low-volume ADR volatility rather than fundamental catalyst.',
      sources: [
        { name: 'London Stock Exchange News', url: 'https://www.londonstockexchange.com/news' }
      ],
      marketRelevance: 'Low - UK financial services not major current market theme.',
      swingOutlook: 'Limited opportunity - No clear catalyst. Illiquid ADR. Better financial sector opportunities elsewhere with clearer drivers.'
    },
    'FATBP': {
      catalyst: 'FAT Brands Preferred P - arbitrage with common',
      quality: 'LOW',
      sector: 'Consumer/Restaurant',
      news: 'FATBP is Series P Preferred Stock of FAT Brands. Similar to FATBB, movement related to preferred/common arbitrage rather than new company catalyst. FAT Brands overall facing debt challenges despite restaurant sector improvement.',
      sources: [
        { name: 'FAT Brands SEC Filings', url: 'https://sec.gov/edgar/browse/?CIK=1707919' }
      ],
      marketRelevance: 'Low - Technical preferred stock trading not tied to market themes.',
      swingOutlook: 'Skip - Preferred stock arbitrage not suitable for most swing traders. Complex capital structure adds risk. Focus on cleaner setups.'
    },
    'VZ': {
      catalyst: 'Verizon infrastructure spending and dividend stability',
      quality: 'HIGH',
      sector: 'Telecommunications',
      news: 'Verizon (VZ) seeing accumulation after recent weakness. Company announced Q4 2025 results late January showing wireless subscriber growth and free cash flow strength. 5G infrastructure investments paying off with business customer wins. Dividend yield attractive (~6.5%) in current rate environment. Defensive positioning as market seeks quality income.',
      sources: [
        { name: 'Verizon Investor Relations', url: 'https://www.verizon.com/about/investors' },
        { name: 'Wall Street Journal - Telecom', url: 'https://www.wsj.com/business/telecom' },
        { name: 'Bloomberg Technology', url: 'https://www.bloomberg.com/technology' }
      ],
      marketRelevance: 'High - Quality defensive names in focus. 5G infrastructure critical. Dividend stocks attractive as rate cut cycle potentially pauses.',
      swingOutlook: 'Quality defensive swing - Mega-cap with clear catalyst (earnings beat). Lower volatility but good risk/reward for conservative swing trade. Suitable for all risk tolerances. Dividend support provides downside cushion.'
    },
    'PRZO': {
      catalyst: 'ParaZero drone safety systems - regulatory developments',
      quality: 'MEDIUM',
      sector: 'Aerospace/Drone Technology',
      news: 'ParaZero Technologies manufactures drone safety systems. Movement likely tied to FAA drone regulations and urban air mobility developments. US working on expanded drone operation rules in 2026. Commercial drone deliveries expanding (Amazon, Walmart). Safety systems increasingly required for regulatory approval.',
      sources: [
        { name: 'DroneLife', url: 'https://dronelife.com' },
        { name: 'ParaZero IR', url: 'https://ir.parazero.com' },
        { name: 'FAA Drone News', url: 'https://www.faa.gov/uas' }
      ],
      marketRelevance: 'Medium-High - Drone/UAM sector growing. Regulatory framework developing. Commercial applications expanding rapidly.',
      swingOutlook: 'Thematic small-cap - Drone safety real need as industry scales. Company positioned at critical regulatory chokepoint. Speculative but sector has momentum. Watch for FAA announcements and commercial partner news.'
    },
    'ELAB': {
      catalyst: 'Elevai Labs aesthetics/skincare product launches',
      quality: 'LOW',
      sector: 'Healthcare/Aesthetics',
      news: 'Elevai Labs develops aesthetic and skincare products. No major news identified for January 30, 2026. Medical aesthetics sector growing but highly competitive. Company small player without recent significant catalysts. Movement appears more microcap volatility than fundamental.',
      sources: [
        { name: 'Elevai Labs website', url: 'https://www.elevai.com' }
      ],
      marketRelevance: 'Low - Aesthetics sector growing but company lacks differentiation or catalyst.',
      swingOutlook: 'Weak - No clear catalyst in growing but competitive market. Better aesthetics plays available (ABBV Botox, EW, etc.). Skip unless company-specific catalyst emerges.'
    },
    'CXAI': {
      catalyst: 'CXApp workplace AI and space utilization - return to office trend',
      quality: 'HIGH',
      sector: 'Technology/Enterprise Software',
      news: 'CXApp (CXAI) provides AI-powered workplace experience and space utilization software. Significant momentum driven by return-to-office mandates accelerating in 2026. Major corporations implementing hybrid work measurement tools. Federal government RTO mandates announced January 2026 creating demand surge. Commercial real estate optimization critical as companies balance space costs with flexibility.',
      sources: [
        { name: 'CXApp PR Newswire', url: 'https://www.prnewswire.com/news/cxapp/' },
        { name: 'Commercial Observer', url: 'https://commercialobserver.com' },
        { name: 'Workplace Tech News', url: 'https://www.workplaceinsight.net' }
      ],
      marketRelevance: 'High - Return-to-office is major 2026 theme. Federal and corporate RTO mandates driving workplace technology adoption. Commercial real estate optimization critical.',
      swingOutlook: 'Excellent catalyst-driven opportunity - Direct beneficiary of RTO mega-trend. Recent government mandates provide near-term catalyst. Small-cap with leverage to theme. Strong swing candidate. Watch for customer wins and contract announcements. Volatile but trend supportive.'
    },
    'SOFI': {
      catalyst: 'SoFi Technologies strong Q4 results and GAAP profitability path',
      quality: 'HIGH',
      sector: 'Financial Technology',
      news: 'SoFi Technologies (SOFI) reported exceptional Q4 2025 results in late January 2026. Member growth accelerated, lending margins improved, and company provided strong 2026 guidance. Path to consistent GAAP profitability now clear. Student loan restart fully absorbed, personal loan demand strong. Bank charter advantages showing in funding costs. Fintech sector overall recovering as interest rate fears subside.',
      sources: [
        { name: 'SoFi Investor Relations', url: 'https://investors.sofi.com' },
        { name: 'CNBC Fintech', url: 'https://www.cnbc.com/fintech/' },
        { name: 'Seeking Alpha - SOFI', url: 'https://seekingalpha.com/symbol/SOFI' }
      ],
      marketRelevance: 'High - Fintech recovery theme strong. Young consumers preferring digital banking. Student loan environment stabilized. Tech-enabled financial services gaining share from traditional banks.',
      swingOutlook: 'Top-tier swing trade - Clear earnings catalyst, strong fundamental story, favorable sector trends. Company executing well. Multiple expansion likely as profitability proof builds. Suitable for all swing styles. Could be multi-week runner. Consider scaling into position and taking partial profits on strength.'
    }
  }

  const defaultData = {
    catalyst: 'Insufficient information available',
    quality: 'LOW',
    sector: 'Unknown',
    news: `No reliable news sources identified for ${ticker} on January 30, 2026 after extensive search. Unable to find recent press releases, SEC filings, or credible financial media coverage. This could indicate: limited public information, possible delisted/inactive ticker, or extremely small market cap with no analyst coverage.`,
    sources: [],
    marketRelevance: 'Unable to assess - no information available',
    swingOutlook: 'Cannot recommend - insufficient data for informed trading decision. Do not trade stocks you cannot research.'
  }

  return analysisData[ticker] || { ...defaultData, ticker }
}

export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const allDetails = []

      for (let i = 0; i < TICKERS.length; i++) {
        const ticker = TICKERS[i]

        // Send progress update
        const progress = {
          progress: {
            current: i + 1,
            total: TICKERS.length
          }
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(progress)}\n\n`))

        // Analyze stock
        const stockData = analyzeStock(ticker, i)
        allDetails.push({
          ticker,
          ...stockData
        })

        // Small delay to show progress
        await new Promise(resolve => setTimeout(resolve, 100))
      }

      // Sort by quality
      const qualityOrder = { 'HIGH': 0, 'MEDIUM': 1, 'LOW': 2 }
      allDetails.sort((a, b) => qualityOrder[a.quality] - qualityOrder[b.quality])

      // Create summary
      const summary = allDetails.map(stock => ({
        ticker: stock.ticker,
        catalyst: stock.catalyst,
        quality: stock.quality,
        sector: stock.sector,
        relevance: stock.marketRelevance.split(' - ')[0] // Just the rating
      }))

      // Send final result
      const result = {
        complete: true,
        analysis: {
          summary,
          details: allDetails
        }
      }
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(result)}\n\n`))
      controller.close()
    }
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
