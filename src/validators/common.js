/* eslint-disable prefer-promise-reject-errors */
const {
  addressValidationEvent
} = require("src/utils/address-validation-event");

export const greater_than_zero = input => {
  return input > 0;
};

export const privkey = input => {
  return (
    input.length === 0 || (/^[0-9A-Fa-f]+$/.test(input) && input.length == 64)
  );
};

export const service_node_key = input => {
  return input.length === 64 && /^[0-9A-Za-z]+$/.test(input);
};

export const address = (input, gateway) => {
  if (!/^[0-9A-Za-z]+$/.test(input)) return false;

  // Validate the address
  return new Promise((resolve, reject) => {
    gateway.once(addressValidationEvent(input), data => {
      if (data.valid) {
        resolve();
      } else {
        reject();
      }
    });
    gateway.send("wallet", "validate_address", {
      address: input
    });
  });
};
