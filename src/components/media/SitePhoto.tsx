import { component$ } from "@builder.io/qwik";

type SitePhotoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  class?: string;
  priority?: boolean;
};

export const SitePhoto = component$<SitePhotoProps>(
  ({ src, alt, width, height, class: className, priority = false }) => {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        class={className}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "low"}
      />
    );
  },
);
