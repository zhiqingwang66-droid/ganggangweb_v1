import ConsultCard from '@/components/home/consult-card'
import FAQSection from '@/components/home/faq-section'
import FeatureGrid from '@/components/home/feature-grid'
import HeroSection from '@/components/home/hero-section'
import WorkflowSection from '@/components/home/workflow-section'
import SiteFooter from '@/components/site-footer'
import SiteHeader from '@/components/site-header'

export default function HomePage() {
  return <><SiteHeader /><main><HeroSection /><FeatureGrid /><WorkflowSection /><FAQSection /><ConsultCard /></main><SiteFooter /></>
}
