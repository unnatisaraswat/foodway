import mongoose from 'mongoose'
import { connectDatabase } from '../config/db.js'
import User from '../models/User.js'
import Stall from '../models/Stall.js'
import MenuItem from '../models/MenuItem.js'
import Review from '../models/Review.js'

const categories = ['Chaat', 'Momos', 'Rolls', 'Dosa', 'Chole Bhature', 'Sweets', 'Beverages']

async function seed() {
  await connectDatabase()
  await Promise.all([User.deleteMany(), Stall.deleteMany(), MenuItem.deleteMany(), Review.deleteMany()])

  const admin = await User.create({ name: 'FoodWay Admin', email: 'admin@foodway.app', password: 'Admin@12345', role: 'admin' })
  const vendor = await User.create({ name: 'Ravi Vendor', email: 'vendor@foodway.app', password: 'Vendor@12345', role: 'vendor' })
  const customer = await User.create({ name: 'Aarav Customer', email: 'customer@foodway.app', password: 'Customer@12345', role: 'user' })

  const stalls = await Stall.insertMany([
    {
      name: 'Pani Puri Corner', category: 'Chaat', signatureDish: 'Spiced Pani Puri',
      description: 'Demonstration chaat stall serving crisp puris and tangy pani.',
      address: 'Near Gateway precinct, Colaba, Mumbai', area: 'Colaba, Mumbai',
      priceRange: 'budget', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
      location: { type: 'Point', coordinates: [72.8339, 18.922] },
      hours: { open: '16:00', close: '22:30' }, owner: vendor._id, status: 'approved'
    },
    {
      name: 'Momo Junction', category: 'Momos', signatureDish: 'Steamed Veg Momos',
      description: 'Demonstration momos stall with steamed and Schezwan varieties.',
      address: '5th Block, Koramangala, Bengaluru', area: 'Koramangala, Bengaluru',
      priceRange: 'budget', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80',
      location: { type: 'Point', coordinates: [77.6271, 12.9352] },
      hours: { open: '12:00', close: '23:00' }, owner: vendor._id, status: 'approved'
    },
    {
      name: 'Dosa Depot', category: 'Dosa', signatureDish: 'Ghee Roast Dosa',
      description: 'Demonstration South Indian stall with crisp dosas and filter coffee.',
      address: 'Usman Road, T. Nagar, Chennai', area: 'T. Nagar, Chennai',
      priceRange: 'budget', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80',
      location: { type: 'Point', coordinates: [80.2337, 13.0418] },
      hours: { open: '07:00', close: '23:00' }, owner: vendor._id, status: 'approved'
    }
  ])

  await MenuItem.insertMany([
    { stall: stalls[0]._id, name: 'Pani Puri', price: 40, category: 'Chaat', description: 'Six crisp puris with spiced water.' },
    { stall: stalls[0]._id, name: 'Bhel Puri', price: 50, category: 'Chaat', description: 'Puffed rice, chutneys, and sev.' },
    { stall: stalls[1]._id, name: 'Steamed Veg Momos', price: 80, category: 'Momos', description: 'Eight momos with red chutney.' },
    { stall: stalls[2]._id, name: 'Ghee Roast Dosa', price: 110, category: 'Dosa', description: 'Crisp dosa with chutney and sambar.' }
  ])

  await Review.create({
    stall: stalls[0]._id, user: customer._id, rating: 5,
    comment: 'Fresh, crisp, and perfectly tangy demonstration review.'
  })

  console.log('Seed complete')
  console.log('Admin:', admin.email, '/ Admin@12345')
  console.log('Vendor:', vendor.email, '/ Vendor@12345')
  console.log('Customer:', customer.email, '/ Customer@12345')
  await mongoose.disconnect()
}

seed().catch(error => {
  console.error(error)
  process.exit(1)
})
