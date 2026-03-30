export const USER = {
  name: 'Priya Sharma',
  avatar: 'PS',
  city: 'Mumbai',
  occupation: 'Freelance UX Designer',
  incomeType: 'irregular',
  balance: 42300,
  emergencyFund: 11200,
  dnaType: 'Irregular Earner',
  dnaPattern: 'Feast-or-Famine Spender',
}

export const GOALS = [
  { id:'g1', name:'Goa Trip',      emoji:'🏖️', target:25000,  current:10750, deadline:'2025-07-15', color:'#1fd6a0' },
  { id:'g2', name:'Emergency Fund',emoji:'🛡️', target:60000,  current:11200, deadline:'2025-12-31', color:'#f0c040' },
  { id:'g3', name:'MacBook Pro',   emoji:'💻', target:150000, current:8400,  deadline:'2025-12-01', color:'#a87fff' },
  { id:'g4', name:'Mutual Fund SIP',emoji:'📈',target:500000, current:32000, deadline:'2027-01-01', color:'#f8923a' },
]

export const SUBSCRIPTIONS = [
  { name:'Netflix',          amount:649,  daysUnused:2,   logo:'🎬', forgotten:false },
  { name:'Spotify',          amount:299,  daysUnused:1,   logo:'🎵', forgotten:false },
  { name:'Adobe CC',         amount:1675, daysUnused:0,   logo:'🎨', forgotten:false },
  { name:'FitTrack Pro',     amount:199,  daysUnused:120, logo:'💪', forgotten:true  },
  { name:'Notion Pro',       amount:320,  daysUnused:150, logo:'📓', forgotten:true  },
  { name:'LinkedIn Premium', amount:1300, daysUnused:21,  logo:'💼', forgotten:false },
]

const d = (n) => { const dt=new Date(); dt.setDate(dt.getDate()-n); return dt.toISOString() }

export const TRANSACTIONS = [
  // Month 3 – big income month
  { id:'t01', date:d(0),  desc:'Client Payment — Zomato App Redesign',       amount: 55000, type:'credit', cat:'income',       time:'10:30 AM'                         },
  { id:'t02', date:d(1),  desc:'Myntra — Post-income shopping haul',           amount:-4200,  type:'debit',  cat:'shopping',     time:'11:20 PM', emo:'post-income'       },
  { id:'t03', date:d(1),  desc:'Amazon — Noise-cancelling earphones',          amount:-3499,  type:'debit',  cat:'impulse',      time:'1:23 AM',  emo:'late-night'        },
  { id:'t04', date:d(2),  desc:'Swiggy — Midnight binge',                      amount:-890,   type:'debit',  cat:'food',         time:'12:47 AM', emo:'late-night'        },
  { id:'t05', date:d(3),  desc:'Zomato — Friday dinner with friends',          amount:-1240,  type:'debit',  cat:'food',         time:'8:45 PM',  emo:'weekend'           },
  { id:'t06', date:d(3),  desc:'BookMyShow — Weekend movies',                   amount:-720,   type:'debit',  cat:'entertainment',time:'3:00 PM',  emo:'weekend'           },
  { id:'t07', date:d(4),  desc:'Big Basket — Weekly groceries',                amount:-2800,  type:'debit',  cat:'food',         time:'11:00 AM'                         },
  { id:'t08', date:d(4),  desc:'Electricity Bill — MSEDCL',                    amount:-1200,  type:'debit',  cat:'bills',        time:'10:30 AM'                         },
  { id:'t09', date:d(5),  desc:'Netflix Subscription',                          amount:-649,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t10', date:d(5),  desc:'Swiggy Instamart — 1am snacks',                amount:-412,   type:'debit',  cat:'food',         time:'1:02 AM',  emo:'late-night'        },
  { id:'t11', date:d(6),  desc:'Gym Membership — Gold\'s Gym',                  amount:-1500,  type:'debit',  cat:'health',       time:'9:00 AM'                          },
  { id:'t12', date:d(7),  desc:'Uber — Late night cab',                         amount:-380,   type:'debit',  cat:'transport',    time:'11:45 PM', emo:'late-night'        },
  { id:'t13', date:d(8),  desc:'SIP — Mirae Asset Mutual Fund',                 amount:-5000,  type:'debit',  cat:'investment',   time:'8:00 AM'                          },
  { id:'t14', date:d(9),  desc:'Spotify Premium',                               amount:-299,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t15', date:d(10), desc:'FitTrack Pro (not used in 4 months!)',           amount:-199,   type:'debit',  cat:'impulse',      time:'12:00 AM', forgotten:true          },
  { id:'t16', date:d(11), desc:'Adobe Creative Cloud',                          amount:-1675,  type:'debit',  cat:'bills',        time:'12:00 AM'                         },
  { id:'t17', date:d(12), desc:'LinkedIn Premium',                              amount:-1300,  type:'debit',  cat:'bills',        time:'12:00 AM'                         },

  // Month 2 – low income (₹18k)
  { id:'t18', date:d(20), desc:'Freelance Advance — Startup Branding',          amount: 18000, type:'credit', cat:'income',       time:'3:00 PM'                          },
  { id:'t19', date:d(21), desc:'Rent — Bandra West',                            amount:-12000, type:'debit',  cat:'bills',        time:'1:00 PM'                          },
  { id:'t20', date:d(22), desc:'Swiggy — Stress eating after client call',      amount:-680,   type:'debit',  cat:'food',         time:'10:45 PM', emo:'late-night'        },
  { id:'t21', date:d(25), desc:'Big Basket — Budget groceries',                 amount:-1800,  type:'debit',  cat:'food',         time:'10:00 AM'                         },
  { id:'t22', date:d(28), desc:'Electricity Bill',                              amount:-980,   type:'debit',  cat:'bills',        time:'10:00 AM'                         },
  { id:'t23', date:d(29), desc:'Netflix Subscription',                          amount:-649,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t24', date:d(30), desc:'Spotify Premium',                               amount:-299,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t25', date:d(32), desc:'Weekend mall walk turned shopping trip',        amount:-2400,  type:'debit',  cat:'shopping',     time:'4:30 PM',  emo:'weekend'           },
  { id:'t26', date:d(33), desc:'Notion Pro (auto-renewal, forgot about it)',    amount:-320,   type:'debit',  cat:'impulse',      time:'12:00 AM', forgotten:true          },
  { id:'t27', date:d(35), desc:'Paracetamol + Vitamins',                        amount:-350,   type:'debit',  cat:'health',       time:'6:00 PM'                          },
  { id:'t28', date:d(37), desc:'Adobe Creative Cloud',                          amount:-1675,  type:'debit',  cat:'bills',        time:'12:00 AM'                         },
  { id:'t29', date:d(40), desc:'Zomato — Comfort order (felt low)',             amount:-520,   type:'debit',  cat:'food',         time:'11:15 PM', emo:'late-night'        },

  // Month 1 – zero income (survival)
  { id:'t30', date:d(55), desc:'Small Gig Payment',                             amount:  5000, type:'credit', cat:'income',       time:'4:00 PM'                          },
  { id:'t31', date:d(60), desc:'Rent (from savings)',                           amount:-12000, type:'debit',  cat:'bills',        time:'1:00 PM'                          },
  { id:'t32', date:d(62), desc:'Big Basket — Minimal groceries',                amount:-1400,  type:'debit',  cat:'food',         time:'11:00 AM'                         },
  { id:'t33', date:d(66), desc:'Netflix (still running, no income month)',      amount:-649,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t34', date:d(67), desc:'Spotify',                                        amount:-299,   type:'debit',  cat:'entertainment',time:'12:00 AM'                         },
  { id:'t35', date:d(68), desc:'FitTrack Pro (nobody cancelled it)',            amount:-199,   type:'debit',  cat:'impulse',      time:'12:00 AM', forgotten:true          },
  { id:'t36', date:d(72), desc:'Adobe Creative Cloud',                          amount:-1675,  type:'debit',  cat:'bills',        time:'12:00 AM'                         },
  { id:'t37', date:d(78), desc:'Zomato — 1am order (stress)',                   amount:-620,   type:'debit',  cat:'food',         time:'1:08 AM',  emo:'late-night'        },
  { id:'t38', date:d(80), desc:'Notion Pro auto-charge',                        amount:-320,   type:'debit',  cat:'impulse',      time:'12:00 AM', forgotten:true          },
]

export const MONTHLY = {
  now:  { income:55000, spent:18513, cats:{ food:7572, transport:450, entertainment:1668, bills:3923, shopping:7699, health:1500, impulse:4110, investment:5000 } },
  last: { income:18000, spent:22871, cats:{ food:3000, transport:600, entertainment:948,  bills:16174,shopping:2400, health:350,  impulse:319,  investment:0    } },
  m2:   { income:5000,  spent:17162, cats:{ food:2020, transport:400, entertainment:948,  bills:14175,shopping:0,    health:0,    impulse:519,  investment:0    } },
}

export const HISTORY = [
  { month:'Oct', income:38000, spent:34000 },
  { month:'Nov', income:5000,  spent:17162 },
  { month:'Dec', income:18000, spent:22871 },
  { month:'Jan', income:55000, spent:18513 },
]

export const EMOTION = {
  lateNight: { count:8,  total:4834, pct:28, label:'Late Night (10pm–2am)', color:'#a87fff' },
  weekend:   { count:4,  total:7250, pct:22, label:'Weekend Splurge',        color:'#f8923a' },
  postPay:   { count:2,  total:7699, pct:22, label:'Post-Income Euphoria',   color:'#f05068' },
  normal:    { count:35, total:12042,pct:28, label:'Routine Spending',       color:'#1fd6a0' },
}

export const RISKS = [
  { id:'r1', icon:'🛡️', title:'Emergency fund critically low', msg:'Only 11 days of expenses covered. Target is 90 days.', level:'high'   },
  { id:'r2', icon:'🌙', title:'Night-mode spending habit',     msg:'₹4,834/month spent between 10pm–2am. That\'s ₹58k/year.', level:'high'   },
  { id:'r3', icon:'💀', title:'Zombie subscriptions active',   msg:'Paying ₹639/month for apps unused 4+ months.', level:'medium' },
  { id:'r4', icon:'🏖️', title:'Goa goal behind schedule',      msg:'At current pace you\'ll miss the July deadline by 6 weeks.', level:'medium' },
]

export const SPEND_PIE = [
  { name:'Food',       value:7572,  color:'#f0c040' },
  { name:'Shopping',   value:7699,  color:'#f8923a' },
  { name:'Investment', value:5000,  color:'#a87fff' },
  { name:'Bills',      value:3923,  color:'#60a5fa' },
  { name:'Impulse',    value:4110,  color:'#f05068' },
  { name:'Entertainment',value:1668,color:'#4ade80' },
  { name:'Health',     value:1500,  color:'#1fd6a0' },
  { name:'Transport',  value:450,   color:'#94a3b8' },
]
