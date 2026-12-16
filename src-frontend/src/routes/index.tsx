import { ChapterIndex } from '#/components/home/ChapterIndex'
import { HeroSection } from '#/components/home/HeroSection'
import { HistorySection } from '#/components/home/HistorySection'
import { MemoriesSection } from '#/components/home/MemoriesSection'
import { SourcesNote } from '#/components/home/SourcesNote'
import { TempleFooter } from '#/components/home/TempleFooter'
import { TodaySection } from '#/components/home/TodaySection'
import { TracesSection } from '#/components/home/TracesSection'
import Box from '@mui/material/Box'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <>
      <Box
        component="main"
        id="main"
        tabIndex={-1}
        sx={{ scrollMarginTop: { xs: '1rem', md: '110px' } }}
      >
        <HeroSection />
        <ChapterIndex />
        <HistorySection />
        <TracesSection />
        <MemoriesSection />
        <TodaySection />
        <SourcesNote />
      </Box>
      <TempleFooter />
    </>
  )
}
