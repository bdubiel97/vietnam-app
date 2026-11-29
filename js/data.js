/*
  Trip data. This is the only file that needs to change for a new trip.
  Times are local times at the place of departure/arrival ("YYYY-MM-DDTHH:MM").
  Do not put private data here (passport, phone, email, card numbers, booking PINs):
  the site is public.
*/
window.TRIP = {
  id: "vietnam-2026",
  name: "Vietnam",
  start: "2026-12-28",
  end: "2027-01-16",
  homePlace: "hcmc", // weather shown on Home before the trip starts
  rate: { vndPerEur: 27770, date: "2026-11-29", source: "Revolut" },
  rateExamples: [100000, 500000, 2500000],

  places: [
    {
      id: "hcmc", name: "Ho Chi Minh City (Saigon)", short: "Saigon",
      lat: 10.7769, lon: 106.7009, maps: "Ho Chi Minh City, Vietnam",
      links: [
        { title: "Indie Traveller: a local's guide to Ho Chi Minh City", url: "https://www.indietraveller.co/ho-chi-minh-city-travel-guide/" },
        { title: "Dave's Travel Pages: best things to do in Saigon", url: "https://www.davestravelpages.com/best-things-to-do-in-saigon-ho-chi-minh-city/" }
      ],
      spots: []
    },
    {
      id: "tadung", name: "Ta Dung National Park", short: "Ta Dung",
      lat: 11.8682, lon: 107.9244, maps: "Ta Dung Lake, Dak Nong, Vietnam",
      links: [
        { title: "Local Vietnam: Ta Dung Lake travel guide", url: "https://localvietnam.com/dak-nong/ta-dung-lake/" },
        { title: "Authentik Travel: Ta Dung Lake, a hidden gem", url: "https://authentiktravel.com/ta-dung-lake-central-highlands" }
      ],
      spots: []
    },
    {
      id: "bentre", name: "Ben Tre", short: "Ben Tre",
      lat: 10.2434, lon: 106.3756, maps: "Ben Tre, Vietnam",
      links: [
        { title: "Local Vietnam: Ben Tre travel guide", url: "https://localvietnam.com/blog/ben-tre/" },
        { title: "Rusty Compass: Mekong - Ben Tre", url: "https://www.rustycompass.com/vietnam-travel-guide-233/mekong-ben-tre-37/need-to-know-20/getting-around-16" }
      ],
      spots: []
    },
    {
      id: "cantho", name: "Can Tho (Mekong Delta)", short: "Can Tho",
      lat: 10.0452, lon: 105.7469, maps: "Can Tho, Vietnam",
      links: [
        { title: "Local Vietnam: Can Tho, best things to do", url: "https://localvietnam.com/blog/can-tho/" },
        { title: "Vietnam Tourism: Cai Rang and Phong Dien floating markets", url: "https://www.vietnamtourism.com/en/can-tho-and-the-floating-markets-a-complete-guide-to-cai-rang-and-phong-dien" }
      ],
      spots: []
    },
    {
      id: "condao", name: "Con Dao", short: "Con Dao",
      lat: 8.6800, lon: 106.6027, maps: "Con Dao, Vietnam",
      links: [
        { title: "Vietnam Coracle: Con Dao Islands travel guide", url: "https://vietnamcoracle.com/con-dao-islands" },
        { title: "Dave's Travel Pages: Con Dao, best island in Vietnam", url: "https://www.davestravelpages.com/con-dao-island-best-island-in-vietnam/" }
      ],
      spots: []
    }
  ],

  bookings: [
    {
      id: "ce", type: "flight", title: "China Eastern: Amsterdam - Ho Chi Minh City (return)",
      carrier: "China Eastern Airlines",
      codes: [
        { label: "Reservation", value: "PYEVZZ" },
        { label: "Ticket number", value: "781-2580700287" },
        { label: "Order number", value: "800126110614450297" }
      ],
      info: [
        "Baggage: 2 x 23 kg checked, 1 x 8 kg carry-on, plus 1 personal item",
        "Fare: non-refundable, non-endorsable. Total USD 877.20 (paid)",
        "Customer service: 95530"
      ],
      legs: [
        { id: "mu230", number: "MU230", dep: "2026-12-28T17:05", arr: "2026-12-29T11:30",
          from: { name: "Amsterdam Schiphol (AMS)", maps: "Amsterdam Airport Schiphol" },
          to: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          remarks: ["Check-in closes 60 min before departure, gate closes 15 min before", "Airbus A332, meals: hot main meal, breakfast"] },
        { id: "mu281", number: "MU281", dep: "2026-12-29T21:50", arr: "2026-12-30T01:10",
          from: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          to: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T2", maps: "Tan Son Nhat International Airport Terminal 2" },
          remarks: ["Transit in Shanghai: 10h20m", "Check-in at PVG T1 closes 50 min before departure, gate closes 20 min before", "No meals"] },
        { id: "mu282", number: "MU282", dep: "2027-01-16T02:10", arr: "2027-01-16T07:10",
          from: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T2", maps: "Tan Son Nhat International Airport Terminal 2" },
          to: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          remarks: ["Early-morning departure: arrive at the airport in advance", "Check-in at SGN T2 closes 50 min before departure, gate closes 15 min before"] },
        { id: "mu229", number: "MU229", dep: "2027-01-16T09:00", arr: "2027-01-16T14:30",
          from: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          to: { name: "Amsterdam Schiphol (AMS)", maps: "Amsterdam Airport Schiphol" },
          remarks: ["Transit in Shanghai: 1h50m", "Meals: hot main meal, hot light meal, refreshments"] }
      ]
    },
    {
      id: "bus-tadung", type: "bus", placeId: "tadung", title: "Bus: Saigon - Gia Nghia (Ta Dung)",
      carrier: "Tien Oanh",
      codes: [
        { label: "Reservation", value: "0T0VHR" },
        { label: "PNR", value: "ZJABZ66" },
        { label: "Seat", value: "C1" }
      ],
      info: ["Booked via Omio / Vexere. Omio support (NL): +31 85 888 8866"],
      legs: [
        { id: "bus1", number: "Seat C1", dep: "2027-01-03T23:50", arr: "2027-01-04T04:55",
          from: { name: "Nga Tu Ga Bus Station, 720 Highway 1A, Quan 12", maps: "720 Quốc lộ 1A, Quận 12, Hồ Chí Minh" },
          to: { name: "Dak Nong Interprovincial Bus Station (Ben xe Lien tinh Dak Nong)", maps: "Bến xe Liên tỉnh Đắk Nông" },
          remarks: [
            "Arrive 60 min before departure (Omio); check in at the counter at least 30 min before (operator)",
            "Show ID, booking number and the PDF; a paper ticket may have to be collected at the counter",
            "Take off shoes before boarding; no food with strong smell, no smoking or alcohol",
            "Hand baggage max 20 kg",
            "Install WhatsApp: the operator may contact you about changes"
          ] }
      ]
    },
    {
      id: "bus-bentre", type: "bus", placeId: "bentre", title: "Bus: Gia Nghia - Ben Tre",
      carrier: "Truong My",
      codes: [
        { label: "Reservation", value: "K0N4RI" },
        { label: "PNR", value: "XSO8T42" },
        { label: "Seat", value: "A1D" }
      ],
      info: ["Booked via Omio / Vexere. Omio support (NL): +31 85 888 8866"],
      legs: [
        { id: "bus2", number: "Seat A1D", dep: "2027-01-06T20:45", arr: "2027-01-07T06:40",
          from: { name: "Gia Nghia (Highway 14 / Quoc lo 14)", maps: "Quốc lộ 14, Gia Nghĩa, Đắk Nông" },
          to: { name: "Ben Tre Bus Station (Ben xe Ben Tre)", maps: "Bến xe Bến Tre" },
          remarks: [
            "Arrive 60 min before departure (Omio); check in at least 30 min before (operator)",
            "Take off shoes before boarding; no food with strong smell, no smoking or alcohol",
            "Hand baggage max 15 kg",
            "Install WhatsApp: the operator may contact you about changes"
          ] }
      ]
    },
    {
      id: "vn8070", type: "flight", placeId: "condao", title: "Vietnam Airlines: Can Tho - Con Dao",
      carrier: "Vietnam Airlines",
      codes: [
        { label: "Booking ref", value: "53ZQG3" },
        { label: "Ticket number", value: "738 2424904078" }
      ],
      info: [
        "Economy Flex, 1 checked bag included. Operated by Vietnam Air Service",
        "Online check-in 24h to 1h before departure (website/app)",
        "Total EUR 63.23 (paid)",
        "Contact centre: 1900 1100 (in Vietnam), +84 24 38320320 (abroad)"
      ],
      legs: [
        { id: "vn8070", number: "VN8070", dep: "2027-01-08T11:40", arr: "2027-01-08T12:35",
          from: { name: "Can Tho International Airport (VCA)", maps: "Can Tho International Airport" },
          to: { name: "Con Dao Airport (VCS)", maps: "Con Dao Airport" },
          remarks: ["Booking status: confirmed"] }
      ]
    },
    {
      id: "vn8062", type: "flight", placeId: "condao", title: "Vietnam Airlines: Con Dao - Ho Chi Minh City",
      carrier: "Vietnam Airlines",
      codes: [
        { label: "Booking ref", value: "FFAT7A" },
        { label: "Ticket number", value: "738 2424904079" }
      ],
      info: [
        "Economy Flex, 1 checked bag included. Operated by Vietnam Air Service",
        "Online check-in 24h to 1h before departure (website/app)",
        "Total EUR 62.90 (paid)",
        "Contact centre: 1900 1100 (in Vietnam), +84 24 38320320 (abroad)"
      ],
      legs: [
        { id: "vn8062", number: "VN8062", dep: "2027-01-12T13:40", arr: "2027-01-12T14:45",
          from: { name: "Con Dao Airport (VCS)", maps: "Con Dao Airport" },
          to: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T3", maps: "Tan Son Nhat International Airport Terminal 3" },
          remarks: ["Booking status: confirmed", "Departure time per ticket is 13:40 (spreadsheet said 12:25)"] }
      ]
    },
    {
      id: "stay-tadung", type: "stay", placeId: "tadung", title: "Homestay A Suy - View Ho Ta Dung",
      name: "Homestay A Súy - View Hồ Tà Đùng",
      address: "A Súy Tà Đùng, Biđong, Dak Nong, 640000 Gia Nghĩa",
      lat: 11.8682, lon: 107.9244,
      phone: "+84 703 430 888",
      checkIn: "2027-01-04", checkInTime: "14:00-22:00",
      checkOut: "2027-01-06", checkOutTime: "06:00-12:00",
      codes: [{ label: "Booking.com confirmation", value: "6226.279.965" }],
      paid: false,
      info: [
        "Double room with lake view, 1 guest, no meals",
        "Price VND 1,425,000 (about EUR 50.42), pay at the property in VND",
        "Free cancellation until 27 Dec 2026 23:59; from 28 Dec: VND 712,500",
        "Asked the host about pick-up from Dak Nong bus station on 4 Jan and a Ta Dung lake tour (not confirmed)",
        "Booking.com 24/7: +48 22 306 0855"
      ]
    },
    {
      id: "stay-condao", type: "stay", placeId: "condao", title: "Thien Tan Hotel",
      name: "Thiên Tân Hotel",
      address: "04 Nguyễn Đức Thuận, Côn Đảo",
      lat: 8.68005, lon: 106.60268,
      phone: "+84 862 101 290",
      checkIn: "2027-01-08", checkInTime: "from 14:00",
      checkOut: "2027-01-12", checkOutTime: "11:30",
      codes: [{ label: "Booking.com confirmation", value: "6040.426.418" }],
      paid: false,
      info: [
        "Queen room with garden view, 1 guest, no meals",
        "Price VND 2,599,200 (about EUR 91.96), pay at the property (Visa, Mastercard)",
        "Free cancellation until 4 Jan 2027 23:59; from 5 Jan: full price",
        "Asked the hotel about the airport shuttle (not confirmed)",
        "Booking.com 24/7: +48 22 306 0855"
      ]
    },
    {
      id: "prot-1", type: "protection", title: "XCover ticket and baggage protection (Ta Dung bus)",
      codes: [{ label: "Reference", value: "SBTVA-AWKNT-INS" }],
      info: [
        "Coverage 28 Nov 2026 - 4 Jan 2027, Vietnam",
        "Ticket refund up to EUR 17.24; baggage loss/theft/damage up to EUR 1000 (10% excess)",
        "Limits: single article EUR 200, valuables EUR 300, electronics EUR 300"
      ]
    },
    {
      id: "prot-2", type: "protection", title: "XCover ticket and baggage protection (Ben Tre bus)",
      codes: [{ label: "Reference", value: "6SKZW-DKXJE-INS" }],
      info: [
        "Coverage 28 Nov 2026 - 7 Jan 2027, Vietnam",
        "Ticket refund up to EUR 17.24; baggage loss/theft/damage up to EUR 1000 (10% excess)",
        "Limits: single article EUR 200, valuables EUR 300, electronics EUR 300"
      ]
    }
  ],

  // title: "Travel to X" on travel days, otherwise the activity from the spreadsheet
  days: [
    { date: "2026-12-28", place: null, sleep: "Travel", title: "Travel to Shanghai", legs: ["mu230"] },
    { date: "2026-12-29", place: null, sleep: "Travel", title: "Travel to Ho Chi Minh City", legs: ["mu281"] },
    { date: "2026-12-30", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon",
      todo: ["Check the night connection from the airport to Bodek (arrival 01:10)"] },
    { date: "2026-12-31", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon" },
    { date: "2027-01-01", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon" },
    { date: "2027-01-02", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon" },
    { date: "2027-01-03", place: "hcmc", sleep: "Night bus", title: "Travel to Gia Nghia (Ta Dung)", legs: ["bus1"] },
    { date: "2027-01-04", place: "tadung", sleep: "Homestay A Suy (Ta Dung)", title: "Vibbing in Ta Dung", stay: "stay-tadung" },
    { date: "2027-01-05", place: "tadung", sleep: "Homestay A Suy (Ta Dung)", title: "Vibbing in Ta Dung", stay: "stay-tadung" },
    { date: "2027-01-06", place: "tadung", sleep: "Night bus", title: "Travel to Ben Tre", legs: ["bus2"],
      info: ["Check-out from the homestay 06:00-12:00"] },
    { date: "2027-01-07", place: "bentre", sleep: "Ben Tre", title: "Vibbing in Ben Tre",
      todo: ["Arrange a stay in Ben Tre"] },
    { date: "2027-01-08", place: "condao", sleep: "Thien Tan Hotel (Con Dao)", title: "Travel to Con Dao", legs: ["vn8070"], stay: "stay-condao",
      todo: ["Arrange transport Ben Tre - Can Tho airport (flight at 11:40)"] },
    { date: "2027-01-09", place: "condao", sleep: "Thien Tan Hotel (Con Dao)", title: "Vibbing on the Island", stay: "stay-condao" },
    { date: "2027-01-10", place: "condao", sleep: "Thien Tan Hotel (Con Dao)", title: "Vibbing on the Island", stay: "stay-condao" },
    { date: "2027-01-11", place: "condao", sleep: "Thien Tan Hotel (Con Dao)", title: "Vibbing on the Island", stay: "stay-condao" },
    { date: "2027-01-12", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Travel to Saigon", legs: ["vn8062"],
      info: ["Hotel check-out until 11:30"] },
    { date: "2027-01-13", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon" },
    { date: "2027-01-14", place: "hcmc", sleep: "Bodek (Ho Chi Minh)", title: "Vibbing in Saigon" },
    { date: "2027-01-15", place: "hcmc", sleep: "Airport / flight", title: "Vibbing in Saigon",
      info: ["Flight MU282 leaves at 02:10 on 16 Jan, so go to the airport (SGN T2) tonight. Check-in closes 01:20."] },
    { date: "2027-01-16", place: null, sleep: "Home", title: "Travel to Amsterdam", legs: ["mu282", "mu229"] }
  ],

  emergency: {
    numbers: [
      { label: "Police", value: "113" },
      { label: "Fire", value: "114" },
      { label: "Ambulance", value: "115" },
      { label: "Search and rescue", value: "112" },
      { label: "Vietnam Airlines contact centre", value: "1900 1100" },
      { label: "Booking.com 24/7", value: "+48 22 306 0855" }
    ],
    // Summarised from the LCR (Dutch travel health) leaflets in the project
    health: [
      { title: "Vaccinations", items: [
        "The documents contain no personal vaccination record. Bring your yellow vaccination booklet.",
        "Most vaccinations protect for years; some need a booster (see lcr.nl, 'Reisvaccinaties')."
      ] },
      { title: "Bite, scratch or lick by a mammal (rabies risk)", items: [
        "Rinse the wound for 15 minutes under running water and clean it with soap.",
        "Disinfect with 70% alcohol or betadine.",
        "Call the emergency centre of your health or travel insurance right away.",
        "Get to a doctor or hospital as soon as possible, preferably within 24 hours, even if vaccinated against rabies.",
        "Avoid contact with dogs, cats, monkeys and bats; don't feed animals, don't touch sick or dead animals."
      ] },
      { title: "Mosquitoes, malaria, dengue, zika, chikungunya", items: [
        "Low malaria risk: anti-mosquito measures are advised, not tablets.",
        "Malaria mosquitoes bite between sunset and sunrise; dengue, zika and chikungunya mosquitoes bite during the day.",
        "Use 30-50% DEET on uncovered skin (adults: max 4x/24h at 21-30%, 3x at 31-40%, 2x at 41-50%). Sunscreen first, then DEET.",
        "Long sleeves, long trousers, closed shoes and socks in the evening; sleep under a mosquito net or in an air-conditioned room.",
        "Fever (above 38.5 C), headache, muscle pain or flu-like symptoms during or months after the trip: see a doctor and mention the trip."
      ] },
      { title: "Fresh water (schistosomiasis)", items: [
        "Avoid swimming or wading in fresh lakes, rivers and streams.",
        "If you were in the water, dry off quickly; don't let it dry on your skin."
      ] },
      { title: "Travel pharmacy checklist", items: [
        "Plasters, sterile gauze, bandages, tweezers, scissors, thermometer, tick card",
        "ORS (oral rehydration salts) and loperamide for diarrhoea",
        "Paracetamol or ibuprofen (no aspirin)",
        "DEET 20-50%, impregnated mosquito net, sunscreen SPF 30+, lip balm with SPF",
        "70% alcohol and wound disinfectant",
        "Own medication in original packaging; health insurance card and travel insurance policy number"
      ] },
      { title: "Other", items: [
        "Traffic is the main risk: avoid scooters, always wear a helmet, avoid travelling at night, use seat belts.",
        "Cough longer than 3 weeks after the trip: see a doctor (tuberculosis risk)."
      ] }
    ],
    insurance: null // to be added when the document is uploaded
  }
};
