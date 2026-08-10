import { PictureIcon } from "../icons/PictureIcon";

interface ImagePlaceholderProps {
  title?: string;
  width?: number;
  height?: number;
}

const ImagePlaceholder = ({ title, width, height }: ImagePlaceholderProps) => {
  const imageClasses =
    width && height ? `w-${width} h-${height}` : "w-6 h-6 md:h-7 md:w-7";

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <div className="flex flex-col items-center space-y-4">
        <PictureIcon className={imageClasses} color="var(--color-colorSecondary)" />
        {title && (
          <p className="text-secondaryText
           font-ubermove text-xs tracking-wide">{title}</p>
        )}
      </div>
    </div>
  );
};

export default ImagePlaceholder;
