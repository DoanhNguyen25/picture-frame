import { useEffect, useRef, useState } from "react";
import { Paper, Text, Button, Group, Slider } from "@mantine/core";
import {
  IconDownload,
  IconZoomIn,
  IconZoomOut,
  IconRotateClockwise,
  IconRotate2,
} from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface CanvasEditorProps {
  portraitImage: string | null;
  frameImage: string | null;
}

export const CanvasEditor: React.FC<CanvasEditorProps> = ({
  portraitImage,
  frameImage,
}) => {
  const { t } = useTranslation();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [images, setImages] = useState<{
    portrait: HTMLImageElement | null;
    frame: HTMLImageElement | null;
  }>({
    portrait: null,
    frame: null,
  });

  // Load images
  useEffect(() => {
    if (!portraitImage || !frameImage) return;

    const portrait = new Image();
    const frame = new Image();

    portrait.onload = () => {
      setImages((prev) => ({ ...prev, portrait }));
    };

    frame.onload = () => {
      setImages((prev) => ({ ...prev, frame }));
    };

    portrait.src = portraitImage;
    frame.src = frameImage;
  }, [portraitImage, frameImage]);

  // Draw on canvas
  useEffect(() => {
    if (!canvasRef.current || !images.portrait || !images.frame) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const containerWidth = containerRef.current?.offsetWidth || 500;
    const size = Math.min(containerWidth, 600);
    canvas.width = size;
    canvas.height = size;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Save context
    ctx.save();

    // Move to center for rotation
    ctx.translate(
      canvas.width / 2 + position.x,
      canvas.height / 2 + position.y
    );
    ctx.rotate((rotate * Math.PI) / 180);

    // Calculate portrait dimensions
    const portraitAspect = images.portrait.width / images.portrait.height;
    let drawWidth = canvas.width * scale;
    let drawHeight = canvas.height * scale;

    if (portraitAspect > 1) {
      drawHeight = drawWidth / portraitAspect;
    } else {
      drawWidth = drawHeight * portraitAspect;
    }

    // Draw portrait centered
    ctx.drawImage(
      images.portrait,
      -drawWidth / 2,
      -drawHeight / 2,
      drawWidth,
      drawHeight
    );

    // Restore context
    ctx.restore();

    // Draw frame on top (always centered, not affected by transformations)
    ctx.drawImage(images.frame, 0, 0, canvas.width, canvas.height);
  }, [images, scale, rotate, position]);

  // Mouse/Touch handlers for dragging
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({
        x: e.touches[0].clientX - position.x,
        y: e.touches[0].clientY - position.y,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    setPosition({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y,
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setScale((prev) => Math.max(0.1, Math.min(5, prev + delta)));
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "framed-portrait.png";
    link.href = canvasRef.current.toDataURL("image/png", 1.0);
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
          ref={containerRef}
          className="flex justify-center items-center mb-4"
          style={{ minHeight: "400px" }}
        >
          <canvas
            ref={canvasRef}
            className="max-w-full h-auto mx-auto block shadow-lg cursor-move"
            style={{
              maxHeight: "600px",
              maxWidth: "100%",
              touchAction: "none",
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
          />
        </div>

        {/* Zoom Controls */}
        <div className="mb-4">
          <Group justify="center" gap="xs" mb="xs">
            <Button
              variant="subtle"
              size="xs"
              onClick={() => setScale((prev) => Math.max(0.1, prev - 0.1))}
            >
              <IconZoomOut size={20} />
            </Button>
            <Text size="sm" fw={500} className="min-w-[60px] text-center">
              {Math.round(scale * 100)}%
            </Text>
            <Button
              variant="subtle"
              size="xs"
              onClick={() => setScale((prev) => Math.min(5, prev + 0.1))}
            >
              <IconZoomIn size={20} />
            </Button>
          </Group>
          <Slider
            value={scale}
            onChange={setScale}
            min={0.1}
            max={5}
            step={0.1}
            marks={[
              { value: 0.5, label: "50%" },
              { value: 1, label: "100%" },
              { value: 2, label: "200%" },
            ]}
          />
        </div>

        {/* Rotate Controls */}
        <div className="mb-6">
          <Group justify="center" gap="xs" mb="xs">
            <Button
              variant="subtle"
              size="xs"
              onClick={() => setRotate((prev) => prev - 5)}
            >
              <IconRotate2 size={20} />
            </Button>
            <Text size="sm" fw={500} className="min-w-[60px] text-center">
              {rotate}°
            </Text>
            <Button
              variant="subtle"
              size="xs"
              onClick={() => setRotate((prev) => prev + 5)}
            >
              <IconRotateClockwise size={20} />
            </Button>
          </Group>
          <Slider
            value={rotate}
            onChange={setRotate}
            min={-180}
            max={180}
            step={1}
            marks={[
              { value: -180, label: "-180°" },
              { value: 0, label: "0°" },
              { value: 180, label: "180°" },
            ]}
          />
        </div>

        <Group justify="center" gap="md">
          <Button
            variant="outline"
            onClick={() => {
              setScale(1);
              setRotate(0);
              setPosition({ x: 0, y: 0 });
            }}
          >
            {t("reset")}
          </Button>
          <Button
            leftSection={<IconDownload size={16} />}
            onClick={handleDownload}
            size="md"
          >
            {t("download")}
          </Button>
        </Group>
      </Paper>
    </div>
  );
};
