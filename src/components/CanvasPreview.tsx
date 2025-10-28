import { useEffect, useRef } from "react";
import { Paper, Text, Button, Group } from "@mantine/core";
import { IconDownload } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface CanvasPreviewProps {
  portraitImage: string | null;
  frameImage: string | null;
}

export const CanvasPreview: React.FC<CanvasPreviewProps> = ({
  portraitImage,
  frameImage,
}) => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !portraitImage || !frameImage) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const portrait = new Image();
    const frame = new Image();

    let portraitLoaded = false;
    let frameLoaded = false;

    const drawImages = () => {
      if (!portraitLoaded || !frameLoaded) return;

      // Set canvas size based on frame dimensions
      const maxSize = 800;
      const frameAspect = frame.width / frame.height;

      if (frameAspect > 1) {
        canvas.width = maxSize;
        canvas.height = maxSize / frameAspect;
      } else {
        canvas.width = maxSize * frameAspect;
        canvas.height = maxSize;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw portrait - scale to cover entire canvas while maintaining aspect ratio
      const portraitAspect = portrait.width / portrait.height;
      const canvasAspect = canvas.width / canvas.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      // Scale portrait to cover canvas (like CSS object-fit: cover)
      if (portraitAspect > canvasAspect) {
        // Portrait is wider - fit to height
        drawHeight = canvas.height;
        drawWidth = drawHeight * portraitAspect;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      } else {
        // Portrait is taller - fit to width
        drawWidth = canvas.width;
        drawHeight = drawWidth / portraitAspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      // Draw portrait (fills entire canvas)
      ctx.drawImage(portrait, offsetX, offsetY, drawWidth, drawHeight);

      // Draw frame on top (exact canvas size)
      ctx.drawImage(frame, 0, 0, canvas.width, canvas.height);
    };

    portrait.onload = () => {
      portraitLoaded = true;
      drawImages();
    };

    frame.onload = () => {
      frameLoaded = true;
      drawImages();
    };

    portrait.src = portraitImage;
    frame.src = frameImage;
  }, [portraitImage, frameImage]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "framed-portrait.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  if (!portraitImage || !frameImage) {
    return (
      <Paper shadow="sm" p="xl" withBorder className="text-center">
        <Text c="dimmed">
          {!portraitImage && !frameImage
            ? t("noPortrait") + " & " + t("noFrame")
            : !portraitImage
            ? t("noPortrait")
            : t("noFrame")}
        </Text>
      </Paper>
    );
  }

  return (
    <div className="w-full">
      <Text fw={500} size="lg" mb="sm">
        Kết Quả
      </Text>
      <Paper shadow="sm" p="xl" withBorder>
        <div
          className="flex justify-center items-center"
          style={{ minHeight: "400px" }}
        >
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto mx-auto block shadow-lg"
            style={{ maxHeight: "600px", maxWidth: "100%" }}
          />
        </div>
        <Group justify="center" mt="xl">
          <Button
            leftSection={<IconDownload size={16} />}
            onClick={handleDownload}
            size="lg"
          >
            {t("download")}
          </Button>
        </Group>
      </Paper>
    </div>
  );
};
