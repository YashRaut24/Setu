const calculateHealthScore = (listing) => {
  const description = listing.description?.trim() || "";
  const location = listing.location?.trim() || "";
  const category = listing.category?.trim() || "";

  // Completeness
  const descriptionPassed = description.length >= 20;
  const locationPassed = location.length > 0;

  const completenessScore =
    (descriptionPassed ? 25 : 0) +
    (locationPassed ? 25 : 0);

  // Category quality
  const categoryPassed = category.length > 0;
  const categoryScore = categoryPassed ? 100 : 0;

  // Payload weight
  const payloadBytes = Buffer.byteLength(
    JSON.stringify(listing),
    "utf8"
  );

  let payloadScore;
  let payloadMessage;

  if (payloadBytes <= 5 * 1024) {
    payloadScore = 100;
    payloadMessage = "Payload size is good";
  } else if (payloadBytes <= 15 * 1024) {
    payloadScore = 50;
    payloadMessage = "Payload could be smaller";
  } else {
    payloadScore = 0;
    payloadMessage = "Payload is too large";
  }

  // Overall score
  const overallScore =
    completenessScore * 0.5 +
    categoryScore * 0.2 +
    payloadScore * 0.3;

  return {
    overallScore,
    breakdown: {
      completeness: {
        score: completenessScore,
        weight: 50,
        description: {
          passed: descriptionPassed,
          message: descriptionPassed
            ? "Description is meaningful"
            : "Description should be at least 20 characters"
        },
        location: {
          passed: locationPassed,
          message: locationPassed
            ? "Location is provided"
            : "Location is required"
        }
      },

      category: {
        score: categoryScore,
        weight: 20,
        passed: categoryPassed,
        message: categoryPassed
          ? "Category is provided"
          : "Category is required"
      },

      payload: {
        score: payloadScore,
        weight: 30,
        bytes: payloadBytes,
        size: `${(payloadBytes / 1024).toFixed(2)} KB`,
        message: payloadMessage
      }
    }
  };
};

export default { calculateHealthScore };