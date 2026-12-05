import { publicAssetUrl } from '../utils/publicAssetUrl';

interface AvatarProps {
  avatarUrl: string;
  alt?: string;
}

export function Avatar({ avatarUrl, alt = 'Avatar' }: AvatarProps) {
  return (
    <div className="mb-6 flex justify-center">
      <img
        src={publicAssetUrl(avatarUrl)}
        alt={alt}
        className="w-32 h-32 rounded-full border-4 border-portfolio-accent shadow-lg object-cover"
      />
    </div>
  );
}
