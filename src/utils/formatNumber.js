export const formatNumber = (num) => {
  if (num === null || num === undefined || num === '') return '0';
  
  const numValue = Number(num);
  if (isNaN(numValue)) return '0';
  
  if (numValue === 0) return '0';
  
  // For negative numbers
  if (numValue < 0) {
    return '-' + formatNumber(Math.abs(numValue));
  }
  
  if (numValue < 1000) {
    return numValue.toString();
  }
  
  if (numValue < 1000000) {
    // For thousands
    const formatted = (numValue / 1000).toFixed(1);
    return formatted.replace(/\.0$/, '') + 'k';
  }
  
  if (numValue < 1000000000) {
    // For millions
    const formatted = (numValue / 1000000).toFixed(1);
    return formatted.replace(/\.0$/, '') + 'M';
  }
  
  if (numValue < 1000000000000) {
    // For billions
    const formatted = (numValue / 1000000000).toFixed(1);
    return formatted.replace(/\.0$/, '') + 'B';
  }
  
  // For trillions and beyond
  const formatted = (numValue / 1000000000000).toFixed(1);
  return formatted.replace(/\.0$/, '') + 'T';
};

export default formatNumber;