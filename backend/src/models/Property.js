import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  address: { type: String },
  city: { type: String, required: true },
  state: { type: String },
  country: { type: String, required: true },
  bedrooms: { type: Number, default: 0 },
  bathrooms: { type: Number, default: 0 },
  kitchens: { type: Number, default: 0 },
  parking: { type: Number, default: 0 },
  swimmingPool: { type: Boolean, default: false },
  garden: { type: Boolean, default: false },
  balcony: { type: Boolean, default: false },
  gym: { type: Boolean, default: false },
  security: { type: Boolean, default: false },
  floor: { type: Number, default: 0 },
  area: { type: Number, default: 0 },
  category: { type: String, enum: ['buy', 'rent'], default: 'buy' },
  type: { type: String, enum: ['Penthouse', 'Villa', 'Apartment', 'House', 'Mansion'], default: 'Villa' },
  status: { type: String, enum: ['AVAILABLE', 'RESERVED', 'SOLD'], default: 'AVAILABLE' },
  images: [{ type: String }],
  featured: { type: Boolean, default: false },
  luxuryCollection: { type: Boolean, default: false },
  newProject: { type: Boolean, default: false },
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isLocked: { type: Boolean, default: false },
  purchasedBy: { type: String, default: '' },
  buyerName: { type: String, default: '' },
  isPublicSale: { type: Boolean, default: false },
  openingDate: { type: String, default: '' },
  closingDate: { type: String, default: '' },
  nearbySchools: { type: String },
  nearbyHospitals: { type: String },
  nearbyMetro: { type: String }
}, { timestamps: true });

const Property = mongoose.models.Property || mongoose.model('Property', PropertySchema);
export default Property;
