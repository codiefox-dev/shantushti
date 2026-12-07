import mongoose from 'mongoose';

const campEnquirySchema = new mongoose.Schema(
  {
    organisationName: {
      type: String,
      required: [true, 'Organisation name is required'],
      trim: true,
      maxlength: 160,
    },
    contactPerson: {
      type: String,
      required: [true, 'Contact person is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 25,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 160,
      default: '',
    },
    organisationType: {
      type: String,
      enum: ['School / College', 'Corporate / Workplace', 'Residential Society', 'NGO / Community Group', 'Other'],
      default: 'Corporate / Workplace',
    },
    preferredMonth: {
      type: String,
      trim: true,
      maxlength: 60,
      default: '',
    },
    estimatedParticipants: {
      type: String,
      trim: true,
      maxlength: 60,
      default: '',
    },
    location: {
      type: String,
      required: [true, 'Location or city is required'],
      trim: true,
      maxlength: 200,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 1500,
      default: '',
    },
    status: {
      type: String,
      enum: ['new', 'scheduled', 'completed', 'archived'],
      default: 'new',
    },
  },
  { timestamps: true }
);

export default mongoose.model('CampEnquiry', campEnquirySchema);
