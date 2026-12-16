const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Image title is required'],
      trim: true,
      maxlength: 120,
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    category: {
      type: String,
      enum: ['Past Event', 'Campus', 'Awards', 'Other'],
      default: 'Past Event',
    },
    imageData: {
      type: Buffer,
      required: [true, 'Image file is required'],
    },
    contentType: {
      type: String,
      required: [true, 'Image content type is required'],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Administrator',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('GalleryImage', galleryImageSchema);
