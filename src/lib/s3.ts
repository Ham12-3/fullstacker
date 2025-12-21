import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from "@aws-sdk/client-s3";

// Initialize S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const BUCKET = process.env.AWS_S3_BUCKET!;

/**
 * Upload generated website files to S3
 * Path structure: projects/{projectId}/versions/{versionId}/{filename}
 */
export async function uploadWebsiteFiles(
  projectId: string,
  versionId: string,
  files: Record<string, string>
): Promise<{ urls: string[]; baseUrl: string }> {
  const uploadedUrls: string[] = [];

  for (const [filename, content] of Object.entries(files)) {
    const key = `projects/${projectId}/versions/${versionId}/${filename}`;

    await s3Client.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: content,
        ContentType: getContentType(filename),
      })
    );

    const url = getPublicUrl(projectId, versionId, filename);
    uploadedUrls.push(url);
  }

  return {
    urls: uploadedUrls,
    baseUrl: getPublicUrl(projectId, versionId, "index.html"),
  };
}

/**
 * Publish a version to the "live" folder
 * This copies files from versions/{versionId}/ to published/
 */
export async function publishVersion(
  projectId: string,
  versionId: string,
  files: Record<string, string>
): Promise<string> {
  for (const [filename, content] of Object.entries(files)) {
    const key = `projects/${projectId}/published/${filename}`;

    await s3Client.send(
      new PutObjectCommand({
        Bucket: BUCKET,
        Key: key,
        Body: content,
        ContentType: getContentType(filename),
      })
    );
  }

  return getPublishedUrl(projectId);
}

/**
 * Get a file from S3
 */
export async function getWebsiteFile(
  projectId: string,
  versionId: string,
  filename: string
): Promise<string | null> {
  const key = `projects/${projectId}/versions/${versionId}/${filename}`;

  try {
    const response = await s3Client.send(
      new GetObjectCommand({
        Bucket: BUCKET,
        Key: key,
      })
    );

    return (await response.Body?.transformToString()) ?? null;
  } catch (error) {
    console.error("S3 get error:", error);
    return null;
  }
}

/**
 * List all versions for a project
 */
export async function listProjectVersions(
  projectId: string
): Promise<string[]> {
  try {
    const response = await s3Client.send(
      new ListObjectsV2Command({
        Bucket: BUCKET,
        Prefix: `projects/${projectId}/versions/`,
        Delimiter: "/",
      })
    );

    // Extract version IDs from common prefixes
    const versions =
      response.CommonPrefixes?.map((prefix) => {
        const parts = prefix.Prefix?.split("/") ?? [];
        return parts[parts.length - 2]; // Get version ID
      }).filter(Boolean) ?? [];

    return versions as string[];
  } catch (error) {
    console.error("S3 list error:", error);
    return [];
  }
}

/**
 * Delete all files for a version
 */
export async function deleteVersionFiles(
  projectId: string,
  versionId: string
): Promise<void> {
  const prefix = `projects/${projectId}/versions/${versionId}/`;

  try {
    // List all objects with this prefix
    const listResponse = await s3Client.send(
      new ListObjectsV2Command({
        Bucket: BUCKET,
        Prefix: prefix,
      })
    );

    // Delete each object
    for (const object of listResponse.Contents ?? []) {
      if (object.Key) {
        await s3Client.send(
          new DeleteObjectCommand({
            Bucket: BUCKET,
            Key: object.Key,
          })
        );
      }
    }
  } catch (error) {
    console.error("S3 delete error:", error);
  }
}

/**
 * Get the public URL for a file in a version
 */
export function getPublicUrl(
  projectId: string,
  versionId: string,
  filename: string
): string {
  // Use the S3 website endpoint for cleaner URLs
  return `https://${BUCKET}.s3.${process.env.AWS_REGION || "us-east-1"}.amazonaws.com/projects/${projectId}/versions/${versionId}/${filename}`;
}

/**
 * Get the published website URL
 */
export function getPublishedUrl(projectId: string): string {
  return `https://${BUCKET}.s3.${process.env.AWS_REGION || "us-east-1"}.amazonaws.com/projects/${projectId}/published/index.html`;
}

/**
 * Check if S3 is configured
 */
export function isS3Configured(): boolean {
  return !!(
    process.env.AWS_ACCESS_KEY_ID &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    process.env.AWS_S3_BUCKET
  );
}

/**
 * Get content type based on file extension
 */
function getContentType(filename: string): string {
  const ext = filename.split(".").pop()?.toLowerCase();
  const types: Record<string, string> = {
    html: "text/html; charset=utf-8",
    css: "text/css; charset=utf-8",
    js: "application/javascript; charset=utf-8",
    json: "application/json; charset=utf-8",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    svg: "image/svg+xml",
    ico: "image/x-icon",
    woff: "font/woff",
    woff2: "font/woff2",
    ttf: "font/ttf",
  };
  return types[ext ?? ""] || "application/octet-stream";
}
