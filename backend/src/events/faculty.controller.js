const eventService = require('../events/event.service');
const applicationService = require('../applications/application.service');
const { notifyEligibleStudents, notifyPresentVolunteers } = require('../notifications/email.service');
const { validateCreateEvent, validateUpdateEvent } = require('../events/event.validation');
const ApiError = require('../utils/ApiError');

async function getAllEvents(req, res) {
  const filters = { ...req.query };

  if (String(req.query.mine).toLowerCase() === 'true') {
    filters.createdBy = req.user.id;
  }

  try {
    const events = await eventService.getAllEventsForFacultyOrAdmin(filters);
    return res.status(200).json({ success: true, data: events });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function getEventById(req, res) {
  try {
    const event = await eventService.getEventById(req.params.id);
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function createEvent(req, res) {
  const { isValid, errors } = validateCreateEvent(req.body);

  if (!isValid) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const event = await eventService.createEvent(req.body, req.user.id);
    return res.status(201).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function updateEvent(req, res) {
  const { isValid, errors } = validateUpdateEvent(req.body);

  if (!isValid) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    const event = await eventService.updateEvent(req.params.id, req.body, req.user.id, 'faculty');
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function reopenEvent(req, res) {
  try {
    const event = await eventService.reopenEvent(req.params.id, req.user.id, 'faculty');
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function closeEvent(req, res) {
  try {
    const event = await eventService.closeEvent(req.params.id, req.user.id, 'faculty');
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function archiveEvent(req, res) {
  try {
    const event = await eventService.archiveEvent(req.params.id, req.user.id, 'faculty');
    return res.status(200).json({ success: true, data: event });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function getApplicationsForEvent(req, res) {
  try {
    const event = await eventService.getEventById(req.params.id);

    const creatorId = (event.createdBy?._id || event.createdBy).toString();
    if (creatorId !== req.user.id.toString()) {
      throw new ApiError(403, 'You are not authorized to view applications for this event');
    }

    const statusFilter = req.query.status;
    const semesterFilter = req.query.semester;
    const applications = await applicationService.getByEvent(
      req.params.id,
      statusFilter,
      semesterFilter
    );

    return res.status(200).json({ success: true, data: applications });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function approveApplication(req, res) {
  try {
    const appId = req.params.id || req.params.applicationId;
    const application = await applicationService.approveApplication(appId, req.user.id);
    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function markPresent(req, res) {
  try {
    const appId = req.params.id || req.params.applicationId;
    const application = await applicationService.markPresent(appId, req.user.id);
    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function undoPresent(req, res) {
  try {
    const appId = req.params.id || req.params.applicationId;
    const application = await applicationService.unmarkPresent(appId, req.user.id);
    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function rejectApplication(req, res) {
  try {
    const appId = req.params.id || req.params.applicationId;
    const application = await applicationService.rejectApplication(appId, req.user.id);
    return res.status(200).json({ success: true, data: application });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function notifyStudents(req, res) {
  try {
    const event = await eventService.getEventById(req.params.id);

    const creatorId = (event.createdBy?._id || event.createdBy).toString();
    if (creatorId !== req.user.id.toString()) {
      throw new ApiError(403, 'You are not authorized to notify students for this event');
    }

    const sentCount = await notifyEligibleStudents(event);

    return res.status(200).json({
      success: true,
      message: `Notification email sent to ${sentCount} eligible student(s).`,
      data: { sentCount }
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

async function notifyPresentStudents(req, res) {
  try {
    const event = await eventService.getEventById(req.params.id);

    const creatorId = (event.createdBy?._id || event.createdBy).toString();
    if (creatorId !== req.user.id.toString()) {
      throw new ApiError(403, 'You are not authorized to notify students for this event');
    }

    if (new Date() <= new Date(event.applicationDeadline)) {
      throw new ApiError(400, 'Cannot send appreciation mail before the application deadline has passed.');
    }

    if (event.status !== 'Completed') {
      throw new ApiError(400, 'You cannot send appreciation mail before the event is completed.');
    }

    const sentCount = await notifyPresentVolunteers(event);

    if (sentCount === 0) {
      throw new ApiError(400, 'No approved volunteers are marked present for this event.');
    }

    return res.status(200).json({
      success: true,
      message: `Appreciation email sent to ${sentCount} present volunteer(s).`,
      data: { sentCount }
    });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    return res.status(statusCode).json({ success: false, message: error.message });
  }
}

module.exports = {
  getAllEvents,
  getEventById,
  undoPresent,
  createEvent,
  updateEvent,
  reopenEvent,
  closeEvent,
  archiveEvent,
  markPresent,
  notifyPresentStudents,
  getApplicationsForEvent,
  approveApplication,
  rejectApplication,
  notifyStudents
};