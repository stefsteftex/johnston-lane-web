// Market figures for the Instant Property Rental Projection, copied from the Markets tab of the Southern Sands
// Proposal Studio on 19 December 2026. Update them here when the Studio's figures change.
// occ and adr are the whole market's average occupancy (%) and nightly rate ($); bigAdr and bigOcc are the same
// for homes with five or more bedrooms; monthly is [occupancy %, nightly rate $] for January to December.
export type ProjectionMarket = { key: string; name: string; occ: number; adr: number; bigAdr: number; bigOcc: number; leadDays: number; stayNights: number; source: string; monthly: [number, number][] };

export const PROJECTION_MARKETS: ProjectionMarket[] = [
  {
    "key": "galveston",
    "name": "Galveston and Jamaica Beach",
    "occ": 34,
    "adr": 334,
    "bigAdr": 779,
    "bigOcc": 36,
    "leadDays": 46,
    "stayNights": 3.6,
    "source": "AirROI market data, Oct 2025 – Sep 2026",
    "monthly": [
      [25.1, 313],
      [29.4, 312],
      [39.3, 332],
      [33.2, 313],
      [40.8, 342],
      [54.5, 395],
      [52.4, 386],
      [38.1, 326],
      [34.1, 296],
      [32.7, 315],
      [28.8, 319],
      [28.8, 321]
    ]
  },
  {
    "key": "crystal-beach",
    "name": "Crystal Beach",
    "occ": 33,
    "adr": 466,
    "bigAdr": 851,
    "bigOcc": 39,
    "leadDays": 47,
    "stayNights": 3.5,
    "source": "AirROI market data, Oct 2025 – Sep 2026",
    "monthly": [
      [17.7, 425],
      [26.7, 419],
      [35, 483],
      [32.7, 431],
      [38.4, 515],
      [53.6, 556],
      [58.7, 566],
      [33.1, 454],
      [32.5, 412],
      [34.2, 413],
      [31.8, 416],
      [25.1, 438]
    ]
  },
  {
    "key": "pigeon-forge",
    "name": "Pigeon Forge",
    "occ": 43,
    "adr": 368,
    "bigAdr": 805,
    "bigOcc": 42,
    "leadDays": 60,
    "stayNights": 3.6,
    "source": "AirROI market data, Oct 2025 – Sep 2026",
    "monthly": [
      [28.1, 356],
      [31.5, 335],
      [46.5, 355],
      [43.6, 341],
      [43.9, 347],
      [57.2, 413],
      [51.3, 405],
      [44.4, 324],
      [46.3, 317],
      [58.9, 381],
      [50.2, 379],
      [50.4, 433]
    ]
  },
  {
    "key": "gatlinburg",
    "name": "Gatlinburg",
    "occ": 44,
    "adr": 385,
    "bigAdr": 816,
    "bigOcc": 44,
    "leadDays": 60,
    "stayNights": 3.6,
    "source": "AirROI market data, Oct 2025 – Sep 2026",
    "monthly": [
      [30.2, 373],
      [32.8, 350],
      [46.9, 374],
      [43.6, 356],
      [44.6, 367],
      [56.7, 423],
      [52.6, 416],
      [45.7, 340],
      [47.4, 332],
      [61.8, 406],
      [51.9, 398],
      [52.1, 452]
    ]
  },
  {
    "key": "broken-bow",
    "name": "Broken Bow",
    "occ": 38,
    "adr": 480,
    "bigAdr": 951,
    "bigOcc": 38,
    "leadDays": 48,
    "stayNights": 2.8,
    "source": "AirROI market data, Oct 2025 – Sep 2026",
    "monthly": [
      [28.3, 469],
      [31.9, 445],
      [43.9, 529],
      [33.6, 436],
      [37.6, 473],
      [53.3, 516],
      [47.9, 504],
      [34.1, 430],
      [35.1, 425],
      [42.8, 486],
      [44.4, 499],
      [42.5, 531]
    ]
  }
];
