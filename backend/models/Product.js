const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true }, // e.g., 'Solar Panels', 'Inverters'
    description: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    wattage: { type: Number }, // Specific for solar panels/inverters
    efficiency: { type: String }, // e.g. "21%"
    warranty: { type: String }, // e.g. "25 Years"
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
