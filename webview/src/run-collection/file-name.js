exports.getFileName = function (e) {
  if (e) {
    return (e.includes('/') ? e.split('/').pop() : e.split('\\').pop()) ?? '';
  } else {
    return '';
  }
};
