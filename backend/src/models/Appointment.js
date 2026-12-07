import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 25,
    },
    preferredDate: {
      type: String,
      required: [true, 'Preferred date is required'],
      trim: true,
    },
    serviceRequired: {
      type: String,
      required: [true, 'Service selection is required'],
      trim: true,
      maxlength: 140,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
    source: {
      type: String,
      default: 'website',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Appointment', appointmentSchema);
