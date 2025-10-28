import { Container, Title, Button, Group, Grid, Tabs } from "@mantine/core";
import { IconRefresh, IconPhoto, IconFrame } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";
import { useImageStore } from "../store";
import { ImageUpload } from "../components/ImageUpload";
import { FrameExtractor } from "../components/FrameExtractor";
import { CanvasEditor } from "../components/CanvasEditor";

export const Home = () => {
  const { t } = useTranslation();
  const { portraitImage, frameImage, setPortraitImage, setFrameImage, reset } =
    useImageStore();

  return (
    <Container size="xl" py="xl">
      <Group justify="space-between" mb="xl">
        <Title order={1}>{t("title")}</Title>
        <Button
          leftSection={<IconRefresh size={16} />}
          onClick={reset}
          variant="outline"
        >
          {t("reset")}
        </Button>
      </Group>

      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <ImageUpload
            onImageSelect={setPortraitImage}
            label={t("uploadPortrait")}
            placeholder={t("portraitPlaceholder")}
            currentImage={portraitImage}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Tabs defaultValue="upload">
            <Tabs.List>
              <Tabs.Tab value="upload" leftSection={<IconPhoto size={16} />}>
                Tải Khung Ảnh
              </Tabs.Tab>
              <Tabs.Tab value="extract" leftSection={<IconFrame size={16} />}>
                Tách Khung Từ Ảnh
              </Tabs.Tab>
            </Tabs.List>

            <Tabs.Panel value="upload" pt="md">
              <ImageUpload
                onImageSelect={setFrameImage}
                label={t("uploadFrame")}
                placeholder={t("framePlaceholder")}
                currentImage={frameImage}
              />
            </Tabs.Panel>

            <Tabs.Panel value="extract" pt="md">
              <FrameExtractor
                onFrameExtracted={setFrameImage}
                currentFrame={frameImage}
              />
            </Tabs.Panel>
          </Tabs>
        </Grid.Col>
      </Grid>

      <div className="mt-8">
        <CanvasEditor portraitImage={portraitImage} frameImage={frameImage} />
      </div>
    </Container>
  );
};
