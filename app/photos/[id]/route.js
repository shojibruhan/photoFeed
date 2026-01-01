import { getPhotoById } from "@/lib/image-data";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const photoId = params?.id;
  const data = await getPhotoById(photoId);
  console.log("\ndata: ", data);

  return NextResponse.json(data);
}
