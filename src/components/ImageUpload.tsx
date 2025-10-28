import { useRef } from "react";
import { Paper, Text, Group } from "@mantine/core";
import { IconUpload } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

interface ImageUploadProps {
  onImageSelect: (image: string) => void;
  label: string;
  placeholder: string;
  currentImage: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelect,
  label,
  placeholder,
  currentImage,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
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
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full">
      <Text fw={500} size="lg" mb="sm">
        {label}
      </Text>
      <Paper
        shadow="sm"
        p="xl"
        withBorder
        className="cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => fileInputRef.current?.click()}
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
        {currentImage ? (
          <div
            className="flex justify-center items-center"
            style={{ minHeight: "150px" }}
          >
            <img
              src={currentImage}
              alt="Preview"
              className="mx-auto object-contain"
              style={{ maxHeight: "20vh", maxWidth: "100%" }}
            />
          </div>
        ) : (
          <Group justify="center" className="flex-col">
            <IconUpload size={48} className="text-gray-400" />
            <Text size="sm" c="dimmed" ta="center">
              {placeholder}
            </Text>
          </Group>
        )}
      </Paper>
    </div>
  );
};
