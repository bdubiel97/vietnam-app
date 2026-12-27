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
      spots: [
        {"id": "g-0x31752f00057b46a9-0x9c878fe23b97c846", "name": "Tiệm Đĩa Dakao (Dakao Records)", "tag": "Vinyl shop", "desc": "Record store!!! Wejscie przez sklep xd", "url": "https://www.google.com/maps/place/Ti%E1%BB%87m+%C4%90%C4%A9a+Dakao+(Dakao+Records)/data=!4m2!3m1!1s0x31752f00057b46a9:0x9c878fe23b97c846"},
        {"id": "g-0x31752918b1667c33-0x5d5227f6f4c6be22", "name": "Vina Groove", "tag": "Vinyl shop", "desc": "Sklep z vinylami", "url": "https://www.google.com/maps/place/Vina+Groove/data=!4m2!3m1!1s0x31752918b1667c33:0x5d5227f6f4c6be22"},
        {"id": "g-0x3175292837e2d8d1-0xee340d177a862c5d", "name": "Hãng Đĩa Thời Đại (Times Records)", "tag": "Vinyl shop", "desc": "Vinyl Shop!!!", "url": "https://www.google.com/maps/place/H%C3%A3ng+%C4%90%C4%A9a+Th%E1%BB%9Di+%C4%90%E1%BA%A1i+(Times+Records)/data=!4m2!3m1!1s0x3175292837e2d8d1:0xee340d177a862c5d"},
        {"id": "g-0x31752967462cb677-0x29cf7c6ac74b6d4e", "name": "Fiction cafe & bar", "tag": "Bar", "desc": "Bywaja vinyl party", "url": "https://www.google.com/maps/place/Fiction+cafe+%26+bar/data=!4m2!3m1!1s0x31752967462cb677:0x29cf7c6ac74b6d4e"},
        {"id": "g-0x317528ad69e45555-0x7cccb66cffe33bbc", "name": "LEGATO", "tag": "Bar", "desc": "Jazz bar", "url": "https://www.google.com/maps/place/LEGATO/data=!4m2!3m1!1s0x317528ad69e45555:0x7cccb66cffe33bbc"},
        {"id": "g-0x317527e36d440c7b-0xc7d0e2062a24b3eb", "name": "Bardo Cocktails & Arts", "tag": "Bar", "desc": "Open mics & drag shows xd", "url": "https://www.google.com/maps/place/Bardo+Cocktails+%26+Arts/data=!4m2!3m1!1s0x317527e36d440c7b:0xc7d0e2062a24b3eb"},
        {"id": "g-0x317529e1141b398b-0x78b8c5a39c9c52a0", "name": "Luu Bar", "tag": "Bar", "desc": "„Residents bar” raczejjj pass ale chuj wi", "url": "https://www.google.com/maps/place/Luu+Bar/data=!4m2!3m1!1s0x317529e1141b398b:0x78b8c5a39c9c52a0"},
        {"id": "g-0x317529003fea1e7b-0x1498786ed8ff29ec", "name": "Bông Kia Sên Craft Beer n Cocktails Bar", "tag": "Bar", "desc": "Street party spocik", "url": "https://www.google.com/maps/place/B%C3%B4ng+Kia+S%C3%AAn+Craft+Beer+n+Cocktails+Bar/data=!4m2!3m1!1s0x317529003fea1e7b:0x1498786ed8ff29ec"},
        {"id": "g-0x317529f1862bde5f-0x798b60eff8de4a8b", "name": "La Scène - French Bistro x Listening Bar", "tag": "Bar", "desc": "Wyglada na cool spocik; vinyl bar", "url": "https://www.google.com/maps/place/La+Sc%C3%A8ne+-+French+Bistro+x+Listening+Bar/data=!4m2!3m1!1s0x317529f1862bde5f:0x798b60eff8de4a8b"},
        {"id": "g-0x3175275e67ab811b-0x9458f11ee37dc2be", "name": "Twist Cafe & Bar", "tag": "Bar", "desc": "Music bar, był reggea dj na insta xd", "url": "https://www.google.com/maps/place/Twist+Cafe+%26+Bar/data=!4m2!3m1!1s0x3175275e67ab811b:0x9458f11ee37dc2be"},
        {"id": "g-0x3175293c8ab88a3f-0x6ba5e723eb6e42f0", "name": "Alto Saigon", "tag": "Bar", "desc": "Date spot", "url": "https://www.google.com/maps/place/Alto+Saigon/data=!4m2!3m1!1s0x3175293c8ab88a3f:0x6ba5e723eb6e42f0"},
        {"id": "g-0x31752fecb18445b9-0xd346d88db1790d75", "name": "Memento Saigon", "tag": "Bar", "desc": "Cocktail bar", "url": "https://www.google.com/maps/place/Memento+Saigon/data=!4m2!3m1!1s0x31752fecb18445b9:0xd346d88db1790d75"},
        {"id": "g-0x31752fa6e03742a7-0xc23f84d21a550513", "name": "Bloom - Cocktail & Whisky Bar", "tag": "Bar", "desc": "Live jazz spocik", "url": "https://www.google.com/maps/place/Bloom+-+Cocktail+%26+Whisky+Bar/data=!4m2!3m1!1s0x31752fa6e03742a7:0xc23f84d21a550513"},
        {"id": "g-0x3175275dcc302f3b-0xea7193e2eb8ca128", "name": "Le Café des Stagiaires | Rooftop & Bistro", "tag": "Bar", "desc": "Nice rooftop", "url": "https://www.google.com/maps/place/Le+Caf%C3%A9+des+Stagiaires+%7C+Rooftop+%26+Bistro/data=!4m2!3m1!1s0x3175275dcc302f3b:0xea7193e2eb8ca128"},
        {"id": "g-0x31752f2dccf39e63-0xea73b41990a16332", "name": "Bar Commune Saigon", "tag": "Bar", "desc": "Bar z muza", "url": "https://www.google.com/maps/place/Bar+Commune+Saigon/data=!4m2!3m1!1s0x31752f2dccf39e63:0xea73b41990a16332"},
        {"id": "g-0x31752fe215814897-0x80f4662da36bef4c", "name": "CỘI", "tag": "Bar", "desc": "Jazz bar!!!", "url": "https://www.google.com/maps/place/C%E1%BB%98I/data=!4m2!3m1!1s0x31752fe215814897:0x80f4662da36bef4c"},
        {"id": "g-0x31752f0c5ad6f831-0xedee27b76048e153", "name": "Piu Piu", "tag": "Party", "desc": "Club, bit white xd bigger party vibbes", "url": "https://www.google.com/maps/place/Piu+Piu/data=!4m2!3m1!1s0x31752f0c5ad6f831:0xedee27b76048e153"},
        {"id": "g-0x31752f42735394ff-0x64b84070e70ebbdb", "name": "The Observatory", "tag": "Party", "desc": "Dobry club, chyba zamkniety", "url": "https://www.google.com/maps/place/The+Observatory/data=!4m2!3m1!1s0x31752f42735394ff:0x64b84070e70ebbdb"},
        {"id": "g-0x31752fb850901783-0xa19fad0470b3fb9f", "name": "Bánh mì chảo A Bếp", "tag": "Food", "desc": "Breakfast", "url": "https://www.google.com/maps/place/B%C3%A1nh+m%C3%AC+ch%E1%BA%A3o+A+B%E1%BA%BFp/data=!4m2!3m1!1s0x31752fb850901783:0xa19fad0470b3fb9f"},
        {"id": "g-0x31752ee3b401f355-0x21b147241b0357fc", "name": "Bò Kho Gánh Sài Gòn", "tag": "Food", "desc": "Foood", "url": "https://www.google.com/maps/place/B%C3%B2+Kho+G%C3%A1nh+S%C3%A0i+G%C3%B2n/data=!4m2!3m1!1s0x31752ee3b401f355:0x21b147241b0357fc"},
        {"id": "g-0x31752f38a8a0e4b7-0x2671b8e7981aaa89", "name": "Bún Thịt Nướng Chả Giò - Nguyễn Trung Trực", "tag": "Food", "desc": "Best place for bun thit nuong", "url": "https://www.google.com/maps/place/B%C3%BAn+Th%E1%BB%8Bt+N%C6%B0%E1%BB%9Bng+Ch%E1%BA%A3+Gi%C3%B2+-+Nguy%E1%BB%85n+Trung+Tr%E1%BB%B1c/data=!4m2!3m1!1s0x31752f38a8a0e4b7:0x2671b8e7981aaa89"},
        {"id": "g-0x31752f2fe1e4d153-0xc4fbd822c1f83078", "name": "Bò Né Bà Nũi", "tag": "Food", "desc": "Food spocik (bb 2)", "url": "https://www.google.com/maps/place/B%C3%B2+N%C3%A9+B%C3%A0+N%C5%A9i/data=!4m2!3m1!1s0x31752f2fe1e4d153:0xc4fbd822c1f83078"},
        {"id": "g-0x3175290049a6fb1b-0xdf1e7d9d13bce770", "name": "Yukikitchen", "tag": "Food", "desc": "Vege restaurant", "url": "https://www.google.com/maps/place/Yukikitchen/data=!4m2!3m1!1s0x3175290049a6fb1b:0xdf1e7d9d13bce770"},
        {"id": "g-0x317529652e510029-0x933a725a3c848cf5", "name": "Tân Hải Vân - Nhà hàng Quảng Đông", "tag": "Food", "desc": "Late night szamka", "url": "https://www.google.com/maps/place/T%C3%A2n+H%E1%BA%A3i+V%C3%A2n+-+Nh%C3%A0+h%C3%A0ng+Qu%E1%BA%A3ng+%C4%90%C3%B4ng/data=!4m2!3m1!1s0x317529652e510029:0x933a725a3c848cf5"},
        {"id": "g-0x3175275d94d28149-0x4e682648cd9397d9", "name": "Bluish Cafe", "tag": "Vinyl shop", "desc": "Cafe & Record store", "url": "https://www.google.com/maps/place/Bluish+Cafe/data=!4m2!3m1!1s0x3175275d94d28149:0x4e682648cd9397d9"},
        {"id": "g-0x3175271cdf6b4e7d-0x418f0df06ad6505c", "name": "Tiệm cà phê Noọng Ơi", "tag": "Food", "desc": "Fancy restaurant", "url": "https://www.google.com/maps/place/Ti%E1%BB%87m+c%C3%A0+ph%C3%AA+No%E1%BB%8Dng+%C6%A0i/data=!4m2!3m1!1s0x3175271cdf6b4e7d:0x418f0df06ad6505c"},
        {"id": "g-0x3175290011a5089f-0xaf20a62075b4c395", "name": "INDUSLISM", "tag": "Coffee", "desc": "Vinyl cafe", "url": "https://www.google.com/maps/place/INDUSLISM/data=!4m2!3m1!1s0x3175290011a5089f:0xaf20a62075b4c395"},
        {"id": "g-0x317527000ec08a25-0x70fef8731f2a478d", "name": "Vườn Thiên Giới", "tag": "Coffee", "desc": "Coffee spot", "url": "https://www.google.com/maps/place/V%C6%B0%E1%BB%9Dn+Thi%C3%AAn+Gi%E1%BB%9Bi/data=!4m2!3m1!1s0x317527000ec08a25:0x70fef8731f2a478d"},
        {"id": "g-0x3175292b648da76d-0xdb17465b6e45a711", "name": "Oasis Cafe", "tag": "Coffee", "desc": "Coffee spot", "url": "https://www.google.com/maps/place/Oasis+Cafe/data=!4m2!3m1!1s0x3175292b648da76d:0xdb17465b6e45a711"},
        {"id": "g-0x31752e910e489d8d-0x60132c636359e234", "name": "Cafe Mien Thao Moc", "tag": "Coffee", "desc": "Coffee spot", "url": "https://www.google.com/maps/place/Cafe+Mien+Thao+Moc/data=!4m2!3m1!1s0x31752e910e489d8d:0x60132c636359e234"},
        {"id": "g-0x31752f00647eb34f-0xbec31a301538153f", "name": "giang cafe", "tag": "Coffee", "desc": "Cool coffee with vinyls?", "url": "https://www.google.com/maps/place/giang+cafe/data=!4m2!3m1!1s0x31752f00647eb34f:0xbec31a301538153f"},
        {"id": "g-0x31752f7f664050ef-0x336bd4d75272f233", "name": "AN MIÊN SPA - GỘI ĐẦU THẢO DƯỢC & MASSAGE QUẬN 3", "tag": "Wellness", "desc": "Wellness spocik", "url": "https://www.google.com/maps/place/AN+MI%C3%8AN+SPA+-+G%E1%BB%98I+%C4%90%E1%BA%A6U+TH%E1%BA%A2O+D%C6%AF%E1%BB%A2C+%26+MASSAGE+QU%E1%BA%ACN+3/data=!4m2!3m1!1s0x31752f7f664050ef:0x336bd4d75272f233"},
        {"id": "g-0x317529b3b7e67a1b-0x61052d3123aa0b1", "name": "Dii Sauna & Icebath", "tag": "Wellness", "desc": "Sauna, ice bath", "url": "https://www.google.com/maps/place/Dii+Sauna+%26+Icebath/data=!4m2!3m1!1s0x317529b3b7e67a1b:0x61052d3123aa0b1"},
        {"id": "g-0x3174df309b9368fd-0x6ab1c4639aee74d0", "name": "Thuy Chau Ecotourism", "tag": "Nature Spot", "desc": "Jaki park wodny miejski xdd", "url": "https://www.google.com/maps/place/Thuy+Chau+Ecotourism/data=!4m2!3m1!1s0x3174df309b9368fd:0x6ab1c4639aee74d0"},
        {"id": "g-0x31752f30a23708cf-0x7cd94adf2b1474aa", "name": "War Remnants Museum", "tag": "Misc", "desc": "War museum", "url": "https://www.google.com/maps/place/War+Remnants+Museum/data=!4m2!3m1!1s0x31752f30a23708cf:0x7cd94adf2b1474aa"},
        {"id": "g-0x317526175e14e081-0xb8905745d3ee32e4", "name": "Thảo Điền", "tag": "Misc", "desc": "Foood", "url": "https://www.google.com/maps/place/Th%E1%BA%A3o+%C4%90i%E1%BB%81n/data=!4m2!3m1!1s0x317526175e14e081:0xb8905745d3ee32e4"},
        {"id": "g-0x31752f0030e25e73-0x21c7930ef6cd245e", "name": "OHQUAO Souvenir Dept.", "tag": "Misc", "desc": "Niby spoko suwenirki ale jakies takie fake", "url": "https://www.google.com/maps/place/OHQUAO+Souvenir+Dept./data=!4m2!3m1!1s0x31752f0030e25e73:0x21c7930ef6cd245e"},
        {"id": "g-0x31752f3e0c962809-0x27a40d90252e5ff3", "name": "159 Phạm Ngũ Lão", "tag": "Misc", "desc": "Soviet posters", "url": "https://www.google.com/maps/place/159+Ph%E1%BA%A1m+Ng%C5%A9+L%C3%A3o/data=!4m2!3m1!1s0x31752f3e0c962809:0x27a40d90252e5ff3"},
        {"id": "g-0x3175270d5b888f25-0x9a7773c95b9b086", "name": "Dragon 2hand - vintage clothing", "tag": "Misc", "desc": "Yet another vintage", "url": "https://www.google.com/maps/place/Dragon+2hand+-+vintage+clothing/data=!4m2!3m1!1s0x3175270d5b888f25:0x9a7773c95b9b086"},
        {"id": "g-0x317529dfd629faf9-0xeede3d1081cde5e8", "name": "Tân Định Vintage", "tag": "Misc", "desc": "Kolejny vintage", "url": "https://www.google.com/maps/place/T%C3%A2n+%C4%90%E1%BB%8Bnh+Vintage/data=!4m2!3m1!1s0x317529dfd629faf9:0xeede3d1081cde5e8"},
        {"id": "g-0x31752f47e034caa3-0xed52e7103d821b4e", "name": "26 Lý Tự Trọng", "tag": "Misc", "desc": "Obiecujacy trift", "url": "https://www.google.com/maps/place/26+L%C3%BD+T%E1%BB%B1+Tr%E1%BB%8Dng/data=!4m2!3m1!1s0x31752f47e034caa3:0xed52e7103d821b4e"},
        {"id": "g-0x31752fe8429f3ca9-0x8e1ba45f9238203b", "name": "Giongtage & Outfitage", "tag": "Misc", "desc": "Vintage shop", "url": "https://www.google.com/maps/place/Giongtage+%26+Outfitage/data=!4m2!3m1!1s0x31752fe8429f3ca9:0x8e1ba45f9238203b"},
        {"id": "g-0x31752f3f3129e64d-0x8d6b2d79522c7f30", "name": "Ben Thanh Market", "tag": "Misc", "desc": "Market", "url": "https://www.google.com/maps/place/Ben+Thanh+Market/data=!4m2!3m1!1s0x31752f3f3129e64d:0x8d6b2d79522c7f30"}
      ]
    },
    {
      id: "tadung", name: "Ta Dung National Park", short: "Ta Dung",
      lat: 11.8682, lon: 107.9244, maps: "Ta Dung Lake, Dak Nong, Vietnam",
      links: [
        { title: "Local Vietnam: Ta Dung Lake travel guide", url: "https://localvietnam.com/dak-nong/ta-dung-lake/" },
        { title: "Authentik Travel: Ta Dung Lake, a hidden gem", url: "https://authentiktravel.com/ta-dung-lake-central-highlands" }
      ],
      spots: [
        {"id": "g-0x3173e79a146a76b9-0x953bc61b5fda799b", "name": "Ta Dung Lake", "tag": "Nature Spot", "desc": "Dope jeziorka", "url": "https://www.google.com/maps/place/Ta+Dung+Lake/data=!4m2!3m1!1s0x3173e79a146a76b9:0x953bc61b5fda799b"}
      ]
    },
    {
      id: "bentre", name: "Ben Tre", short: "Ben Tre",
      lat: 10.2434, lon: 106.3756, maps: "Ben Tre, Vietnam",
      links: [
        { title: "Local Vietnam: Ben Tre travel guide", url: "https://localvietnam.com/blog/ben-tre/" },
        { title: "Rusty Compass: Mekong - Ben Tre", url: "https://www.rustycompass.com/vietnam-travel-guide-233/mekong-ben-tre-37/need-to-know-20/getting-around-16" }
      ],
      spots: [

      ]
    },
    {
      id: "cantho", name: "Can Tho (Mekong Delta)", short: "Can Tho",
      lat: 10.0452, lon: 105.7469, maps: "Can Tho, Vietnam",
      links: [
        { title: "Local Vietnam: Can Tho, best things to do", url: "https://localvietnam.com/blog/can-tho/" },
        { title: "Vietnam Tourism: Cai Rang and Phong Dien floating markets", url: "https://www.vietnamtourism.com/en/can-tho-and-the-floating-markets-a-complete-guide-to-cai-rang-and-phong-dien" }
      ],
      spots: [
        {"id": "g-0x31a0891fc695c103-0xcde179b1a0c948ff", "name": "RAW Coffee", "tag": "Coffee", "desc": "Coffe can tho", "url": "https://www.google.com/maps/place/RAW+Coffee/data=!4m2!3m1!1s0x31a0891fc695c103:0xcde179b1a0c948ff"}
      ]
    },
    {
      id: "condao", name: "Con Dao", short: "Con Dao",
      lat: 8.6800, lon: 106.6027, maps: "Con Dao, Vietnam",
      links: [
        { title: "Vietnam Coracle: Con Dao Islands travel guide", url: "https://vietnamcoracle.com/con-dao-islands" },
        { title: "Dave's Travel Pages: Con Dao, best island in Vietnam", url: "https://www.davestravelpages.com/con-dao-island-best-island-in-vietnam/" }
      ],
      spots: [
        {"id": "g-0x3198a95fc27b2207-0x3bbff132625bc5a6", "name": "Tái Sinh Zone - Nơi ngắm hoàng hôn Côn Đảo, Sunset view.", "tag": "Nature Spot", "desc": "Con Dao spocik na szamke", "url": "https://www.google.com/maps/place/T%C3%A1i+Sinh+Zone+-+N%C6%A1i+ng%E1%BA%AFm+ho%C3%A0ng+h%C3%B4n+C%C3%B4n+%C4%90%E1%BA%A3o,+Sunset+view./data=!4m2!3m1!1s0x3198a95fc27b2207:0x3bbff132625bc5a6"}
      ]
    },
    {
      id: "misc", name: "Misc", short: "Misc", misc: true,
      links: [],
      spots: [
        {"id": "g-0x3135ab4f2ccd6389-0x16fd95a5937008bb", "name": "Đĩa Than Vintage - Hanoi Vintage Vinyl Shop", "tag": "Vinyl shop", "desc": "Record store", "url": "https://www.google.com/maps/place/%C4%90%C4%A9a+Than+Vintage+-+Hanoi+Vintage+Vinyl+Shop/data=!4m2!3m1!1s0x3135ab4f2ccd6389:0x16fd95a5937008bb"},
        {"id": "g-0x3135abec007cb277-0xe0816d9b9abcca2f", "name": "Binh Minh Jazz Club", "tag": "Bar", "desc": "Jazz bar", "url": "https://www.google.com/maps/place/Binh+Minh+Jazz+Club/data=!4m2!3m1!1s0x3135abec007cb277:0xe0816d9b9abcca2f"},
        {"id": "g-0x31742c46b09c3973-0x148f3dc0208aa6e3", "name": "Tâm Châu Farm", "tag": "Nature Spot", "desc": "Looks like a cool spot", "url": "https://www.google.com/maps/place/T%C3%A2m+Ch%C3%A2u+Farm/data=!4m2!3m1!1s0x31742c46b09c3973:0x148f3dc0208aa6e3"},
        {"id": "g-0x310a1fccc2bc43b9-0xf03dafe8c807a960", "name": "Tra Su Cajuput Forest", "tag": "Nature Spot", "desc": "Spoko nature spocik (swamp forrest przy granicy)", "url": "https://www.google.com/maps/place/Tra+Su+Cajuput+Forest/data=!4m2!3m1!1s0x310a1fccc2bc43b9:0xf03dafe8c807a960"},
        {"id": "g-0x3176903fecaaa20b-0xd2398199255a60cc", "name": "Mui Ne", "tag": "Nature Spot", "desc": "Rndm spot z insta xd", "url": "https://www.google.com/maps/place/Mui+Ne/data=!4m2!3m1!1s0x3176903fecaaa20b:0xd2398199255a60cc"}
      ]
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
        "Customer service: +86 21 2069 5530 (global, 24/7), 95530 (within China)"
      ],
      legs: [
        { id: "mu230", tz: "+01:00", tzName: "Amsterdam time", checkinOpensH: 48, checkinClosesMin: 60, number: "MU230", dep: "2026-12-28T17:05", arr: "2026-12-29T11:30",
          from: { name: "Amsterdam Schiphol (AMS)", maps: "Amsterdam Airport Schiphol" },
          to: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          checkin: [
            "Online check-in opens Sat 26 Dec 17:05 (Amsterdam time), 48h before departure, and closes 60 min before",
            "Online: ceair.com or the China Eastern app (online check-in can be unavailable at some airports or for some flights; then use the counter)",
            "Airport counter: opens about 3h before departure, closes 60 min before (Schiphol)"
          ],
          remarks: ["Boarding gate closes 15 min before departure", "Airbus A332, meals: hot main meal, breakfast"] },
        { id: "mu281", tz: "+08:00", tzName: "Shanghai time", checkinOpensH: 48, checkinClosesMin: 60, number: "MU281", dep: "2026-12-29T21:50", arr: "2026-12-30T01:10",
          from: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          to: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T2", maps: "Tan Son Nhat International Airport Terminal 2" },
          checkin: [
            "Online check-in opens Sun 27 Dec 21:50 Shanghai time (14:50 Amsterdam time), 48h before departure, and closes 60 min before",
            "Online: ceair.com or the China Eastern app (online check-in can be unavailable at some airports or for some flights; then use the counter)",
            "Airport counter at PVG T1: opens about 3h before departure, closes 50 min before. On a through ticket, checking in at Schiphol usually covers this leg too"
          ],
          remarks: ["Transit in Shanghai: 10h20m", "Boarding gate closes 20 min before departure", "No meals"] },
        { id: "mu282", tz: "+07:00", tzName: "Vietnam time", checkinOpensH: 48, checkinClosesMin: 60, number: "MU282", dep: "2027-01-16T02:10", arr: "2027-01-16T07:10",
          from: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T2", maps: "Tan Son Nhat International Airport Terminal 2" },
          to: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          checkin: [
            "Online check-in opens Thu 14 Jan 02:10 Vietnam time (the night of 13-14 Jan), 48h before departure, and closes 60 min before",
            "Online: ceair.com or the China Eastern app (online check-in can be unavailable at some airports or for some flights; then use the counter)",
            "Airport counter at SGN T2: opens about 3h before departure (around 23:10 on 15 Jan), closes 01:20"
          ],
          remarks: ["Early-morning departure: arrive at the airport in advance", "Boarding gate closes 15 min before departure"] },
        { id: "mu229", tz: "+08:00", tzName: "Shanghai time", checkinOpensH: 48, checkinClosesMin: 60, number: "MU229", dep: "2027-01-16T09:00", arr: "2027-01-16T14:30",
          from: { name: "Shanghai Pudong (PVG) T1", maps: "Shanghai Pudong International Airport Terminal 1" },
          to: { name: "Amsterdam Schiphol (AMS)", maps: "Amsterdam Airport Schiphol" },
          checkin: [
            "Online check-in opens Thu 14 Jan 09:00 Shanghai time, 48h before departure, and closes 60 min before",
            "Online: ceair.com or the China Eastern app (online check-in can be unavailable at some airports or for some flights; then use the counter)",
            "Airport counter at PVG T1: closes 50 min before. Checking in at SGN usually covers this leg too"
          ],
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
        "Total EUR 63.23 (paid)",
        "Contact centre: 1900 1100 (in Vietnam), +84 24 38320320 (abroad)"
      ],
      legs: [
        { id: "vn8070", tz: "+07:00", tzName: "Vietnam time", checkinOpensH: 24, checkinClosesMin: 60, number: "VN8070", dep: "2027-01-08T11:40", arr: "2027-01-08T12:35",
          from: { name: "Can Tho International Airport (VCA)", maps: "Can Tho International Airport" },
          to: { name: "Con Dao Airport (VCS)", maps: "Con Dao Airport" },
          checkin: [
            "Online check-in opens Thu 7 Jan 11:40 and closes Fri 8 Jan 10:40 (24h to 1h before departure)",
            "Online: Vietnam Airlines website or app, under Check in. Online check-in is only accepted for flights operated by Vietnam Airlines at certain airports; this flight is operated by Vietnam Air Service, so if it is refused, check in at the operator's counter at the airport"
          ],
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
        "Total EUR 62.90 (paid)",
        "Contact centre: 1900 1100 (in Vietnam), +84 24 38320320 (abroad)"
      ],
      legs: [
        { id: "vn8062", tz: "+07:00", tzName: "Vietnam time", checkinOpensH: 24, checkinClosesMin: 60, number: "VN8062", dep: "2027-01-12T13:40", arr: "2027-01-12T14:45",
          from: { name: "Con Dao Airport (VCS)", maps: "Con Dao Airport" },
          to: { name: "Ho Chi Minh City Tan Son Nhat (SGN) T3", maps: "Tan Son Nhat International Airport Terminal 3" },
          checkin: [
            "Online check-in opens Mon 11 Jan 13:40 and closes Tue 12 Jan 12:40 (24h to 1h before departure)",
            "Online: Vietnam Airlines website or app, under Check in. Online check-in is only accepted for flights operated by Vietnam Airlines at certain airports; this flight is operated by Vietnam Air Service, so if it is refused, check in at the operator's counter at the airport"
          ],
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

  // starting items of the to-do list on the Helpers page (the list is edited on the device)
  todos: [
    "Withdraw euro",
    "Arrange health insurance",
    "Import google list with spots",
    "Bodek camera rolls ask",
    "Check nye gengin where to go",
    "Revo activate premium account"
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
      { label: "Insurance assistance WARTA, 24/7", value: "+48 502 308 308" },
      { label: "China Eastern, global hotline 24/7", value: "+86 21 2069 5530" },
      { label: "China Eastern, from within China", value: "95530" },
      { label: "Vietnam Airlines contact centre", value: "1900 1100" },
      { label: "Booking.com 24/7", value: "+48 22 306 0855" }
    ],
    // From policy WARTA TRAVEL 920073440617 and the general terms C0517 (no personal data here)
    insurance: {
      insurer: "WARTA TRAVEL (TUiR WARTA S.A.)",
      policy: "920073440617",
      valid: "27 Dec 2026 00:00 - 16 Jan 2027 23:59 (Polish time)",
      zone: "World excluding USA, destination Vietnam",
      phone: "+48 502 308 308",
      phoneNote: "24/7, choose \"pomoc assistance\"",
      coverage: [
        ["Medical costs", "2,000,000 PLN"],
        ["Assistance (transport, repatriation, search and rescue)", "per terms"],
        ["Personal accident", "100,000 PLN"],
        ["Third-party liability", "500,000 PLN"],
        ["Travel luggage", "5,000 PLN"],
        ["Continued accident treatment in Poland", "10,000 PLN"]
      ],
      steps: [
        "Call the assistance line as soon as possible, at the latest within 7 days. Give your name, policy number, where you are, a phone number and what happened.",
        "If you pay a doctor or pharmacy yourself, keep the bills, payment proof and the medical report with the diagnosis. Only medicines prescribed by a doctor are refunded.",
        "Luggage damaged by an airline: don't leave the arrivals area. Go to Lost & Found and fill in a Property Irregularity Report (PIR), with photos of the damage.",
        "Theft or robbery: report it to the local police right away and get a written confirmation listing what was taken.",
        "Flight delay or lost luggage (5 hours or more): get written confirmation from the airline and keep receipts for essentials."
      ],
      notCovered: "Not covered: anything under the influence of drugs, driving without the licence required locally (e.g. a scooter without a valid licence), professional or extreme sports unless added, chronic illness costs, preventive or cosmetic dental care.",
      links: [
        ["Book a doctor online / internet call", "https://wartatravel.eap.pl/"],
        ["Report a claim online (Moja Warta)", "https://www.warta.pl/mojawarta"],
        ["General terms WARTA Travel C0517 (PDF, Polish)", "docs/OWU_WARTA_Travel_C0517.pdf"]
      ]
    }
  }
};
