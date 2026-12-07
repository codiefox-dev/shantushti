import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: 140,
    },
    category: {
      type: String,
      required: true,
      enum: ['Eyeglasses', 'Sunglasses', 'Contact Lenses', 'Optical Lenses'],
    },
    collectionTag: {
      type: String,
      default: 'Sample Collection',
      trim: true,
    },
    isSample: {
      type: Boolean,
      default: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1500,
      default: '',
    },
    frameStyle: {
      type: String,
      trim: true,
      default: '',
    },
    fitNote: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
