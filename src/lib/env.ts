function requireEnv(key: string): string {
  const val = process.env[key];
  if (!val) throw new Error(`Missing required environment variable: ${key}`);
  return val;
}

export const env = {
  cloudinaryCloudName: requireEnv("CLOUDINARY_CLOUD_NAME"),
  cloudinaryApiKey: requireEnv("CLOUDINARY_API_KEY"),
  cloudinaryApiSecret: requireEnv("CLOUDINARY_API_SECRET"),
  /**
   * Optional root folder under which all environment-specific Cloudinary
   * assets live (e.g. "test", "qa"). Leave unset in production if assets
   * are stored at the account root.
   */
  cloudinaryRootFolder: process.env.CLOUDINARY_ROOT_FOLDER || "",
  telegramBotToken: requireEnv("TELEGRAM_BOT_TOKEN"),
  telegramChatId: requireEnv("TELEGRAM_CHAT_ID"),
};
