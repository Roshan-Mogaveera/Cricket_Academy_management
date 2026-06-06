const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.message.includes('ER_DUP_ENTRY')) {
    return res.status(400).json({ success: false, message: 'Duplicate entry. This record already exists.' });
  }

  if (err.message.includes('ER_NO_REFERENCED_ROW')) {
    return res.status(400).json({ success: false, message: 'Invalid reference. Related record not found.' });
  }

  if (err.message.includes('ER_BAD_FIELD_ERROR')) {
    return res.status(400).json({ success: false, message: 'Invalid field.' });
  }

  const status = err.status || 500;
  const message = err.message || 'Internal server error';

  res.status(status).json({ success: false, message });
};

module.exports = errorHandler;
