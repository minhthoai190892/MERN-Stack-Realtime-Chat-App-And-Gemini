export const getEnv = (key: string, defaultValue: string = "") => {
  const val = process.env[key] ?? defaultValue;
  if (!val) {
    throw new Error("Mission env variable: " + key);
  }
  return val;
};
