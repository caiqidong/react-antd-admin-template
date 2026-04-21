type ImageUrlOptions = {
  domain?: string;
  height?: number;
  width?: number;
};

const DEFAULT_SIZE = {
  height: 320,
  width: 280
};

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, '');
}

function resolveImageDomain(overrideDomain?: string) {
  if (overrideDomain) {
    return trimTrailingSlash(overrideDomain);
  }

  if (import.meta.env.DEV) {
    return window.location.origin;
  }

  const serviceBaseUrl = import.meta.env.VITE_SERVICE_BASE_URL;

  if (serviceBaseUrl) {
    try {
      return new URL(serviceBaseUrl).origin;
    } catch {
      return trimTrailingSlash(serviceBaseUrl);
    }
  }

  return window.location.origin;
}

/** Build image URL for s3 key returned by backend, such as: image/20260330/bb68b11c87e744088db0d3ca33aa3e60.png */
export function buildS3ResourceImageUrl(s3Key?: string | null, options: ImageUrlOptions = {}) {
  if (!s3Key) return '';
  if (s3Key.startsWith('http://') || s3Key.startsWith('https://')) {
    return s3Key;
  }

  const width = options.width ?? DEFAULT_SIZE.width;
  const height = options.height ?? DEFAULT_SIZE.height;
  const domain = resolveImageDomain(options.domain ?? import.meta.env.VITE_SERVICE_BASE_URL);

  const encodedKey = encodeURIComponent(s3Key);

  return `${domain}/api/s/resource/fit-in/${width}x${height}/?s3Key=${encodedKey}`;
}

export function buildAvatarImageUrl(avatar?: string | null, options?: ImageUrlOptions) {
  return buildS3ResourceImageUrl(avatar, options);
}
