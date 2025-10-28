import { useRef, useState } from "react";
import { Paper, Text, Button, Group, Loader, Stack } from "@mantine/core";
import { IconUpload, IconEraser } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface FrameExtractorProps {
  onFrameExtracted: (frameImage: string) => void;
  currentFrame: string | null;
}

export const FrameExtractor: React.FC<FrameExtractorProps> = ({
  onFrameExtracted,
  currentFrame,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackground = async () => {
    if (!originalImage) return;

    setIsProcessing(true);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the image
      ctx.drawImage(img, 0, 0);

      // Get image data
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // Simple background removal algorithm
      // This detects the most common color (likely background) and makes it transparent
      const colorCount: { [key: string]: number } = {};

      // Sample edges to find background color
      for (let i = 0; i < canvas.width; i++) {
        // Top edge
        const topIdx = i * 4;
        const topColor = `${data[topIdx]},${data[topIdx + 1]},${
          data[topIdx + 2]
        }`;
        colorCount[topColor] = (colorCount[topColor] || 0) + 1;

        // Bottom edge
        const bottomIdx = ((canvas.height - 1) * canvas.width + i) * 4;
        const bottomColor = `${data[bottomIdx]},${data[bottomIdx + 1]},${
          data[bottomIdx + 2]
        }`;
        colorCount[bottomColor] = (colorCount[bottomColor] || 0) + 1;
      }

      for (let i = 0; i < canvas.height; i++) {
        // Left edge
        const leftIdx = i * canvas.width * 4;
        const leftColor = `${data[leftIdx]},${data[leftIdx + 1]},${
          data[leftIdx + 2]
        }`;
        colorCount[leftColor] = (colorCount[leftColor] || 0) + 1;

        // Right edge
        const rightIdx = (i * canvas.width + canvas.width - 1) * 4;
        const rightColor = `${data[rightIdx]},${data[rightIdx + 1]},${
          data[rightIdx + 2]
        }`;
        colorCount[rightColor] = (colorCount[rightColor] || 0) + 1;
      }

      // Find most common color (background)
      let bgColor = "";
      let maxCount = 0;
      for (const color in colorCount) {
        if (colorCount[color] > maxCount) {
          maxCount = colorCount[color];
          bgColor = color;
        }
      }

      const [bgR, bgG, bgB] = bgColor.split(",").map(Number);

      // Remove background with tolerance
      const tolerance = 30; // Adjust this value for sensitivity
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Check if pixel is similar to background
        const diff = Math.abs(r - bgR) + Math.abs(g - bgG) + Math.abs(b - bgB);
        if (diff < tolerance) {
          data[i + 3] = 0; // Make transparent
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // Convert to data URL
      const frameDataUrl = canvas.toDataURL("image/png");
      onFrameExtracted(frameDataUrl);
      setIsProcessing(false);
    };

    img.src = originalImage;
  };

  return (
    <div className="w-full">
      <Text fw={500} size="lg" mb="sm">
        Tách Khung Ảnh (Tự Động)
      </Text>
      <Paper
        shadow="sm"
        p="xl"
        withBorder
        className="cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => !isProcessing && fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {isProcessing ? (
          <Group justify="center" className="flex-col">
            <Loader size="lg" />
            <Text size="sm" c="dimmed">
              Đang xử lý...
            </Text>
          </Group>
        ) : currentFrame ? (
          <div
            className="flex justify-center items-center"
            style={{ minHeight: "150px" }}
          >
            <img
              src={currentFrame}
              alt="Frame Preview"
              className="mx-auto object-contain"
              style={{ maxHeight: "20vh", maxWidth: "100%" }}
            />
          </div>
        ) : originalImage ? (
          <Stack gap="md">
            <div
              className="flex justify-center items-center"
              style={{ minHeight: "150px" }}
            >
              <img
                src={originalImage}
                alt="Original"
                className="mx-auto object-contain"
                style={{ maxHeight: "20vh", maxWidth: "100%" }}
              />
            </div>
            <Button
              leftSection={<IconEraser size={16} />}
              onClick={(e) => {
                e.stopPropagation();
                removeBackground();
              }}
              fullWidth
            >
              Tách Khung Ảnh
            </Button>
          </Stack>
        ) : (
          <Group justify="center" className="flex-col">
            <IconUpload size={48} className="text-gray-400" />
            <Text size="sm" c="dimmed" ta="center">
              Nhấp hoặc kéo ảnh có khung vào đây
            </Text>
          </Group>
        )}
      </Paper>
    </div>
  );
};
