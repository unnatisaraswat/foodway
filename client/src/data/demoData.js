export const demoCategories = ['Chaat','Momos','Rolls','Dosa','Chole Bhature','Sweets','Beverages']

const img = (id, w=900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const demoStalls = [
  { _id:'stall-1', name:'Pani Puri Corner', signatureDish:'Spiced Pani Puri', category:'Chaat', area:'Colaba, Mumbai',
    address:'Near Gateway precinct, Colaba, Mumbai', description:'A demonstration chaat stall serving crisp puris, tangy pani, and Mumbai classics.',
    image:img('1601050690597-df0568f70950'), gallery:[img('1601050690597-df0568f70950'),img('1585937421612-70a008356fbe'),img('1567337710282-00832b415979')],
    rating:4.7, reviewCount:128, priceRange:'budget', minPrice:30, maxPrice:80, distanceKm:1.2, isOpen:true,
    hours:{open:'16:00',close:'22:30'}, location:{type:'Point',coordinates:[72.8339,18.922]},
    menu:[
      {name:'Pani Puri',price:40,description:'Six crisp puris with spiced water and potato.',image:img('1601050690597-df0568f70950',400),category:'Chaat'},
      {name:'Bhel Puri',price:50,description:'Puffed rice, chutneys, onions, and sev.',image:img('1585937421612-70a008356fbe',400),category:'Chaat'}
    ],
    reviews:[
      {id:'r1',user:'Aarav',rating:5,comment:'Crisp, fresh, and perfectly tangy.',createdAt:'2026-10-12'},
      {id:'r2',user:'Meera',rating:4,comment:'Great evening snack spot.',createdAt:'2026-10-04'}
    ]},
  { _id:'stall-2', name:'Momo Junction', signatureDish:'Steamed Veg Momos', category:'Momos', area:'Koramangala, Bengaluru',
    address:'5th Block, Koramangala, Bengaluru', description:'Demonstration momos stall with steamed, fried, and Schezwan varieties.',
    image:img('1534422298391-e4f8c172dddb'), gallery:[img('1534422298391-e4f8c172dddb'),img('1603360946369-dc9bb6258143')],
    rating:4.5, reviewCount:96, priceRange:'budget', minPrice:60, maxPrice:140, distanceKm:2.4, isOpen:true,
    hours:{open:'12:00',close:'23:00'}, location:{type:'Point',coordinates:[77.6271,12.9352]},
    menu:[{name:'Steamed Veg Momos',price:80,description:'Eight vegetable momos with fiery chutney.',image:img('1534422298391-e4f8c172dddb',400),category:'Momos'}],
    reviews:[{id:'r3',user:'Ishaan',rating:5,comment:'The red chutney is excellent.',createdAt:'2026-09-28'}]},
  { _id:'stall-3', name:'Roll Republic', signatureDish:'Chicken Kathi Roll', category:'Rolls', area:'Park Street, Kolkata',
    address:'Park Street area, Kolkata', description:'Demonstration kathi-roll stall with flaky parathas and smoky fillings.',
    image:img('1603360946369-dc9bb6258143'), gallery:[img('1603360946369-dc9bb6258143')],
    rating:4.6, reviewCount:143, priceRange:'moderate', minPrice:90, maxPrice:180, distanceKm:3.1, isOpen:false,
    hours:{open:'17:00',close:'00:00'}, location:{type:'Point',coordinates:[88.3565,22.5535]},
    menu:[{name:'Chicken Kathi Roll',price:140,description:'Grilled chicken, onions, and mint chutney.',image:img('1603360946369-dc9bb6258143',400),category:'Rolls'}],
    reviews:[]},
  { _id:'stall-4', name:'Dosa Depot', signatureDish:'Ghee Roast Dosa', category:'Dosa', area:'T. Nagar, Chennai',
    address:'Usman Road, T. Nagar, Chennai', description:'Demonstration South Indian stall with crisp dosas and filter coffee.',
    image:img('1668236543090-82eba5ee5976'), gallery:[img('1668236543090-82eba5ee5976')],
    rating:4.8, reviewCount:211, priceRange:'budget', minPrice:50, maxPrice:150, distanceKm:4.6, isOpen:true,
    hours:{open:'07:00',close:'23:00'}, location:{type:'Point',coordinates:[80.2337,13.0418]},
    menu:[{name:'Ghee Roast Dosa',price:110,description:'Crisp dosa with chutney and sambar.',image:img('1668236543090-82eba5ee5976',400),category:'Dosa'}],
    reviews:[{id:'r4',user:'Divya',rating:5,comment:'Perfectly crisp and aromatic.',createdAt:'2026-10-18'}]},
  { _id:'stall-5', name:'Chole Bhature House', signatureDish:'Amritsari Chole Bhature', category:'Chole Bhature', area:'Karol Bagh, Delhi',
    address:'Ajmal Khan Road, Karol Bagh, Delhi', description:'Demonstration Punjabi stall with fluffy bhature and slow-cooked chole.',
    image:img('1626074353765-517a681e40be'), gallery:[img('1626074353765-517a681e40be')],
    rating:4.4, reviewCount:87, priceRange:'moderate', minPrice:100, maxPrice:200, distanceKm:5.8, isOpen:true,
    hours:{open:'09:00',close:'21:00'}, location:{type:'Point',coordinates:[77.1907,28.6519]},
    menu:[{name:'Chole Bhature',price:120,description:'Two bhature with chole and pickled onions.',image:img('1626074353765-517a681e40be',400),category:'Chole Bhature'}],
    reviews:[]},
  { _id:'stall-6', name:'Jalebi Junction', signatureDish:'Hot Jalebi with Rabri', category:'Sweets', area:'Charminar, Hyderabad',
    address:'Near Charminar, Hyderabad', description:'Demonstration sweets stall with fresh jalebi and Indian desserts.',
    image:img('1666190092089-54ba7cebc765'), gallery:[img('1666190092089-54ba7cebc765')],
    rating:4.9, reviewCount:174, priceRange:'budget', minPrice:40, maxPrice:120, distanceKm:6.9, isOpen:true,
    hours:{open:'10:00',close:'22:00'}, location:{type:'Point',coordinates:[78.4747,17.3616]},
    menu:[{name:'Jalebi with Rabri',price:90,description:'Warm jalebi with chilled rabri.',image:img('1666190092089-54ba7cebc765',400),category:'Sweets'}],
    reviews:[{id:'r5',user:'Rohan',rating:5,comment:'Best jalebi I have tried.',createdAt:'2026-10-20'}]}
]

export const demoDishes = [
  {id:'dish-1',name:'Pav Bhaji',stall:'Mumbai Masala Cart',price:120,rating:4.6,image:img('1567337710282-00832b415979',600)},
  {id:'dish-2',name:'Masala Dosa',stall:'Dosa Depot',price:90,rating:4.8,image:img('1668236543090-82eba5ee5976',600)},
  {id:'dish-3',name:'Veg Momos',stall:'Momo Junction',price:80,rating:4.5,image:img('1534422298391-e4f8c172dddb',600)},
  {id:'dish-4',name:'Jalebi',stall:'Jalebi Junction',price:60,rating:4.9,image:img('1666190092089-54ba7cebc765',600)}
]
