// functions.js
// fonction success
const success = (result) => {
  return {
    status: 'success',
    result: result
  };
};

// fonction error
const error = (message) => {
  return {
    status: 'error',
    message: message
  };
};

module.exports = { success, error };