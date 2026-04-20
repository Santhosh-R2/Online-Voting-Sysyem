import mongoose from 'mongoose';

const SymbolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Symbol name is mandatory'],
    trim: true,
    unique: true
  },
  image: {
    type: String,
    required: [true, 'Symbol icon image is mandatory']
  }
}, {
  timestamps: true
});

const Symbol = mongoose.model('Symbol', SymbolSchema);

export default Symbol;
