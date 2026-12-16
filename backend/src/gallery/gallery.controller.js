const GalleryImage = require('../models/galleryImage.model');

const listImages = async (req, res) => {
  try {
    const images = await GalleryImage.find({})
      .select('-imageData')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: images,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch gallery images',
    });
  }
};

const getImageBinary = async (req, res) => {
  try {
    const image = await GalleryImage.findById(req.params.id).select('imageData contentType');
    if (!image || !image.imageData) {
      return res.status(404).json({
        success: false,
        message: 'Image not found',
      });
    }

    res.set('Content-Type', image.contentType);
    res.set('Cache-Control', 'public, max-age=86400');
    return res.send(image.imageData);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to load image',
    });
  }
};

const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image file to upload',
      });
    }

    const { title, caption, category } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Image title is required',
      });
    }

    const created = await GalleryImage.create({
      title: title.trim(),
      caption: caption ? caption.trim() : '',
      category: category || 'Past Event',
      imageData: req.file.buffer,
      contentType: req.file.mimetype,
      uploadedBy: req.user?.id,
    });

    return res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      data: {
        _id: created._id,
        title: created.title,
        caption: created.caption,
        category: created.category,
        createdAt: created.createdAt,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to upload image',
    });
  }
};

const deleteImage = async (req, res) => {
  try {
    const deleted = await GalleryImage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Image not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Image permanently removed from database',
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete image',
    });
  }
};

module.exports = {
  listImages,
  getImageBinary,
  uploadImage,
  deleteImage,
};
