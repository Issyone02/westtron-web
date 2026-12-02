import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function GET() {
  try {
    console.log("🔍 Testing Cloudinary connection...");
    
    // Simple ping to verify credentials
    const result = await cloudinary.api.ping();
    
    return NextResponse.json({
      success: true,
      message: "Cloudinary connected successfully",
      result,
    });
  } catch (error: any) {
    console.error("❌ Cloudinary connection failed:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        config: {
          cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
          api_key: process.env.CLOUDINARY_API_KEY ? "✓ Set" : "✗ Missing",
          api_secret: process.env.CLOUDINARY_API_SECRET ? "✓ Set" : "✗ Missing",
        }
      },
      { status: 500 }
    );
  }
}