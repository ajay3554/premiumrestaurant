export const assetPath = (path: string) => {
  const basePath =
    process.env.NODE_ENV === "production" ? "/premiumrestaurant" : "";

  return `${basePath}${path}`;
};
