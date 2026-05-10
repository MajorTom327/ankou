import { loadConfig } from "@ankou/config";
import { S3Client } from "bun";
import z from "zod";

const config = await loadConfig().catch(() => null);

function getEnvValue(value: string) {
  if (value.startsWith("$env.")) {
    return value.split("$env.").at(1) ?? value;
  }
  return value;
}

export const s3 = new S3Client(
  z
    .object({
      accessKeyId: z.string().min(1).transform(getEnvValue),
      secretAccessKey: z.string().min(1).transform(getEnvValue),
      bucket: z.string().min(1).transform(getEnvValue),
      region: z.string().min(1).transform(getEnvValue),
      endpoint: z.string().min(1).transform(getEnvValue),
    })
    .parse(
      config?.registry ?? {
        accessKeyId: Bun.env.S3_ACCESS_KEY_ID,
        secretAccessKey: Bun.env.S3_SECRET_ACCESS_KEY,
        bucket: Bun.env.S3_BUCKET,
        region: Bun.env.S3_REGION,
        endpoint: Bun.env.S3_ENDPOINT,
      },
    ),
);
