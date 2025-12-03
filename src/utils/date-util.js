function getFormattedDate(value, type, inMS) {
  if (!type) return value;

  // Handle undefined, null, or empty values
  if (value === undefined || value === null || value === "") {
    return "";
  }

  if (!inMS) {
    value = value * 1000;
  }

  const date = new Date(value);

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return "";
  }

  let options;

  if (type === "date") {
    options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
  } else if (type === "time") {
    options = {
      hour: "numeric",
      minute: "numeric",
    };
  }

  return new Intl.DateTimeFormat("en-us", options).format(date);
}

export { getFormattedDate };
