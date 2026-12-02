import { v2 as cloudinary } from "cloudinary";

// Log credentials on load (remove after debugging)
console.log("🔍 Cloudinary Config:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY ? "✓ Set" : "✗ Missing",
  api_secret: process.env.CLOUDINARY_API_SECRET ? "✓ Set" : "✗ Missing",
});

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(file: File): Promise<string> {
  console.log("📤 Starting upload:", file.name, file.size, "bytes");
  
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  try {
    const result = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { 
            folder: "westtron/projects",
            resource_type: "auto"
          },
          (error, result) => {
            if (error) {
              console.error("❌ Cloudinary upload error:", error);
              reject(error);
            } else {
              console.log("✅ Cloudinary upload success:", result?.secure_url);
              resolve(result);
            }
          }
        )
        .end(buffer);
    });

    return result.secure_url;
  } catch (error) {
    console.error("💥 Upload failed:", error);
    throw error;
  }
}