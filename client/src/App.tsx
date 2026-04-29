import {
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertRoot,
  AlertTitle,
  Box,
  Button,
  Container,
  Heading,
  Image,
  Stack,
  Text,
} from '@chakra-ui/react'
import { useCallback, useState } from 'react'

const API = '/api/support-image'

const NAME = 'Мариша'

type Banner =
  | { kind: 'warning'; title: string; description: string }
  | { kind: 'error'; title: string; description: string }

export default function App() {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [banner, setBanner] = useState<Banner | null>(null)

  const revokePrevious = useCallback(() => {
    setImageUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
  }, [])

  const generate = async () => {
    setBanner(null)
    revokePrevious()
    setLoading(true)
    try {
      const seed = Math.floor(Math.random() * 1_000_000_000)
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: NAME,
          seed,
          gender: 'female',
        }),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(
          typeof err?.error === 'string' ? err.error : `Ошибка ${res.status}`,
        )
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      setImageUrl(url)
    } catch (e) {
      setBanner({
        kind: 'error',
        title: 'Не получилось создать картинку',
        description:
          e instanceof Error ? e.message : 'Проверьте, что сервер запущен.',
      })
    } finally {
      setLoading(false)
    }
  }

  const download = () => {
    if (!imageUrl) return
    const a = document.createElement('a')
    a.href = imageUrl
    a.download = `podderzhka-${NAME.replace(/\s+/g, '-')}.png`
    a.click()
  }

  return (
    <Box
      minH="100vh"
      color="fg"
      bgGradient="to-br"
      gradientFrom="gray.800"
      gradientVia="purple.900"
      gradientTo="gray.700"
      py={{ base: 10, md: 16 }}
      px={4}
    >
      <Container maxW="container.md">
        <Stack gap={8} align="stretch">
          <Stack gap={3} textAlign="center">
            <Heading
              as="h1"
              size="2xl"
              fontWeight="extrabold"
              color="white"
              letterSpacing="-0.02em"
              textShadow="0 1px 2px rgba(0,0,0,0.5), 0 0 20px rgba(216, 180, 254, 0.65)"
            >
              Трыцтыц помогатор =)
            </Heading>
            <Text color="fg.muted" fontSize="lg">
              Сгенерируйте открытку с тёплыми словами поддержки.
            </Text>
          </Stack>

          <Box
            bg="gray.800"
            borderWidth="1px"
            borderColor="whiteAlpha.200"
            borderRadius="2xl"
            boxShadow="2xl"
            p={{ base: 6, md: 8 }}
          >
            <Stack gap={6}>
              {banner && (
                <AlertRoot status={banner.kind === 'warning' ? 'warning' : 'error'}>
                  <AlertIndicator />
                  <AlertContent>
                    <AlertTitle>{banner.title}</AlertTitle>
                    <AlertDescription>{banner.description}</AlertDescription>
                  </AlertContent>
                </AlertRoot>
              )}

              <Button
                colorPalette="purple"
                size="lg"
                onClick={() => void generate()}
                loading={loading}
                loadingText="Рисуем открытку…"
              >
                Сгенерировать картинку
              </Button>

              {imageUrl && (
                <Stack gap={4} align="center">
                  <Image
                    src={imageUrl}
                    alt="Открытка с поддержкой"
                    borderRadius="xl"
                    maxW="100%"
                    boxShadow="lg"
                    borderWidth="1px"
                    borderColor="whiteAlpha.200"
                  />
                  <Button
                    variant="outline"
                    colorPalette="purple"
                    onClick={download}
                  >
                    Скачать PNG
                  </Button>
                </Stack>
              )}
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}
