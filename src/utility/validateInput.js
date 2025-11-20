export const validateInput = (input) => {
  if (input.trim() === "") {
    return null;
  }
  const number = Number(input);
  if (!Number.isNaN(number) && Number.isFinite(number)) {
    return number;
  }
  return null;
};
