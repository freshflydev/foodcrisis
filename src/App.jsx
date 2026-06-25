import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WastageSection from './components/WastageSection'
import TransitionSection from './components/TransitionSection'
import IsItSafeSection from './components/IsItSafeSection'
import HowItsGrownSection from './components/HowItsGrownSection'
import HowItsMadeSection from './components/HowItsMadeSection'
import GlobalImpactSection from './components/GlobalImpactSection'
import ProofChecklistSection from './components/ProofChecklistSection'
import SolutionsSection from './components/SolutionsSection'
import ConnectSection from './components/ConnectSection'
import LanguageGate from './components/LanguageGate'
import { LanguageProvider, useLanguage } from './i18n'

function StoryApp() {
  const { t } = useLanguage()
  return (
    <>
      <LanguageGate />
      <a href="#main-content" className="skip-link">
        {t('skip')}
      </a>
      <Navbar />
      <main id="main-content">
        <Hero/>
        <WastageSection/>
        <TransitionSection/>
        <IsItSafeSection/>
        <HowItsGrownSection/>
        <HowItsMadeSection/>
        <GlobalImpactSection/>
        <ProofChecklistSection/>
        <SolutionsSection/>
        <ConnectSection/>
      </main>
    </>
  )
}

function App() {
  return (
    <LanguageProvider>
      <StoryApp />
    </LanguageProvider>
  )
}

export default App
