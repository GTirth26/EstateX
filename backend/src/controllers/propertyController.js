import Property from '../models/Property.js';
import User from '../models/User.js';
import { mockDb } from '../utils/mockDb.js';
import { mockProperties } from '../utils/mockProperties.js';

export const sanitizeProperty = (prop, user) => {
  if (!prop) return null;
  const p = prop.toObject ? prop.toObject() : { ...prop };
  const isAdmin = user && user.role === 'admin';
  const agentId = p.agent && (p.agent._id ? String(p.agent._id) : String(p.agent));
  const isAgent = user && agentId && String(agentId) === String(user._id);
  const isBuyer = user && (
    (p.purchasedBy && String(p.purchasedBy).toLowerCase() === String(user.name).toLowerCase()) ||
    (p.buyerName && String(p.buyerName).toLowerCase() === String(user.name).toLowerCase())
  );

  if (!p.isPublicSale && !isAdmin && !isAgent && !isBuyer) {
    p.buyerName = null;
    p.purchasedBy = null;
  }
  return p;
};

export const getProperties = async (req, res) => {
  try {
    const { 
      city, 
      country, 
      category, 
      type, 
      minPrice, 
      maxPrice, 
      bedrooms, 
      beds, 
      query: searchQuery, 
      keyword,
      status
    } = req.query;

    const targetBeds = bedrooms || beds;
    const q = (searchQuery || keyword || '').trim().toLowerCase();

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      let results = mockDb.find('properties');
      if (!results || results.length === 0) {
        results = mockProperties;
      }

      if (q) {
        results = results.filter(p => {
          const haystack = `${p.title || ''} ${p.description || ''} ${p.city || ''} ${p.country || ''} ${p.address || ''} ${p.type || ''}`.toLowerCase();
          return haystack.includes(q);
        });
      }

      if (city) {
        results = results.filter(p => p.city?.toLowerCase() === city.toLowerCase());
      }
      if (country) {
        results = results.filter(p => p.country?.toLowerCase() === country.toLowerCase());
      }
      if (category && category !== 'all') {
        results = results.filter(p => p.category?.toLowerCase() === category.toLowerCase());
      }
      if (type && type !== 'all') {
        results = results.filter(p => p.type?.toLowerCase() === type.toLowerCase());
      }
      if (status && status !== 'all') {
        results = results.filter(p => (p.status || 'AVAILABLE').toUpperCase() === status.toUpperCase());
      }
      if (minPrice) {
        results = results.filter(p => Number(p.price) >= Number(minPrice));
      }
      if (maxPrice) {
        results = results.filter(p => Number(p.price) <= Number(maxPrice));
      }
      if (targetBeds && targetBeds !== 'all') {
        results = results.filter(p => Number(p.bedrooms || 0) >= Number(targetBeds));
      }

      return res.json(results.map(p => sanitizeProperty(p, req.user)));
    }

    const query = {};
    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { city: { $regex: q, $options: 'i' } },
        { address: { $regex: q, $options: 'i' } },
        { country: { $regex: q, $options: 'i' } }
      ];
    }
    if (city) query.city = { $regex: new RegExp(`^${city}$`, 'i') };
    if (country) query.country = { $regex: new RegExp(`^${country}$`, 'i') };
    if (category && category !== 'all') query.category = category;
    if (type && type !== 'all') query.type = type;
    if (status && status !== 'all') query.status = status.toUpperCase();

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (targetBeds && targetBeds !== 'all') query.bedrooms = { $gte: Number(targetBeds) };

    const properties = await Property.find(query).populate('agent', 'name email phone agencyName avatar');
    res.json(properties.map(p => sanitizeProperty(p, req.user)));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyStats = async (req, res) => {
  try {
    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      let props = mockDb.find('properties');
      if (!props || props.length === 0) props = mockProperties;

      const activeProps = props.filter(p => (p.status || 'AVAILABLE') !== 'SOLD' && !p.isLocked);
      const cities = new Set(props.map(p => p.city).filter(Boolean));
      const users = mockDb.find('users') || [];
      const agents = users.filter(u => u.role === 'seller' || u.role === 'agent');

      return res.json({
        propertiesCount: activeProps.length,
        totalPropertiesCount: props.length,
        clientsCount: users.length,
        agentsCount: agents.length,
        citiesCount: cities.size
      });
    }

    const [propertiesCount, totalPropertiesCount, clientsCount, agentsCount, cities] = await Promise.all([
      Property.countDocuments({ status: { $ne: 'SOLD' }, isLocked: { $ne: true } }),
      Property.countDocuments(),
      User.countDocuments(),
      User.countDocuments({ role: { $in: ['seller', 'agent'] } }),
      Property.distinct('city')
    ]);

    res.json({
      propertiesCount,
      totalPropertiesCount,
      clientsCount,
      agentsCount,
      citiesCount: cities.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      let item = mockDb.findById('properties', id);
      if (!item) {
        item = mockProperties.find(p => p._id === id || p.id === id);
      }
      if (!item) return res.status(404).json({ message: 'Property not found' });
      return res.json(sanitizeProperty(item, req.user));
    }

    const property = await Property.findById(id).populate('agent', 'name email phone agencyName avatar');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(sanitizeProperty(property, req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProperty = async (req, res) => {
  try {
    const isMockMode = process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI;
    const rawBody = { ...req.body };

    if (isMockMode) {
      const propertyData = {
        ...rawBody,
        _id: rawBody._id || ('prop_' + Date.now()),
        agent: rawBody.agent || {
          _id: req.user?._id || 'admin',
          name: rawBody.sellerName || req.user?.name || 'Verified Seller',
          email: req.user?.email || 'concierge@estatex.com'
        },
        sellerName: rawBody.sellerName || rawBody.agent?.name || req.user?.name || 'Verified Seller',
        status: rawBody.status || 'AVAILABLE',
        featured: rawBody.featured !== undefined ? rawBody.featured : true,
        createdAt: new Date()
      };
      const created = mockDb.insert('properties', propertyData);
      return res.status(201).json(created);
    }

    // MongoDB mode: sanitize _id and agent ObjectId
    delete rawBody._id;
    const agentObjectId = (req.user?._id && /^[0-9a-fA-F]{24}$/.test(String(req.user._id))) ? req.user._id : undefined;
    delete rawBody.agent;
    const propertyData = {
      ...rawBody,
      ...(agentObjectId ? { agent: agentObjectId } : {}),
      status: rawBody.status || 'AVAILABLE',
      featured: rawBody.featured !== undefined ? rawBody.featured : true,
      createdAt: new Date()
    };

    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const allowedStatuses = ['AVAILABLE', 'RESERVED', 'SOLD'];

    if (req.body.status && !allowedStatuses.includes(req.body.status.toUpperCase())) {
      return res.status(400).json({ message: `Invalid status. Must be one of: ${allowedStatuses.join(', ')}` });
    }

    // Authorization: Only admin or property agent can edit
    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const existing = mockDb.findById('properties', id) || mockProperties.find(p => p._id === id);
      if (!existing) return res.status(404).json({ message: 'Property not found' });

      if (existing.status === 'SOLD' && req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Only administrators can modify sold properties' });
      }

      if (req.body.status === 'SOLD') {
        if (req.user?.role !== 'admin') {
          return res.status(403).json({ message: 'Only administrators can mark properties as SOLD' });
        }
        const buyer = req.body.buyerName || req.body.purchasedBy || existing.buyerName || existing.purchasedBy;
        if (!buyer) {
          return res.status(400).json({ message: 'Marking a property as SOLD requires valid buyer transaction details.' });
        }
        if (!req.body.closingDate && !existing.closingDate) {
          req.body.closingDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
        }
      }

      if (req.user?.role !== 'admin' && existing.agent && String(existing.agent) !== String(req.user?._id)) {
        return res.status(403).json({ message: 'Not authorized to edit this property' });
      }

      const updated = mockDb.findByIdAndUpdate('properties', id, req.body);
      return res.json(sanitizeProperty(updated, req.user));
    }

    const existing = await Property.findById(id);
    if (!existing) return res.status(404).json({ message: 'Property not found' });

    if (existing.status === 'SOLD' && req.user?.role !== 'admin') {
      return res.status(403).json({ message: 'Only administrators can modify sold properties' });
    }

    if (req.body.status === 'SOLD') {
      if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Only administrators can mark properties as SOLD' });
      }
      const buyer = req.body.buyerName || req.body.purchasedBy || existing.buyerName || existing.purchasedBy;
      if (!buyer) {
        return res.status(400).json({ message: 'Marking a property as SOLD requires valid buyer transaction details.' });
      }
      if (!req.body.closingDate && !existing.closingDate) {
        req.body.closingDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      }
    }

    if (req.user?.role !== 'admin' && existing.agent && !existing.agent.equals(req.user._id)) {
      return res.status(403).json({ message: 'Not authorized to edit this property' });
    }

    const property = await Property.findByIdAndUpdate(id, req.body, { new: true });
    res.json(sanitizeProperty(property, req.user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      mockDb.deleteOne('properties', id);
      return res.json({ message: 'Property deleted' });
    }

    await Property.findByIdAndDelete(id);
    res.json({ message: 'Property deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const buyProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const { buyerName } = req.body;

    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required to initiate property acquisition.' });
    }

    const buyerDisplayName = (req.user.role === 'admin' && buyerName) ? buyerName.trim() : req.user.name;

    const updateData = {
      isLocked: true,
      status: 'RESERVED',
      purchasedBy: buyerDisplayName,
      buyerName: buyerDisplayName,
      closingDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    if (process.env.USE_MOCK_DB === 'true' || !process.env.MONGODB_URI) {
      const existing = mockDb.findById('properties', id) || mockProperties.find(p => p._id === id);
      if (!existing) return res.status(404).json({ message: 'Property not found' });
      if (existing.status === 'SOLD') {
        return res.status(400).json({ message: 'This property has already been sold and is no longer available.' });
      }
      if (existing.status === 'RESERVED' || existing.isLocked) {
        return res.status(400).json({ message: 'This property is currently reserved under client negotiation.' });
      }

      const updated = mockDb.findByIdAndUpdate('properties', id, updateData);
      return res.json({ message: 'Property acquisition successfully registered', property: sanitizeProperty(updated, req.user) });
    }

    const existing = await Property.findById(id);
    if (!existing) return res.status(404).json({ message: 'Property not found' });
    if (existing.status === 'SOLD') {
      return res.status(400).json({ message: 'This property has already been sold and is no longer available.' });
    }
    if (existing.status === 'RESERVED' || existing.isLocked) {
      return res.status(400).json({ message: 'This property is currently reserved under client negotiation.' });
    }

    const property = await Property.findByIdAndUpdate(id, updateData, { new: true });
    res.json({ message: 'Property acquisition successfully registered', property: sanitizeProperty(property, req.user) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
