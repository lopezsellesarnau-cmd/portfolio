import { Cover } from '@/components/cover'
import { Paths } from '@/components/paths'
import { ProjectIndex } from '@/components/project-index'
import { ContactPage, MilestonesPage } from '@/components/closing'
import { Menu } from '@/components/minimal'

export default function Home() {
  return (
    <>
      <Menu />
      <main id="contenido" className="relative z-10">
        <Cover />
        <Paths />
        <ProjectIndex />
        <MilestonesPage />
      </main>
      <div className="relative z-10">
        <ContactPage />
      </div>
    </>
  )
}
