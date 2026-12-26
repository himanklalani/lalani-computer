import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Lead from "@/models/Lead";

function getMimeType(fileName: string, fallbackType?: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "csv":
      return "text/csv; charset=utf-8";
    case "xlsx":
      return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    case "xls":
      return "application/vnd.ms-excel";
    case "pdf":
      return "application/pdf";
    case "webm":
      return "audio/webm";
    case "ogg":
      return "audio/ogg";
    case "m4a":
    case "mp4":
      return "audio/mp4";
    case "mp3":
      return "audio/mpeg";
    case "wav":
      return "audio/wav";
    default:
      return fallbackType || "application/octet-stream";
  }
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const url = new URL(req.url);
  const secretFromQuery = url.searchParams.get("secret");
  const secretFromHeader = req.headers.get("x-admin-secret");
  const secret = secretFromQuery || secretFromHeader;

  const adminSecret = process.env.ADMIN_SECRET_KEY;
  if (!adminSecret || !secret || secret !== adminSecret) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await dbConnect();
    // Cast explicitly so all raw MongoDB fields are accessible
    const lead = await Lead.findById(id).lean() as Record<string, unknown> | null;

    if (!lead) {
      return NextResponse.json({ success: false, error: "Lead not found" }, { status: 404 });
    }

    const kind = url.searchParams.get("kind");
    const isVoice = kind === "voice";

    const fileData = (isVoice ? lead.voiceData : lead.fileData) as string | undefined;
    const fileUrl = (isVoice ? lead.voiceUrl : lead.fileUrl) as string | undefined;
    const fileName =
      ((isVoice ? lead.voiceName : lead.fileName) as string | undefined) ||
      (isVoice ? `voice_${id}.webm` : `manifest_${id}.csv`);
    const fileType = (isVoice ? lead.voiceType : lead.fileType) as string | undefined;
    const isInline = url.searchParams.get("inline") === "1";

    console.log(`[download] Lead ${id}: hasFileData=${!!fileData}, fileDataLen=${fileData?.length ?? 0}, hasFileUrl=${!!fileUrl}`);

    // 1. If base64 fileData is stored
    if (fileData) {
      const base64Data = fileData.includes("base64,")
        ? fileData.split("base64,")[1]
        : fileData;

      const buffer = Buffer.from(base64Data, "base64");
      const contentType = getMimeType(fileName, fileType);
      const disposition = isInline ? "inline" : "attachment";

      return new Response(buffer, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Content-Disposition": `${disposition}; filename="${encodeURIComponent(fileName)}"`,
          "Content-Length": buffer.length.toString(),
        },
      });
    }

    // 2. If Cloudinary URL is stored
    if (fileUrl) {
      return NextResponse.redirect(fileUrl);
    }

    return NextResponse.json(
      { success: false, error: "No manifest file attached to this lead.", debug: { hasFileData: false, hasFileUrl: false, fields: Object.keys(lead) } },
      { status: 404 }
    );
  } catch (error) {
    console.error("GET /api/leads/[id]/download error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
