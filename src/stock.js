'use strict';

const isNonNegativeInteger = (value) => Number.isSafeInteger(value) && value >= 0;

/** Returns quantity minus sold. Throws RangeError when the input is not acceptable. */
function calculateRemainingStock(quantity, sold) {
  if (!isNonNegativeInteger(quantity) || !isNonNegativeInteger(sold)) {
    throw new RangeError('quantity and sold must be non-negative integers');
  }
  if (sold > quantity) {
    throw new RangeError('sold cannot exceed quantity');
  }
  return quantity - sold;
}

module.exports = { calculateRemainingStock };
