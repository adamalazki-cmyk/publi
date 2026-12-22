// Shared UK Heat Pump Map register. Original CSV snapshot reconciled; additions provisional.
const statusNames={"O": "Operational", "C": "Under construction", "P": "Planned"};
const statusColors={"O": "#f59e0b", "C": "#9a87ff", "P": "#42c5eb"};
const projects=[
  {
    "name": "Bath Road Energy Centre",
    "location": "Bristol",
    "lat": 51.445597,
    "lng": -2.579524,
    "mw": 4,
    "status": "P",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "Vattenfall",
    "refrigerant": "Natural",
    "manufacturer": "",
    "year": 2027,
    "temp": 75.0,
    "slug": "bath-road-energy-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L4"
      }
    ],
    "refrigerantClass": "Natural"
  },
  {
    "name": "Bradford Energy Network",
    "location": "Bradford",
    "lat": 53.79521501,
    "lng": -1.765408825,
    "mw": 8,
    "status": "C",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "1Energy",
    "refrigerant": "Natural",
    "manufacturer": "Fenagy",
    "year": 2026,
    "slug": "bradford-energy-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L7"
      }
    ],
    "temp": 70.0,
    "refrigerantClass": "Natural",
    "note": "The existing register records this project as under construction. A commissioning update has been reported by the site maintainer and requires source confirmation."
  },
  {
    "name": "Brent Cross Town",
    "location": "London",
    "lat": 51.571208,
    "lng": -0.22886,
    "mw": 12,
    "status": "P",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "Vattenfall",
    "refrigerant": "",
    "manufacturer": "",
    "year": 2028,
    "slug": "brent-cross-town",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L13"
      }
    ],
    "refrigerantClass": ""
  },
  {
    "name": "Britvic London",
    "location": "London",
    "lat": 51.51743271,
    "lng": 0.068946544,
    "mw": null,
    "status": "O",
    "source": "Process heat recovery",
    "application": "Industrial",
    "operator": "Britvic Ltd.",
    "refrigerant": "Ammonia",
    "manufacturer": "GEA",
    "year": 2023,
    "slug": "britvic-london",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L26"
      }
    ],
    "temp": 92.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Bunhill 2 Energy Centre",
    "location": "London",
    "lat": 51.52959756,
    "lng": -0.097737115,
    "mw": 1,
    "status": "O",
    "source": "Underground Waste Heat",
    "application": "District Heating",
    "operator": "Islington Council",
    "refrigerant": "Ammonia",
    "manufacturer": "GEA",
    "year": 2020,
    "temp": 75,
    "slug": "bunhill-2-energy-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L3"
      },
      {
        "label": "European Commission Smart Cities Marketplace — Bunhill / 75 °C",
        "url": "https://smart-cities-marketplace.ec.europa.eu/projects-and-sites/projects/celsius/celsius-site-islington"
      },
      {
        "label": "GEA — Bunhill 2 heat pump case study",
        "url": "https://www.gea.com/en/customer-cases/bunhill-2-energy-centre-heats-london-homes-with-gea-heat-pump/"
      }
    ],
    "note": "The original register lists 80 °C. Published case study reports 75 °C; duty and operating conditions may differ. Confirm before technical use.",
    "refrigerantClass": "Natural"
  },
  {
    "name": "Castle Park Energy Centre",
    "location": "Bristol",
    "lat": 51.455104,
    "lng": -2.58796,
    "mw": 3,
    "status": "O",
    "source": "River Water",
    "application": "District Heating",
    "operator": "Vattenfall",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2022,
    "temp": 80.0,
    "slug": "castle-park-energy-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L14"
      },
      {
        "label": "Goram Homes — Castle Park Energy Centre",
        "url": "https://www.goramhomes.co.uk/developments/castle-park-energy-centre/"
      }
    ],
    "note": "80 °C flow temperature reported in the original public directory. Refrigerant specificity and other technical attributes require reconciliation with the primary evidence before public launch.",
    "refrigerantClass": "Natural"
  },
  {
    "name": "Clapham Park Heat Network",
    "location": "London",
    "lat": 51.44981235,
    "lng": -0.1345792,
    "mw": 3,
    "status": "C",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "Hemiko",
    "refrigerant": "CO2",
    "manufacturer": "Fenagy",
    "year": 2026,
    "slug": "clapham-park-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L17"
      }
    ],
    "temp": 70.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Clock House Farm",
    "location": "Kent",
    "lat": 51.22886077,
    "lng": 0.499651257,
    "mw": 10.6,
    "status": "O",
    "source": "River Water",
    "application": "Industrial",
    "operator": "Clock House Farm",
    "refrigerant": "R-134a",
    "manufacturer": "CIAT",
    "year": 2024,
    "slug": "clock-house-farm",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L33"
      }
    ],
    "temp": 50.0,
    "refrigerantClass": "HFC"
  },
  {
    "name": "E.ON Citigen London",
    "location": "London",
    "lat": 51.51913334,
    "lng": -0.103893396,
    "mw": 4,
    "status": "O",
    "source": "Ground Source (Open Loop)",
    "application": "District Heating",
    "operator": "E.ON",
    "refrigerant": "R1234ze",
    "manufacturer": "Carrier",
    "year": 2023,
    "temp": 85.0,
    "slug": "e-on-citigen-london",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L10"
      }
    ],
    "refrigerantClass": "HFO"
  },
  {
    "name": "ESB East Anglia Greenhouse Project",
    "location": "East Anglia",
    "lat": 52.63046665,
    "lng": 1.294907832,
    "mw": 64,
    "status": "O",
    "source": "Wastewater",
    "application": "Industrial",
    "operator": "",
    "refrigerant": "R-134a",
    "manufacturer": "Aermec",
    "year": 2020,
    "slug": "esb-east-anglia-greenhouse-project",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L34"
      }
    ],
    "refrigerantClass": "HFC"
  },
  {
    "name": "Fenland Glasshouse",
    "location": "Stretham",
    "lat": 52.32200451,
    "lng": 0.203083024,
    "mw": 33,
    "status": "O",
    "source": "Water Source",
    "application": "Industrial",
    "operator": "Fenland Glasshouse",
    "refrigerant": "Ammonia",
    "manufacturer": "IES Energy",
    "year": 2022,
    "slug": "fenland-glasshouse",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L30"
      }
    ],
    "temp": 55.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Gateshead Mine Water Scheme",
    "location": "Gateshead",
    "lat": 54.96459301,
    "lng": -1.591824329,
    "mw": 6,
    "status": "O",
    "source": "Mine Water",
    "application": "District Heating",
    "operator": "Gateshead Council",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2023,
    "slug": "gateshead-mine-water-scheme",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L6"
      },
      {
        "label": "UK Government — mine water heat",
        "url": "https://www.gov.uk/government/collections/mine-water-heat"
      }
    ],
    "note": "Additional supporting source identified; remaining original fields are not independently verified.",
    "temp": 80.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Greenwich Heat Network",
    "location": "London",
    "lat": 51.49372504,
    "lng": 0.007813577,
    "mw": 5.5,
    "status": "C",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "Hemiko",
    "refrigerant": "",
    "manufacturer": "",
    "year": 2023,
    "slug": "greenwich-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L9"
      }
    ],
    "refrigerantClass": ""
  },
  {
    "name": "Hebburn Renewable Energy Centre",
    "location": "Hebburn",
    "lat": 54.97219509,
    "lng": -1.519137802,
    "mw": 0.45,
    "status": "O",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "South Tyneside Council",
    "refrigerant": "Hydrocarbon",
    "manufacturer": "Solid Energy",
    "year": 2024,
    "slug": "hebburn-renewable-energy-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L29"
      }
    ],
    "temp": 85.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Heineken Manchester",
    "location": "Manchester",
    "lat": 53.46137216,
    "lng": -2.243025893,
    "mw": null,
    "status": "O",
    "source": "Process heat recovery",
    "application": "Industrial",
    "operator": "Heineken UK",
    "refrigerant": "Ammonia",
    "manufacturer": "GEA",
    "year": 2025,
    "slug": "heineken-manchester",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L25"
      }
    ],
    "temp": 90.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Hillingdon Civic Centre",
    "location": "London",
    "lat": 51.54423301,
    "lng": -0.475993289,
    "mw": 2,
    "status": "O",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "London Borough of Hillingdon",
    "refrigerant": "Hydrocarbon",
    "manufacturer": "Thermonova",
    "year": 2024,
    "slug": "hillingdon-civic-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L32"
      }
    ],
    "temp": 68.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Hillingdon Sports and Leisure Centre",
    "location": "London",
    "lat": 51.55146465,
    "lng": -0.46811698,
    "mw": 1.5,
    "status": "O",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "London Borough of Hillingdon",
    "refrigerant": "Hydrocarbon",
    "manufacturer": "Solid Energy",
    "year": 2024,
    "slug": "hillingdon-sports-and-leisure-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L31"
      }
    ],
    "temp": 70.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Kings Cross",
    "location": "London",
    "lat": 51.53849117,
    "lng": -0.128272102,
    "mw": 2.3,
    "status": "O",
    "source": "Chiller Heat Recovery",
    "application": "District Heating",
    "operator": "Metropolitan",
    "refrigerant": "Hydrocarbon",
    "manufacturer": "Solid Energy",
    "year": 2026,
    "slug": "kings-cross",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L28"
      }
    ],
    "temp": 85.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Lancaster University",
    "location": "Lancaster",
    "lat": 54.00707674,
    "lng": -2.782624004,
    "mw": 7,
    "status": "C",
    "source": "Air Source",
    "application": "District Heating",
    "operator": "",
    "refrigerant": "CO2",
    "manufacturer": "",
    "year": 2027,
    "slug": "lancaster-university",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L22"
      }
    ],
    "refrigerantClass": "Natural"
  },
  {
    "name": "Mersey Heat Network",
    "location": "Liverpool",
    "lat": 53.42103097,
    "lng": -2.994831478,
    "mw": 3,
    "status": "O",
    "source": "River Water",
    "application": "District Heating",
    "operator": "Mersey Heat",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2023,
    "slug": "mersey-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L18"
      }
    ],
    "temp": 80.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Nestle Halifax",
    "location": "Halifax",
    "lat": 53.72057122,
    "lng": -1.852277733,
    "mw": 1.2,
    "status": "O",
    "source": "Process heat recovery",
    "application": "Industrial",
    "operator": "Nestle UK Ltd.",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2024,
    "slug": "nestle-halifax",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L27"
      }
    ],
    "temp": 90.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Queen Elizabeth Olympic Park Energy Centre",
    "location": "London",
    "lat": 51.54398022,
    "lng": -0.003607705,
    "mw": 6,
    "status": "P",
    "source": "Chiller Heat Recovery",
    "application": "District Heating",
    "operator": "Bring Energy",
    "refrigerant": "",
    "manufacturer": "",
    "year": 2026,
    "slug": "queen-elizabeth-olympic-park-energy-centre",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L8"
      }
    ],
    "refrigerantClass": ""
  },
  {
    "name": "Queens Medical Centre - Nottingham",
    "location": "Nottingham",
    "lat": 52.94562338,
    "lng": -1.184614961,
    "mw": 4,
    "status": "C",
    "source": "Air + Ground Source",
    "application": "District Heating",
    "operator": "E.ON",
    "refrigerant": "Ammonia",
    "manufacturer": "",
    "year": 2026,
    "slug": "queens-medical-centre-nottingham",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L23"
      }
    ],
    "temp": 85.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Queens Quay Heat Network",
    "location": "Clydebank",
    "lat": 55.89933843,
    "lng": -4.404234812,
    "mw": 5.2,
    "status": "O",
    "source": "River Water",
    "application": "District Heating",
    "operator": "West Dunbartonshire Council",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2020,
    "temp": 80.0,
    "slug": "queens-quay-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L2"
      },
      {
        "label": "Star Refrigeration — Queens Quay case study / 80 °C",
        "url": "https://www.star-ref.co.uk/news/star-renewable-energy-sponsors-site-visit-to-scotlands-first-large-scale-water-source-heat-pump/"
      }
    ],
    "note": "Additional supporting source identified; remaining original fields are not independently verified.",
    "refrigerantClass": "Natural"
  },
  {
    "name": "Seaham Garden Village Mine Water Scheme",
    "location": "Seaham",
    "lat": 54.839,
    "lng": -1.341,
    "mw": 6,
    "status": "C",
    "source": "Mine Water",
    "application": "District Heating",
    "operator": "Durham County Council",
    "refrigerant": "",
    "manufacturer": "",
    "year": 2025,
    "slug": "seaham-garden-village-mine-water-scheme",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L5"
      }
    ],
    "temp": 75.0,
    "refrigerantClass": ""
  },
  {
    "name": "SmartParc - Derby",
    "location": "Derby",
    "lat": 52.9048673,
    "lng": -1.406113872,
    "mw": 2.5,
    "status": "O",
    "source": "Chiller Heat Recovery",
    "application": "Industrial",
    "operator": "Veolia",
    "refrigerant": "Ammonia",
    "manufacturer": "GEA",
    "year": 2024,
    "slug": "smartparc-derby",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L24"
      }
    ],
    "temp": 72.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Southwark - Consort",
    "location": "London",
    "lat": 51.46593286,
    "lng": -0.063844717,
    "mw": 1,
    "status": "O",
    "source": "Ground Source (Open Loop)",
    "application": "District Heating",
    "operator": "Southwark Council",
    "refrigerant": "R515B",
    "manufacturer": "",
    "year": 2023,
    "slug": "southwark-consort",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L19"
      }
    ],
    "temp": 75.0,
    "refrigerantClass": "Other / blend",
    "note": "Original register labels R515B as HFO; it is recorded here under blends. Technical fields have not been independently verified."
  },
  {
    "name": "Southwark - Newington Estate",
    "location": "London",
    "lat": 51.49137505,
    "lng": -0.099431161,
    "mw": 1.2,
    "status": "O",
    "source": "Ground Source (Open Loop)",
    "application": "District Heating",
    "operator": "Southwark Council",
    "refrigerant": "R515B",
    "manufacturer": "",
    "year": 2023,
    "slug": "southwark-newington-estate",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L20"
      }
    ],
    "temp": 75.0,
    "refrigerantClass": "Other / blend",
    "note": "Original register labels R515B as HFO; it is recorded here under blends. Technical fields have not been independently verified."
  },
  {
    "name": "Southwark - Windham Estate",
    "location": "London",
    "lat": 51.47897864,
    "lng": -0.098216122,
    "mw": 1.2,
    "status": "O",
    "source": "Ground Source (Open Loop)",
    "application": "District Heating",
    "operator": "Southwark Council",
    "refrigerant": "R515B",
    "manufacturer": "",
    "year": 2023,
    "slug": "southwark-windham-estate",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L21"
      }
    ],
    "temp": 75.0,
    "refrigerantClass": "Other / blend",
    "note": "Original register labels R515B as HFO; it is recorded here under blends. Technical fields have not been independently verified."
  },
  {
    "name": "Stirling District Heat Network",
    "location": "Stirling",
    "lat": 56.11923504,
    "lng": -3.918692776,
    "mw": 0.8,
    "status": "O",
    "source": "Wastewater",
    "application": "District Heating",
    "operator": "Trane",
    "refrigerant": "R1234ze",
    "manufacturer": "",
    "year": 2020,
    "slug": "stirling-district-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L11"
      }
    ],
    "temp": 80.0,
    "refrigerantClass": "HFO"
  },
  {
    "name": "Swaffham Prior Heat Network",
    "location": "Cambridgeshire",
    "lat": 52.25125741,
    "lng": 0.3041671,
    "mw": 1.7,
    "status": "O",
    "source": "Air + Ground Source",
    "application": "District Heating",
    "operator": "Cambridgeshire County Council",
    "refrigerant": "Ammonia",
    "manufacturer": "GEA",
    "year": 2022,
    "slug": "swaffham-prior-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L12"
      }
    ],
    "temp": 75.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Viking Energy Network Jarrow",
    "location": "Jarrow",
    "lat": 54.98578831,
    "lng": -1.504066535,
    "mw": 0.7,
    "status": "O",
    "source": "River Water",
    "application": "District Heating",
    "operator": "South Tyneside Council",
    "refrigerant": "Ammonia",
    "manufacturer": "Star Refrigeration",
    "year": 2023,
    "slug": "viking-energy-network-jarrow",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L15"
      }
    ],
    "temp": 80.0,
    "refrigerantClass": "Natural"
  },
  {
    "name": "Worthing Heat Network",
    "location": "Worthing",
    "lat": 50.81264717,
    "lng": -0.368170648,
    "mw": 3,
    "status": "C",
    "source": "Air Source",
    "application": "",
    "operator": "Hemiko",
    "refrigerant": "",
    "manufacturer": "",
    "year": 2026,
    "slug": "worthing-heat-network",
    "references": [
      {
        "label": "Original project register (not independently verified)",
        "url": "https://github.com/adamalazki-cmyk/publi/blob/8ed7fe5a3f7cb1bf567552fee143eca2669d6554/UK%20Heat%20pump%20Map%20Database.csv#L16"
      }
    ],
    "refrigerantClass": ""
  },
  {
    "name": "Oxford Energy Network",
    "location": "Oxford",
    "lat": 51.752,
    "lng": -1.2577,
    "mw": 20,
    "status": "P",
    "source": "Water Source",
    "application": "District Heating",
    "developer": "1Energy",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Funding announcement reports 20 MW of water-source heat pumps. Design capacity, not commissioned output; precise energy centre location unconfirmed.",
    "provisional": true,
    "slug": "oxford-energy-network"
  },
  {
    "name": "Derby Energy Network",
    "location": "Spondon, Derby",
    "lat": 52.916,
    "lng": -1.407,
    "mw": 12,
    "status": "P",
    "source": "Water Source",
    "application": "District Heating",
    "developer": "1Energy",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Funding announcement reports 12 MW of water-source heat pumps recovering waste heat in Spondon. Design capacity; final plant and exact coordinates unconfirmed.",
    "provisional": true,
    "slug": "derby-energy-network"
  },
  {
    "name": "Rotherham Energy Network",
    "location": "Rotherham",
    "lat": 53.43,
    "lng": -1.357,
    "mw": 8,
    "status": "P",
    "source": "Not reported",
    "application": "District Heating",
    "developer": "1Energy",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Funding announcement reports 8 MW of locally sourced heat. Heat source and final heat pump specifications require confirmation; 2027 is a target, not a commissioning date.",
    "provisional": true,
    "slug": "rotherham-energy-network"
  },
  {
    "name": "Barnsley Heat Network",
    "location": "Barnsley",
    "lat": 53.553,
    "lng": -1.479,
    "mw": 6,
    "status": "P",
    "source": "Air + Mine Water",
    "application": "District Heating",
    "developer": "Hemiko",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "6 MW of air-source heat pumps included in the total. The source also reports a 2.3 MW mine-water plant, excluded from the sum pending confirmation of its heat pump thermal-output basis.",
    "provisional": true,
    "slug": "barnsley-heat-network"
  },
  {
    "name": "Solihull Town Centre Energy Network",
    "location": "Solihull",
    "lat": 52.411,
    "lng": -1.786,
    "mw": 1.7,
    "status": "C",
    "source": "Air Source",
    "application": "District Heating",
    "developer": "Solihull Council / Solihull Energy Ltd",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "1.7 MWth air-source heat pump capacity reported for the initial network. Status and design details subject to confirmation; later expansion not counted separately.",
    "provisional": true,
    "slug": "solihull-town-centre-energy-network"
  },
  {
    "name": "Marble Arch Heat Network",
    "location": "Marble Arch, London",
    "lat": 51.513,
    "lng": -0.158,
    "mw": null,
    "status": "P",
    "source": "Ground Source (Open Loop)",
    "application": "District Heating",
    "developer": "The Portman Estate",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Groundwater heat from the Chalk aquifer is proposed. Heat pump capacity not confirmed; inclusion at the 500 kW threshold remains provisional.",
    "provisional": true,
    "slug": "marble-arch-heat-network"
  },
  {
    "name": "Waterloo and South Bank Heat Network",
    "location": "Waterloo, London",
    "lat": 51.506,
    "lng": -0.116,
    "mw": null,
    "status": "P",
    "source": "River Water",
    "application": "District Heating",
    "developer": "Hemiko",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Proposed Thames-sourced heat network. Heat pump capacity and precise energy centre location not confirmed; 500 kW threshold remains provisional.",
    "provisional": true,
    "slug": "waterloo-and-south-bank-heat-network"
  },
  {
    "name": "Ipswich Heat Network",
    "location": "Ipswich",
    "lat": 52.056,
    "lng": 1.151,
    "mw": null,
    "status": "P",
    "source": "River Water",
    "application": "District Heating",
    "developer": "Suffolk County Council",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Proposed River Gipping heat source. First connections targeted around 2028, not a confirmed commissioning year. Heat pump capacity and 500 kW threshold not confirmed.",
    "provisional": true,
    "slug": "ipswich-heat-network"
  },
  {
    "name": "Bolton Heat Network",
    "location": "Bolton",
    "lat": 53.578,
    "lng": -2.429,
    "mw": null,
    "status": "P",
    "source": "Wastewater + Air Source",
    "application": "District Heating",
    "developer": "Bolton Council",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Proposed sewer waste heat and air-source heat pumps. Individual or aggregate heat pump capacities not confirmed; 500 kW threshold remains provisional.",
    "provisional": true,
    "slug": "bolton-heat-network"
  },
  {
    "name": "Oldham Heat Network",
    "location": "Oldham",
    "lat": 53.54,
    "lng": -2.113,
    "mw": null,
    "status": "P",
    "source": "Air Source",
    "application": "District Heating",
    "developer": "Oldham Council",
    "references": [
      {
        "label": "GHNF / HNIP — funded projects",
        "url": "https://tp-heatnetworks.org/funded-projects/"
      }
    ],
    "note": "Proposed network combines air-source heat pumps and biomass. Heat pump capacity not isolated; biomass capacity is not counted. 500 kW threshold remains provisional.",
    "provisional": true,
    "slug": "oldham-heat-network"
  },
  {
    "name": "South Kilburn Heat Network",
    "location": "South Kilburn, London",
    "lat": 51.534,
    "lng": -0.191,
    "mw": 2.4,
    "status": "P",
    "source": "Air Source",
    "application": "District Heating",
    "developer": "Brent Council",
    "references": [
      {
        "label": "Sustainable Energy — design case study",
        "url": "https://www.sustainable-energy.co.uk/projects/south-kilburn-heat-network"
      },
      {
        "label": "Brent Council — district heat network",
        "url": "https://www.brent.gov.uk/business/regeneration/growth-areas/south-kilburn-regeneration/development-projects/south-kilburn-district-heat-network"
      }
    ],
    "note": "2.4 MW air-source heat pump preferred design, not installed capacity. Potential later expansion to 3.6 MW with wastewater heat is not counted.",
    "provisional": true,
    "slug": "south-kilburn-heat-network"
  },
  {
    "name": "Molson Coors Burton Brewery",
    "location": "Burton upon Trent",
    "lat": 52.807,
    "lng": -1.643,
    "mw": null,
    "status": "C",
    "source": "Chiller Heat Recovery",
    "application": "Industrial",
    "operator": "Molson Coors",
    "references": [
      {
        "label": "Molson Coors — Burton brewery announcement, 17 March 2026",
        "url": "https://www.molsoncoors.com/UKandIreland/news/molson-coors-installs-new-heat-pump-system-burton-brewery-following-multi-million"
      }
    ],
    "note": "Installation of a heat pump recovering refrigeration heat reported; thermal capacity and commissioning date not confirmed. 500 kW threshold remains provisional.",
    "provisional": true,
    "slug": "molson-coors-burton-brewery"
  },
  {
    "name": "A.G. Barr Milton Keynes",
    "location": "Milton Keynes",
    "lat": 52.04,
    "lng": -0.76,
    "mw": 2,
    "status": "P",
    "source": "Chiller Heat Recovery",
    "application": "Industrial",
    "operator": "A.G. Barr",
    "refrigerant": "Ammonia",
    "temp": 93,
    "references": [
      {
        "label": "DESNZ — IETF Phase 3 spring 2024 competition winners",
        "url": "https://www.gov.uk/government/publications/industrial-energy-transformation-fund-ietf-competition-winners/ietf-phase-3-spring-2024-competition-winners"
      }
    ],
    "note": "Funded design and installation of a 2 MW ammonia (R717) heat pump for 93 °C process heating; reported 1.4 MW cooling capacity excluded. Commissioning not confirmed.",
    "provisional": true,
    "slug": "a-g-barr-milton-keynes"
  }
];
