const documentService = require('../services/documentService');

const createDocument = async (req, res, next) => {
  try {
    const document = await documentService.createDocument(req.user.id, req.body);
    res.status(201).json({ item: document });
  } catch (err) {
    next(err);
  }
};

const getDocuments = async (req, res, next) => {
  try {
    const result = await documentService.getDocuments(req.user.id, req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

const updateDocument = async (req, res, next) => {
  try {
    const document = await documentService.updateDocument(req.user.id, req.params.id, req.body);
    res.json({ item: document });
  } catch (err) {
    next(err);
  }
};

module.exports = { createDocument, getDocuments, updateDocument };
